// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

/**
 * Module boundaries (see docs/adr/0009-module-boundaries.md).
 *
 *   core      -> shared (models, utils)
 *   shared    -> shared
 *   shell     -> core, shared
 *   features  -> core, shared, own feature only
 *   components -> never services, store, resolvers, HttpClient or core
 *
 * Type-only imports from services and store are allowed in components (input types).
 * ESLint applies only the last matching config object for a rule, so every zone
 * lists its complete set of restrictions.
 */
const FEATURES = ['dashboard', 'account'];

const deepRelative = {
  group: ['../../*', '../../**'],
  message: 'Use a path alias (@core, @shared, @features) instead of deep relative imports.',
};
const noFeatures = {
  group: ['@features/*', '@features/**'],
  message: 'Features are only reachable through the router.',
};
const otherFeatures = (own) =>
  FEATURES.filter((feature) => feature !== own).map((feature) => ({
    group: [`@features/${feature}`, `@features/${feature}/**`],
    message: 'A feature must not import another feature. Move shared code to @shared.',
  }));
const presentational = [
  {
    group: ['**/services/**', '**/store/**', '**/resolvers/**', '@core/**'],
    allowTypeImports: true,
    message: 'Presentational components receive data through input() and emit output().',
  },
];
const noHttp = {
  name: '@angular/common/http',
  message: 'Only API services in data-access or core/http talk to HttpClient.',
};

const restrict = (patterns, paths = []) => [
  'error',
  { patterns: [deepRelative, ...patterns], paths },
];

module.exports = defineConfig([
  {
    ignores: ['dist/**', '.angular/**', 'coverage/**', 'node_modules/**'],
  },
  {
    files: ['mock-api/**/*.js', 'api/**/*.js'],
    extends: [eslint.configs.recommended],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        require: 'readonly',
        module: 'writable',
        process: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        structuredClone: 'readonly',
        __dirname: 'readonly',
      },
    },
  },
  {
    files: ['src/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      angular.configs.tsRecommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.app.json', './tsconfig.spec.json'],
        tsconfigRootDir: __dirname,
      },
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: ['app', 'ui'], style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: ['app', 'ui'], style: 'kebab-case' },
      ],
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        { accessibility: 'no-public', overrides: { constructors: 'off' } },
      ],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      // Angular's Validators.required and friends are static methods passed by reference.
      '@typescript-eslint/unbound-method': ['error', { ignoreStatic: true }],
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-restricted-imports': restrict([]),
    },
  },
  {
    files: ['src/**/*.spec.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/unbound-method': 'off',
    },
  },
  {
    files: ['src/app/core/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrict([
        noFeatures,
        { group: ['@shared/ui', '@shared/ui/**'], message: 'core holds no UI.' },
      ]),
    },
  },
  {
    files: ['src/app/shared/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': restrict(
        [
          noFeatures,
          { group: ['@core/*', '@core/**'], message: 'shared must not depend on core.' },
        ],
        [noHttp],
      ),
    },
  },
  {
    files: ['src/app/shell/**/*.ts'],
    rules: { '@typescript-eslint/no-restricted-imports': restrict([noFeatures], [noHttp]) },
  },
  ...FEATURES.flatMap((feature) => [
    {
      files: [`src/app/features/${feature}/**/*.ts`],
      rules: { '@typescript-eslint/no-restricted-imports': restrict(otherFeatures(feature)) },
    },
    {
      files: [`src/app/features/${feature}/components/**/*.ts`],
      rules: {
        '@typescript-eslint/no-restricted-imports': restrict(
          [...otherFeatures(feature), ...presentational],
          [noHttp],
        ),
      },
    },
    {
      files: [
        `src/app/features/${feature}/services/**/*.ts`,
        `src/app/features/${feature}/store/**/*.ts`,
        `src/app/features/${feature}/resolvers/**/*.ts`,
      ],
      rules: {
        '@typescript-eslint/no-restricted-imports': restrict([
          ...otherFeatures(feature),
          {
            group: ['**/components/**', '**/pages/**', '**/dialogs/**'],
            message: 'Data access must not depend on UI.',
          },
        ]),
      },
    },
  ]),
  {
    files: ['src/**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/prefer-control-flow': 'error',
      '@angular-eslint/template/prefer-self-closing-tags': 'error',
    },
  },
]);
