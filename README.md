# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
Employee Management System – Day 11 Git & GitHub Workflow

Overview

This document summarizes the Git and GitHub activities completed during Day 11 as part of the Employee Management System project.
Date: 27-07-2026 Project: Employee Management System

Tasks Completed


Verified Git installation
Configured Git username and email
Cloned the Employee Management System repository
Created thefeature/day11-git-workflowbranch
Understood Local, Staging, and Remote repositories
Practiced common Git commands
Created and switched between branches
Simulated a team workflow
Practiced merge conflict resolution
Pushed the feature branch to GitHub
Prepared Git workflow documentation


Git Commands Executed

1. Verify Git Installation

git --version
git config --global user.name
git config --global user.email
git config --global --list



2. Clone Repository

git clone <repository-url>
cd employee-management-system
code .



3. Create Day 11 Feature Branch

git checkout main
git pull origin main
git checkout -b feature/day11-git-workflow
git branch
git push -u origin feature/day11-git-workflow



4. Check Repository Status

git status



5. Stage Files

Stage all files:
git add .

Stage a specific file:
git add <filepath>



6. Commit Changes

git commit -m "feat: complete Day 11 Git workflow tasks"



7. View Branches

git branch
git branch -a



8. Switch Branches

git checkout main
git checkout feature/day11-git-workflow
git checkout -b feature/day11-practice



9. View Remote Repository

git remote -v



10. Pull Latest Changes

git pull origin main



11. Push Changes

First push:
git push -u origin feature/day11-git-workflow

Subsequent pushes:
git push



12. Merge Branches

git merge feature/header-update
git merge feature/sidebar-update



13. Resolve Merge Conflicts

git add .
git commit -m "fix: resolve merge conflict"
git push



14. View Commit History

git log --oneline



Git Workflow

Working Directory
        │
        ▼
git add
        │
        ▼
Staging Area
        │
        ▼
git commit
        │
        ▼
Local Repository
        │
        ▼
git push
        │
        ▼
Remote Repository (GitHub)



Branches Used


main
feature/day11-git-workflow
feature/day11-practice
feature/header-update
feature/sidebar-update


Learning Outcomes


Understood Git version control.
Learned Local, Staging, and Remote repositories.
Practiced creating and managing branches.
Used Git commands for tracking changes.
Committed and pushed code to GitHub.
Simulated a team workflow.
Learned how merge conflicts occur and how to resolve them.
Verified commit history and remote repository updates.
