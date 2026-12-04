import{W as e}from"./base-BjB6leq4.js";import{i as t,n,r,t as i}from"./mdx-BSzRkJtc.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[n(a.h2,{id:`styling-with-uno-css`,children:`Styling with UnoCSS`}),`
`,r(a.p,{children:[`Because `,n(a.code,{children:`@subf/ui`}),` exposes semantic `,n(a.code,{children:`data-*`}),` attributes on every stateful part, you can style open, closed, highlighted, selected, disabled, and transition states directly with UnoCSS `,n(a.code,{children:`data-[...]`}),` variants:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span></span>
<span class="line"><span class="__shiki_29s5v0">  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm select-none data-[highlighted]:bg-black data-[highlighted]:text-white data-[disabled]:opacity-40"</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>SolidJS 2.0&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.Item
  value="solid"
  class="rounded-lg px-2.5 py-1.5 text-sm select-none data-[highlighted]:bg-black data-[highlighted]:text-white data-[disabled]:opacity-40"
>
  <Select.ItemText>SolidJS 2.0</Select.ItemText>
</Select.Item>`,lang:`tsx`,title:`StyledSelectItem.tsx`}),`
`,r(a.h2,{id:`functional-class-and-style-props`,children:[`Functional `,n(a.code,{children:`class`}),` and `,n(a.code,{children:`style`}),` props`]}),`
`,r(a.p,{children:[`Just like Base UI, every rendered part accepts either a static value or a function receiving the part's current `,n(a.code,{children:`state`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">    'inline-flex h-9 items-center rounded-lg border px-3 text-sm'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    state.open </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_141hbl"> 'border-blue-500 ring-2 ring-blue-500/20'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    state.disabled </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_141hbl"> 'cursor-not-allowed opacity-50'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose an option"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.Trigger
  class={(state) => [
    'inline-flex h-9 items-center rounded-lg border px-3 text-sm',
    state.open && 'border-blue-500 ring-2 ring-blue-500/20',
    state.disabled && 'cursor-not-allowed opacity-50',
  ]}
>
  <Select.Value placeholder="Choose an option" />
</Select.Trigger>`,lang:`tsx`,title:`FunctionalClass.tsx`}),`
`,r(a.p,{children:[`Notice that `,n(a.code,{children:`@subf/ui`}),` uses SolidJS 2.0's native `,n(a.code,{children:`class`}),` prop (`,n(a.code,{children:`JSX.ClassValue`}),` — strings, conditional objects, and nested arrays) rather than React's `,n(a.code,{children:`className`}),`.`]}),`
`,n(a.h2,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,n(a.p,{children:`Positioned and nested components expose runtime measurements as CSS custom properties:`}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.strong,{children:`Dialog.Popup`}),`: `,n(a.code,{children:`--nested-dialogs`}),` (number of open nested child dialogs).`]}),`
`,r(a.li,{children:[n(a.strong,{children:`Select.Positioner`}),`: `,n(a.code,{children:`--anchor-width`}),`, `,n(a.code,{children:`--anchor-height`}),`, `,n(a.code,{children:`--available-width`}),`, `,n(a.code,{children:`--available-height`}),`, and `,n(a.code,{children:`--transform-origin`}),`.`]}),`
`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg">
  ...
</Select.Popup>`,lang:`tsx`,title:`MatchTriggerWidth.tsx`})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/styling`,title:`Styling`,description:`Style @subf/ui components with UnoCSS, Tailwind CSS, functional class props, data attributes, and CSS variables.`,section:`Handbook`,packagePath:``,baseUiHref:``,headings:[{depth:2,text:`Styling with UnoCSS`,slug:`styling-with-uno-css`},{depth:2,text:`Functional class and style props`,slug:`functional-class-and-style-props`},{depth:2,text:`CSS custom properties`,slug:`css-custom-properties`}],get children(){return e(o,n)}})},l={},u={title:`Styling`,description:`Style @subf/ui components with UnoCSS, Tailwind CSS, functional class props, data attributes, and CSS variables.`,section:`Handbook`};export{c as default,u as frontmatter,l as route};