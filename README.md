# Project Name

## Tech Stack

- **React 18** — UI library
- **TypeScript** — static typing
- **Vite** — build tool
- **React Router v7** — routing
- **Redux Toolkit + React Redux** — global state management
- **React Hook Form + Zod** — form handling and validation
- **TanStack Table** — headless table management
- **Tailwind CSS** — utility-first styling
- **Radix UI** — accessible UI primitives
- **shadcn/ui** — component library built on Radix UI
- **Lucide React** — icon set
- **Sonner** — toast notifications
- **next-themes** — theme management
- **js-cookie** — cookie utilities
- **ESLint + Prettier** — linting and code formatting
- **Husky + lint-staged** — pre-commit hooks
- **Commitlint** — commit message validation

---

## Architecture

The project follows **Feature-Sliced Design (FSD v2.1)** methodology.

```
src/
├── app/                    # App initialization
│   ├── router/             # Routing configuration
│   └── store/              # Redux store setup
│
├── pages/                  # Application pages
│   └── [page-name]/
│       ├── api/            # Page-level API requests
│       ├── models/         # Data models, state slices
│       └── ui/             # Page UI components
│
├── shared/                 # Reusable code with no business logic
│   ├── api/                # Base API setup (fetch instance, interceptors, etc.)
│   ├── constants/          # Global constants
│   ├── hooks/              # Shared hooks
│   ├── lib/                # Utilities and helper functions
│   ├── models/             # Shared types and interfaces
│   ├── styles/             # Global styles
│   ├── types/              # TypeScript types
│   └── ui/                 # UI kit (buttons, inputs, modals, etc.)
│
├── components.json         # shadcn/ui configuration
├── commitlint.config.*     # Commit rules
├── eslint.config.*         # Linter rules
├── prettier.config.*       # Formatting rules
├── tailwind.config.*       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vite.config.*           # Vite configuration
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Code Style

The project enforces automated code quality checks:

- **ESLint** — static code analysis with import sorting (`eslint-plugin-simple-import-sort`)
- **Prettier** — automatic code formatting with Tailwind class sorting
- **Husky + lint-staged** — runs linter and formatter on staged files before each commit
- **Commitlint** — commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) spec

```bash
# Run linter
npm run lint
```