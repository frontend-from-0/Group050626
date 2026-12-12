# Lesson 26 – Restaurant orders app, repetition of JS & DOM (instructor notes)

**Group050626 · Mon 14 Dec 2026, 18:30–20:30 CET (20:30 TR)**

Source: Group021125 Lesson 28 (Thu 4 Jun 2026, topic "JS & DOM repetition"). Starter = commit `e9ea2ce` (only `requirements.md`), completed = commit `2dee7e1`. Group300126 L28 is a Next.js lesson, so it is NOT the source.

## Files

| File | Starter (student PR) | Completed (this branch) |
|---|---|---|
| `requirements.md` | Feature list | unchanged |
| `index.html`, `styles.css` | Pre-built (in the original lesson they were written live) | unchanged |
| `app.js` | `ORDER_STATUSES`, `ORDERS`, DOM refs, submit listener, function stubs with TODOs | Full working app (see below) |

Open `index.html` in the browser (or Live Server).

## Suggested flow (about 2 h)

1. **Requirements (5 min)** – read `requirements.md`; tour the pre-built HTML and CSS and the DOM references in `app.js`.
2. **Create an order (25 min)** – `handleFormSubmit`: `preventDefault`, validation (trim, empty check), order object with `id: Date.now()` and status `Received`, push to `ORDERS`.
3. **Render (30 min)** – `displayOrder`: `createElement`, `classList.add`, `textContent`, `setAttribute('id', ...)`, `appendChild`.
4. **Break (10 min)**
5. **Update status (30 min)** – `handleOrderStatusChange` with `switch`, immutable update using `map` and spread, `updateOrderDetails` to refresh the DOM.
6. **Stats (10 min)** – `updateStats` with `filter` and `length`.
7. **Optional / homework** – delete button, filter by status, `localStorage`.

## Differences from the lesson-28 code

The completed `app.js` is the historical code with these small fixes:
- **Bug:** in `handleOrderStatusChange` the `map` returned `currentOrder` for non-matching orders, so a second order overwrote all others. Now returns `order`.
- Stats were left as a "// Update total numbers" comment; added `updateStats()` (called after create and status change).
- Added the validation that was a TODO, `form.reset()` after submit, and removed debugging `console.log`s (one logged the string `'newOrder'`).

## Gotchas

- `status` span uses the order id as DOM id (works because ids are unique `Date.now()` values; mention that ids must not start with digits for CSS selectors, but `getElementById` is fine).
- Rapid double clicks on 'Create order' within the same millisecond are unlikely but would produce duplicate ids.
- Not done in the original lesson: delete, filter, `localStorage`, and a button to disable once served (the 'Update status' button on a served order just logs a warning).

## Homework

No exercises repo: the historical lesson had none. Homework = delete button, status filter, `localStorage` persistence (the optional items in `requirements.md`).
