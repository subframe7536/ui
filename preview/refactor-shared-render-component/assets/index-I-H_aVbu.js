import{q as e}from"./base-DkqqqTY3.js";import{i as t,n,r,t as i}from"./mdx-CNRsa41O.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` keeps closing elements mounted until their CSS transitions or animations finish, so you can animate both enter and exit states with pure CSS.`]}),`
`,n(a.h2,{id:`css-transitions`,children:`CSS transitions`}),`
`,r(a.p,{children:[`Every animated part toggles `,n(a.code,{children:`data-starting-style`}),` on the first frame after mount and `,n(a.code,{children:`data-ending-style`}),` while closing. Pair them with a standard CSS `,n(a.code,{children:`transition`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform-origin</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--transform-origin</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition</span><span class="__shiki_1zt9fc">:</span></span>
<span class="line"><span class="__shiki_1zt9fc">    transform </span><span class="__shiki_1xjoh3">150</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    opacity </span><span class="__shiki_1xjoh3">150</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-starting-style</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0.95</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Popup {
  transform-origin: var(--transform-origin);
  transition:
    transform 150ms ease,
    opacity 150ms ease;
}

.Popup[data-starting-style],
.Popup[data-ending-style] {
  opacity: 0;
  transform: scale(0.95);
}`,lang:`css`,title:`popup.css`}),`
`,n(a.p,{children:`With UnoCSS or Tailwind CSS:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"origin-[var(--transform-origin)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Content</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Popover.Popup class="origin-[var(--transform-origin)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
  Content
</Popover.Popup>`,lang:`tsx`,title:`Transition classes`}),`
`,n(a.h2,{id:`css-keyframe-animations`,children:`CSS keyframe animations`}),`
`,r(a.p,{children:[`Use `,n(a.code,{children:`data-open`}),` / `,n(a.code,{children:`data-ending-style`}),` (or `,n(a.code,{children:`data-closed`}),`) to trigger `,n(a.code,{children:`@keyframes`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">@keyframes</span><span class="__shiki_2c9pt5"> fadeIn</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_29s5v0">  from</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">-4</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_29s5v0">  to</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">@keyframes</span><span class="__shiki_2c9pt5"> fadeOut</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_29s5v0">  from</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_29s5v0">  to</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-open</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  animation</span><span class="__shiki_1zt9fc">: fadeIn </span><span class="__shiki_1xjoh3">150</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease-out</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  animation</span><span class="__shiki_1zt9fc">: fadeOut </span><span class="__shiki_1xjoh3">120</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease-in</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.Popup[data-open] {
  animation: fadeIn 150ms ease-out;
}

.Popup[data-ending-style] {
  animation: fadeOut 120ms ease-in;
}`,lang:`css`,title:`keyframes.css`}),`
`,r(a.h2,{id:`manual-lifecycle-keep-mounted`,children:[`Manual lifecycle & `,n(a.code,{children:`keepMounted`})]}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[`Pass `,n(a.code,{children:`keepMounted`}),` on portals or panels (`,n(a.code,{children:`Dialog.Portal`}),`, `,n(a.code,{children:`Popover.Portal`}),`, `,n(a.code,{children:`Collapsible.Panel`}),`, `,n(a.code,{children:`Accordion.Panel`}),`, `,n(a.code,{children:`Tabs.Panel`}),`) to keep elements in the DOM while closed.`]}),`
`,r(a.li,{children:[`Use `,n(a.code,{children:`onOpenChangeComplete={(open) => ...}`}),` on overlay roots (`,n(a.code,{children:`Dialog.Root`}),`, `,n(a.code,{children:`Popover.Root`}),`, `,n(a.code,{children:`Select.Root`}),`, `,n(a.code,{children:`Menu.Root`}),`, `,n(a.code,{children:`Drawer.Root`}),`, etc.) to run side effects only after exit animations complete.`]}),`
`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/animation`,title:`Animation`,description:`Animate @subf/ui popups, dialogs, drawers, and disclosures with CSS transitions, CSS keyframe animations, data-starting-style, and data-ending-style.`,section:`Handbook`,packagePath:``,baseUiHref:`https://base-ui.com/react/handbook/animation`,headings:[{depth:2,text:`CSS transitions`,slug:`css-transitions`},{depth:2,text:`CSS keyframe animations`,slug:`css-keyframe-animations`},{depth:2,text:`Manual lifecycle & keepMounted`,slug:`manual-lifecycle-keep-mounted`}],get children(){return e(o,n)}})},l={},u={title:`Animation`,description:`Animate @subf/ui popups, dialogs, drawers, and disclosures with CSS transitions, CSS keyframe animations, data-starting-style, and data-ending-style.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/animation`};export{c as default,u as frontmatter,l as route};