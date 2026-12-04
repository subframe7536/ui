import{G as e}from"./base-t0GI2gr1.js";import{i as t,n,r,t as i}from"./mdx-DWsHzGyc.js";import{a,i as o,n as s,r as c,t as l}from"./MenuItem-lFRVp-7-.js";import{t as u}from"./Separator-Cnr-df64.js";import{t as d}from"./MenuTrigger-DXckSfXO.js";function f(){return e(a,{get children(){return[e(d,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Song`}),e(o,{get children(){return e(c,{sideOffset:8,class:`z-50 outline-none`,get children(){return e(s,{class:`min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(l,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Add to Library`}),e(l,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Add to Playlist`}),e(u,{class:`my-1 h-px bg-[var(--border)]`}),e(l,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Play Next`}),e(l,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Play Last`})]}})}})}})]}})}function p(e){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},t(),e.components),{CodeBlock:o,CssVarsTable:s,DataAttributesTable:c,Demo:l,PropsTable:u}=a;return l||h(`Demo`,!0),o||h(`CodeBlock`,!0),u||h(`PropsTable`,!0),c||h(`DataAttributesTable`,!0),s||h(`CssVarsTable`,!0),r(i,{children:[n(l,{preview:n(f,{}),title:`BasicMenu.tsx`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicMenuDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Song</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-44 rounded-xl border bg-white p-1 shadow-md"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Library</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Playlist</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"my-1 h-px bg-gray-200"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Play Next</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Play Last</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Menu } from '@subf/ui/menu'

export function BasicMenuDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger class="inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium">
        Song
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={8} class="z-50 outline-none">
          <Menu.Popup class="min-w-44 rounded-xl border bg-white p-1 shadow-md">
            <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Add to Library
            </Menu.Item>
            <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Add to Playlist
            </Menu.Item>
            <Menu.Separator class="my-1 h-px bg-gray-200" />
            <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Play Next
            </Menu.Item>
            <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Play Last
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,lang:`tsx`,title:`BasicMenu.tsx`})}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.LinkItem</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Menu } from '@subf/ui/menu'

export default () => (
  <Menu.Root>
    <Menu.Trigger />
    <Menu.Portal>
      <Menu.Backdrop />
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Arrow />
          <Menu.Item />
          <Menu.LinkItem />
          <Menu.Separator />
          <Menu.Group>
            <Menu.GroupLabel />
          </Menu.Group>
          <Menu.RadioGroup>
            <Menu.RadioItem>
              <Menu.RadioItemIndicator />
            </Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.CheckboxItem>
            <Menu.CheckboxItemIndicator />
          </Menu.CheckboxItem>
          <Menu.SubmenuRoot>
            <Menu.SubmenuTrigger />
          </Menu.SubmenuRoot>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,n(a.h2,{id:`api-reference`,children:`API Reference`}),`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n(a.p,{children:`Groups all parts of the menu. Does not render its own HTML element.`}),`
`,n(u,{rows:[{name:`open`,type:`boolean`,description:`Whether the menu is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the menu is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: MenuRootChangeEventDetails) => void`,description:`Event handler called when the menu is opened or closed.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Event handler called after enter or exit animations finish.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Locks scroll and inerting when open. Ignored on nested menus and hover opens.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Whether arrow-key navigation loops from the last item back to the first.`},{name:`highlightItemOnHover`,type:`boolean`,defaultValue:`true`,description:`Whether moving the pointer over items highlights them.`},{name:`orientation`,type:`'vertical' | 'horizontal'`,defaultValue:`'vertical'`,description:`Visual orientation controlling arrow-key navigation axis.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the menu ignores user interaction.`},{name:`closeParentOnEsc`,type:`boolean`,defaultValue:`false`,description:`In a submenu, closes the entire menu tree on Escape when true.`},{name:`handle`,type:`MenuHandle<Payload>`,description:`Handle created via Menu.createHandle() for detached triggers and imperative control.`}]}),`
`,n(a.h3,{id:`trigger`,children:`Trigger`}),`
`,r(a.p,{children:[`A button that opens the menu. Renders a `,n(a.code,{children:`<button>`}),` element.`]}),`
`,n(u,{rows:[{name:`openOnHover`,type:`boolean`,defaultValue:`false`,description:`Whether the menu also opens when the trigger is hovered.`},{name:`delay`,type:`number`,defaultValue:`100`,description:`Delay in milliseconds before opening on hover.`},{name:`closeDelay`,type:`number`,defaultValue:`0`,description:`Delay in milliseconds before closing after hover leave.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger ignores user interaction.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Set to false when rendering a non-button element via the render prop.`}]}),`
`,n(c,{rows:[{name:`data-popup-open`,description:`Present when the corresponding menu is open.`},{name:`data-pressed`,description:`Present when the trigger is pressed.`},{name:`data-disabled`,description:`Present when the trigger is disabled.`}]}),`
`,n(a.h3,{id:`positioner`,children:`Positioner`}),`
`,r(a.p,{children:[`Positions the menu popup against the trigger. Renders a `,n(a.code,{children:`<div>`}),` element.`]}),`
`,n(c,{rows:[{name:`data-open`,description:`Present when the menu popup is open.`},{name:`data-closed`,description:`Present when the menu popup is closed.`},{name:`data-nested`,description:`Present when the menu is a submenu.`},{name:`data-side`,description:`Resolved side relative to the anchor.`},{name:`data-align`,description:`Resolved alignment relative to the side.`},{name:`data-anchor-hidden`,description:`Present when the anchor is hidden.`}]}),`
`,n(s,{rows:[{name:`--anchor-width`,description:`Width of the anchor element.`},{name:`--anchor-height`,description:`Height of the anchor element.`},{name:`--available-width`,description:`Available width between anchor and viewport edge.`},{name:`--available-height`,description:`Available height between anchor and viewport edge.`},{name:`--transform-origin`,description:`Origin coordinates for scale/fade transitions.`},{name:`--positioner-width`,description:`Width of the positioner element.`},{name:`--positioner-height`,description:`Height of the positioner element.`}]}),`
`,n(a.h3,{id:`popup-items`,children:`Popup & Items`}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.strong,{children:n(a.code,{children:`Menu.Popup`})}),` — Renders a `,n(a.code,{children:`<div>`}),` container with `,n(a.code,{children:`role="menu"`}),` (or `,n(a.code,{children:`role="dialog"`}),` inside `,n(a.code,{children:`Menu.FilterProvider`}),`).`]}),`
`,r(a.li,{children:[n(a.strong,{children:n(a.code,{children:`Menu.Item`})}),` — Renders an interactive `,n(a.code,{children:`role="menuitem"`}),` item that closes the menu on click by default (`,n(a.code,{children:`closeOnClick={true}`}),`).`]}),`
`,r(a.li,{children:[n(a.strong,{children:n(a.code,{children:`Menu.LinkItem`})}),` — Renders an `,n(a.code,{children:`<a>`}),` element with `,n(a.code,{children:`role="menuitem"`}),` (`,n(a.code,{children:`closeOnClick={false}`}),` by default).`]}),`
`,r(a.li,{children:[r(a.strong,{children:[n(a.code,{children:`Menu.CheckboxItem`}),` & `,n(a.code,{children:`Menu.CheckboxItemIndicator`})]}),` — Toggles `,n(a.code,{children:`aria-checked`}),` and `,n(a.code,{children:`data-checked`}),` / `,n(a.code,{children:`data-unchecked`}),`.`]}),`
`,r(a.li,{children:[r(a.strong,{children:[n(a.code,{children:`Menu.RadioGroup`}),`, `,n(a.code,{children:`Menu.RadioItem`}),` & `,n(a.code,{children:`Menu.RadioItemIndicator`})]}),` — Manages single-selection radio items.`]}),`
`,r(a.li,{children:[r(a.strong,{children:[n(a.code,{children:`Menu.SubmenuRoot`}),` & `,n(a.code,{children:`Menu.SubmenuTrigger`})]}),` — Composes nested submenus with hover safe-polygon and arrow-key navigation.`]}),`
`,r(a.li,{children:[r(a.strong,{children:[n(a.code,{children:`Menu.FilterProvider`}),`, `,n(a.code,{children:`Menu.Input`}),`, `,n(a.code,{children:`Menu.List`}),`, `,n(a.code,{children:`Menu.Clear`}),`, `,n(a.code,{children:`Menu.Empty`}),`, `,n(a.code,{children:`Menu.useFilter`})]}),` — Enables searchable, virtually-focused filtering menus.`]}),`
`]})]})}function m(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(p,e)})):p(e)}function h(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var g=n=>{let r=t();return e(r.DocPage,{routePath:`/components/menu`,title:`Menu`,description:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`,section:`Components`,packagePath:`@subf/ui/menu`,baseUiHref:`https://base-ui.com/react/components/menu`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup & Items`,slug:`popup-items`}],get children(){return e(m,n)}})},_={},v={title:`Menu`,description:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`,section:`Components`,package:`@subf/ui/menu`,baseUi:`https://base-ui.com/react/components/menu`};export{g as default,v as frontmatter,_ as route};