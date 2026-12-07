import{q as e}from"./base-Ct-VKIit.js";import{i as t,n,r,t as i}from"./mdx-DdSQi0hM.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[n(a.h2,{id:`base-ui-events`,children:`Base UI events`}),`
`,r(a.p,{children:[`Interactive components in `,n(a.code,{children:`@subf/ui`}),` pass an `,n(a.code,{children:`eventDetails`}),` object as the second argument to change callbacks such as `,n(a.code,{children:`onOpenChange`}),` and `,n(a.code,{children:`onValueChange`}),`. This object exposes why the change occurred and lets you cancel or adjust the update:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ControlledDialog</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextOpen</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'outside-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setOpen</span><span class="__shiki_1zt9fc">(nextOpen)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">>Open dialog&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Unsaved changes&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'
import { createSignal } from 'solid-js'

export function ControlledDialog() {
  const [open, setOpen] = createSignal(false)

  return (
    <Dialog.Root
      open={open()}
      onOpenChange={(nextOpen, eventDetails) => {
        if (eventDetails.reason === 'outside-press') {
          eventDetails.cancel()
          return
        }
        setOpen(nextOpen)
      }}
    >
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Unsaved changes</Dialog.Title>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`Inspecting eventDetails`}),`
`,r(a.h3,{id:`common-event-details-fields`,children:[`Common `,n(a.code,{children:`eventDetails`}),` fields`]}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.code,{children:`reason`}),`: Identifies the interaction that triggered the change (for example `,n(a.code,{children:`'trigger-press'`}),`, `,n(a.code,{children:`'escape-key'`}),`, `,n(a.code,{children:`'outside-press'`}),`, `,n(a.code,{children:`'item-press'`}),`, `,n(a.code,{children:`'keyboard'`}),`, `,n(a.code,{children:`'imperative-action'`}),`, or `,n(a.code,{children:`'none'`}),`).`]}),`
`,r(a.li,{children:[n(a.code,{children:`event`}),`: The underlying native DOM `,n(a.code,{children:`Event`}),` (if triggered by a user interaction).`]}),`
`,r(a.li,{children:[n(a.code,{children:`cancel()`}),`: Cancels the state change so uncontrolled state does not update.`]}),`
`,r(a.li,{children:[n(a.code,{children:`allowPropagation()`}),`: Allows the underlying event to propagate to parent overlays when a component would otherwise stop it.`]}),`
`,r(a.li,{children:[n(a.code,{children:`isCanceled`}),` / `,n(a.code,{children:`isPropagationAllowed`}),`: Read-only flags reflecting whether `,n(a.code,{children:`cancel()`}),` or `,n(a.code,{children:`allowPropagation()`}),` was called.`]}),`
`]}),`
`,r(a.h2,{id:`preventing-subf-ui-from-handling-a-dom-event`,children:[`Preventing `,n(a.code,{children:`@subf/ui`}),` from handling a DOM event`]}),`
`,r(a.p,{children:[`Every DOM event handler on `,n(a.code,{children:`@subf/ui`}),` parts receives an augmented event with `,n(a.code,{children:`event.preventBaseUIHandler()`}),`. Call it inside your own handler to keep native browser behavior while opting out of the primitive's built-in handler:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GuardedTrigger</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_27bdsv">canOpen</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">props.</span><span class="__shiki_27bdsv">canOpen</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          event.</span><span class="__shiki_27bdsv">preventBaseUIHandler</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Open</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function GuardedTrigger(props: { canOpen: () => boolean }) {
  return (
    <Dialog.Trigger
      onClick={(event) => {
        if (!props.canOpen()) {
          event.preventBaseUIHandler()
        }
      }}
    >
      Open
    </Dialog.Trigger>
  )
}`,lang:`tsx`,title:`Preventing internal handler`}),`
`,n(a.h2,{id:`controlling-components-with-state`,children:`Controlling components with state`}),`
`,r(a.p,{children:[`All stateful components support both `,n(a.strong,{children:`uncontrolled`}),` (`,n(a.code,{children:`defaultValue`}),`, `,n(a.code,{children:`defaultOpen`}),`, `,n(a.code,{children:`defaultChecked`}),`) and `,n(a.strong,{children:`controlled`}),` (`,n(a.code,{children:`value`}),`, `,n(a.code,{children:`open`}),`, `,n(a.code,{children:`checked`}),` paired with `,n(a.code,{children:`onValueChange`}),`, `,n(a.code,{children:`onOpenChange`}),`, `,n(a.code,{children:`onCheckedChange`}),`) modes using standard SolidJS 2.0 signals:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NotificationsSwitch</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">checked</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setChecked</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_29s5v0"> checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">checked</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setChecked</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Switch } from '@subf/ui/switch'
import { createSignal } from 'solid-js'

export function NotificationsSwitch() {
  const [checked, setChecked] = createSignal(true)

  return (
    <Switch.Root checked={checked()} onCheckedChange={(next) => setChecked(next)}>
      <Switch.Thumb />
    </Switch.Root>
  )
}`,lang:`tsx`,title:`Controlled Switch with createSignal`})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/customization`,title:`Customization`,description:`Customize @subf/ui component behavior using change event details, preventBaseUIHandler(), and controlled state in SolidJS 2.0.`,section:`Handbook`,packagePath:``,baseUiHref:`https://base-ui.com/react/handbook/customization`,headings:[{depth:2,text:`Base UI events`,slug:`base-ui-events`},{depth:3,text:`Common eventDetails fields`,slug:`common-event-details-fields`},{depth:2,text:`Preventing @subf/ui from handling a DOM event`,slug:`preventing-subf-ui-from-handling-a-dom-event`},{depth:2,text:`Controlling components with state`,slug:`controlling-components-with-state`}],get children(){return e(o,n)}})},l={},u={title:`Customization`,description:`Customize @subf/ui component behavior using change event details, preventBaseUIHandler(), and controlled state in SolidJS 2.0.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/customization`};export{c as default,u as frontmatter,l as route};