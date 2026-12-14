---
name: verify-webtuiastrotemplate
description: Verify WebTuiAstroTemplate quick start and feature links plus the interactive status example.
---

# WebTuiAstroTemplate verification

## Doctor

Run `nomad-heavy --status` and `test -x .omp/skills/verify-webtuiastrotemplate/drive && test ! -e verify-proof && test ! -e dist` in a fresh disposable checkout. Require an eligible node with Nix and Node 24. Use a separate checkout for each run. Repeat after errors.

## Launch

```bash
root=~/agent-work/"${TASK:?set TASK to the task name}"/verify/WebTuiAstroTemplate
mkdir -p "$root"
proof=$(mktemp -d "$root/start-features-status.XXXXXX")
nomad-heavy --mem 2G --checkout "$PWD" --fetch verify-proof -- nix shell nixpkgs#chromium -c .omp/skills/verify-webtuiastrotemplate/drive >"$proof/run.log" 2>&1
```

Look for `Loaded WebTUI Astro Template`. The helper installs Playwright Core in scratch and starts sandboxed headless Chromium with a fresh profile.

## Drive

Click **Start here**, **View features** and **Update status** in order. Playwright serves the built files at `http://127.0.0.1/` without opening a port. External page requests are blocked. Read `skill://verify-webtuiastrotemplate/features/README.md` for individual checks.

## Evidence

Require exit zero and `Verified WebTuiAstroTemplate` in the log. Check `Start here http://127.0.0.1/#quick-start` and `View features http://127.0.0.1/#features` there. Inspect the timestamp in `status.png` and `status.aria`.

## Cleanup

The helper closes Chromium and removes its temporary dependencies. Move even partial output with `mv verify-proof "$proof/"`. Check `test -s "$proof"/verify-proof/*.aria` and inspect each image there before discarding the checkout.
