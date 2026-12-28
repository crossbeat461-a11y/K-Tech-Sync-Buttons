import type { App } from "obsidian";

const GIT_PLUGIN_ID = "obsidian-git";
const REMOTE_NAME = "origin";

export const CMD_SYNC = `${GIT_PLUGIN_ID}:push`;
export const CMD_SYNC_AND_CLOSE = `${GIT_PLUGIN_ID}:backup-and-close`;

interface GitManager {
  getRemoteUrl(remote: string): Promise<string | undefined>;
  setRemote(remote: string, url: string): Promise<void>;
  getConfig(path: string, scope?: "local" | "all"): Promise<unknown>;
  setConfig(path: string, value: string): Promise<void>;
}

interface GitPlugin {
  gitReady: boolean;
  repositoryMissing?: boolean;
  gitManager: GitManager;
  gitActions: { createNewRepo(): Promise<unknown> };
}

interface AppInternals {
  commands: {
    commands: Record<string, unknown>;
    executeCommandById(id: string): boolean;
  };
  plugins: {
    enabledPlugins: Set<string>;
    getPlugin(id: string): unknown;
  };
}

export type ConnectionState =
  | "git-disabled"
  | "git-off-here"
  | "not-ready"
  | "no-repo"
  | "no-remote"
  | "connected";

export interface ConnectionInput {
  url: string;
  name: string;
  email: string;
}

export interface Connection extends ConnectionInput {
  state: ConnectionState;
}

function internals(app: App): AppInternals {
  return app as unknown as AppInternals;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function hasMethods(value: unknown, names: string[]): boolean {
  return isRecord(value) && names.every((name) => typeof value[name] === "function");
}

function isGitPlugin(value: unknown): value is GitPlugin {
  return (
    isRecord(value) &&
    hasMethods(value.gitManager, ["getRemoteUrl", "setRemote", "getConfig", "setConfig"]) &&
    hasMethods(value.gitActions, ["createNewRepo"])
  );
}

function getGitPlugin(app: App): GitPlugin | null {
  const plugin = internals(app).plugins.getPlugin(GIT_PLUGIN_ID);
  return isGitPlugin(plugin) ? plugin : null;
}

function gitState(app: App): ConnectionState {
  const { plugins, commands } = internals(app);
  if (!plugins.enabledPlugins.has(GIT_PLUGIN_ID)) return "git-disabled";
  if (!(CMD_SYNC in commands.commands)) return "git-off-here";
  const git = getGitPlugin(app);
  if (!git) return "not-ready";
  if (git.gitReady) return "connected";
  return git.repositoryMissing ? "no-repo" : "not-ready";
}

async function readText(git: GitPlugin, path: string): Promise<string> {
  const value = await git.gitManager.getConfig(path, "all");
  return typeof value === "string" ? value : "";
}

/** Removes a user name or token embedded in an https URL. */
function withoutCredentials(url: string): string {
  return url.trim().replace(/^(https?:\/\/)[^/@]*@/i, "$1");
}

/** Returns a clean repository URL, or null when it cannot be used. */
export function normalizeRepoUrl(raw: string): string | null {
  const value = raw.trim().replace(/\/+$/, "");
  if (/^git@[\w.-]+:[\w.-]+\/[\w.-]+$/.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password) return null;
  if (url.search || url.hash) return null;
  if (!/^\/[\w.-]+\/[\w.-]+$/.test(url.pathname)) return null;
  return value.endsWith(".git") ? value : `${value}.git`;
}

export async function readConnection(app: App): Promise<Connection> {
  const connection: Connection = { state: gitState(app), url: "", name: "", email: "" };
  const git = getGitPlugin(app);
  if (connection.state !== "connected" || !git) return connection;

  try {
    connection.url = withoutCredentials((await git.gitManager.getRemoteUrl(REMOTE_NAME)) ?? "");
    connection.name = await readText(git, "user.name");
    connection.email = await readText(git, "user.email");
    if (!connection.url) connection.state = "no-remote";
  } catch (error) {
    console.error("K-Tech Sync Buttons: could not read the Git settings", error);
    connection.state = "not-ready";
  }
  return connection;
}

/** Hands the values to the Git plugin. Only values that changed are written. */
export async function applyConnection(app: App, input: ConnectionInput): Promise<void> {
  const git = getGitPlugin(app);
  if (!git) throw new Error("The Git plugin is not available.");

  if (gitState(app) === "no-repo") await git.gitActions.createNewRepo();

  const current = await readConnection(app);
  if (current.state !== "connected" && current.state !== "no-remote") {
    throw new Error("The Git repository is not ready.");
  }

  if (normalizeRepoUrl(current.url) !== input.url) {
    await git.gitManager.setRemote(REMOTE_NAME, input.url);
  }
  if (current.state === "no-remote") {
    // Lets the first sync create the branch on GitHub without asking for its name.
    await git.gitManager.setConfig("push.default", "current");
    await git.gitManager.setConfig("push.autoSetupRemote", "true");
  }
  if (input.name !== current.name) await git.gitManager.setConfig("user.name", input.name);
  if (input.email !== current.email) await git.gitManager.setConfig("user.email", input.email);
}

export function runGitCommand(app: App, commandId: string): ConnectionState | null {
  const state = gitState(app);
  if (state === "git-disabled" || state === "git-off-here") return state;
  return internals(app).commands.executeCommandById(commandId) ? null : "not-ready";
}
