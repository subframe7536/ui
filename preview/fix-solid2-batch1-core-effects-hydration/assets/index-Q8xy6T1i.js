import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` components can be animated using CSS transitions, CSS animations, or JavaScript animation libraries. Closing elements stay mounted until their animations finish, and each component exposes data attributes specifically for enter and exit transitions.`]}),`
`,t(a.h2,{id:`css-transitions`,children:`CSS transitions`}),`
`,t(a.p,{children:`Use the following attributes for creating transitions when a component becomes visible or hidden:`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`[data-starting-style]`}),` corresponds to the initial style to transition from on mount.`]}),`
`,n(a.li,{children:[t(a.code,{children:`[data-ending-style]`}),` corresponds to the final style to transition to while closing.`]}),`
`]}),`
`,t(a.p,{children:`Transitions are recommended over CSS animations because a transition can be smoothly canceled midway. For example, if the user closes a popup before it finishes opening, a CSS transition smoothly reverses to its closed state without abrupt jumps.`}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  box-sizing</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">border-box</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  padding</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1k5ro0">rem</span><span class="__shiki_1xjoh3"> 1.5</span><span class="__shiki_1k5ro0">rem</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  background-color</span><span class="__shiki_1zt9fc">: canvas;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform-origin</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--transform-origin</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition</span><span class="__shiki_1zt9fc">:</span></span>
<span class="line"><span class="__shiki_1zt9fc">    transform </span><span class="__shiki_1xjoh3">150</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    opacity </span><span class="__shiki_1xjoh3">150</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-starting-style</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0.9</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Popup {
  box-sizing: border-box;
  padding: 1rem 1.5rem;
  background-color: canvas;
  transform-origin: var(--transform-origin);
  transition:
    transform 150ms,
    opacity 150ms;

  &[data-starting-style],
  &[data-ending-style] {
    opacity: 0;
    transform: scale(0.9);
  }
}`,title:`popover.css`}),`
`,t(a.p,{children:`With UnoCSS or Tailwind CSS:`}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Popover } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/popover'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AnimatedPopover</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Popover.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_1zt9fc">>Open&#x3C;/</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"origin-(--transform-origin) transition-[transform,opacity] duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Popup content</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Popover.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Popover } from '@subf/ui/popover'

export default function AnimatedPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger>Open</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8}>
          <Popover.Popup class="origin-(--transform-origin) transition-[transform,opacity] duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            Popup content
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}`,title:`popover.tsx`}),`
`,t(a.h2,{id:`css-animations`,children:`CSS animations`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`[data-open]`}),` and `,t(a.code,{children:`[data-closed]`}),` (or `,t(a.code,{children:`[data-ending-style]`}),`) to trigger `,t(a.code,{children:`@keyframes`}),` animations when a component becomes visible or hidden:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">@keyframes</span><span class="__shiki_2c9pt5"> scaleIn</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_29s5v0">  from</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0.9</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_29s5v0">  to</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">@keyframes</span><span class="__shiki_2c9pt5"> scaleOut</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_29s5v0">  from</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_29s5v0">  to</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0.9</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-open</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  animation</span><span class="__shiki_1zt9fc">: scaleIn </span><span class="__shiki_1xjoh3">250</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease-out</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-closed</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  animation</span><span class="__shiki_1zt9fc">: scaleOut </span><span class="__shiki_1xjoh3">250</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1xjoh3"> ease-in</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes scaleOut {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.9);
  }
}

.Popup[data-open] {
  animation: scaleIn 250ms ease-out;
}

.Popup[data-closed] {
  animation: scaleOut 250ms ease-in;
}`,title:`popover.css`}),`
`,t(a.h2,{id:`java-script-animations`,children:`JavaScript animations`}),`
`,n(a.p,{children:[`JavaScript animation libraries need the popup to stay rendered while its exit animation plays, and `,t(a.code,{children:`@subf/ui`}),` needs to know when that animation is over.`]}),`
`,n(a.p,{children:[`When a popup closes, `,t(a.code,{children:`open`}),` becomes `,t(a.code,{children:`false`}),` right away, while the popup stays rendered in a closing phase until its closing animation finishes. `,t(a.code,{children:`@subf/ui`}),` automatically detects CSS transitions, CSS animations, and Web Animations API animations on the popup element. Once the animation ends, the popup is removed from the DOM (or hidden if the `,t(a.code,{children:`<Portal>`}),` has `,t(a.code,{children:`keepMounted`}),`), and `,t(a.code,{children:`onOpenChangeComplete(false)`}),` fires.`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[`Pass `,t(a.code,{children:`keepMounted`}),` on portals or panels (`,t(a.code,{children:`Dialog.Portal`}),`, `,t(a.code,{children:`Popover.Portal`}),`, `,t(a.code,{children:`Collapsible.Panel`}),`, `,t(a.code,{children:`Accordion.Panel`}),`, `,t(a.code,{children:`Tabs.Panel`}),`) to keep elements mounted in the DOM while closed.`]}),`
`,n(a.li,{children:[`Use `,t(a.code,{children:`onOpenChangeComplete={(open) => ...}`}),` on overlay roots (`,t(a.code,{children:`Dialog.Root`}),`, `,t(a.code,{children:`Popover.Root`}),`, `,t(a.code,{children:`Select.Root`}),`, `,t(a.code,{children:`Menu.Root`}),`, `,t(a.code,{children:`Drawer.Root`}),`, etc.) to run side effects only after exit animations complete.`]}),`
`]}),`
`,t(a.h3,{id:`manual-unmounting`,children:`Manual unmounting`}),`
`,n(a.p,{children:[`Use manual unmounting when `,t(a.code,{children:`@subf/ui`}),` cannot detect your closing animation (for example, a custom JS animation loop that does not use CSS or Web Animations), or when the popup should stay in its closing phase until an external operation completes.`]}),`
`,n(a.p,{children:[`Call `,t(a.code,{children:`eventDetails.preventUnmountOnClose()`}),` inside `,t(a.code,{children:`onOpenChange`}),` when the component closes, then call `,t(a.code,{children:`actionsRef.unmount()`}),` once the animation finishes. This ends the closing phase and fires `,t(a.code,{children:`onOpenChangeComplete(false)`}),`. Whether the popup leaves the DOM is still decided by `,t(a.code,{children:`keepMounted`}),`.`]}),`
`,n(a.p,{children:[`If you need to `,t(a.code,{children:`await`}),` an async operation before closing, control `,t(a.code,{children:`open`}),` and keep it `,t(a.code,{children:`true`}),` while you wait. After the `,t(a.code,{children:`await`}),`, call `,t(a.code,{children:`eventDetails.preventUnmountOnClose()`}),` and then set `,t(a.code,{children:`open`}),` to `,t(a.code,{children:`false`}),`. Do not call `,t(a.code,{children:`preventUnmountOnClose()`}),` before the `,t(a.code,{children:`await`}),`, because an open request arriving while you wait clears it, and only call it once you have decided to close (since `,t(a.code,{children:`cancel()`}),` has no effect after an `,t(a.code,{children:`await`}),`). Note that `,t(a.a,{href:`/components/navigation-menu`,children:`Navigation Menu`}),` only accepts `,t(a.code,{children:`preventUnmountOnClose()`}),` synchronously in `,t(a.code,{children:`onValueChange`}),`.`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Popover } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/popover'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ManualUnmountPopover</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> actionsRef</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Popover</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Actions</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Popover.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextOpen</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">nextOpen) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          eventDetails.</span><span class="__shiki_27bdsv">preventUnmountOnClose</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1cd83c">          // Run custom JS exit animation, then call actionsRef?.unmount()</span></span>
<span class="line"><span class="__shiki_1zt9fc">          window.</span><span class="__shiki_27bdsv">setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actionsRef?.</span><span class="__shiki_27bdsv">unmount</span><span class="__shiki_1zt9fc">(), </span><span class="__shiki_1xjoh3">200</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setOpen</span><span class="__shiki_1zt9fc">(nextOpen)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      actionsRef</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">actions</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        actionsRef </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> actions</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_1zt9fc">>Trigger&#x3C;/</span><span class="__shiki_xbrvme">Popover.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_1zt9fc">>Popup&#x3C;/</span><span class="__shiki_xbrvme">Popover.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Popover.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Popover.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Popover.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Popover } from '@subf/ui/popover'
import { createSignal } from 'solid-js'

export default function ManualUnmountPopover() {
  const [open, setOpen] = createSignal(false)
  let actionsRef: Popover.Root.Actions | undefined

  return (
    <Popover.Root
      open={open()}
      onOpenChange={(nextOpen, eventDetails) => {
        if (!nextOpen) {
          eventDetails.preventUnmountOnClose()
          // Run custom JS exit animation, then call actionsRef?.unmount()
          window.setTimeout(() => actionsRef?.unmount(), 200)
        }
        setOpen(nextOpen)
      }}
      actionsRef={(actions) => {
        actionsRef = actions
      }}
    >
      <Popover.Trigger>Trigger</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8}>
          <Popover.Popup>Popup</Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}`,title:`manual-unmount.tsx`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/animation`,path:`handbook/animation/index`},e)),c={info:{title:`Animation`,description:`A guide to animating @subf/ui components with CSS transitions, CSS animations, and manual unmounting.`,section:`Handbook`},metadata:{title:`Animation — @subf/ui`,description:`A guide to animating @subf/ui components with CSS transitions, CSS animations, and manual unmounting.`,meta:[{property:`og:title`,content:`Animation — @subf/ui`},{property:`og:description`,content:`A guide to animating @subf/ui components with CSS transitions, CSS animations, and manual unmounting.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/animation`},{name:`twitter:title`,content:`Animation — @subf/ui`},{name:`twitter:description`,content:`A guide to animating @subf/ui components with CSS transitions, CSS animations, and manual unmounting.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/animation`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/animation`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/handbook/animation.md`}]}},l={title:`Animation`,description:`A guide to animating @subf/ui components with CSS transitions, CSS animations, and manual unmounting.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/animation`},u=[{depth:2,text:`CSS transitions`,slug:`css-transitions`},{depth:2,text:`CSS animations`,slug:`css-animations`},{depth:2,text:`JavaScript animations`,slug:`java-script-animations`},{depth:3,text:`Manual unmounting`,slug:`manual-unmounting`}];export{s as default,l as frontmatter,u as headings,c as route};