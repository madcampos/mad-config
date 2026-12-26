#!/usr/bin/env node
// oxlint-disable no-console

/// <reference types="@types/node" />

import { parseArgs, styleText } from 'node:util';
import { cleanup, confirm, prompt, showHelp } from '../src/util/cli.js';
import { execDependency, initRepo, installDependencies } from '../src/util/dependencies.js';
import { copyTemplateDir, copyTemplateFile, readPackageJson, readTemplateFile, updatePackageJson, writeTextFile } from '../src/util/files.js';
import { initGit } from '../src/util/git.js';

/**
 * @typedef {object} PackageJsonTemplate
 * @property {Record<string, unknown>} devEngines
 * @property {object} templateScripts
 * @property {Record<string, string>} templateScripts.default
 * @property {Record<string, string>} templateScripts.certs
 * @property {Record<string, string>} templateScripts.wrangler
 * @property {Record<string, string>} templateScripts.vite
 * @property {Record<string, string>} templateScripts.vitest
 * @property {Record<string, string>} templateScripts.publish
 */

// #region Config
const config = /** @type {const} */ ({
	yes: {
		type: 'boolean',
		short: 'y',
		default: false,
		help: {
			message: 'Skip confirmation prompts'
		}
	},
	help: {
		type: 'boolean',
		short: 'h',
		default: false,
		help: {
			message: 'Display this help message.'
		}
	}
});
// #endregion

// #region Arg Validation
const { values: options } = parseArgs({ options: config });

if (options.help) {
	showHelp('init', 'Init a repository with default configuration.', config);
}
// #endregion

try {
	// #region Init
	console.log(styleText('cyan', 'Initializing project'));

	console.log(styleText('cyan', 'git Initializing git'));
	initGit();

	console.log(styleText('cyan', 'Running pnpm init'));
	initRepo();
	const packageJson = await readPackageJson();
	// #endregion

	// #region Files
	console.log(styleText('cyan', 'Creating base files'));
	await copyTemplateDir('base', './', { name: packageJson.name ?? '' });
	await copyTemplateFile('dprint-template.json', './dprint.json');

	const license = await prompt('What license would you like to add? [mit/lgpl/unlicensed]', options.yes);
	switch (license) {
		case 'mit':
			console.log(styleText('cyan', 'Saving licence file'));
			await copyTemplateFile('licenses/mit.txt', './LICENSE');
			await updatePackageJson({ license: 'MIT' });
			break;
		case 'lgpl':
			console.log(styleText('cyan', 'Saving licence file'));
			await copyTemplateFile('licenses/lgpl.txt', './LICENSE');
			await updatePackageJson({ license: 'LGPL-3' });
			break;
		default:
			await updatePackageJson({ license: 'UNLICENSED' });
	}
	// #endregion

	// #region Dependencies
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	const packageJsonTemplate = /** @type {PackageJsonTemplate} */ (JSON.parse(await readTemplateFile('package.json')));

	console.log(styleText('cyan', 'Installing dependencies'));
	installDependencies(true, 'dprint', 'typescript', 'oxlint', 'oxlint-tsgolint', '@mad-c/config');

	console.log(styleText('cyan', 'Updating package.json scripts'));
	packageJson.scripts = packageJsonTemplate.templateScripts.default;

	console.log(styleText('cyan', 'Updating package.json engines'));
	packageJson.devEngines = packageJsonTemplate.devEngines;

	await updatePackageJson({
		scripts: packageJson.scripts,
		devEngines: packageJson.devEngines
	});
	// #endregion

	// #region Certificates
	if (await confirm('Do you want to add certificates?', options.yes)) {
		console.log(styleText('cyan', 'Adding mkcert script'));

		console.log(styleText('cyan', 'Updating package.json scripts'));
		packageJson.scripts = {
			...packageJson.scripts,
			...packageJsonTemplate.templateScripts.certs
		};
		await updatePackageJson({ scripts: packageJson.scripts });

		console.log(styleText('cyan', 'Adding certs folder'));
		await writeTextFile('certs/.gitkeep', '');
	}
	// #endregion

	// #region Env vars
	if (await confirm('Do you want to add env vars?', options.yes)) {
		console.log(styleText('cyan', 'Installing varlock'));
		installDependencies(true, 'varlock');

		console.log(styleText('cyan', 'Copying env schema'));
		await copyTemplateFile('.env.schema', '.env.schema');
	}
	// #endregion

	// #region Wrangler
	if (await confirm('Do you want to add wrangler?', options.yes)) {
		console.log(styleText('cyan', 'Installing dependencies'));
		installDependencies(true, 'wrangler');

		const workerName = packageJson.name ?? await prompt('What is the worker name?', options.yes);
		const workerDomain = await prompt('What is the domain name?', options.yes);
		// oxlint-disable-next-line no-magic-numbers
		const workerPort = Math.min(9999, Math.max(Math.trunc(Math.random() * 10000), 1000)).toString(10);

		console.log(styleText('cyan', 'Creating server files'));
		await copyTemplateDir('wrangler', './', {
			name: workerName,
			domain: workerDomain,
			port: workerPort
		});

		console.log(styleText('cyan', 'Updating package.json scripts'));
		packageJson.scripts = {
			...packageJson.scripts,
			...packageJsonTemplate.templateScripts.wrangler
		};
		await updatePackageJson({ scripts: packageJson.scripts });
	}
	// #endregion

	// #region Publish script
	if (await confirm('Do you want to add publish scripts?', options.yes)) {
		await copyTemplateFile('build.ts', 'scripts/build.ts');
		await copyTemplateFile('build.ts', 'scripts/tsconfig.build.json');

		console.log(styleText('cyan', 'Updating package.json scripts'));
		packageJson.scripts = {
			...packageJson.scripts,
			...packageJsonTemplate.templateScripts.publish
		};
		await updatePackageJson({ scripts: packageJson.scripts });
	}
	// #endregion

	// #region Vite/Vitest
	if (await confirm('Do you want to add vite?', options.yes)) {
		console.log(styleText('cyan', 'Installing dependencies'));
		installDependencies(true, 'vite', '@types/node', 'open-props');

		// oxlint-disable-next-line no-magic-numbers
		const vitePort = Math.min(9999, Math.max(Math.trunc(Math.random() * 10000), 1000)).toString(10);

		console.log(styleText('cyan', 'Create app files'));
		await copyTemplateDir('webapp', './', {
			id: crypto.randomUUID(),
			name: packageJson.name ?? '',
			port: vitePort
		});

		console.log(styleText('cyan', 'Updating package.json scripts'));
		packageJson.scripts = {
			...packageJson.scripts,
			...packageJsonTemplate.templateScripts.vite
		};
		await updatePackageJson({ scripts: packageJson.scripts });
	}

	if (await confirm('Do you want to add vitest?', options.yes)) {
		console.log(styleText('cyan', 'Installing dependencies'));
		installDependencies(true, 'vitest', '@vitest/coverage-v8', '@vitest/browser-playwright');
		await copyTemplateFile('vitest.config.ts', './vitest.config.ts');

		console.log(styleText('cyan', 'Updating package.json scripts'));
		packageJson.scripts = {
			...packageJson.scripts,
			...packageJsonTemplate.templateScripts.vitest
		};
		await updatePackageJson({ scripts: packageJson.scripts });
		execDependency('playwright', 'install', 'chromium');
	}
	// #endregion

	console.log(styleText('cyan', 'Initialization complete!'));
} catch (error) {
	console.error('Error during initialization:', error);
} finally {
	cleanup();
}
