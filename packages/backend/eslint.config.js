import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'
import prettier from 'eslint-config-prettier'
import stylistic from '@stylistic/eslint-plugin'

export default tseslint.config([
    globalIgnores(['dist']),
    {
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            'no-console': 'error',
            'no-unused-vars': 'error',
            '@stylistic/semi': 'error',
        },
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            prettier,
        ],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.node,
        },
    },
])
