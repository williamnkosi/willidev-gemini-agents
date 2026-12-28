/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Circular dependencies are forbidden across files and workspace packages.',
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: 'no-packages-to-apps',
      severity: 'error',
      comment: 'Shared packages must not depend on applications.',
      from: {
        path: '^packages/',
      },
      to: {
        path: '^apps/',
      },
    },
    {
      name: 'no-app-to-app',
      severity: 'error',
      comment: 'Applications must not import directly from sibling applications.',
      from: {
        path: '^apps/([^/]+)/',
      },
      to: {
        path: '^apps/',
        pathNot: '^apps/$1/',
      },
    },
    {
      name: 'no-backend-core-to-adapters',
      severity: 'error',
      comment: 'Backend src/core/ must stay decoupled from src/adapters/.',
      from: {
        path: '(^|/)src/core/',
      },
      to: {
        path: '(^|/)src/adapters/',
      },
    },
    {
      name: 'no-backend-core-to-frameworks',
      severity: 'error',
      comment: 'Backend src/core/ must not import HTTP, ORM/DB, or UI frameworks.',
      from: {
        path: '(^|/)src/core/',
      },
      to: {
        path: 'node_modules/(fastify|@fastify|express|hono|koa|@nestjs|prisma|@prisma|drizzle-orm|pg|mongoose|react|react-native|expo)',
      },
    },
    {
      name: 'no-shared-to-features',
      severity: 'error',
      comment: 'src/shared/ must not depend on feature modules.',
      from: {
        path: '(^|/)src/shared/',
      },
      to: {
        path: '(^|/)src/features/',
      },
    },
    {
      name: 'no-cross-feature-deep-imports-monorepo',
      severity: 'error',
      comment: 'Features inside apps/* may only import other features via their public index barrel.',
      from: {
        path: '^apps/([^/]+)/src/features/([^/]+)/',
      },
      to: {
        path: '^apps/$1/src/features/([^/]+)/.+',
        pathNot: [
          '^apps/$1/src/features/$2/',
          '^apps/$1/src/features/[^/]+/index\\.(ts|tsx|js|jsx)$',
        ],
      },
    },
    {
      name: 'no-cross-feature-deep-imports-single-app',
      severity: 'error',
      comment: 'Features in single-app repos may only import other features via their public index barrel.',
      from: {
        path: '^src/features/([^/]+)/',
      },
      to: {
        path: '^src/features/([^/]+)/.+',
        pathNot: [
          '^src/features/$1/',
          '^src/features/[^/]+/index\\.(ts|tsx|js|jsx)$',
        ],
      },
    },
  ],
  options: {
    doNotFollow: {
      path: ['node_modules'],
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: 'tsconfig.base.json',
    },
    combinedDependencies: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      mainFields: ['module', 'main', 'types', 'typings'],
    },
  },
};
