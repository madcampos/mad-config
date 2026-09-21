/**
 * Shared utilities for managining template file, initializing a repository, and creating changelogs.
 *
 * @module main
 */

export {
	changelogFromCommits,
	rssChangelogFromCommits
} from './util/changelog.js';

export {
	copyTemplateFile,
	createDir,
	getPackageVersion,
	readPackageJson,
	readTemplateFile,
	updatePackageJson,
	wirteRssNewItem,
	writeChangelogFile,
	writeTextFile
} from './util/files.js';

export {
	commitChangelog,
	createGitTag,
	createRelease,
	getBaseUrl,
	getCommits,
	getFromRef,
	getLastCommitDate,
	initGit,
	pushChanges
} from './util/git.js';

export {
	execDependency,
	initRepo,
	installDependencies,
	updateDependencies
} from './util/dependencies.js';

export {
	cleanup,
	confirm,
	prompt,
	showHelp
} from './util/cli.js';
