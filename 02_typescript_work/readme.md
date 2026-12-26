# How TypeScript Works

TypeScript source code does not run directly in the browser or in Node.js. The TypeScript compiler processes the source code and converts it into JavaScript.

```text
TypeScript file (.ts)
        |
        v
Lexer / Scanner
        |
        v
Parser
        |
        v
Binder
        |
        v
Checker
        |
        v
Emitter
        |
        v
JavaScript file (.js)
```

## 1. Lexer

The lexer, also called the scanner, reads the raw TypeScript source text character by character.

It converts the text into a sequence of tokens. Tokens are meaningful pieces of code, such as:

- Keywords: `const`, `let`, `function`, and `if`
- Identifiers: variable and function names
- Operators: `+`, `=`, and `===`
- Punctuation: `{`, `}`, `(`, `)`, and `;`
- Literals: `"Aman"`, `42`, and `true`

For example:

```ts
const age: number = 20;
```

is converted into tokens representing `const`, `age`, `:`, `number`, `=`, `20`, and `;`.

The lexer removes whitespace and comments while preserving the information needed for the parser to understand the code.

## 2. Parser

The parser reads the tokens produced by the lexer and organizes them according to the TypeScript/JavaScript grammar.

It creates an **Abstract Syntax Tree (AST)**. An AST is a structured tree that represents the code's syntax without keeping unnecessary details such as whitespace.

For example, `const age: number = 20;` is represented as a variable declaration containing:

- The declaration name: `age`
- The declared type: `number`
- The initial value: `20`

The parser checks that the code follows valid syntax rules. If it finds invalid syntax, it reports a parser error.

## 3. Binder

The binder processes the AST and creates relationships between declarations and uses of names.

Its main responsibilities include:

- Creating a symbol for each named declaration
- Creating a symbol table
- Connecting identifiers to their declarations
- Recording parent relationships between AST nodes
- Tracking control-flow information
- Understanding scope and where declarations are visible

For example, when a variable is declared and later used, the binder helps the compiler understand that both identifiers refer to the same variable.

```ts
const name = "Aman";

console.log(name);
```

The binder connects the use of `name` in `console.log(name)` to the declaration `const name = "Aman"`.

The symbol table and scope information allow the checker to apply rules such as block scoping and name resolution.

## 4. Checker

The checker performs semantic and type analysis.

It uses the AST, symbol table, declarations, and control-flow information to verify that the code is valid. It checks things such as:

- Function and variable types
- Assignability between types
- Missing or extra function arguments
- Invalid property access
- Incompatible operations
- Control-flow and definite assignment
- Type narrowing
- Generic type correctness
- Whether the code follows the compiler options

For example:

```ts
function greet(name: string): string {
  return "Hello " + name;
}

greet(42);
```

The checker reports an error because `42` is a number, while `greet` requires a `string`.

The checker also handles type narrowing. For example:

```ts
function printLength(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}
```

Inside the `if` branch, the checker knows that `value` is a `string`. Inside the `else` branch, it knows that `value` is a `number`.

The checker is an analysis process that can revisit and use information from the program multiple times when necessary. It is not accurate to describe this as simply two fixed passes. Its complexity depends on the construct, inferred types, control flow, and program size.

## 5. Emitter

The emitter generates the output files using the information gathered from the previous stages.

Its main task is to:

- Convert TypeScript syntax into JavaScript syntax
- Remove or transform TypeScript-only features
- Generate a JavaScript file
- Optionally generate declaration files
- Optionally generate source map files

For example:

```ts
const greet = (name: string): string => `Hello ${name}`;
```

may be emitted as JavaScript such as:

```js
const greet = (name) => `Hello ${name}`;
```

The exact JavaScript depends on the compiler target and configuration.

### `.js` file

The `.js` file is executable JavaScript that can run in a browser or Node.js.

### `.d.ts` file

A declaration file describes the public types of a package or module. It is usually generated when:

```json
{
  "declaration": true
}
```

is enabled in `tsconfig.json`.

Declaration files do not contain executable implementations. They provide type information to TypeScript consumers.

### `.map` file

A source map connects generated JavaScript code back to the original TypeScript source.

It is useful for debugging because browser developer tools can display the original `.ts` file even though the browser is executing `.js`.

Source maps are commonly enabled with:

```json
{
  "sourceMap": true
}
```

## Complete Example

```ts
// main.ts
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 20));
```

Compilation steps:

1. The lexer converts the source into tokens.
2. The parser creates an AST.
3. The binder creates symbols and scope information.
4. The checker verifies that `a` and `b` are numbers and that `add` returns a number.
5. The emitter removes the parameter and return type annotations and generates JavaScript.

Generated JavaScript:

```js
// main.js
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));
```

Node.js then executes `main.js`; Node.js does not execute `.ts` source directly.