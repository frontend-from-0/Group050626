# Lesson 25 – ES6 and beyond JS syntax (instructor notes)

**Group050626 · Mon 7 Dec 2026, 18:30–20:30 CET (20:30 TR)**

Source: Group300126 Lesson27 (Tue 1 Sep 2026, same topic "ES6 and beyond JS syntax"). Starter = commit `4483108`, completed = commit `bcf0e66`. Lesson numbers are offset by 2 between the cohorts (050626 L24 ← 300126 L26, so L25 ← L27).

## Files

| File | Starter (student PR) | Completed (this branch) |
|---|---|---|
| `Destructuring.md` | Handout: array/object destructuring, skipping, rest, defaults, renaming, nested, function params | `[x = 10, y = 20] = [5, undefined]`, 'without destructuring' lines commented out, step-by-step nested alternative (`contact` → `email`, `phone`, `address`), spread-update example `{ ...exampleObject, city: 'New value' }` in an HTML comment |
| `Default_Parameters.md` | Handout | `greet` example rewritten as an arrow function |
| `Optional_Chaining.md`, `Nullish_Coalescing_Operator.md` | Handouts | unchanged |
| `script.js` | 13 exercises, no solutions | All 13 solved (see below) |

Run with `node Lesson25/script.js`.

## Suggested flow (about 2 h)

1. **Warm-up (5 min)** – what "ES6+" means; we already use `let`/`const`, arrow functions, template literals, spread.
2. **Destructuring (45 min)** – walk `Destructuring.md`: arrays (order matters, skipping with commas, rest last, defaults), objects (order does not matter, renaming `name: fullName`, defaults, nested, rest). Show the nested pattern and the step-by-step alternative side by side. Then `script.js` Ex. 1–5 (students try each for 2–3 min first).
3. **Default parameters + arrow functions (20 min)** – `Default_Parameters.md`, then Ex. 6–7: `sayHello(name = 'Guest', greeting = 'Hello')`; demo skipping an argument with `undefined` (`sayHello(undefined, 'Hi')`, `calculateTotal(10, undefined, 5)`).
4. **Break (10 min)**
5. **Optional chaining (20 min)** – `Optional_Chaining.md`; Ex. 8 (comment out `profile` to show `undefined` instead of a crash), Ex. 10 (`getName?.()`).
6. **Nullish coalescing (15 min)** – `Nullish_Coalescing_Operator.md`; Ex. 9, 11, 12, 13. Key moment: Ex. 12 – `||` vs `??` with `0`.
7. **Wrap-up (5 min)** – spread-to-update objects (preview for React state), homework.

## Gotchas

- **Name clashes in one file:** Ex. 2 and Ex. 5 both destructure `name`/`age` as top-level `const`s, which throws "Identifier has already been declared". In class Ex. 2 was commented out; alternatively rename (`const { name: name2 } = ...`) or wrap each exercise in a block `{ }`.
- Ex. 12: the starter comment `// No users` is stale – with `??` the output is `0` (that is the point of the exercise).
- Ex. 9 completed version adds `address: { country: null }` to show `??` treats `null` like `undefined`.
- Default parameters apply only for `undefined`, **not** `null` (`sayHello(null)` prints `null`) – contrast with `??`.
- `Destructuring.md` completed has a typo ("descructuring") inside the HTML comment; harmless.
- Optional chaining is for reading only – `obj?.a = 1` is a syntax error.

## Homework

No exercises-repo starter: Group300126 had no Lesson27 folder in `300126-exercises`. Homework = finish any unsolved exercises in `script.js` (if students want feedback, they can submit their copy to `050626-exercises/Lesson25/<name>/`).
