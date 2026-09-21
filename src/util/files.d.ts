interface PackageJson {
	name: string;
	version: string;
	description?: string;
	type?: string;
	license?: string;
	scripts?: Record<string, string>;
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
	peerDependencies?: Record<string, string>;
	devEngines?: Record<string, unknown>;
	bin?: string | Record<string, string>;
	files?: string[];
	exports?: Record<string, string | Record<string, string>>;
}

/**
 * Reads the `package.json` file and return it's contents.
 *
 * @param packagePath - The absolute or relative path to the package.json file.
 */
export declare function readPackageJson(packagePath?: string): Promise<Partial<PackageJson>>;

/**
 * Merges the content from the existing `package.json` with the new content provided.
 *
 * @param newContent
 * @param packagePath - The absolute or relative path to the package.json file.
 */
export declare function updatePackageJson(newContent: Partial<PackageJson>, packagePath?: string): Promise<void>;

/**
 * Reads the "version" field from a package.json file and returns it prefixed with 'v'.
 *
 * @param packagePath - The absolute or relative path to the package.json file.
 */
export declare function getPackageVersion(packagePath?: string): Promise<string>;

/**
 * Writes the generated changelog content to a Markdown file in the specified directory.
 *
 * @param outputDir - The directory where the changelog file should be saved.
 * @param fileName - The name of the file (without extension).
 * @param changelog - The Markdown content of the changelog.
 */
export declare function writeChangelogFile(outputDir: string, fileName: string, changelog: string): Promise<string | undefined>;

/**
 * Writes a new `<item>` to the RSS file.
 *
 * @param rssFile - The RSS file to edit.
 * @param item - The new `<item>` string to add.
 */
export declare function wirteRssNewItem(rssFile: string, item: string): Promise<void>;

/**
 * Reads a template file from the templates directory.
 */
export declare function readTemplateFile(fileName: string): Promise<string>;

/**
 * Copies a template file to a destination path, optionally replacing placeholders with data.
 */
export declare function copyTemplateFile(fileName: string, destPath: string, data?: Record<string, string>): Promise<void>;

/**
 * Writes text content to a file, creating the directory if it doesn't exist.
 */
export declare function writeTextFile(destPath: string, contents: string): Promise<void>;

/**
 * Creates a directory recursively.
 */
export declare function createDir(destPath: string): Promise<void>;

/**
 * Copies a template directory to a destination path, optionally replacing placeholders with data for each file.
 */
export declare function copyTemplateDir(dirName: string, destPath: string, data?: Record<string, string>): Promise<void>;
