import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[t(a.h2,{id:`install-the-library`,children:`Install the library`}),`
`,n(a.p,{children:[`Install `,t(a.code,{children:`@subf/ui`}),` alongside SolidJS 2.0 using your package manager:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_11u7pd">pnpm</span><span class="__shiki_141hbl"> add</span><span class="__shiki_141hbl"> @subf/ui</span><span class="__shiki_141hbl"> solid-js</span><span class="__shiki_141hbl"> @solidjs/web</span></span></code></pre>`,lang:`bash`,code:`pnpm add @subf/ui solid-js @solidjs/web`,title:`pnpm`}),`
`,n(a.p,{children:[`All components are included in a single package with tree-shakeable ESM and Solid JSX entrypoints (`,t(a.code,{children:`@subf/ui`}),`, `,t(a.code,{children:`@subf/ui/dialog`}),`, `,t(a.code,{children:`@subf/ui/select`}),`, and `,t(a.code,{children:`@subf/ui/types`}),`), so your app bundle only contains the components you actually use.`]}),`
`,t(a.h2,{id:`set-up`,children:`Set up`}),`
`,t(a.h3,{id:`portals`,children:`Portals`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` uses portals for components that render popups, such as `,t(a.a,{href:`/components/dialog`,children:`Dialog`}),` and `,t(a.a,{href:`/components/popover`,children:`Popover`}),`. To make portaled components always appear on top of the entire page, add `,t(a.code,{children:`isolation: isolate`}),` to your application layout root:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RootLayout</span><span class="__shiki_1mh1ba">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1mh1ba"> { </span><span class="__shiki_2c9pt5">children</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1mh1ba">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1mh1ba"> }) </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">body</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"root"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.children</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">body</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import type { JSX } from '@solidjs/web'

export default function RootLayout(props: { children?: JSX.Element }) {
  return (
    <body>
      <div class="root">{props.children}</div>
    </body>
  )
}`,title:`layout.tsx`}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.root</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  isolation</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">isolate</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.root {
  isolation: isolate;
}`,title:`styles.css`}),`
`,n(a.p,{children:[`This creates a separate stacking context for your application's `,t(a.code,{children:`.root`}),` element so popups always appear above page contents without any `,t(a.code,{children:`z-index`}),` interference.`]}),`
`,t(a.h3,{id:`i-os-26-safari`,children:`iOS 26+ Safari`}),`
`,n(a.p,{children:[`Starting with iOS 26, Safari allows content beneath the UI chrome to be visible. Backdrops such as those used by dialogs must use `,t(a.code,{children:`position: absolute`}),` instead of `,t(a.code,{children:`position: fixed`}),` to cover the entire visual viewport. For this to work after the page is scrolled, add the following rule to your global styles:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_2c0kud">body</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  position</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">relative</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`body {
  position: relative;
}`,title:`styles.css`}),`
`,t(a.h3,{id:`styling`,children:`Styling`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` is completely unstyled and ships zero CSS files. Style components using `,t(a.strong,{children:`UnoCSS`}),`, `,t(a.strong,{children:`Tailwind CSS`}),`, `,t(a.strong,{children:`CSS Modules`}),`, or plain CSS via standard `,t(a.code,{children:`class`}),`, `,t(a.code,{children:`style`}),`, and `,t(a.code,{children:`data-*`}),` attributes.`]}),`
`,n(a.p,{children:[`If you use UnoCSS with `,t(a.code,{children:`presetWind4`}),`, you can target component states directly with `,t(a.code,{children:`data-[...]`}),` variants:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { defineConfig, presetWind4, transformerVariantGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/unocss'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_27bdsv"> defineConfig</span><span class="__shiki_1mh1ba">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  presets: [</span><span class="__shiki_27bdsv">presetWind4</span><span class="__shiki_1zt9fc">()]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  transformers: [</span><span class="__shiki_27bdsv">transformerVariantGroup</span><span class="__shiki_1zt9fc">({ separators: [</span><span class="__shiki_141hbl">':'</span><span class="__shiki_1zt9fc">] })]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1mh1ba">})</span></span></code></pre>`,lang:`typescript`,code:`import { defineConfig, presetWind4, transformerVariantGroup } from '@subf/unocss'

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerVariantGroup({ separators: [':'] })],
})`,title:`uno.config.ts`}),`
`,t(a.h2,{id:`assemble-a-component`,children:`Assemble a component`}),`
`,n(a.p,{children:[`Import any component namespace from its subpath entry (recommended for optimal tree-shaking) or from `,t(a.code,{children:`@subf/ui`}),`, assemble its parts, and apply styles:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NotificationDialog</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg border px-3.5 py-2 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open dialog</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl bg-white p-6 shadow-xl transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold"</span><span class="__shiki_1zt9fc">>Notifications&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-gray-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              You are all caught up.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-6 flex justify-end"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg border px-3 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Dialog } from '@subf/ui/dialog'

export default function NotificationDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="rounded-lg border px-3.5 py-2 text-sm font-medium">
        Open dialog
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Popup class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <Dialog.Title class="text-base font-semibold">Notifications</Dialog.Title>
            <Dialog.Description class="mt-2 text-sm text-gray-600">
              You are all caught up.
            </Dialog.Description>
            <div class="mt-6 flex justify-end">
              <Dialog.Close class="rounded-lg border px-3 py-1.5 text-sm">Close</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,title:`Example.tsx`}),`
`,t(a.h2,{id:`working-with-ll-ms`,children:`Working with LLMs`}),`
`,n(a.p,{children:[`For those of you working with LLMs, each docs page has a "View as Markdown" link at the top, which can be shared with AI chat assistants to help them understand `,t(a.code,{children:`@subf/ui`}),` concepts and component APIs.`]}),`
`,n(a.p,{children:[`Additionally, there is an `,t(a.a,{href:`/llms.txt`,children:t(a.code,{children:`llms.txt`})}),` link in the "Handbook" section of the navigation sidebar (as well as `,t(a.a,{href:`/llms-full.txt`,children:t(a.code,{children:`llms-full.txt`})}),` with all pages inlined), which you can feed to AI chat assistants to help them navigate the docs.`]}),`
`,t(a.h2,{id:`next-steps`,children:`Next steps`}),`
`,n(a.p,{children:[`This walkthrough outlines the basics of putting together an `,t(a.code,{children:`@subf/ui`}),` component. Continue to the `,t(a.a,{href:`/handbook/styling`,children:`Handbook`}),` section for broader guidance on styling, animation, composition, customization, and forms, or explore the `,t(a.a,{href:`/components/accordion`,children:`components`}),`.`]})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/overview/quick-start`,path:`overview/quick-start/index`},e)),c={info:{title:`Quick Start`,description:`A quick guide to getting started with @subf/ui in SolidJS 2.0.`,section:`Overview`},metadata:{title:`Quick Start — @subf/ui`,description:`A quick guide to getting started with @subf/ui in SolidJS 2.0.`,meta:[{property:`og:title`,content:`Quick Start — @subf/ui`},{property:`og:description`,content:`A quick guide to getting started with @subf/ui in SolidJS 2.0.`},{property:`og:url`,content:`https://ui.subf.dev/overview/quick-start`},{name:`twitter:title`,content:`Quick Start — @subf/ui`},{name:`twitter:description`,content:`A quick guide to getting started with @subf/ui in SolidJS 2.0.`},{name:`twitter:url`,content:`https://ui.subf.dev/overview/quick-start`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/overview/quick-start`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/overview/quick-start.md`}]}},l={title:`Quick Start`,description:`A quick guide to getting started with @subf/ui in SolidJS 2.0.`,section:`Overview`,baseUi:`https://base-ui.com/react/overview/quick-start`},u=[{depth:2,text:`Install the library`,slug:`install-the-library`},{depth:2,text:`Set up`,slug:`set-up`},{depth:3,text:`Portals`,slug:`portals`},{depth:3,text:`iOS 26+ Safari`,slug:`i-os-26-safari`},{depth:3,text:`Styling`,slug:`styling`},{depth:2,text:`Assemble a component`,slug:`assemble-a-component`},{depth:2,text:`Working with LLMs`,slug:`working-with-ll-ms`},{depth:2,text:`Next steps`,slug:`next-steps`}];export{s as default,l as frontmatter,u as headings,c as route};