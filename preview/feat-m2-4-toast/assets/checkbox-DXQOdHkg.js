import{L as e,W as t,g as n,h as r,w as i}from"./base-BhjohYmc.js";import{i as a,n as o,r as s,t as c}from"./mdx-C95IeZhK.js";import{n as l,t as u}from"./CheckboxIndicator-BiXN0dH7.js";var d=e(`<label class="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200"><!$><!/>Enable notifications`);function f(){var e=r(d),a=e.firstChild,[o,s]=n(a.nextSibling);return i(e,t(l,{defaultChecked:!0,class:`flex h-5 w-5 items-center justify-center rounded border border-neutral-400 bg-white text-white transition-colors data-[checked]:border-neutral-900 data-[checked]:bg-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-900 dark:data-[checked]:border-neutral-100 dark:data-[checked]:bg-neutral-100`,get children(){return t(u,{class:`flex items-center justify-center text-xs leading-none`,children:`✓`})}}),o,s),e}function p(e){let t=Object.assign({h2:`h2`,h3:`h3`},a(),e.components),{CodeBlock:n,DataAttributesTable:r,Demo:i,PropsTable:l}=t;return i||h(`Demo`,!0),n||h(`CodeBlock`,!0),l||h(`PropsTable`,!0),r||h(`DataAttributesTable`,!0),s(c,{children:[o(i,{preview:o(f,{}),title:`Checkbox.tsx`,children:o(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-2.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> defaultChecked</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Enable notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'

export function CheckboxBasicDemo() {
  return (
    <label class="inline-flex items-center gap-2.5">
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator>✓</Checkbox.Indicator>
      </Checkbox.Root>
      Enable notifications
    </label>
  )
}`,lang:`tsx`,title:`Checkbox.tsx`})}),`
`,o(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,o(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> Example</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'

export default function Example() {
  return (
    <Checkbox.Root>
      <Checkbox.Indicator />
    </Checkbox.Root>
  )
}`,lang:`tsx`}),`
`,o(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,o(t.h3,{id:`checkbox-root`,children:`Checkbox.Root`}),`
`,o(l,{rows:[{name:`checked`,type:`boolean`,description:`Controlled checked state.`},{name:`defaultChecked`,type:`boolean`,default:`false`,description:`Initial uncontrolled checked state.`},{name:`indeterminate`,type:`boolean`,default:`false`,description:`Places the checkbox in a mixed state.`},{name:`parent`,type:`boolean`,default:`false`,description:`Controls child checkboxes inside a CheckboxGroup.`},{name:`onCheckedChange`,type:`(checked: boolean, eventDetails: Checkbox.Root.ChangeEventDetails) => void`,description:`Fired when the checkbox is ticked or unticked.`},{name:`disabled`,type:`boolean`,default:`false`,description:`Disables interaction.`},{name:`readOnly`,type:`boolean`,default:`false`,description:`Prevents state changes.`},{name:`required`,type:`boolean`,default:`false`,description:`Marks the checkbox required.`},{name:`name`,type:`string`,description:`Form field name.`},{name:`value`,type:`string`,description:`Value identifying the checkbox in a group or form.`},{name:`uncheckedValue`,type:`string`,description:`Submitted hidden value when unchecked.`}]}),`
`,o(r,{rows:[{name:`data-checked`,description:`Present when checked.`},{name:`data-unchecked`,description:`Present when unchecked.`},{name:`data-indeterminate`,description:`Present when indeterminate.`},{name:`data-disabled`,description:`Present when disabled.`},{name:`data-readonly`,description:`Present when read-only.`},{name:`data-required`,description:`Present when required.`}]}),`
`,o(t.h3,{id:`checkbox-indicator`,children:`Checkbox.Indicator`}),`
`,o(l,{rows:[{name:`keepMounted`,type:`boolean`,default:`false`,description:`Keeps the indicator mounted in the DOM when unchecked.`}]})]})}function m(e={}){let{wrapper:t}=Object.assign({},a(),e.components);return t?o(t,Object.assign({},e,{children:o(p,e)})):p(e)}function h(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var g=e=>{let n=a();return t(n.DocPage,{routePath:`/components/checkbox`,title:`Checkbox`,description:`An easily stylable checkbox component with indeterminate state and form integration.`,section:`Components`,packagePath:`@subf/ui/checkbox`,baseUiHref:`https://base-ui.com/react/components/checkbox`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Checkbox.Root`,slug:`checkbox-root`},{depth:3,text:`Checkbox.Indicator`,slug:`checkbox-indicator`}],get children(){return t(m,e)}})},_={},v={title:`Checkbox`,description:`An easily stylable checkbox component with indeterminate state and form integration.`,section:`Components`,package:`@subf/ui/checkbox`,baseUi:`https://base-ui.com/react/components/checkbox`};export{g as default,v as frontmatter,_ as route};