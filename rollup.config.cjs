const path = require('node:path');
const resolve = require('@rollup/plugin-node-resolve').default;
const commonjs = require('@rollup/plugin-commonjs');
const json = require('@rollup/plugin-json');
const typescript = require('rollup-plugin-typescript2');
const dts = require('rollup-plugin-dts').default;
const { visualizer } = require('rollup-plugin-visualizer');

const ANALYZE = process.env.ANALYZE === 'true';

const external = (id) =>
  /^(react|react-native|react-native-web)$/.test(id) ||
  /^react-native-vector-icons(\/.*)?$/.test(id) ||
  /^@react-native-community\/(datetimepicker|slider)$/.test(id) ||
  /^@react-native-picker\/picker$/.test(id);

/** @type {import('rollup').RollupOptions[]} */
module.exports = [
	{
		input: 'src/index.ts',
		output: [
			{ file: 'dist/index.esm.js', format: 'esm' },
			{ file: 'dist/index.cjs.js', format: 'cjs', exports: 'named' }
		],
		external,
		plugins: [
			resolve({ extensions: ['.mjs', '.js', '.jsx', '.json', '.ts', '.tsx'] }),
			commonjs(),
			json(),
			typescript({
				tsconfig: path.resolve(__dirname, 'tsconfig.json'),
				useTsconfigDeclarationDir: true,
				clean: true
			}),
			ANALYZE &&
				visualizer({
					filename: 'dist/stats.html',
					template: 'treemap',
					gzipSize: true,
					brotliSize: true
				})
		].filter(Boolean)
	},
	{
		input: 'src/index.ts',
		output: [{ file: 'dist/index.d.ts', format: 'es' }],
		plugins: [dts()],
		external
	}
];


