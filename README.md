# Description

This is a repository with a minimal reproducible example of a problem that I face running tests for some routing logic using React, ReactRouter, and Vitest.


## Problem

See `src/index.test.tsx`.

The test component (`TestComponent`) attempts to access the `location` object from React Router through the `useLocation` hook.

`TestComponent` is wrapped in `MemoryRouter` for rendering. Yet, during rendering an error occurs about the missing react router context as if `MemoryRouter` were not there:


```
FAIL  src/index.test.tsx > My problem > renders without error
Error: useLocation() may be used only in the context of a <Router> component.
 ❯ invariant node_modules/react-router/dist/development/chunk-NISHYRIK.mjs:188:11
 ❯ useLocation node_modules/react-router/dist/development/chunk-NISHYRIK.mjs:4988:3
 ❯ TestComponent src/index.test.tsx:19:20
     17| 
     18| const TestComponent = () => {
     19|   const location = useLocation();
       |                    ^
     20| 
     21|   return <div>Hello from test</div>
 ❯ Object.react_stack_bottom_frame node_modules/react-dom/cjs/react-dom-client.development.js:25904:20
 ❯ renderWithHooks node_modules/react-dom/cjs/react-dom-client.development.js:7662:22
 ❯ updateFunctionComponent node_modules/react-dom/cjs/react-dom-client.development.js:10166:19
 ❯ beginWork node_modules/react-dom/cjs/react-dom-client.development.js:11778:18
 ❯ runWithFiberInDEV node_modules/react-dom/cjs/react-dom-client.development.js:874:13
 ❯ performUnitOfWork node_modules/react-dom/cjs/react-dom-client.development.js:17641:22
 ❯ workLoopSync node_modules/react-dom/cjs/react-dom-client.development.js:17469:41

```