/*global require, module, __dirname, process, console */
const path = require('path'),
	recursiveLs = require('fs-readdir-recursive'),
	entries = {},
	buildEntries = function (dir) {
		'use strict';
		recursiveLs(dir).forEach(function (f) {
			entries[f] = path.join(dir, f);
		});
	};

buildEntries(path.resolve(__dirname, 'src', 'main'));

module.exports = (env) => {
	const isEdge = env && env.target === 'edge';
	
	return {
		entry: entries,
		output: {
			path: path.resolve(__dirname, isEdge ? 'pack-edge' : 'pack'),
			filename: '[name]'
		},
		resolve: {
			alias: isEdge ? {
				'../lib/chrome-browser-interface': path.resolve(__dirname, 'src/lib/browser-interface')
			} : {}
		}
	};
};