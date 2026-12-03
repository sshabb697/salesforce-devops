const lwcConfig = require('@salesforce/eslint-config-lwc/recommended');
const jestPlugin = require('eslint-plugin-jest');

module.exports = [
    ...lwcConfig,
    {
        files: ['**/__tests__/**/*.js'],
        plugins: { jest: jestPlugin },
        languageOptions: { globals: jestPlugin.environments.globals.globals }
    }
];
