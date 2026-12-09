
## frontend final

Exit: 1

```text
   ▲ Next.js 15.5.19
   - Experiments (use with caution):
     · optimizePackageImports

   Creating an optimized production build ...
Failed to compile.

src/components/pages/portal-dashboard-page.tsx
An error occurred in `next/font`.

TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at Array.map (<anonymous>)
    at nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:61)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:155
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:138
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at Object.nextFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:23:31)
    at LOADER_EXECUTION (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/loader-runner/LoaderRunner.js:1:4134)
    at runSyncOrAsync (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/loader-runner/LoaderRunner.js:1:4145)

src/components/pages/portal-login-page.tsx
An error occurred in `next/font`.

TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)
    at async Promise.all (index 1)
    at async nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:33)
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)
    at async /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:87
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)

src/components/pages/portal-dashboard-page.tsx
An error occurred in `next/font`.

TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at Array.map (<anonymous>)
    at nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:61)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:155
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:138
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at Object.nextFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:23:31)
    at tryRunOrWebpackError (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:316119)
    at __webpack_require_module__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131532)
    at __nested_webpack_require_161494__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130967)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131824
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14444)
    at done (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14824)
    at Hook.eval [as callAsync] (eval at create (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:9224), <anonymous>:15:1)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130687
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14402)
    at timesSync (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:5027)
-- inner error --
TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at Array.map (<anonymous>)
    at nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:61)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:155
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:138
    at Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:26)
    at Object.nextFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:23:31)
    at Object.<anonymous> (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[2].use[1]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js??ruleSet[1].rules[14].oneOf[2].use[2]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/font/google/target.css?{"path":"src/components/pages/portal-dashboard-page.tsx","import":"Nunito","arguments":[{"subsets":["latin"],"weight":["400","500","600","700","800"],"display":"swap"}],"variableName":"nunito"}:1:7)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:962717
    at Hook.eval [as call] (eval at create (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:9002), <anonymous>:7:1)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131565
    at tryRunOrWebpackError (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:316073)
    at __webpack_require_module__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131532)
    at __nested_webpack_require_161494__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130967)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131824
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14444)
    at done (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14824)

Generated code for /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[2].use[1]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js??ruleSet[1].rules[14].oneOf[2].use[2]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/font/google/target.css?{"path":"src/components/pages/portal-dashboard-page.tsx","import":"Nunito","arguments":[{"subsets":["latin"],"weight":["400","500","600","700","800"],"display":"swap"}],"variableName":"nunito"}

src/components/pages/portal-login-page.tsx
An error occurred in `next/font`.

TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)
    at async Promise.all (index 1)
    at async nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:33)
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)
    at async /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:87
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)
    at tryRunOrWebpackError (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:316119)
    at __webpack_require_module__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131532)
    at __nested_webpack_require_161494__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130967)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131824
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14444)
    at done (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14824)
    at Hook.eval [as callAsync] (eval at create (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:9224), <anonymous>:15:1)
    at Hook.CALL_ASYNC_DELEGATE [as _callAsync] (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:6378)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130687
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14402)
-- inner error --
TypeError: Cannot read properties of null (reading '1')
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:122:78
    at process.processTicksAndRejections (node:internal/process/task_queues:95:5)
    at async Promise.all (index 1)
    at async nextFontGoogleFontLoader (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/@next/font/dist/google/loader.js:104:33)
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)
    at async /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:84:87
    at async Span.traceAsyncFn (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/trace/trace.js:157:20)
    at Object.<anonymous> (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[2].use[1]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js??ruleSet[1].rules[14].oneOf[2].use[2]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/font/google/target.css?{"path":"src/components/pages/portal-login-page.tsx","import":"Nunito","arguments":[{"subsets":["latin"],"weight":["400","500","600","700","800"],"display":"swap"}],"variableName":"nunito"}:1:7)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:962717
    at Hook.eval [as call] (eval at create (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:9002), <anonymous>:7:1)
    at Hook.CALL_DELEGATE [as _call] (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:14:6272)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131565
    at tryRunOrWebpackError (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:316073)
    at __webpack_require_module__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131532)
    at __nested_webpack_require_161494__ (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:130967)
    at /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/webpack/bundle5.js:29:131824
    at symbolIterator (/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/compiled/neo-async/async.js:1:14444)

Generated code for /root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[2].use[1]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js??ruleSet[1].rules[14].oneOf[2].use[2]!/root/conectar-audit-work/20261208/node_modules/.pnpm/next@15.5.19_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/next/font/google/target.css?{"path":"src/components/pages/portal-login-page.tsx","import":"Nunito","arguments":[{"subsets":["latin"],"weight":["400","500","600","700","800"],"display":"swap"}],"variableName":"nunito"}


> Build failed because of webpack errors

```
