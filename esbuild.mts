import { cpSync, mkdirSync, renameSync, readFileSync } from 'node:fs';
import { join, basename } from 'node:path';

import { rimraf } from 'rimraf';
import { context } from 'esbuild';

import { TsconfigPathsPlugin } from '@esbuild-plugins/tsconfig-paths';
import packageJson from './package.json' with { type: 'json' };

rimraf.sync(['app']);

const isDev = process.env.NODE_ENV === 'development';
const nonExternal: string[] = [

];

const external = Object.keys({
    ...packageJson.devDependencies
}).filter(pkg => !nonExternal.includes(pkg));

// Electron
mkdirSync('app');
const electronCtx = await context({
    entryPoints: [
        'src/main/index.ts',
        'src/preload/**/*'
    ],
    entryNames: '[dir]/[name]',
    outdir: 'app',

    plugins: [TsconfigPathsPlugin({})],
    loader: { '.tsx': 'tsx' },
    external,

    platform: 'node',
    format: 'cjs',
    target: 'node22',

    bundle: true,
    sourcemap: false,
    minify: !isDev,
    treeShaking: true,

    tsconfigRaw: {
        compilerOptions: {
            experimentalDecorators: true,
            emitDecoratorMetadata: true,
            useDefineForClassFields: false
        }
    }
});

// Web
mkdirSync(join('app', 'dist'))
cpSync(join('src', 'web', 'index.html'), join('app', 'dist', 'index.html'));
const webContext = await context({
    entryPoints: { 'index': 'src/web/index.tsx' },
    outdir: 'app/dist',

    plugins: [TsconfigPathsPlugin({})],
    loader: {
        '.html': 'text',
        '.tsx': 'tsx'
    },
    external: [],
    inject: ['src/web/react.ts'],

    platform: 'browser',
    format: 'cjs',
    target: 'node22',

    bundle: true,
    sourcemap: false,
    minify: !isDev,
    treeShaking: true,

    alias: {
        'react': 'preact/compat',
        'react-dom': 'preact/compat',
        'react/jsx-runtime': 'preact/jsx-runtime'
    }
});

if (process.env.NODE_ENV === 'development') {
    await Promise.all([
        electronCtx.watch(),
        webContext.watch()
    ]);

    console.log('Watching for changes...');
}