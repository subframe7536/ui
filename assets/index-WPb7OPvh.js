import{a as e,o as t,s as n,t as r}from"./mdx-components-BycTB-U-.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` is written in strict TypeScript and exports full `,t(a.code,{children:`.d.mts`}),` declarations for every root and subpath entry.`]}),`
`,t(a.h2,{id:`namespaces`,children:`Namespaces`}),`
`,t(a.p,{children:`Every component part exports its associated types on a matching TypeScript namespace (mirroring Base UI 1:1):`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`Component.Part.Props`}),` — full props interface for the part`]}),`
`,n(a.li,{children:[t(a.code,{children:`Component.Part.State`}),` — reactive state object passed to `,t(a.code,{children:`class`}),`, `,t(a.code,{children:`style`}),`, and `,t(a.code,{children:`render`}),` callbacks`]}),`
`,n(a.li,{children:[t(a.code,{children:`Component.Root.ChangeEventReason`}),` & `,t(a.code,{children:`Component.Root.ChangeEventDetails`}),` — typed change event metadata`]}),`
`,n(a.li,{children:[t(a.code,{children:`Component.Root.Actions`}),` — imperative action handles for `,t(a.code,{children:`actionsRef`})]}),`
`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> RootProps</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> PositionerProps</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Positioner</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> PositionerState</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Positioner</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">State</span></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> ChangeDetails</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

type RootProps = Select.Root.Props<string>
type PositionerProps = Select.Positioner.Props
type PositionerState = Select.Positioner.State
type ChangeDetails = Select.Root.ChangeEventDetails`,lang:`tsx`,title:`Using namespace types`}),`
`,t(a.h2,{id:`generic-wrapper-components`,children:`Generic wrapper components`}),`
`,n(a.p,{children:[`Preserve generic value inference when wrapping multi-value or typed primitives like `,t(a.code,{children:`Select`}),`, `,t(a.code,{children:`Combobox`}),`, `,t(a.code,{children:`Autocomplete`}),`, `,t(a.code,{children:`RadioGroup`}),`, or `,t(a.code,{children:`ToggleGroup`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MySelect</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1k5ro0"> extends</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> false</span><span class="__shiki_1zt9fc">>(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import type { JSX } from '@solidjs/web'

export function MySelect<Value = string, Multiple extends boolean | undefined = false>(
  props: Select.Root.Props<Value, Multiple>,
): JSX.Element {
  return <Select.Root {...props} />
}`,lang:`tsx`,title:`Typed Select wrapper`}),`
`,t(a.h2,{id:`shared-utility-types`,children:`Shared utility types`}),`
`,n(a.p,{children:[`Import shared positioning and render types directly from `,t(a.code,{children:`@subf/ui/types`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Align,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  BaseUIComponentProps,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  CollisionAvoidance,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  CollisionBoundary,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Orientation,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  PositionMethod,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Side,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/types'</span></span></code></pre>`,code:`import type {
  Align,
  BaseUIComponentProps,
  CollisionAvoidance,
  CollisionBoundary,
  Orientation,
  PositionMethod,
  Side,
} from '@subf/ui/types'`,lang:`typescript`,title:`Shared types`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/typescript`,path:`handbook/typescript/index`},e)),c={info:{title:`TypeScript`,description:`Use @subf/ui component namespaces, Props/State/ChangeEventDetails types, and generic wrapper components in TypeScript.`,section:`Handbook`},metadata:{title:`TypeScript — @subf/ui`,description:`Use @subf/ui component namespaces, Props/State/ChangeEventDetails types, and generic wrapper components in TypeScript.`}},l={title:`TypeScript`,description:`Use @subf/ui component namespaces, Props/State/ChangeEventDetails types, and generic wrapper components in TypeScript.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/typescript`},u=[{depth:2,text:`Namespaces`,slug:`namespaces`},{depth:2,text:`Generic wrapper components`,slug:`generic-wrapper-components`},{depth:2,text:`Shared utility types`,slug:`shared-utility-types`}];export{s as default,l as frontmatter,u as headings,c as route};