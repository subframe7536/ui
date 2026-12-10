import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` is written in strict TypeScript and exports full `,t(a.code,{children:`.d.mts`}),` declarations for every root and subpath entry.`]}),`
`,t(a.h2,{id:`namespaces`,children:`Namespaces`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` uses namespaces to organize types (mirroring Base UI 1:1). Every component part exposes two core interfaces:`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`Props`}),` (such as `,t(a.code,{children:`Tooltip.Root.Props`}),`)`]}),`
`,n(a.li,{children:[t(a.code,{children:`State`}),` (such as `,t(a.code,{children:`Tooltip.Root.State`}),`)`]}),`
`]}),`
`,t(a.h3,{id:`props`,children:`Props`}),`
`,n(a.p,{children:[`When creating wrapper components, use the `,t(a.code,{children:`Props`}),` type to accept all underlying props for the part:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MyTooltip</span><span class="__shiki_1mh1ba">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tooltip</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1mh1ba">) </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Tooltip } from '@subf/ui/tooltip'

export default function MyTooltip(props: Tooltip.Root.Props) {
  return <Tooltip.Root {...props} />
}`,title:`Prop types`}),`
`,t(a.h3,{id:`state`,children:`State`}),`
`,n(a.p,{children:[`The `,t(a.code,{children:`State`}),` type represents the internal reactive state of a component part, passed to `,t(a.code,{children:`class`}),`, `,t(a.code,{children:`style`}),`, and `,t(a.code,{children:`render`}),` callbacks. For example, `,t(a.code,{children:`<Popover.Positioner>`}),` exposes its computed `,t(a.code,{children:`side`}),`, `,t(a.code,{children:`align`}),`, and `,t(a.code,{children:`anchorHidden`}),` state:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Popover } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/popover'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StatefulPositioner</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Popover.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">      render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Popover</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Positioner</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">State</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">state.open </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Open'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Closed'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.side</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> / </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.align</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">props.children</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Popover } from '@subf/ui/popover'

export default function StatefulPositioner() {
  return (
    <Popover.Positioner
      render={(props, state: Popover.Positioner.State) => (
        <div {...props}>
          <span>
            {state.open ? 'Open' : 'Closed'} ({state.side} / {state.align})
          </span>
          {props.children}
        </div>
      )}
    />
  )
}`,title:`Positioner state`}),`
`,t(a.h3,{id:`events`,children:`Events`}),`
`,t(a.p,{children:`Types relating to custom change events are exported on each component root's namespace:`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`ChangeEventDetails`}),` (such as `,t(a.code,{children:`Combobox.Root.ChangeEventDetails`}),`): The object passed to change handlers like `,t(a.code,{children:`onValueChange`}),`.`]}),`
`,n(a.li,{children:[t(a.code,{children:`OpenChangeEventDetails`}),` (such as `,t(a.code,{children:`Combobox.Root.OpenChangeEventDetails`}),`): The object passed to `,t(a.code,{children:`onOpenChange`}),` on components whose `,t(a.code,{children:`ChangeEventDetails`}),` is shared across handlers, extending it with `,t(a.code,{children:`preventUnmountOnClose()`}),`.`]}),`
`,n(a.li,{children:[t(a.code,{children:`ChangeEventReason`}),` (such as `,t(a.code,{children:`Combobox.Root.ChangeEventReason`}),`): The union of possible `,t(a.code,{children:`reason`}),` strings for a change event.`]}),`
`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> handleValueChange</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_2c9pt5">  eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Combobox</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(value, eventDetails.reason)</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> handleOpenChange</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  open</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_2c9pt5">  eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Combobox</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">OpenChangeEventDetails</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(open, eventDetails.reason)</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`typescript`,code:`import type { Combobox } from '@subf/ui/combobox'

export function handleValueChange(
  value: string | null,
  eventDetails: Combobox.Root.ChangeEventDetails,
) {
  console.log(value, eventDetails.reason)
}

