import{a as e,o as t,s as n,t as r}from"./mdx-components-DpF_THSE.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` ships zero CSS. Every component exposes semantic `,t(a.code,{children:`data-*`}),` attributes, CSS custom properties, and functional `,t(a.code,{children:`class`}),`/`,t(a.code,{children:`style`}),` callbacks so you can pair it with UnoCSS, Tailwind CSS, CSS Modules, or plain stylesheets.`]}),`
`,t(a.h2,{id:`style-hooks`,children:`Style hooks`}),`
`,t(a.h3,{id:`data-attributes`,children:`Data attributes`}),`
`,n(a.p,{children:[`Stateful parts reflect their state on the DOM via `,t(a.code,{children:`data-*`}),` attributes (for example `,t(a.code,{children:`data-open`}),`, `,t(a.code,{children:`data-closed`}),`, `,t(a.code,{children:`data-checked`}),`, `,t(a.code,{children:`data-unchecked`}),`, `,t(a.code,{children:`data-disabled`}),`, `,t(a.code,{children:`data-highlighted`}),`, `,t(a.code,{children:`data-side`}),`, `,t(a.code,{children:`data-align`}),`, `,t(a.code,{children:`data-starting-style`}),`, `,t(a.code,{children:`data-ending-style`}),`):`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Trigger</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-popup-open</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  background-color</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--surface-active</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Item</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-highlighted</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  background-color</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--accent</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  color</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">white</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Trigger[data-popup-open] {
  background-color: var(--surface-active);
}

.Item[data-highlighted] {
  background-color: var(--accent);
  color: white;
}`,lang:`css`,title:`styles.css`}),`
`,n(a.h3,{id:`functional-class-and-style-callbacks`,children:[`Functional `,t(a.code,{children:`class`}),` and `,t(a.code,{children:`style`}),` callbacks`]}),`
`,n(a.p,{children:[`Unlike React Base UI's `,t(a.code,{children:`className`}),`, SolidJS 2.0 components accept `,t(a.code,{children:`class`}),` and `,t(a.code,{children:`style`}),` as either static values or reactive functions receiving the part's `,t(a.code,{children:`state`}),` object:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StyledSwitch</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_141hbl">        \`inline-flex h-6 w-11 rounded-full transition-colors \${</span></span>
<span class="line"><span class="__shiki_1zt9fc">          state</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">checked</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'bg-blue-600'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'bg-gray-300'</span></span>
<span class="line"><span class="__shiki_141hbl">        }\`</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_141hbl">          \`block size-5 rounded-full bg-white transition-transform \${</span></span>
<span class="line"><span class="__shiki_1zt9fc">            state</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">checked</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'translate-x-5'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'translate-x-0.5'</span></span>
<span class="line"><span class="__shiki_141hbl">          }\`</span></span>
<span class="line"><span class="__shiki_1lq1vq">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Switch } from '@subf/ui/switch'

export function StyledSwitch() {
  return (
    <Switch.Root
      class={(state) =>
        \`inline-flex h-6 w-11 rounded-full transition-colors \${
          state.checked ? 'bg-blue-600' : 'bg-gray-300'
        }\`
      }
    >
      <Switch.Thumb
        class={(state) =>
          \`block size-5 rounded-full bg-white transition-transform \${
            state.checked ? 'translate-x-5' : 'translate-x-0.5'
          }\`
        }
      />
    </Switch.Root>
  )
}`,lang:`tsx`,title:`State-driven class`}),`
`,t(a.h3,{id:`css-custom-properties`,children:`CSS custom properties`}),`
`,n(a.p,{children:[`Positioned and measurable parts publish dynamic geometry via CSS variables such as `,t(a.code,{children:`--anchor-width`}),`, `,t(a.code,{children:`--anchor-height`}),`, `,t(a.code,{children:`--available-width`}),`, `,t(a.code,{children:`--available-height`}),`, and `,t(a.code,{children:`--transform-origin`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  min-width</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--anchor-width</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform-origin</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--transform-origin</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Popup {
  min-width: var(--anchor-width);
  max-height: var(--available-height);
  transform-origin: var(--transform-origin);
}`,lang:`css`,title:`popup.css`}),`
`,t(a.h2,{id:`uno-css-tailwind-css`,children:`UnoCSS & Tailwind CSS`}),`
`,n(a.p,{children:[`Use attribute selectors (`,t(a.code,{children:`data-[open]:...`}),`, `,t(a.code,{children:`data-[highlighted]:...`}),`, `,t(a.code,{children:`data-[starting-style]:...`}),`) directly in `,t(a.code,{children:`class`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TailwindCheckbox</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-5 items-center justify-center rounded border border-gray-400 data-[checked]:bg-black data-[checked]:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Indicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Checkbox } from '@subf/ui/checkbox'

export function TailwindCheckbox() {
  return (
    <Checkbox.Root class="flex size-5 items-center justify-center rounded border border-gray-400 data-[checked]:bg-black data-[checked]:text-white">
      <Checkbox.Indicator>✓</Checkbox.Indicator>
    </Checkbox.Root>
  )
}`,lang:`tsx`,title:`UnoCSS / Tailwind example`}),`
`,t(a.h2,{id:`css-modules`,children:`CSS Modules`}),`
`,n(a.p,{children:[`Import a `,t(a.code,{children:`.module.css`}),` file and combine it with data attribute selectors for zero-runtime scoped styles:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> styles </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> './Accordion.module.css'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScopedAccordion</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.root</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.trigger</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Section 1&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.panel</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Content&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Accordion } from '@subf/ui/accordion'
import styles from './Accordion.module.css'

export function ScopedAccordion() {
  return (
    <Accordion.Root class={styles.root}>
      <Accordion.Item class={styles.item}>
        <Accordion.Header>
          <Accordion.Trigger class={styles.trigger}>Section 1</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class={styles.panel}>Content</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}`,lang:`tsx`,title:`CSS Modules`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/styling`,path:`handbook/styling/index`},e)),c={info:{title:`Styling`,description:`Style unstyled @subf/ui primitives using data attributes, CSS variables, functional class/style callbacks, UnoCSS, Tailwind CSS, or CSS Modules.`,section:`Handbook`},metadata:{title:`Styling — @subf/ui`,description:`Style unstyled @subf/ui primitives using data attributes, CSS variables, functional class/style callbacks, UnoCSS, Tailwind CSS, or CSS Modules.`}},l={title:`Styling`,description:`Style unstyled @subf/ui primitives using data attributes, CSS variables, functional class/style callbacks, UnoCSS, Tailwind CSS, or CSS Modules.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/styling`},u=[{depth:2,text:`Style hooks`,slug:`style-hooks`},{depth:3,text:`Data attributes`,slug:`data-attributes`},{depth:3,text:`Functional class and style callbacks`,slug:`functional-class-and-style-callbacks`},{depth:3,text:`CSS custom properties`,slug:`css-custom-properties`},{depth:2,text:`UnoCSS & Tailwind CSS`,slug:`uno-css-tailwind-css`},{depth:2,text:`CSS Modules`,slug:`css-modules`}];export{s as default,l as frontmatter,u as headings,c as route};