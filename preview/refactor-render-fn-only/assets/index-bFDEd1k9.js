import{q as e}from"./base-Ct-VKIit.js";import{i as t,n,r,t as i}from"./mdx-DdSQi0hM.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[r(a.p,{children:[`In `,n(a.code,{children:`@subf/ui`}),`, every visual part accepts a `,n(a.code,{children:`render`}),` prop designed specifically for SolidJS 2.0's fine-grained JSX without React element cloning.`]}),`
`,n(a.h2,{id:`changing-the-default-rendered-element`,children:`Changing the default rendered element`}),`
`,r(a.p,{children:[`Pass a render function returning the replacement element and spread `,n(a.code,{children:`props`}),` onto it:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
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
`,r(a.p,{children:[`When changing a `,n(a.code,{children:`<button>`}),`-based part (such as `,n(a.code,{children:`Button`}),`, `,n(a.code,{children:`Dialog.Trigger`}),`, `,n(a.code,{children:`Menu.Trigger`}),`, or `,n(a.code,{children:`Select.Trigger`}),`) to a non-button element like `,n(a.code,{children:`<a>`}),` or `,n(a.code,{children:`<div>`}),`, set `,n(a.code,{children:`nativeButton={false}`}),` so `,n(a.code,{children:`@subf/ui`}),` applies `,n(a.code,{children:`role="button"`}),`, keyboard activation, and `,n(a.code,{children:`aria-disabled`}),` automatically.`]}),`
`,n(a.h2,{id:`render-function`,children:`Render function`}),`
`,r(a.p,{children:[`For custom components or full control over the rendered element, pass a render function `,n(a.code,{children:`(props, state) => JSX.Element`}),`. Spread `,n(a.code,{children:`props`}),` onto the underlying element so ARIA attributes, `,n(a.code,{children:`data-*`}),` hooks, refs, and composed event handlers stay wired:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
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
`,n(a.h2,{id:`how-props-events-and-refs-are-merged`,children:`How props, events, and refs are merged`}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.strong,{children:`Event handlers`}),`: User-supplied `,n(a.code,{children:`onClick`}),`, `,n(a.code,{children:`onKeyDown`}),`, `,n(a.code,{children:`onFocus`}),`, `,n(a.code,{children:`onBlur`}),`, etc. are composed with internal handlers via `,n(a.code,{children:`composeHandlers`}),`. Calling `,n(a.code,{children:`event.preventBaseUIHandler()`}),` skips the primitive's internal handler while keeping your handler active.`]}),`
`,r(a.li,{children:[n(a.strong,{children:`Refs`}),`: SolidJS 2.0 supports native array refs (`,n(a.code,{children:`ref={[props.ref, internalRef]}`}),`), so both your `,n(a.code,{children:`ref`}),` callback and the primitive's internal element reference stay synchronized.`]}),`
`,r(a.li,{children:[n(a.strong,{children:`Classes & styles`}),`: Both static values and `,n(a.code,{children:`(state) => ...`}),` callbacks are supported on `,n(a.code,{children:`class`}),` and `,n(a.code,{children:`style`}),`.`]}),`
`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/composition`,title:`Composition`,description:`Compose @subf/ui primitives with SolidJS 2.0 render functions, composed event handlers, and array refs.`,section:`Handbook`,packagePath:``,baseUiHref:`https://base-ui.com/react/handbook/composition`,headings:[{depth:2,text:`Changing the default rendered element`,slug:`changing-the-default-rendered-element`},{depth:2,text:`Render function`,slug:`render-function`},{depth:2,text:`How props, events, and refs are merged`,slug:`how-props-events-and-refs-are-merged`}],get children(){return e(o,n)}})},l={},u={title:`Composition`,description:`Compose @subf/ui primitives with SolidJS 2.0 render functions, composed event handlers, and array refs.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/composition`};export{c as default,u as frontmatter,l as route};