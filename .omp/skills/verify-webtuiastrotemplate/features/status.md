# Interactive status

The sample updates its live status in place.

## Sub-features

- `status-button` triggers the client code.
- `status-time` shows when the action ran.

## How to get to it (user POV)

Choose **Update status** under **Interactive pattern**.

## Driving it with Playwright

Preconditions: Use the built page with JavaScript enabled.

- **Update.** Click `#status-button`. Check `#status-output` starts with `Template script wired at ` and shows a time.

## Gotchas

Time formatting follows browser locale. Do not compare to a fixed clock.
