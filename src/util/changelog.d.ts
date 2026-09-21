/**
 * Represents a simplified Git commit.
 */
export interface Commit {
	/** The short or long commit hash. */
	hash: string;
	/** The full commit message. */
	message: string;
}

interface ChangelogFromCommitsOptions {
	/** The list of commits to include in the changelog. */
	commits: Commit[];
	/** The date string to display in the changelog frontmatter. */
	date: string;
	/** The name of the version being released. */
	versionName: string;
	/** The base repository URL for links. */
	baseUrl: string;
	/** The starting reference (tag or hash). */
	fromRef: string;
	/** The ending reference (tag or hash). */
	toRef: string;
	/** Custom headers for commit types. */
	sectionHeaders?: Record<string, string>;
	/** The group name for miscellaneous commits. */
	miscSectionHeader?: string;
	/** The group name for breaking changes. */
	breakingSectionHeader?: string;
}

/**
 * Generates a Markdown changelog string from a list of commits.
 */
export declare function changelogFromCommits(
	{ commits, date, versionName, baseUrl, fromRef, toRef, sectionHeaders, miscSectionHeader, breakingSectionHeader }: ChangelogFromCommitsOptions
): string;

interface RSSChangelogFromCommitsOptions {
	/** The list of commits to include in the changelog. */
	commits: Commit[];
	/** The date string to display in the changelog frontmatter. */
	date: string;
	/** The name of the version being released. */
	versionName: string;
	/** The base repository URL for links. */
	baseUrl: string;
	/** The starting reference (tag or hash). */
	fromRef: string;
	/** The ending reference (tag or hash). */
	toRef: string;
	/** Custom headers for commit types. */
	sectionHeaders?: Record<string, string>;
	/** The group name for miscellaneous commits. */
	miscSectionHeader?: string;
	/** The group name for breaking changes. */
	breakingSectionHeader?: string;
}

/**
 * Generates an RSS `<item>` containing the changelog string from a list of commits.
 */
export declare function rssChangelogFromCommits(
	{ commits, date, versionName, baseUrl, fromRef, toRef, sectionHeaders, miscSectionHeader, breakingSectionHeader }: RSSChangelogFromCommitsOptions
): string;
