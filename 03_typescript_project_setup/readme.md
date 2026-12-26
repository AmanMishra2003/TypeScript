# TypeScript Project Setup

This folder is a small Node.js-oriented TypeScript project. TypeScript source code is stored in `src`, and the compiler generates JavaScript and supporting output files in `dist`.

```text
03_typescript_project_setup/
|-- src/
|   `-- index.ts
|-- dist/
|   |-- index.js
|   |-- index.d.ts
|   |-- index.js.map
|   `-- index.d.ts.map
|-- node_modules/
|-- package.json
|-- package-lock.json
`-- tsconfig.json
```

## Purpose of Each File

### `src/index.ts`

This is the handwritten TypeScript source file.

```ts
function greet(name: string): string {
  return `Hello, ${name}!`;
}

const userName: string = "Alice";
console.log(greet(userName));
```

- `name: string` requires `name` to be a string.
- `: string` means `greet` returns a string.
- `userName` is explicitly declared as a string.
- `console.log()` prints the greeting.

### `dist/index.js`

This is the generated JavaScript file. It is produced by the TypeScript compiler and executed by Node.js.

```js
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

function greet(name) {
  return `Hello, ${name}!`;
}

const userName = "Alice";
console.log(greet(userName));
```

The CommonJS `exports` and `"use strict"` output is related to the project's Node-style module configuration.

### `dist/index.d.ts`

This is the generated declaration file. It describes the public API and type information of the compiled module for TypeScript consumers.

### `dist/index.js.map`

This JavaScript source map maps generated JavaScript code back to `src/index.ts`. It is useful when debugging the generated code.

### `dist/index.d.ts.map`

This declaration source map connects the generated declaration file back to the original source file.

## `package.json`

The project uses npm and declares TypeScript as a development dependency.

```json
{
  "devDependencies": {
    "typescript": "^7.1.2"
  }
}
```

A development dependency is needed while developing and compiling the project, but not necessarily as application runtime code.

### npm Scripts

```json
{
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node dist/index.js",
    "dev": "npx tsc"
  }
}
```

- `npm run dev` runs the local TypeScript compiler.
- `npm start` runs the already compiled JavaScript output with Node.js.
- `npm test` is currently a placeholder and does not run real tests.

Although the script name is `dev`, it only performs one-time compilation. It does not watch for file changes or automatically recompile.

## `tsconfig.json`

`tsconfig.json` configures the behavior of the TypeScript compiler.

### File Layout

```json
{
  "rootDir": "./src",
  "outDir": "./dist"
}
```

- `rootDir` says that source files belong under `src`.
- `outDir` says that compiled files should be written under `dist`.
- `src/index.ts` is therefore compiled to `dist/index.js`.

### Module and Target

```json
{
  "module": "nodenext",
  "target": "esnext"
}
```

- `module: "nodenext"` selects modern Node.js module resolution and emit behavior.
- `target: "esnext"` allows TypeScript to emit modern JavaScript syntax.

The exact runtime support needed for `esnext` JavaScript depends on the Node.js version and environment.

### Output Options

```json
{
  "sourceMap": true,
  "declaration": true,
  "declarationMap": true
}
```

- `sourceMap` creates `.js.map` files.
- `declaration` creates `.d.ts` files.
- `declarationMap` creates `.d.ts.map` files.

### Strict Checking

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true
}
```

- `strict` enables a group of strict type-checking rules.
- `noUncheckedIndexedAccess` makes indexed values potentially include `undefined`.
- `exactOptionalPropertyTypes` prevents an optional property from being assigned values that are only allowed because the property is missing.

### Additional Options

```json
{
  "verbatimModuleSyntax": true,
  "isolatedModules": true,
  "noUncheckedSideEffectImports": true,
  "moduleDetection": "force",
  "skipLibCheck": true
}
```

- `verbatimModuleSyntax` preserves the module syntax written in source code.
- `isolatedModules` requires each file to be compilable independently.
- `noUncheckedSideEffectImports` checks imports whose main purpose is to execute code.
- `moduleDetection: "force"` treats files as modules even without imports or exports.
- `skipLibCheck` skips detailed type checking of declaration files.

## Development Workflow

### Initialize a New Node.js Project

Create the npm project configuration:

```bash
npm init
```

This command asks questions and creates `package.json`. For a faster setup with default values:

```bash
npm init -y
```

### Initialize TypeScript

Create the TypeScript configuration file:

```bash
npx tsc --init
```

This creates `tsconfig.json` with default compiler options. You can then update it for the source and output folders:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

### Install TypeScript Locally

Add TypeScript as a development dependency:

```bash
npm install --save-dev typescript
```

This installs the compiler inside `node_modules` and updates `package.json` and `package-lock.json`.

You can check the installed TypeScript version with:

```bash
npx tsc --version
```

### Install Dependencies

Install dependencies:

```bash
npm install
```

Compile the TypeScript source:

```bash
npm run dev
```

Run the generated JavaScript:

```bash
npm start
```

The complete workflow is:

```text
src/index.ts
     |
     | npm run dev -> npx tsc
     v
TypeScript checker and emitter
     |
     v
dist/index.js
dist/index.d.ts
dist/index.js.map
dist/index.d.ts.map
     |
     | npm start -> node dist/index.js
     v
Program runs
```

Expected output:

```text
Hello, Alice!
```

## Important Concepts

### Source versus output

- Edit files under `src`.
- Use `dist` as compiler output.
- Usually do not manually edit generated files in `dist`.

### Build before run

After changing `src/index.ts`, compile again before running `npm start`.

```bash
npm run dev
npm start
```

### Why this setup is useful

- Source code remains type-safe.
- Generated JavaScript is kept separately in `dist`.
- Source maps help with debugging.
- Declaration and declaration maps help describe the project types.
- Strict compiler options catch more mistakes before runtime.
# TypeScript
