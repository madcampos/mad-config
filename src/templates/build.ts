/// <reference types="@types/node" />

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

// Copy metadata files
const filesToCopy = ['README.md', 'LICENSE'];
for (const file of filesToCopy) {
	const srcPath = path.join(rootDir, file);
	if (fs.existsSync(srcPath)) {
		fs.copyFileSync(srcPath, path.join(distDir, file));
	}
}

// Rewrite package.json for dist
const pkgPath = path.join(rootDir, 'package.json');
if (fs.existsSync(pkgPath)) {
	const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

	// Remove extra properties
	delete pkg.scripts;
	delete pkg.devDependencies;
	delete pkg.devEngines;
	delete pkg.publishConfig;

	// Replace ./dist/ with ./ so all paths point to the root of the published package
	// oxlint-disable-next-line no-magic-numbers
	const distPkgContent = `${JSON.stringify(pkg, null, 2).replaceAll('./dist/', './')}\n`;

	// Write out the updated package.json to dist
	fs.writeFileSync(
		path.join(distDir, 'package.json'),
		distPkgContent,
		'utf8'
	);
}

console.log('Successfully prepared ./dist for publishing!');
