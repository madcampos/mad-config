import type { ParseArgsOptionDescriptor } from 'node:util';

/**
 * Documentation metadata for a configuration option.
 */
interface ConfigHelp {
	/** A description of what the option does. */
	message: string;
	/** A human-readable default value description. */
	default?: string;
	/** The placeholder for the expected value type to display on help messages. */
	value?: string;
}

/**
 * A configuration option descriptor extending the standard Node.js parseArgs options.
 */
type Config = ParseArgsOptionDescriptor & {
	help: ConfigHelp,
	required?: boolean
};

/**
 * Prompts the user with a yes/no question.
 */
export declare function confirm(question: string, force?: boolean): Promise<boolean>;

/**
 * Prompts the user for a text input.
 */
export declare function prompt(question: string, force?: boolean): Promise<string>;

/**
 * Cleanup for readline, must be called in the end.
 */
export declare function cleanup(): void;

export declare function showHelp(command: string, description: string, options: Readonly<Record<string, Config>>): void;
