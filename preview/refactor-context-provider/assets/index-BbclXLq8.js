import{q as e}from"./base-DTMbU4QW.js";import{i as t,n,r,t as i}from"./mdx-Dlf7ULn4.js";function a(e){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},t(),e.components),{Callout:o,CodeBlock:c}=a;return c||s(`CodeBlock`,!0),o||s(`Callout`,!0),r(i,{children:[n(a.h2,{id:`installation`,children:`Installation`}),`
`,r(a.p,{children:[`Install `,n(a.code,{children:`@subf/ui`}),` alongside SolidJS 2.0:`]}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_11u7pd">pnpm</span><span class="__shiki_141hbl"> add</span><span class="__shiki_141hbl"> @subf/ui</span><span class="__shiki_141hbl"> solid-js</span><span class="__shiki_141hbl"> @solidjs/web</span></span></code></pre>`,code:`pnpm add @subf/ui solid-js @solidjs/web`,lang:`bash`,title:`pnpm`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` ships tree-shakeable ESM and Solid JSX entrypoints (`,n(a.code,{children:`@subf/ui`}),`, `,n(a.code,{children:`@subf/ui/dialog`}),`, `,n(a.code,{children:`@subf/ui/select`}),`, and `,n(a.code,{children:`@subf/ui/types`}),`).`]}),`
`,n(a.h2,{id:`set-up-styling`,children:`Set up styling`}),`
`,r(a.p,{children:[n(a.code,{children:`@subf/ui`}),` is completely unstyled and ships zero CSS files. You can style components using `,n(a.strong,{children:`UnoCSS`}),`, `,n(a.strong,{children:`Tailwind CSS`}),`, CSS Modules, or plain CSS via standard `,n(a.code,{children:`class`}),`, `,n(a.code,{children:`style`}),`, and `,n(a.code,{children:`data-*`}),` attributes.`]}),`
`,r(a.p,{children:[`If you use UnoCSS with `,n(a.code,{children:`presetWind4`}),`, you can target component states directly with `,n(a.code,{children:`data-[...]`}),` variants:`]}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { defineConfig, presetWind4, transformerVariantGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/unocss'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_27bdsv"> defineConfig</span><span class="__shiki_1mh1ba">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  presets: [</span><span class="__shiki_27bdsv">presetWind4</span><span class="__shiki_1zt9fc">()]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  transformers: [</span><span class="__shiki_27bdsv">transformerVariantGroup</span><span class="__shiki_1zt9fc">({ separators: [</span><span class="__shiki_141hbl">':'</span><span class="__shiki_1zt9fc">] })]</span><span class="__shiki_1mh1ba">,</span></span>
<span class="line"><span class="__shiki_1mh1ba">})</span></span></code></pre>`,code:`import { defineConfig, presetWind4, transformerVariantGroup } from '@subf/unocss'

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerVariantGroup({ separators: [':'] })],
})`,lang:`typescript`,title:`uno.config.ts`}),`
`,n(a.h2,{id:`render-a-component`,children:`Render a component`}),`
`,r(a.p,{children:[`Import any component namespace from its subpath entry (recommended for optimal tree-shaking) or from `,n(a.code,{children:`@subf/ui`}),`:`]}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,n(o,{type:`tip`,title:`Portals & stacking context`,children:r(a.p,{children:[`Components like `,n(a.code,{children:`Dialog`}),` and `,n(a.code,{children:`Select`}),` render popups inside a `,n(a.code,{children:`Portal`}),` attached to `,n(a.code,{children:`document.body`}),`.
Make sure your root application container sets `,n(a.code,{children:`isolation: isolate`}),` if you need predictable
z-index layering across portals.`]})}),`
`,n(a.h2,{id:`next-steps`,children:`Next steps`}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[`Learn how to style state attributes and CSS variables in `,n(a.a,{href:`/handbook/styling`,children:`Styling`}),`.`]}),`
`,r(a.li,{children:[`Explore `,n(a.a,{href:`/handbook/animation`,children:`Animation`}),` for enter/exit transitions with `,n(a.code,{children:`data-starting-style`}),` and `,n(a.code,{children:`data-ending-style`}),`.`]}),`
`,r(a.li,{children:[`Browse the `,n(a.a,{href:`/components/dialog`,children:`Dialog`}),` and `,n(a.a,{href:`/components/select`,children:`Select`}),` component references.`]}),`
`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/overview/quick-start`,title:`Quick Start`,description:`Install @subf/ui and build your first accessible, unstyled SolidJS 2.0 component.`,section:`Overview`,packagePath:``,baseUiHref:``,headings:[{depth:2,text:`Installation`,slug:`installation`},{depth:2,text:`Set up styling`,slug:`set-up-styling`},{depth:2,text:`Render a component`,slug:`render-a-component`},{depth:2,text:`Next steps`,slug:`next-steps`}],get children(){return e(o,n)}})},l={},u={title:`Quick Start`,description:`Install @subf/ui and build your first accessible, unstyled SolidJS 2.0 component.`,section:`Overview`};export{c as default,u as frontmatter,l as route};