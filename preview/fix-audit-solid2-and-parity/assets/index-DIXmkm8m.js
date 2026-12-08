import{a as e,o as t,s as n,t as r}from"./mdx-components-ClGViynA.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[`In `,t(a.code,{children:`@subf/ui`}),`, every visual part accepts a `,t(a.code,{children:`render`}),` prop designed specifically for SolidJS 2.0's fine-grained JSX without React element cloning.`]}),`
`,t(a.h2,{id:`changing-the-default-rendered-element`,children:`Changing the default rendered element`}),`
`,n(a.p,{children:[`Pass a render function returning the replacement element and spread `,t(a.code,{children:`props`}),` onto it:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> LinkButton</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/overview/quick-start"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Get started</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'

export function LinkButton() {
  return (
    <Button render={(props) => <a {...props} href="/overview/quick-start" />} nativeButton={false}>
      Get started
    </Button>
  )
}`,lang:`tsx`,title:`Custom element render prop`}),`
`,n(a.p,{children:[`When changing a `,t(a.code,{children:`<button>`}),`-based part (such as `,t(a.code,{children:`Button`}),`, `,t(a.code,{children:`Dialog.Trigger`}),`, `,t(a.code,{children:`Menu.Trigger`}),`, or `,t(a.code,{children:`Select.Trigger`}),`) to a non-button element like `,t(a.code,{children:`<a>`}),` or `,t(a.code,{children:`<div>`}),`, set `,t(a.code,{children:`nativeButton={false}`}),` so `,t(a.code,{children:`@subf/ui`}),` applies `,t(a.code,{children:`role="button"`}),`, keyboard activation, and `,t(a.code,{children:`aria-disabled`}),` automatically.`]}),`
`,t(a.h2,{id:`render-function`,children:`Render function`}),`
`,n(a.p,{children:[`For custom components or full control over the rendered element, pass a render function `,t(a.code,{children:`(props, state) => JSX.Element`}),`. Spread `,t(a.code,{children:`props`}),` onto the underlying element so ARIA attributes, `,t(a.code,{children:`data-*`}),` hooks, refs, and composed event handlers stay wired:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomTrigger</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">      render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> data-custom-open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.open </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Hover me</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Tooltip } from '@subf/ui/tooltip'

export function CustomTrigger() {
  return (
    <Tooltip.Trigger
      render={(props, state) => (
        <button {...props} data-custom-open={state.open ? '' : undefined}>
          Hover me
        </button>
      )}
    />
  )
}`,lang:`tsx`,title:`Render function with state`}),`
`,t(a.h2,{id:`how-props-events-and-refs-are-merged`,children:`How props, events, and refs are merged`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Event handlers`}),`: User-supplied `,t(a.code,{children:`onClick`}),`, `,t(a.code,{children:`onKeyDown`}),`, `,t(a.code,{children:`onFocus`}),`, `,t(a.code,{children:`onBlur`}),`, etc. are composed with internal handlers via `,t(a.code,{children:`composeHandlers`}),`. Calling `,t(a.code,{children:`event.preventBaseUIHandler()`}),` skips the primitive's internal handler while keeping your handler active.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Refs`}),`: SolidJS 2.0 supports native array refs (`,t(a.code,{children:`ref={[props.ref, internalRef]}`}),`), so both your `,t(a.code,{children:`ref`}),` callback and the primitive's internal element reference stay synchronized.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Classes & styles`}),`: Both static values and `,t(a.code,{children:`(state) => ...`}),` callbacks are supported on `,t(a.code,{children:`class`}),` and `,t(a.code,{children:`style`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/composition`,path:`handbook/composition/index`},e)),c={info:{title:`Composition`,description:`Compose @subf/ui primitives with SolidJS 2.0 render functions, composed event handlers, and array refs.`,section:`Handbook`},metadata:{title:`Composition — @subf/ui`,description:`Compose @subf/ui primitives with SolidJS 2.0 render functions, composed event handlers, and array refs.`}},l={title:`Composition`,description:`Compose @subf/ui primitives with SolidJS 2.0 render functions, composed event handlers, and array refs.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/composition`},u=[{depth:2,text:`Changing the default rendered element`,slug:`changing-the-default-rendered-element`},{depth:2,text:`Render function`,slug:`render-function`},{depth:2,text:`How props, events, and refs are merged`,slug:`how-props-events-and-refs-are-merged`}];export{s as default,l as frontmatter,u as headings,c as route};