import{q as e}from"./base-B47FTTmd.js";import{i as t,n,r,t as i}from"./mdx-B4mN24d5.js";function a(e){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`},t(),e.components);return r(i,{children:[r(a.p,{children:[n(a.strong,{children:`@subf/ui`}),` is an open-source, unstyled component library for `,n(a.strong,{children:`SolidJS 2.0`}),` whose public API, component namespaces, ARIA contracts, keyboard interactions, and `,n(a.code,{children:`data-*`}),` state hooks mirror `,n(a.a,{href:`https://base-ui.com`,children:`Base UI`}),`.`]}),`
`,n(a.h2,{id:`features`,children:`Features`}),`
`,n(a.h3,{id:`headless`,children:`Headless`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` ships zero CSS and imposes no styling framework. Components expose semantic `,n(a.code,{children:`data-*`}),` attributes, CSS custom properties, and functional `,n(a.code,{children:`class`}),`/`,n(a.code,{children:`style`}),` callbacks so you can style them with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`]}),`
`,n(a.h3,{id:`accessible`,children:`Accessible`}),`
`,r(a.p,{children:[`Every component implements WAI-ARIA Authoring Practices Guide (APG) patterns, keyboard navigation, roving focus, focus containment, `,n(a.code,{children:`aria-hidden`}),` background isolation, and screen reader announcements.`]}),`
`,n(a.h3,{id:`composable`,children:`Composable`}),`
`,r(a.p,{children:[`Every visual part renders its native HTML element directly and accepts a `,n(a.code,{children:`render`}),` prop (HTML tag string or `,n(a.code,{children:`(props, state) => JSX.Element`}),`) to customize markup or compose with your own components without wrapper bloat.`]}),`
`,n(a.h2,{id:`architecture`,children:`Architecture`}),`
`,r(a.p,{children:[`Instead of porting React's internal rerender adapters (`,n(a.code,{children:`useSyncExternalStore`}),`, `,n(a.code,{children:`React.cloneElement`}),`, or dynamic prop-merging wrappers), `,n(a.code,{children:`@subf/ui`}),` is built directly on native SolidJS 2.0 JSX and fine-grained reactivity:`]}),`
`,r(a.table,{children:[`
`,r(a.thead,{children:[`
`,r(a.tr,{children:[`
`,r(a.th,{style:{"text-align":`left`},children:[`Base UI (`,n(a.code,{children:`@base-ui/react`}),`)`]}),`
`,r(a.th,{style:{"text-align":`left`},children:[n(a.code,{children:`@subf/ui`}),` (SolidJS 2.0)`]}),`
`,n(a.th,{style:{"text-align":`left`},children:`Why`}),`
`]}),`
`]}),`
`,r(a.tbody,{children:[`
`,r(a.tr,{children:[`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`Store`}),` + `,n(a.code,{children:`useStore`}),` + selectors`]}),`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`createSignal`}),`, `,n(a.code,{children:`createMemo`}),`, `,n(a.code,{children:`createContextProvider`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Fine-grained per-property tracking out of the box.`}),`
`]}),`
`,r(a.tr,{children:[`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`useRenderElement`}),` + `,n(a.code,{children:`cloneElement`})]}),`
`,r(a.td,{style:{"text-align":`left`},children:[`Direct JSX + `,n(a.code,{children:`render`}),` prop (`,n(a.code,{children:`tag`}),` string or `,n(a.code,{children:`(props, state) => JSX.Element`}),`)`]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Avoids eager DOM node cloning; zero wrapper overhead on default tags.`}),`
`]}),`
`,r(a.tr,{children:[`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`mergeProps`}),` / `,n(a.code,{children:`mergeClass`}),` / `,n(a.code,{children:`composeRefs`})]}),`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`omit()`}),`, native `,n(a.code,{children:`ref={[props.ref, internalRef]}`}),`, native `,n(a.code,{children:`class`}),` (`,n(a.code,{children:`ClassValue`}),`), `,n(a.code,{children:`composeHandlers()`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:`Preserves per-property reactivity without proxy wrappers.`}),`
`]}),`
`,r(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`useControlled`})}),`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`createControllableValue`})}),`
`,r(a.td,{style:{"text-align":`left`},children:[`Supports cancelable `,n(a.code,{children:`eventDetails`}),` (`,n(a.code,{children:`details.isCanceled`}),`).`]}),`
`]}),`
`,r(a.tr,{children:[`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`useTransitionStatus`}),` + `,n(a.code,{children:`useAnimationsFinished`})]}),`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`createTransitionStatus`})}),`
`,r(a.td,{style:{"text-align":`left`},children:[`Emits `,n(a.code,{children:`data-open`}),`, `,n(a.code,{children:`data-closed`}),`, `,n(a.code,{children:`data-starting-style`}),`, `,n(a.code,{children:`data-ending-style`}),` and waits for Web Animations.`]}),`
`]}),`
`,r(a.tr,{children:[`
`,n(a.td,{style:{"text-align":`left`},children:n(a.code,{children:`@floating-ui/react-dom`})}),`
`,r(a.td,{style:{"text-align":`left`},children:[n(a.code,{children:`@floating-ui/dom`}),` + `,n(a.code,{children:`src/internals/overlay/*`})]}),`
`,r(a.td,{style:{"text-align":`left`},children:[`Shared positioning, LIFO stack, focus trap, scroll lock, and `,n(a.code,{children:`aria-hidden`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n(a.h2,{id:`browser-support`,children:`Browser support`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` targets modern evergreen browsers (Chrome, Edge, Firefox, Safari) with native support for CSS custom properties, Web Animations API, and ResizeObserver.`]}),`
`,n(a.h2,{id:`solid-js-versions`,children:`SolidJS versions`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` is built natively for `,n(a.strong,{children:`SolidJS 2.0`}),` (`,n(a.code,{children:`solid-js >= 2.0.0`}),`, `,n(a.code,{children:`@solidjs/web >= 2.0.0`}),`) and uses Solid 2's native `,n(a.code,{children:`createContextProvider`}),`, `,n(a.code,{children:`omit`}),`, `,n(a.code,{children:`ref`}),` array flattening, and `,n(a.code,{children:`ClassValue`}),` support.`]}),`
`,n(a.h2,{id:`bundler-support`,children:`Bundler support`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` publishes tree-shakeable ESM (`,n(a.code,{children:`.mjs`}),`), Solid JSX (`,n(a.code,{children:`.jsx`}),` via the `,n(a.code,{children:`"solid"`}),` export condition), and TypeScript declaration (`,n(a.code,{children:`.d.mts`}),`) bundles for both the root entry (`,n(a.code,{children:`@subf/ui`}),`) and every component subpath (`,n(a.code,{children:`@subf/ui/dialog`}),`, `,n(a.code,{children:`@subf/ui/select`}),`, etc.).`]}),`
`,n(a.h2,{id:`community`,children:`Community`}),`
`,r(a.p,{children:[`Have questions, feedback, or bug reports? Visit the `,n(a.a,{href:`/overview/community`,children:`Community`}),` page or open an issue on `,n(a.a,{href:`https://github.com/subframe7536/ui`,children:`GitHub`}),`.`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}var s=n=>{let r=t();return e(r.DocPage,{routePath:`/overview/about`,title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`,packagePath:``,baseUiHref:`https://base-ui.com/react/overview/about`,headings:[{depth:2,text:`Features`,slug:`features`},{depth:3,text:`Headless`,slug:`headless`},{depth:3,text:`Accessible`,slug:`accessible`},{depth:3,text:`Composable`,slug:`composable`},{depth:2,text:`Architecture`,slug:`architecture`},{depth:2,text:`Browser support`,slug:`browser-support`},{depth:2,text:`SolidJS versions`,slug:`solid-js-versions`},{depth:2,text:`Bundler support`,slug:`bundler-support`},{depth:2,text:`Community`,slug:`community`}],get children(){return e(o,n)}})},c={},l={title:`About`,description:`An open-source SolidJS 2.0 component library for building accessible user interfaces aligned with Base UI.`,section:`Overview`,baseUi:`https://base-ui.com/react/overview/about`};export{s as default,l as frontmatter,c as route};