export function handleOpenChange(
  open: boolean,
  eventDetails: Combobox.Root.OpenChangeEventDetails,
) {
  console.log(open, eventDetails.reason)
}`,title:`Change event types`}),`
`,t(a.h3,{id:`other-accessible-types`,children:`Other accessible types`}),`
`,t(a.p,{children:`Depending on the component API, additional helper types are exported on component namespaces:`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[`Overlay roots with an `,t(a.code,{children:`actionsRef`}),` prop export an `,t(a.code,{children:`Actions`}),` interface (for example `,t(a.code,{children:`Menu.Root.Actions`}),` or `,t(a.code,{children:`Popover.Root.Actions`}),`).`]}),`
`,n(a.li,{children:[t(a.code,{children:`Toast`}),` exports `,t(a.code,{children:`Toast.Root.ToastObject`}),` along with `,t(a.code,{children:`ToastManagerAddOptions`}),` and `,t(a.code,{children:`ToastManagerUpdateOptions`}),`.`]}),`
`,n(a.li,{children:[`Parts supporting custom rendering use `,t(a.code,{children:`ComponentRenderProp`}),` from `,t(a.code,{children:`@subf/ui/types`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`generic-wrapper-components`,children:`Generic wrapper components`}),`
`,n(a.p,{children:[`Preserve generic value inference when wrapping typed primitives such as `,t(a.code,{children:`Select`}),`, `,t(a.code,{children:`Combobox`}),`, `,t(a.code,{children:`Autocomplete`}),`, `,t(a.code,{children:`RadioGroup`}),`, or `,t(a.code,{children:`ToggleGroup`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MySelect</span><span class="__shiki_1mh1ba">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1mh1ba">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1k5ro0"> extends</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> false</span><span class="__shiki_1mh1ba">>(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1mh1ba">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1mh1ba">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1mh1ba">>,</span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Select } from '@subf/ui/select'
import type { JSX } from '@solidjs/web'

export default function MySelect<Value = string, Multiple extends boolean | undefined = false>(
  props: Select.Root.Props<Value, Multiple>,
): JSX.Element {
  return <Select.Root {...props} />
}`,title:`Typed Select wrapper`}),`
`,t(a.h2,{id:`shared-utility-types`,children:`Shared utility types`}),`
`,n(a.p,{children:[`Import shared positioning and render types directly from `,t(a.code,{children:`@subf/ui/types`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Align,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  BaseUIComponentProps,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  CollisionAvoidance,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  CollisionBoundary,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ComponentRenderProp,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Orientation,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  PositionMethod,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Side,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/types'</span></span></code></pre>`,lang:`typescript`,code:`import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  CollisionBoundary,
  ComponentRenderProp,
  Orientation,
  PositionMethod,
  Side,
} from '@subf/ui/types'`,title:`Shared types`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/typescript`,path:`handbook/typescript/index`},e)),c={info:{title:`TypeScript`,description:`A guide to using TypeScript namespaces, Props/State/ChangeEventDetails types, and generic wrappers with @subf/ui.`,section:`Handbook`},metadata:{title:`TypeScript — @subf/ui`,description:`A guide to using TypeScript namespaces, Props/State/ChangeEventDetails types, and generic wrappers with @subf/ui.`,meta:[{property:`og:title`,content:`TypeScript — @subf/ui`},{property:`og:description`,content:`A guide to using TypeScript namespaces, Props/State/ChangeEventDetails types, and generic wrappers with @subf/ui.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/typescript`},{name:`twitter:title`,content:`TypeScript — @subf/ui`},{name:`twitter:description`,content:`A guide to using TypeScript namespaces, Props/State/ChangeEventDetails types, and generic wrappers with @subf/ui.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/typescript`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/typescript`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/handbook/typescript.md`}]}},l={title:`TypeScript`,description:`A guide to using TypeScript namespaces, Props/State/ChangeEventDetails types, and generic wrappers with @subf/ui.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/typescript`},u=[{depth:2,text:`Namespaces`,slug:`namespaces`},{depth:3,text:`Props`,slug:`props`},{depth:3,text:`State`,slug:`state`},{depth:3,text:`Events`,slug:`events`},{depth:3,text:`Other accessible types`,slug:`other-accessible-types`},{depth:2,text:`Generic wrapper components`,slug:`generic-wrapper-components`},{depth:2,text:`Shared utility types`,slug:`shared-utility-types`}];export{s as default,l as frontmatter,u as headings,c as route};