# Type Annotations, Type Inference, Unions, and `any`

This lesson demonstrates how TypeScript gets types from annotations or infers them from values, how to allow more than one type with a union, and why `any` should generally be avoided.

## Type Annotations

A **type annotation** explicitly tells TypeScript which type a variable, parameter, or return value should have. Add the type after a colon (`:`).

```ts
let chaiFlavor: string;
chaiFlavor = "masala"; // valid

let chaiOrder: number = 2;
let chaiReady: boolean = true;
```

Once a variable has an annotation, TypeScript checks later assignments against it:

```ts
let customerName: string;
customerName = "Aman"; // valid
// customerName = 42;  // error: number is not assignable to string
```

Annotations are used during development and type checking. They do not add runtime type checks to the generated JavaScript.

## Type Inference

**Type inference** is when TypeScript determines a type from the code without an explicit annotation.

```ts
let quantity = 10;       // inferred as number
let flavor = "ginger";   // inferred as string
let isAvailable = true;  // inferred as boolean
```

TypeScript checks that later assignments match the inferred type:

```ts
let count = 3;
count = 4;       // valid
// count = "4";  // error: string is not assignable to number
```

Inference also works for arrays:

```ts
let orders = [10, 20, 30]; // inferred as number[]
orders.push(40);           // valid
// orders.push("50");      // error
```

Use annotations when the type cannot be inferred usefully, when a variable needs a wider type than its initial value, or when an explicit type improves clarity. Otherwise, inference usually keeps code concise without losing type safety.

## Union Types

A **union type** allows a value to be one of several specified types. Use the pipe character (`|`) between alternatives.

```ts
let subscription: number | string;

subscription = 10;     // valid
subscription = "1M";   // valid
// subscription = true; // error: boolean is not part of this union
```

The variable can hold either type, but TypeScript only allows operations that are safe for the value's current type. Narrow the type first when an operation is specific to one alternative:

```ts
function formatSubscription(value: number | string): string {
  if (typeof value === "number") {
    return `${value} months`;
  }

  return value.toUpperCase();
}
```

Within the first branch, TypeScript knows `value` is a number; after that branch, it knows `value` is a string.

### String Literal Unions

A union can restrict a variable to a specific set of values:

```ts
let apiRequestStatus: "success" | "failure" | "pending";

apiRequestStatus = "success"; // valid
apiRequestStatus = "pending"; // valid
// apiRequestStatus = "error"; // error: "error" is not an allowed value
```

Literal unions are useful for statuses, modes, and other values with a known set of possibilities. They prevent accidental or misspelled values.

## Values That May Be Missing

Some operations do not always produce a value. For example, searching an array may not find a match. Represent that possibility in the type:

```ts
const orders: number[] = [10, 20, 30, 40, 50];
let currentOrder: number | undefined;

for (const order of orders) {
  if (order === 30) {
    currentOrder = order;
    break;
  }
}

console.log(currentOrder);
```

`number | undefined` means the variable may contain a number or may have no value. Code should check for `undefined` before using it as a number:

```ts
if (currentOrder !== undefined) {
  console.log(currentOrder.toFixed(2));
}
```

This is especially important with strict TypeScript settings, which help expose possibly missing values.

## Why to Avoid `any`

`any` disables type checking for a value. It allows arbitrary assignments and operations, so mistakes can pass compilation and fail later.

```ts
let value: any = "hello";
value = 42;          // allowed
value.toUpperCase(); // also allowed by TypeScript; fails at runtime for a number
```

Avoid `any` when possible. Prefer:

- A specific type, if the possible values are known.
- A union, if there are a few known alternatives.
- `unknown`, if the value is not known yet; check or narrow it before using it.

```ts
function logInput(input: unknown): void {
  if (typeof input === "string") {
    console.log(input.toUpperCase());
  } else {
    console.log(input);
  }
}
```

Unlike `any`, `unknown` does not allow type-specific operations until the value has been checked.

## Files in This Lesson

- [src/index.ts](./src/index.ts) introduces type inference and annotations.
- [src/union_and_any.ts](./src/union_and_any.ts) demonstrates unions, literal unions, an optional search result, and the reminder to avoid `any`.

## Key Takeaways

1. Use `name: Type` to explicitly annotate a variable, parameter, or return value.
2. TypeScript often infers types from initial values and expressions.
3. Use `A | B` when a value may be one of several types.
4. Use literal unions to restrict a value to known choices.
5. Account for `undefined` when a value may be missing.
6. Avoid `any`; prefer a precise type, a union, or `unknown` with type checks.
