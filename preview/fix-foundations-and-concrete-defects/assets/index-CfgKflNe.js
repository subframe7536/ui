import{c as e,o as t,s as n,t as r}from"./mdx-components-CnhmAPZ9.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`},r(),i.components);return e(t,{children:[e(a.p,{children:[n(a.strong,{children:`@subf/ui`}),` is an open-source, unstyled component library for `,n(a.strong,{children:`SolidJS 2.0`}),` whose public API, component namespaces, ARIA contracts, keyboard interactions, and `,n(a.code,{children:`data-*`}),` state hooks mirror `,n(a.a,{href:`https://base-ui.com`,children:`Base UI`}),`.`]}),`
`,n(a.h2,{id:`features`,children:`Features`}),`
`,n(a.h3,{id:`headless`,children:`Headless`}),`
`,e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` ships zero CSS and imposes no styling framework. Components expose semantic `,n(a.code,{children:`data-*`}),` attributes, CSS custom properties, and functional `,n(a.code,{children:`class`}),`/`,n(a.code,{children:`style`}),` callbacks so you can style them with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`]}),`
`,n(a.h3,{id:`accessible`,children:`Accessible`}),`
`,e(a.p,{children:[`Every component implements WAI-ARIA Authoring Practices Guide (APG) patterns, keyboard navigation, roving focus, focus containment, `,n(a.code,{children:`aria-hidden`}),` background isolation, and screen reader announcements.`]}),`
`,n(a.h3,{id:`composable`,children:`Composable`}),`
`,e(a.p,{children:[`Every visual part renders its native HTML element directly and accepts a `,n(a.code,{children:`render`}),` prop (`,n(a.code,{children:`(props, state) => JSX.Element`}),`) to customize markup or compose with your own components without wrapper bloat.`]}),`
`,n(a.h2,{id:`architecture`,children:`Architecture`}),`
`,e(a.p,{children:[`Instead of porting React's internal rerender adapters (`,n(a.code,{children:`useSyncExternalStore`}),`, `,n(a.code,{children:`React.cloneElement`}),`, or dynamic prop-merging wrappers), `,n(a.code,{children:`@subf/ui`}),` is built directly on native SolidJS 2.0 JSX and fine-grained reactivity:`]}),`
`,e(a.table,{children:[`
`,e(a.thead,{children:[`
`,e(a.tr,{children:[`
`,e(a.th,{style:{"text-align":`left`},children:[`Base UI (`,n(a.code,{children:`@base-ui/react`}),`)`]}),`
`,e(a.th,{style:{"text-align":`left`},children:[n(a.code,{children:`@subf/ui`}),` (SolidJS 2.0)`]}),`
`,n(a.th,{style:{"text-align":`left`},children:`Why`}),`
`]}),`
`]}),`
`,e(a.tbody,{children:[`
`,e(a.tr,{children:[`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`Store`}),` + `,n(a.code,{children:`useStore`}),` + selectors`]}),`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`createSignal`}),`, `,n(a.code,{children:`createMemo`}),`, `,n(a.code,{children:`createContextProvider`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Fine-grained per-property tracking out of the box.`}),`
`]}),`
`,e(a.tr,{children:[`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`useRenderElement`}),` + `,n(a.code,{children:`cloneElement`})]}),`
`,e(a.td,{style:{"text-align":`left`},children:[`Direct JSX + `,n(a.code,{children:`render`}),` prop (`,n(a.code,{children:`(props, state) => JSX.Element`}),`)`]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Avoids eager DOM node cloning; zero wrapper overhead on default tags.`}),`
`]}),`
`,e(a.tr,{children:[`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`mergeProps`}),` / `,n(a.code,{children:`mergeClass`}),` / `,n(a.code,{children:`composeRefs`})]}),`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`omit()`}),`, native `,n(a.code,{children:`ref={[props.ref, internalRef]}`}),`, native `,n(a.code,{children:`class`}),` (`,n(a.code,{children:`ClassValue`}),`), `,n(a.code,{children:`composeHandlers()`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Preserves per-property reactivity without proxy wrappers.`}),`
`]}),`
`,e(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`useControlled`})}),`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`createControllableValue`})}),`
`,e(a.td,{style:{"text-align":`left`},children:[`Supports cancelable `,n(a.code,{children:`eventDetails`}),` (`,n(a.code,{children:`details.isCanceled`}),`).`]}),`
`]}),`
`,e(a.tr,{children:[`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`useTransitionStatus`}),` + `,n(a.code,{children:`useAnimationsFinished`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`createTransitionStatus`})}),`
`,e(a.td,{style:{"text-align":`left`},children:[`Emits `,n(a.code,{children:`data-open`}),`, `,n(a.code,{children:`data-closed`}),`, `,n(a.code,{children:`data-starting-style`}),`, `,n(a.code,{children:`data-ending-style`}),` and waits for Web Animations.`]}),`
`]}),`
`,e(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`@floating-ui/react-dom`})}),`
`,e(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`@floating-ui/dom`}),` + `,n(a.code,{children:`src/internals/overlay/*`})]}),`
`,e(a.td,{style:{"text-align":`left`},children:[`Shared positioning, LIFO stack, focus trap, scroll lock, and `,n(a.code,{children:`aria-hidden`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n(a.h2,{id:`browser-support`,children:`Browser support`}),`
`,e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` targets modern evergreen browsers (Chrome, Edge, Firefox, Safari) with native support for CSS custom properties, Web Animations API, and ResizeObserver.`]}),`
`,n(a.h2,{id:`solid-js-versions`,children:`SolidJS versions`}),`
`,e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` is built natively for `,n(a.strong,{children:`SolidJS 2.0`}),` (`,n(a.code,{children:`solid-js >= 2.0.0`}),`, `,n(a.code,{children:`@solidjs/web >= 2.0.0`}),`) and uses Solid 2's native `,n(a.code,{children:`createContextProvider`}),`, `,n(a.code,{children:`omit`}),`, `,n(a.code,{children:`ref`}),` array flattening, and `,n(a.code,{children:`ClassValue`}),` support.`]}),`
`,n(a.h2,{id:`bundler-support`,children:`Bundler support`}),`
`,e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` publishes tree-shakeable ESM (`,n(a.code,{children:`.mjs`}),`), Solid JSX (`,n(a.code,{children:`.jsx`}),` via the `,n(a.code,{children:`"solid"`}),` export condition), and TypeScript declaration (`,n(a.code,{children:`.d.mts`}),`) bundles for both the root entry (`,n(a.code,{children:`@subf/ui`}),`) and every component subpath (`,n(a.code,{children:`@subf/ui/dialog`}),`, `,n(a.code,{children:`@subf/ui/select`}),`, etc.).`]}),`
`,n(a.h2,{id:`community`,children:`Community`}),`
`,e(a.p,{children:[`Have questions, feedback, or bug reports? Visit the `,n(a.a,{href:`/overview/community`,children:`Community`}),` page or open an issue on `,n(a.a,{href:`https://github.com/subframe7536/ui`,children:`GitHub`}),`.`]})]})}function a(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(i,e)})):i(e)}var o=e=>n(a,Object.assign({frontmatter:c,headings:l,routePath:`/overview/about`,path:`overview/about/index`},e)),s={info:{title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`},metadata:{title:`About — @subf/ui`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,meta:[{property:`og:title`,content:`About — @subf/ui`},{property:`og:description`,content:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`},{property:`og:url`,content:`https://ui.subf.dev/overview/about`},{name:`twitter:title`,content:`About — @subf/ui`},{name:`twitter:description`,content:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`},{name:`twitter:url`,content:`https://ui.subf.dev/overview/about`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/overview/about`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/overview/about.md`}]}},c={title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`,baseUi:`https://base-ui.com/react/overview/about`},l=[{depth:2,text:`Features`,slug:`features`},{depth:3,text:`Headless`,slug:`headless`},{depth:3,text:`Accessible`,slug:`accessible`},{depth:3,text:`Composable`,slug:`composable`},{depth:2,text:`Architecture`,slug:`architecture`},{depth:2,text:`Browser support`,slug:`browser-support`},{depth:2,text:`SolidJS versions`,slug:`solid-js-versions`},{depth:2,text:`Bundler support`,slug:`bundler-support`},{depth:2,text:`Community`,slug:`community`}];export{o as default,c as frontmatter,l as headings,s as route};