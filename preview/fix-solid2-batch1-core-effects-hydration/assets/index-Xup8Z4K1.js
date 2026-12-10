import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[n(a.p,{children:[`In `,t(a.code,{children:`@subf/ui`}),`, every visual part accepts a `,t(a.code,{children:`render`}),` prop designed specifically for SolidJS 2.0's fine-grained JSX without element cloning.`]}),`
`,t(a.h2,{id:`composing-custom-components`,children:`Composing custom components`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`render`}),` prop to compose an `,t(a.code,{children:`@subf/ui`}),` part with your own SolidJS components. Most triggers render a `,t(a.code,{children:`<button>`}),` by default; pass a render function and spread `,t(a.code,{children:`props`}),` onto your custom component to replace it:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> MyButton</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ButtonHTMLAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">HTMLButtonElement</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">&#x26;</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">size</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_141hbl"> 'sm'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'md'</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomTriggerMenu</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">MyButton</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> size</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"md"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Open menu&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">>Profile&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Menu } from '@subf/ui/menu'
import type { JSX } from '@solidjs/web'

function MyButton(props: JSX.ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'md' }) {
  return <button {...props} />
}

export default function CustomTriggerMenu() {
  return (
    <Menu.Root>
      <Menu.Trigger render={(props) => <MyButton {...props} size="md" />}>Open menu</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.Item>Profile</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}`,title:`index.tsx`}),`
`,n(a.p,{children:[`Your custom component must forward `,t(a.code,{children:`ref`}),` and spread all received props onto its underlying DOM node so ARIA attributes, `,t(a.code,{children:`data-*`}),` hooks, refs, and event handlers remain connected.`]}),`
`,t(a.h2,{id:`composing-multiple-components`,children:`Composing multiple components`}),`
`,n(a.p,{children:[`When you need to compose multiple `,t(a.code,{children:`@subf/ui`}),` triggers together (such as attaching a tooltip to a dialog trigger), `,t(a.code,{children:`render`}),` functions can be nested as deeply as necessary:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ComposedTriggers</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tooltipProps</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">tooltipProps</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Open dialog&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">>Opens the settings dialog&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Settings&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Dialog } from '@subf/ui/dialog'
import { Tooltip } from '@subf/ui/tooltip'

export default function ComposedTriggers() {
  return (
    <Dialog.Root>
      <Tooltip.Root>
        <Tooltip.Trigger
          render={(tooltipProps) => <Dialog.Trigger {...tooltipProps}>Open dialog</Dialog.Trigger>}
        />
        <Tooltip.Portal>
          <Tooltip.Positioner sideOffset={8}>
            <Tooltip.Popup>Opens the settings dialog</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Settings</Dialog.Title>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,title:`index.tsx`}),`
`,t(a.h2,{id:`how-props-are-merged`,children:`How props are merged`}),`
`,n(a.p,{children:[`When composing parts or passing custom handlers, classes, styles, and refs, `,t(a.code,{children:`@subf/ui`}),` merges them predictably onto the rendered element:`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:t(a.code,{children:`class`})}),`: Class names are combined so both the outer part's classes and your custom classes apply. Both static values and `,t(a.code,{children:`(state) => ...`}),` callbacks are supported.`]}),`
`,n(a.li,{children:[t(a.strong,{children:t(a.code,{children:`style`})}),`: Style objects are merged, with user-supplied values taking precedence. Both static values and `,t(a.code,{children:`(state) => ...`}),` callbacks are supported.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Event handlers`}),`: User-supplied `,t(a.code,{children:`onClick`}),`, `,t(a.code,{children:`onKeyDown`}),`, `,t(a.code,{children:`onFocus`}),`, `,t(a.code,{children:`onBlur`}),`, etc. are composed with internal handlers. Calling `,t(a.a,{href:`/handbook/customization#preventing-base-ui-from-handling-a-dom-event`,children:t(a.code,{children:`event.preventBaseUIHandler()`})}),` skips subsequent internal handlers while keeping your handler active.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Refs`}),`: SolidJS 2.0 supports native array refs (`,t(a.code,{children:`ref={[props.ref, internalRef]}`}),`), so both your `,t(a.code,{children:`ref`}),` callback and every composed part's internal element reference point to the same DOM node.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Other attributes`}),`: For attributes set on both (such as `,t(a.code,{children:`id`}),` or `,t(a.code,{children:`title`}),`), the inner rendered element's value wins. Component props like `,t(a.code,{children:`disabled`}),` are read by each part separately, so a value on one part does not override another part's own prop.`]}),`
`]}),`
`,t(a.h2,{id:`changing-the-default-rendered-element`,children:`Changing the default rendered element`}),`
`,n(a.p,{children:[`You can also use the `,t(a.code,{children:`render`}),` prop to override the default HTML tag rendered by a part. For example, `,t(a.code,{children:`<Accordion.Header>`}),` renders an `,t(a.code,{children:`<h3>`}),` by default, and can be rendered as an `,t(a.code,{children:`<h2>`}),` to match your page's heading hierarchy:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> HeadingOverrideAccordion</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">h2</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">>What is @subf/ui?&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">>@subf/ui is a library of unstyled SolidJS 2.0 components.&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Accordion } from '@subf/ui/accordion'

export default function HeadingOverrideAccordion() {
  return (
    <Accordion.Root>
      <Accordion.Item>
        <Accordion.Header render={(props) => <h2 {...props} />}>
          <Accordion.Trigger>What is @subf/ui?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>@subf/ui is a library of unstyled SolidJS 2.0 components.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}`,title:`index.tsx`}),`
`,n(a.p,{children:[`When replacing a `,t(a.code,{children:`<button>`}),`-based part (such as `,t(a.code,{children:`Button`}),`, `,t(a.code,{children:`Dialog.Trigger`}),`, `,t(a.code,{children:`Menu.Trigger`}),`, or `,t(a.code,{children:`Select.Trigger`}),`) with a non-button element like `,t(a.code,{children:`<a>`}),` or `,t(a.code,{children:`<div>`}),`, pass `,t(a.code,{children:`nativeButton={false}`}),` so `,t(a.code,{children:`@subf/ui`}),` applies `,t(a.code,{children:`role="button"`}),`, keyboard activation, and `,t(a.code,{children:`aria-disabled`}),` automatically.`]}),`
`,t(a.h2,{id:`render-function`,children:`Render function`}),`
`,n(a.p,{children:[`The `,t(a.code,{children:`render`}),` function receives `,t(a.code,{children:`(props, state) => JSX.Element`}),`, giving you complete control over prop spreading and letting you render different content based on the component's reactive state:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomThumbSwitch</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">        render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> data-custom-checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.checked </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">state.checked </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'On'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Off'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Switch } from '@subf/ui/switch'

export default function CustomThumbSwitch() {
  return (
    <Switch.Root>
      <Switch.Thumb
        render={(props, state) => (
          <span {...props} data-custom-checked={state.checked ? '' : undefined}>
            {state.checked ? 'On' : 'Off'}
          </span>
        )}
      />
    </Switch.Root>
  )
}`,title:`switch.tsx`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/composition`,path:`handbook/composition/index`},e)),c={info:{title:`Composition`,description:`A guide to composing @subf/ui components with your own SolidJS 2.0 components using the render prop.`,section:`Handbook`},metadata:{title:`Composition — @subf/ui`,description:`A guide to composing @subf/ui components with your own SolidJS 2.0 components using the render prop.`,meta:[{property:`og:title`,content:`Composition — @subf/ui`},{property:`og:description`,content:`A guide to composing @subf/ui components with your own SolidJS 2.0 components using the render prop.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/composition`},{name:`twitter:title`,content:`Composition — @subf/ui`},{name:`twitter:description`,content:`A guide to composing @subf/ui components with your own SolidJS 2.0 components using the render prop.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/composition`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/composition`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/handbook/composition.md`}]}},l={title:`Composition`,description:`A guide to composing @subf/ui components with your own SolidJS 2.0 components using the render prop.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/composition`},u=[{depth:2,text:`Composing custom components`,slug:`composing-custom-components`},{depth:2,text:`Composing multiple components`,slug:`composing-multiple-components`},{depth:2,text:`How props are merged`,slug:`how-props-are-merged`},{depth:2,text:`Changing the default rendered element`,slug:`changing-the-default-rendered-element`},{depth:2,text:`Render function`,slug:`render-function`}];export{s as default,l as frontmatter,u as headings,c as route};