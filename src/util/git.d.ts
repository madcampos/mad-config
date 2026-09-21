import type { Commit } from './changelog.ts';

/**
 * Resolves the starting Git reference for the changelog.
 * Defaults to the latest tag, or the first commit if no tags exist.
 *
 * @param latestVersion - The latest version.
 * @param originalFromRef - An optional explicit reference to start from.
 */
export declare function getFromRef(latestVersion?: string, originalFromRef?: string): string;

/**
 * Retrieves a list of commits between two Git references.
 *
 * @param fromRef - The starting reference (exclusive).
 * @param  toRef - The ending reference (inclusive).
 *
 * @returns An array of commit objects.
 */
export declare function getCommits(fromRef: string | undefined, toRef: string): Commit[];

/**
 * Retrieves the base URL of the `origin` remote, removing `.git` suffixes.
 */
export declare function getBaseUrl(): string;

/**
 * Retrieves the most recent commit date. As an ISO timestamp.
 *
 * @param toRef - The git ref to use.
 */
export declare function getLastCommitDate(toRef: string): string;

/**
 * Commit the changelog file.
 *
 * @param destFile - The path to the changelog file.
 * @param commitMessage - The commit message to use.
 * @param rssFile - The path to the changelog file, if any.
 */
export declare function commitChangelog(destFile: string, commitMessage: string, rssFile?: string): void;

/**
 * Creates a new annotated git tag.
 *
 * @param versionName - The version for the new tag.
 */
export declare function createGitTag(versionName: string): void;

/**
 * Push the most recent git changes, including tags.
 */
export declare function pushChanges(): void;

interface CreateReleaseOptions {
	/** The version name to use for the release. */
	versionName: string;
	/** The file path to a markdown file containing the release notes. */
	notesFile: string;
}

/**
 * Create a new GitHub release using the `gh` command line tool.
 */
export declare function createRelease({ versionName, notesFile }: CreateReleaseOptions): void;

/**
 * Init a git repository.
 */
export declare function initGit(): void;
