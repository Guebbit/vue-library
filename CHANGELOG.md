# Changelog

## 2.0.0-beta.1

A new library under a new name, `@guebbit/vue-ui`. It is no update of `@guebbit/vue-library` 1.x: no component, prop or class name was carried over, so there is no way to migrate but to use the new components.

- Every component of css-ui 2 as a typed Vue 3.5 component, with its script and its states.
- It imports no css: the app loads css-ui and its own colours.
- It renders on the server, and finds vue-router by itself where the app has it.
