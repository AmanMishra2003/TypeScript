# Introduction to TypeScript

TypeScript is JavaScript with static type checking. It helps us describe the expected shape and type of data, detect mistakes early, and make code easier to understand and maintain.

## Why JavaScript needs TypeScript

JavaScript is dynamically typed, so type-related problems may only appear while the program is running.

For example:

```js
function greet(name) {
  return "Hello " + name;
}

greet(42); // "Hello 42" instead of a human name
```

JavaScript allows this code to run, even though passing a number may not be the intended behavior.

JavaScript mainly has three challenges as projects grow:

1. **Dynamic typing** - A value can change type unexpectedly.
2. **Loose documentation** - Types are not clearly described in the source code.
3. **Developer tooling** - Editors cannot provide complete suggestions and warnings.

## What TypeScript adds

- **Type checking** - Finds type-related mistakes before runtime.
- **Code consistency** - Makes team code easier to read and follow.
- **Better tooling** - Provides autocomplete, refactoring support, and inline documentation.
- **Safer maintenance** - Makes the impact of changing code easier to understand.

TypeScript is not a new runtime language. It is a superset of JavaScript:

```text
TypeScript source code
        |
        |  TypeScript compiler
        v
JavaScript code
        |
        |  Node.js or browser
        v
Program runs
```

The TypeScript compiler checks the code and converts it into JavaScript. Browsers and Node.js execute the generated JavaScript.

## TypeScript example

```ts
function greet(name: string): string {
  return "Hello " + name;
}

console.log(greet("Aman"));
console.log(greet(42)); // Type error: argument 42 is not a string
```

- `name: string` means that `name` must be a string.
- `: string` after the parameter list means that the function returns a string.
- `greet(42)` is caught by the TypeScript compiler even though JavaScript itself can perform string concatenation.

## Example file

The [main.ts](./main.ts) file demonstrates a typed function. If you compile it with the TypeScript compiler, the call with `42` will produce a type error.

```bash
tsc main.ts
```

After a successful compile, JavaScript is generated. To run the JavaScript with Node.js:

```bash
node main.js
```