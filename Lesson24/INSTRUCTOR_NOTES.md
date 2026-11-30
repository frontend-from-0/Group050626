# Lesson 24 – Functional programming methods (instructor notes)

**Group050626 · Mon 30 Nov 2026, 18:30–20:30 CET (20:30 TR)**

Source: Group300126 Lesson26 (Tue 25 Aug 2026, same topic). Starter = commit `562fa67`, completed = commit `7925f1f`.

## Files

| File | Starter (student PR) | Completed (this branch) |
|---|---|---|
| `functionalProgramming.md` | Theory handout: 10 FP concepts (first-class functions, pure functions, immutability, higher-order functions, map/filter/reduce, recursion, closures, immutable structures, composition, currying) | `operation = multiply` (output 6), `// [2,4,6...]` comment, `addSeven`, `emailSender` currying example (pseudocode: `A`, `B`, `sendEmail` are not defined) |
| `map.js` | 10 exercises, no solutions | Ex. 1 (uppercase words, shows original is untouched) and Ex. 3 (`products.map(p => p.name)`) solved |
| `filter.js` | 10 exercises, no solutions | Ex. 1 (odd numbers), Ex. 3 (books with price >= 10), Ex. 5 (sentences with fewer than 10 words, `split(' ')`), Ex. 9 (students with passing grade via `includes`) solved |
| `reduce.js` | Callback signature docs + 5 exercises (Ex. 3 and 5 are 'explain the code') | Ex. 1 solved (sum) |
| `sort.js` | 5 exercises | Ex. 1 (numbers changed to `[33, 1, 4, 110, ...]` to show default string sort vs `(a, b) => a - b`, copy via spread), Ex. 2 (`[...fruits].sort()`) solved |

Run any file with `node <file>.js`.

## Suggested flow (about 2 h)

1. **Intro and FP concepts (20 min)** – walk through `functionalProgramming.md`: first-class functions (`operation = multiply`), pure functions, immutability (spread instead of `push`), higher-order functions. Do not spend long on recursion and Immutable.js; mention them only.
2. **map (25 min)** – read the intro in `map.js`; Ex. 1: show that `map` returns a new array and the original stays unchanged (log both). Ex. 3: extracting a property from objects. Let students do 2 and 4 on their own, then compare.
3. **filter (30 min)** – Ex. 1: callback returns true/false. Ex. 3: filter on object property. Ex. 5: a multi-line callback with a `const` and `return`, and the verbose `if/else return true/false` version versus returning the condition directly. Ex. 9: use an array of allowed grades + `includes`.
4. **reduce (25 min)** – read the signature comment at the top of `reduce.js`; Ex. 1 sum (explain `acc` and `val` step by step, and what happens without an initial value). Ex. 2 (max with `-Infinity`), then 'explain the code' Ex. 3 (counting occurrences) and Ex. 5 as a group discussion.
5. **sort (10 min)** – default sort is lexicographic (`110` before `5`), so a compare function `(a, b) => a - b` is needed. `sort` mutates the original, so copy first with `[...numbers]`. Strings: plain `.sort()`.
6. **Currying and composition wrap-up (10 min)** – `add(5)(3)`, `emailSender(provider)(email)` as a practical example; chaining `.filter().map().reduce()`.

## Gotchas

- The completed `functionalProgramming.md` `emailSender` snippet is pseudocode (`A`, `B`, `sendEmail`, `email` are undefined) – say so, or wrap it in `console.log` stubs.
- In `filter.js` Ex. 1 the comment says 'filter out the even numbers' but the in-class solution keeps the odd numbers. Clarify, or edit the comment to match.
- Historical `sort.js` Ex. 1 comment originally said 'filter out the even numbers' (copy-paste); it was corrected in the completed version, and the expected-output comment still shows the old numbers (the array was changed to include 33 and 110).
- `sort()` without a compare function on numbers; `sort()` mutates in place; `map` without `return` in a block-bodied arrow gives an array of `undefined`; `reduce` without an initial value on an empty array throws.
- Quote style: starter `sort.js` strings were converted to single quotes; the `["apple", ...]` comments are left as in the original.

## Homework

No separate exercises-repo starter is needed. In Group300126 the homework was to finish the exercises in `map.js`, `filter.js`, `reduce.js` and `sort.js`; students submitted their own copies to `300126-exercises/Lesson26/<name>/`.
