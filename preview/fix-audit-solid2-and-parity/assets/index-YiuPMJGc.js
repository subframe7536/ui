import{a as e,o as t,s as n,t as r}from"./mdx-components-DpF_THSE.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{Callout:s,CodeBlock:c}=a;return c||o(`CodeBlock`,!0),s||o(`Callout`,!0),n(e,{children:[t(a.h2,{id:`installation`,children:`Installation`}),`
`,n(a.p,{children:[`Install `,t(a.code,{children:`@subf/ui`}),` alongside SolidJS 2.0:`]}),`
`,t(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_11u7pd">pnpm</span><span class="__shiki_141hbl"> add</span><span class="__shiki_141hbl"> @subf/ui</span><span class="__shiki_141hbl"> solid-js</span><span class="__shiki_141hbl"> @solidjs/web</span></span></code></pre>`,code:`pnpm add @subf/ui solid-js @solidjs/web`,lang:`bash`,title:`pnpm`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` ships tree-shakeable ESM and Solid JSX entrypoints (`,t(a.code,{children:`@subf/ui`}),`, `,t(a.code,{children:`@subf/ui/dialog`}),`, `,t(a.code,{children:`@subf/ui/select`}),`, and `,t(a.code,{children:`@subf/ui/types`}),`).`]}),`
`,t(a.h2,{id:`set-up-styling`,children:`Set up styling`}),`
`,n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` is completely unstyled and ships zero CSS files. You can style components using `,t(a.strong,{children:`UnoCSS`}),`, `,t(a.strong,{children:`Tailwind CSS`}),`, CSS Modules, or plain CSS via standard `,t(a.code,{children:`class`}),`, `,t(a.code,{children:`style`}),`, and `,t(a.code,{children:`data-*`}),` attributes.`]}),`
`,n(a.p,{children:[`If you use UnoCSS with `,t(a.code,{children:`presetWind4`}),`, you can target component states directly with `,t(a.code,{children:`data-[...]`}),` variants:`]}),`
`,t(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { defineConfig, presetWind4, transformerVariantGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/unocss'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_27bdsv"> defineConfig</span><span class="__shiki_1mh1ba">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  presets: [</span><span class="__shiki_27bdsv">presetWind4</span><span class="__shiki_1zt9fc">()]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  transformers: [</span><span class="__shiki_27bdsv">transformerVariantGroup</span><span class="__shiki_1zt9fc">({ separators: [</span><span class="__shiki_141hbl">':'</span><span class="__shiki_1zt9fc">] })]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1mh1ba">})</span></span></code></pre>`,code:`import { defineConfig, presetWind4, transformerVariantGroup } from '@subf/unocss'

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerVariantGroup({ separators: [':'] })],
})`,lang:`typescript`,title:`uno.config.ts`}),`
`,t(a.h2,{id:`render-a-component`,children:`Render a component`}),`
`,n(a.p,{children:[`Import any component namespace from its subpath entry (recommended for optimal tree-shaking) or from `,t(a.code,{children:`@subf/ui`}),`:`]}),`
`,t(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NotificationDialog</span><span class="__shiki_1zt9fc">() {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function NotificationDialog() {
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
}`,lang:`tsx`,title:`Example.tsx`}),`
`,t(s,{type:`tip`,title:`Portals & stacking context`,children:n(a.p,{children:[`Components like `,t(a.code,{children:`Dialog`}),` and `,t(a.code,{children:`Select`}),` render popups inside a `,t(a.code,{children:`Portal`}),` attached to `,t(a.code,{children:`document.body`}),`.
Make sure your root application container sets `,t(a.code,{children:`isolation: isolate`}),` if you need predictable
z-index layering across portals.`]})}),`
`,t(a.h2,{id:`next-steps`,children:`Next steps`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[`Learn how to style state attributes and CSS variables in `,t(a.a,{href:`/handbook/styling`,children:`Styling`}),`.`]}),`
`,n(a.li,{children:[`Explore `,t(a.a,{href:`/handbook/animation`,children:`Animation`}),` for enter/exit transitions with `,t(a.code,{children:`data-starting-style`}),` and `,t(a.code,{children:`data-ending-style`}),`.`]}),`
`,n(a.li,{children:[`Browse the `,t(a.a,{href:`/components/dialog`,children:`Dialog`}),` and `,t(a.a,{href:`/components/select`,children:`Select`}),` component references.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/overview/quick-start`,path:`overview/quick-start/index`},e)),c={info:{title:`Quick Start`,description:`Install @subf/ui and build your first accessible, unstyled SolidJS 2.0 component.`,section:`Overview`},metadata:{title:`Quick Start — @subf/ui`,description:`Install @subf/ui and build your first accessible, unstyled SolidJS 2.0 component.`}},l={title:`Quick Start`,description:`Install @subf/ui and build your first accessible, unstyled SolidJS 2.0 component.`,section:`Overview`},u=[{depth:2,text:`Installation`,slug:`installation`},{depth:2,text:`Set up styling`,slug:`set-up-styling`},{depth:2,text:`Render a component`,slug:`render-a-component`},{depth:2,text:`Next steps`,slug:`next-steps`}];export{s as default,l as frontmatter,u as headings,c as route};