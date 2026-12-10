import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`},r(),i.components);return n(e,{children:[n(a.p,{children:[t(a.strong,{children:`@subf/ui`}),` is an open-source, unstyled component library for `,t(a.strong,{children:`SolidJS 2.0`}),` whose public API, component namespaces, ARIA contracts, keyboard interactions, and `,t(a.code,{children:`data-*`}),` state hooks mirror `,t(a.a,{href:`https://base-ui.com`,children:`Base UI`}),`.`]}),`
`,t(a.h2,{id:`features`,children:`Features`}),`
`,t(a.h3,{id:`headless`,children:`Headless`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` ships zero CSS and imposes no styling framework. Components expose semantic `,t(a.code,{children:`data-*`}),` attributes, CSS custom properties, and functional `,t(a.code,{children:`class`}),`/`,t(a.code,{children:`style`}),` callbacks so you can style them with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`]}),`
`,t(a.h3,{id:`accessible`,children:`Accessible`}),`
`,n(a.p,{children:[`Every component implements WAI-ARIA Authoring Practices Guide (APG) patterns, keyboard navigation, roving focus, focus containment, `,t(a.code,{children:`aria-hidden`}),` background isolation, and screen reader announcements.`]}),`
`,t(a.h3,{id:`composable`,children:`Composable`}),`
`,n(a.p,{children:[`Every visual part renders its native HTML element directly and accepts a `,t(a.code,{children:`render`}),` prop (`,t(a.code,{children:`(props, state) => JSX.Element`}),`) to customize markup or compose with your own components without wrapper bloat.`]}),`
`,t(a.h2,{id:`architecture`,children:`Architecture`}),`
`,n(a.p,{children:[`Instead of porting React's internal rerender adapters (`,t(a.code,{children:`useSyncExternalStore`}),`, `,t(a.code,{children:`React.cloneElement`}),`, or dynamic prop-merging wrappers), `,t(a.code,{children:`@subf/ui`}),` is built directly on native SolidJS 2.0 JSX and fine-grained reactivity:`]}),`
`,n(a.table,{children:[`
`,n(a.thead,{children:[`
`,n(a.tr,{children:[`
`,n(a.th,{style:{"text-align":`left`},children:[`Base UI (`,t(a.code,{children:`@base-ui/react`}),`)`]}),`
`,n(a.th,{style:{"text-align":`left`},children:[t(a.code,{children:`@subf/ui`}),` (SolidJS 2.0)`]}),`
`,t(a.th,{style:{"text-align":`left`},children:`Why`}),`
`]}),`
`]}),`
`,n(a.tbody,{children:[`
`,n(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`Store`}),` + `,t(a.code,{children:`useStore`}),` + selectors`]}),`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`createSignal`}),`, `,t(a.code,{children:`createMemo`}),`, `,t(a.code,{children:`createContextProvider`})]}),`
`,t(a.td,{style:{"text-align":`left`},children:`Fine-grained per-property tracking out of the box.`}),`
`]}),`
`,n(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`useRenderElement`}),` + `,t(a.code,{children:`cloneElement`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:[`Direct JSX + `,t(a.code,{children:`render`}),` prop (`,t(a.code,{children:`(props, state) => JSX.Element`}),`)`]}),`
`,t(a.td,{style:{"text-align":`left`},children:`Avoids eager DOM node cloning; zero wrapper overhead on default tags.`}),`
`]}),`
`,n(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`mergeProps`}),` / `,t(a.code,{children:`mergeClass`}),` / `,t(a.code,{children:`composeRefs`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`omit()`}),`, native `,t(a.code,{children:`ref={[props.ref, internalRef]}`}),`, native `,t(a.code,{children:`class`}),` (`,t(a.code,{children:`ClassValue`}),`), `,t(a.code,{children:`composeHandlers()`})]}),`
`,t(a.td,{style:{"text-align":`left`},children:`Preserves per-property reactivity without proxy wrappers.`}),`
`]}),`
`,n(a.tr,{children:[`
`,t(a.td,{style:{"text-align":`left`},children:t(a.code,{children:`useControlled`})}),`
`,t(a.td,{style:{"text-align":`left`},children:t(a.code,{children:`createControllableValue`})}),`
`,n(a.td,{style:{"text-align":`left`},children:[`Supports cancelable `,t(a.code,{children:`eventDetails`}),` (`,t(a.code,{children:`details.isCanceled`}),`).`]}),`
`]}),`
`,n(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`useTransitionStatus`}),` + `,t(a.code,{children:`useAnimationsFinished`})]}),`
`,t(a.td,{style:{"text-align":`left`},children:t(a.code,{children:`createTransitionStatus`})}),`
`,n(a.td,{style:{"text-align":`left`},children:[`Emits `,t(a.code,{children:`data-open`}),`, `,t(a.code,{children:`data-closed`}),`, `,t(a.code,{children:`data-starting-style`}),`, `,t(a.code,{children:`data-ending-style`}),` and waits for Web Animations.`]}),`
`]}),`
`,n(a.tr,{children:[`
`,t(a.td,{style:{"text-align":`left`},children:t(a.code,{children:`@floating-ui/react-dom`})}),`
`,n(a.td,{style:{"text-align":`left`},children:[t(a.code,{children:`@floating-ui/dom`}),` + `,t(a.code,{children:`src/internals/overlay/*`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:[`Shared positioning, LIFO stack, focus trap, scroll lock, and `,t(a.code,{children:`aria-hidden`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,t(a.h2,{id:`browser-support`,children:`Browser support`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` targets modern evergreen browsers (Chrome, Edge, Firefox, Safari) with native support for CSS custom properties, Web Animations API, and ResizeObserver.`]}),`
`,t(a.h2,{id:`solid-js-versions`,children:`SolidJS versions`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` is built natively for `,t(a.strong,{children:`SolidJS 2.0`}),` (`,t(a.code,{children:`solid-js >= 2.0.0`}),`, `,t(a.code,{children:`@solidjs/web >= 2.0.0`}),`) and uses Solid 2's native `,t(a.code,{children:`createContextProvider`}),`, `,t(a.code,{children:`omit`}),`, `,t(a.code,{children:`ref`}),` array flattening, and `,t(a.code,{children:`ClassValue`}),` support.`]}),`
`,t(a.h2,{id:`bundler-support`,children:`Bundler support`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` publishes tree-shakeable ESM (`,t(a.code,{children:`.mjs`}),`), Solid JSX (`,t(a.code,{children:`.jsx`}),` via the `,t(a.code,{children:`"solid"`}),` export condition), and TypeScript declaration (`,t(a.code,{children:`.d.mts`}),`) bundles for both the root entry (`,t(a.code,{children:`@subf/ui`}),`) and every component subpath (`,t(a.code,{children:`@subf/ui/dialog`}),`, `,t(a.code,{children:`@subf/ui/select`}),`, etc.).`]}),`
`,t(a.h2,{id:`community`,children:`Community`}),`
`,n(a.p,{children:[`Have questions, feedback, or bug reports? Visit the `,t(a.a,{href:`/overview/community`,children:`Community`}),` page or open an issue on `,t(a.a,{href:`https://github.com/subframe7536/ui`,children:`GitHub`}),`.`]})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}var o=e=>t(a,Object.assign({frontmatter:c,headings:l,routePath:`/overview/about`,path:`overview/about/index`},e)),s={info:{title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`},metadata:{title:`About — @subf/ui`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,meta:[{property:`og:title`,content:`About — @subf/ui`},{property:`og:description`,content:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`},{property:`og:url`,content:`https://ui.subf.dev/overview/about`},{name:`twitter:title`,content:`About — @subf/ui`},{name:`twitter:description`,content:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`},{name:`twitter:url`,content:`https://ui.subf.dev/overview/about`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/overview/about`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/overview/about.md`}]}},c={title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`,baseUi:`https://base-ui.com/react/overview/about`},l=[{depth:2,text:`Features`,slug:`features`},{depth:3,text:`Headless`,slug:`headless`},{depth:3,text:`Accessible`,slug:`accessible`},{depth:3,text:`Composable`,slug:`composable`},{depth:2,text:`Architecture`,slug:`architecture`},{depth:2,text:`Browser support`,slug:`browser-support`},{depth:2,text:`SolidJS versions`,slug:`solid-js-versions`},{depth:2,text:`Bundler support`,slug:`bundler-support`},{depth:2,text:`Community`,slug:`community`}];export{o as default,c as frontmatter,l as headings,s as route};