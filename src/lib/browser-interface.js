// Browser compatibility layer for Chrome and Edge
// Edge supports the same chrome.* APIs, but this provides a unified interface

module.exports = function BrowserInterface() {
	'use strict';
	
	// Edge also exposes the chrome global, so we use it
	const browserAPI = (typeof chrome !== 'undefined') ? chrome : browser;
	
	return {
		contextMenus: browserAPI.contextMenus,
		storage: browserAPI.storage,
		runtime: browserAPI.runtime,
		scripting: browserAPI.scripting,
		tabs: browserAPI.tabs,
		
		// Helper to check if we're running in Edge
		isEdge: function () {
			return navigator.userAgent.includes('Edg/');
		},
		
		// Helper to check if we're running in Chrome
		isChrome: function () {
			return navigator.userAgent.includes('Chrome/') && !navigator.userAgent.includes('Edg/');
		}
	};
};