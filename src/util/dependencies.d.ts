/**
 * Installs dependencies using `pnpm`.
 */
export declare function installDependencies(isDev?: boolean, ...dependencies: string[]): void;

/**
 * Init a repository using `pnpm`.
 */
export declare function initRepo(): void;

/**
 * Updates dependencies using `pnpm`.
 */
export declare function updateDependencies(): void;

/**
 * Execute a dependency using `pnpm exec`.
 */
export declare function execDependency(dependency: string, ...params: string[]): string;
