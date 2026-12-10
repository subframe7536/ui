import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[t(a.code,{children:`@subf/ui`}),` components are unstyled, ship zero CSS, and work with UnoCSS, Tailwind CSS, CSS Modules, or any other styling solution you prefer. You retain total control of your styling layer.`]}),`
`,t(a.h2,{id:`style-hooks`,children:`Style hooks`}),`
`,t(a.h3,{id:`css-classes`,children:`CSS classes`}),`
`,n(a.p,{children:[`Components that render an HTML element accept a `,t(a.code,{children:`class`}),` prop to style the element with CSS classes:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StyledThumb</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"SwitchThumb"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Switch } from '@subf/ui/switch'

export default function StyledThumb() {
  return (
    <Switch.Root>
      <Switch.Thumb class="SwitchThumb" />
    </Switch.Root>
  )
}`,title:`switch.tsx`}),`
`,n(a.p,{children:[`The prop can also be passed a reactive function that receives the component's `,t(a.code,{children:`state`}),` object as an argument:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StateStyledSwitch</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Switch } from '@subf/ui/switch'

export default function StateStyledSwitch() {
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
}`,title:`switch.tsx`}),`
`,t(a.h3,{id:`data-attributes`,children:`Data attributes`}),`
`,n(a.p,{children:[`Components provide `,t(a.code,{children:`data-*`}),` attributes designed for styling their states. For example, `,t(a.a,{href:`/components/switch`,children:`Switch`}),` can be styled using `,t(a.code,{children:`[data-checked]`}),` and `,t(a.code,{children:`[data-unchecked]`}),`, and popups expose `,t(a.code,{children:`[data-open]`}),`, `,t(a.code,{children:`[data-closed]`}),`, `,t(a.code,{children:`[data-side]`}),`, `,t(a.code,{children:`[data-align]`}),`, `,t(a.code,{children:`[data-starting-style]`}),`, and `,t(a.code,{children:`[data-ending-style]`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.SwitchThumb</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-checked</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  background-color</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">green</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.SwitchThumb[data-checked] {
  background-color: green;
}`,title:`switch.css`}),`
`,t(a.h3,{id:`css-variables`,children:`CSS variables`}),`
`,n(a.p,{children:[`Components expose CSS custom properties to aid in styling, often containing dynamic numeric values for sizing or transform calculations. For example, `,t(a.a,{href:`/components/popover`,children:`Popover`}),` exposes CSS variables such as `,t(a.code,{children:`--available-height`}),`, `,t(a.code,{children:`--anchor-width`}),`, and `,t(a.code,{children:`--transform-origin`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  min-width</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--anchor-width</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform-origin</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--transform-origin</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Popup {
  min-width: var(--anchor-width);
  max-height: var(--available-height);
  transform-origin: var(--transform-origin);
}`,title:`popover.css`}),`
`,t(a.p,{children:`Check each component's API reference for a complete list of available data attributes and CSS variables.`}),`
`,t(a.h3,{id:`style-prop`,children:`Style prop`}),`
`,n(a.p,{children:[`Components that render an HTML element accept a `,t(a.code,{children:`style`}),` prop as a CSS object, CSS string, or a reactive function receiving the component's `,t(a.code,{children:`state`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> InlineStyledThumb</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">        style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({</span></span>
<span class="line"><span class="__shiki_1zt9fc">          height: </span><span class="__shiki_141hbl">'20px'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          backgroundColor: state.checked </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'green'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'gray'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        })</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Switch } from '@subf/ui/switch'

export default function InlineStyledThumb() {
  return (
    <Switch.Root>
      <Switch.Thumb
        style={(state) => ({
          height: '20px',
          backgroundColor: state.checked ? 'green' : 'gray',
        })}
      />
    </Switch.Root>
  )
}`,title:`switch.tsx`}),`
`,t(a.h2,{id:`uno-css-tailwind-css`,children:`UnoCSS & Tailwind CSS`}),`
`,n(a.p,{children:[`Apply utility classes and `,t(a.code,{children:`data-[...]`}),` attribute variants to each part via the `,t(a.code,{children:`class`}),` prop:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ExampleMenu</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center rounded-md border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[popup-open]:bg-neutral-800 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Song</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"origin-(--transform-origin) border border-neutral-950 bg-white py-1 text-neutral-950 outline-none transition data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Library</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Playlist</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Menu } from '@subf/ui/menu'

export default function ExampleMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center rounded-md border border-neutral-950 bg-white px-3 text-sm text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[popup-open]:bg-neutral-800 dark:focus-visible:outline-white">
        Song
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-none" sideOffset={8}>
          <Menu.Popup class="origin-(--transform-origin) border border-neutral-950 bg-white py-1 text-neutral-950 outline-none transition data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white">
            <Menu.Item class="flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950">
              Add to Library
            </Menu.Item>
            <Menu.Item class="flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950">
              Add to Playlist
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,title:`menu.tsx`}),`
`,t(a.h2,{id:`css-modules`,children:`CSS Modules`}),`
`,n(a.p,{children:[`Apply custom CSS classes to each part via the `,t(a.code,{children:`class`}),` prop, then style those classes and their `,t(a.code,{children:`data-*`}),` selectors in a CSS Modules file:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> styles </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> './menu.module.css'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ExampleMenu</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Button</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Song&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Positioner</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Popup</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Add to Library&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Add to Playlist&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Menu } from '@subf/ui/menu'
import styles from './menu.module.css'

export default function ExampleMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger class={styles.Button}>Song</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class={styles.Positioner} sideOffset={8}>
          <Menu.Popup class={styles.Popup}>
            <Menu.Item class={styles.Item}>Add to Library</Menu.Item>
            <Menu.Item class={styles.Item}>Add to Playlist</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,title:`menu.tsx`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/styling`,path:`handbook/styling/index`},e)),c={info:{title:`Styling`,description:`A guide to styling @subf/ui components with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`,section:`Handbook`},metadata:{title:`Styling — @subf/ui`,description:`A guide to styling @subf/ui components with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`,meta:[{property:`og:title`,content:`Styling — @subf/ui`},{property:`og:description`,content:`A guide to styling @subf/ui components with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/styling`},{name:`twitter:title`,content:`Styling — @subf/ui`},{name:`twitter:description`,content:`A guide to styling @subf/ui components with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/styling`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/styling`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/handbook/styling.md`}]}},l={title:`Styling`,description:`A guide to styling @subf/ui components with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/styling`},u=[{depth:2,text:`Style hooks`,slug:`style-hooks`},{depth:3,text:`CSS classes`,slug:`css-classes`},{depth:3,text:`Data attributes`,slug:`data-attributes`},{depth:3,text:`CSS variables`,slug:`css-variables`},{depth:3,text:`Style prop`,slug:`style-prop`},{depth:2,text:`UnoCSS & Tailwind CSS`,slug:`uno-css-tailwind-css`},{depth:2,text:`CSS Modules`,slug:`css-modules`}];export{s as default,l as frontmatter,u as headings,c as route};