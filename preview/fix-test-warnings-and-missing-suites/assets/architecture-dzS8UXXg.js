import{G as e}from"./base-C_MIYqqC.js";import{i as t,n,r,t as i}from"./mdx-B8nuD7DK.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`},t(),e.components);return r(i,{children:[n(a.h2,{id:`base-ui-to-solid-js-2-0-mapping`,children:`Base UI to SolidJS 2.0 mapping`}),`
`,r(a.p,{children:[`Base UI's React implementation carries internal abstractions designed specifically around React's component rerender model. Because SolidJS 2.0 components execute once and compile JSX expressions into fine-grained DOM bindings, `,n(a.code,{children:`@subf/ui`}),` replaces those adapters with native Solid primitives:`]}),`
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
`,n(a.h2,{id:`export-parity`,children:`Export parity`}),`
`,r(a.p,{children:[`Each component directory mirrors `,n(a.code,{children:`mui/base-ui/packages/react/src/<component>/`}),`:`]}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.code,{children:`index.parts.ts`}),` re-exports short part names (`,n(a.code,{children:`Root`}),`, `,n(a.code,{children:`Trigger`}),`, `,n(a.code,{children:`Popup`}),`, …).`]}),`
`,r(a.li,{children:[n(a.code,{children:`index.ts`}),` exports the compound namespace (`,n(a.code,{children:`export * as Dialog from './index.parts'`}),`), type re-exports for every part, and `,n(a.code,{children:`*DataAttributes`}),` / `,n(a.code,{children:`*CssVariables`}),` constants.`]}),`
`,r(a.li,{children:[n(a.code,{children:`src/internals/`}),` is never exported from the root package entry.`]}),`
`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}var s=n=>{let r=t();return e(r.DocPage,{routePath:`/overview/architecture`,title:`Architecture`,description:`How Base UI concepts map to native SolidJS 2.0 primitives inside @subf/ui.`,section:`Overview`,packagePath:``,baseUiHref:``,headings:[{depth:2,text:`Base UI to SolidJS 2.0 mapping`,slug:`base-ui-to-solid-js-2-0-mapping`},{depth:2,text:`Export parity`,slug:`export-parity`}],get children(){return e(o,n)}})},c={},l={title:`Architecture`,description:`How Base UI concepts map to native SolidJS 2.0 primitives inside @subf/ui.`,section:`Overview`};export{s as default,l as frontmatter,c as route};