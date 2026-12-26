# ADR-003: Build the First Prototype in the Browser Only

- **Status:** Accepted
- **Date:** 2026-12-26
- **Decided by:** Sara Abu Arra

## Context
The course needs a working application that can be shown. There is little time.

## Decision
Build the first prototype with HTML, CSS and JavaScript only. Data stays in the browser. A user list replaces sign-in.

## Why
- It opens with a double click, with nothing to install.
- The rules are in one file and can be tested.

## Rejected options
- **Server and database now:** rejected for this version because setup takes more time.
- **Screens without working rules:** rejected because the rules could not be shown or tested.

## Consequences
- There is no real security: anyone can switch users or change browser data.
- Data is not shared between devices.
- The server design in ARCHITECTURE.md is still the plan for a real version.
