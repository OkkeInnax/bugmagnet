# Bug Magnet for Microsoft Edge

This is the Microsoft Edge version of Bug Magnet, a context menu extension for exploratory testing.

## Building for Edge

1. Install dependencies:
   ```
   npm install
   ```

2. Build the Edge extension:
   ```
   npm run prepack-edge
   npm run pack-edge
   ```

3. The built extension will be in the `pack-edge` folder.

## Installing in Microsoft Edge

### Method 1: Developer Mode (Recommended for testing)

1. Open Microsoft Edge
2. Navigate to `edge://extensions/`
3. Enable "Developer mode" in the left sidebar
4. Click "Load unpacked"
5. Select the `pack-edge` folder from this project
6. The extension should now be loaded and ready to use

### Method 2: Package as .crx (Advanced)

If you want to create a packaged extension file:

1. In Edge extensions page (`edge://extensions/`)
2. Click "Pack extension"
3. Select the `pack-edge` folder as the extension root directory
4. Optionally provide a private key file for consistent extension ID
5. Click "Pack Extension" to create a .crx file

## Usage

Once installed:
1. Right-click on any input field, textarea, or form element on any webpage
2. Look for "Bug Magnet" in the context menu
3. Select from various test data categories like:
   - Names (first names, last names, full names)
   - Email addresses (valid, invalid, edge cases)
   - Addresses (various formats and countries)
   - Phone numbers (different formats)
   - Dates and times
   - Numbers (positive, negative, decimals, edge cases)
   - Text strings (long, short, special characters)
   - And many more...

## Differences from Chrome Version

This Edge version is functionally identical to the Chrome version. Both browsers support the same WebExtensions API, so the extension works seamlessly across both platforms.

## Troubleshooting

- **Extension not appearing in context menu**: Make sure you're right-clicking on an input field or textarea
- **Menu items not working**: Check that the extension has proper permissions in `edge://extensions/`
- **Build errors**: Ensure you have Node.js installed and have run `npm install`

## Development

The extension uses the same source code as the Chrome version but with Edge-specific build configuration. The main differences are in the build process and manifest file.