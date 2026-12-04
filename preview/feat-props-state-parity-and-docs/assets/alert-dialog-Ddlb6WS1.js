import{G as e,R as t,g as n,h as r,rt as i,w as a}from"./base-BzEFiu-D.js";import{i as o,n as s,r as c,t as l}from"./mdx-AgiKBaDc.js";import{n as u,r as d,t as f}from"./DialogViewport-B-rqqV7i.js";import{i as p,n as m,o as h,r as g,s as _,t as v}from"./DialogTrigger-DE6Kctze.js";function y(t){return e(g,i(t,{modal:!0,disablePointerDismissal:!0,role:`alertdialog`}))}function b(t){return e(v,t)}var x=t(`<div class="mt-6 flex justify-end gap-2"><!$><!/><!$><!/>`);function S(){return e(y,{get children(){return[e(b,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-red-600 shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2 dark:text-red-400`,children:`Discard draft`}),e(p,{get children(){return[e(d,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(f,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(u,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,children:`Discard draft?`}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,children:`You can’t undo this action. Clicking outside this dialog will not dismiss it—choose an action or press Escape.`}),(()=>{var t=r(x),i=t.firstChild,[o,s]=n(i.nextSibling),c=o.nextSibling,[l,u]=n(c.nextSibling);return a(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Cancel`}),o,s),a(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Discard`}),l,u),t})()]}})}})]}})]}})}function C(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},o(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:u}=t;return a||T(`Demo`,!0),n||T(`CodeBlock`,!0),u||T(`PropsTable`,!0),i||T(`DataAttributesTable`,!0),r||T(`CssVarsTable`,!0),c(l,{children:[s(a,{preview:s(S,{}),title:`BasicAlertDialog.tsx`,children:s(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicAlertDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium text-red-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Discard draft</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold"</span><span class="__shiki_1zt9fc">>Discard draft?&#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-gray-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              You can’t undo this action. Clicking outside this dialog will not dismiss it—choose an</span></span>
<span class="line"><span class="__shiki_1zt9fc">              action or press Escape.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-6 flex justify-end gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Cancel</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Discard</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { AlertDialog } from '@subf/ui/alert-dialog'

export function BasicAlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger class="inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium text-red-600">
        Discard draft
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <AlertDialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <AlertDialog.Popup class="w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <AlertDialog.Title class="text-base font-semibold">Discard draft?</AlertDialog.Title>
            <AlertDialog.Description class="mt-2 text-sm text-gray-600">
              You can’t undo this action. Clicking outside this dialog will not dismiss it—choose an
              action or press Escape.
            </AlertDialog.Description>
            <div class="mt-6 flex justify-end gap-2">
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium">
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white">
                Discard
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}`,lang:`tsx`,title:`BasicAlertDialog.tsx`})}),`
`,s(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,s(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,s(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { AlertDialog } from '@subf/ui/alert-dialog'

export default () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger />
    <AlertDialog.Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Viewport>
        <AlertDialog.Popup>
          <AlertDialog.Title />
          <AlertDialog.Description />
          <AlertDialog.Close />
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  </AlertDialog.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,s(t.h2,{id:`detached-triggers-payloads`,children:`Detached triggers & payloads`}),`
`,c(t.p,{children:[`Create a shared handle with `,s(t.code,{children:`AlertDialog.createHandle<Payload>()`}),` to place `,s(t.code,{children:`AlertDialog.Trigger`}),` elements outside `,s(t.code,{children:`AlertDialog.Root`}),`, pass typed payloads per trigger, or open and close the alert dialog imperatively.`]}),`
`,s(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> confirmHandle</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> AlertDialog.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DetachedAlertDialogExample</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">confirmHandle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ item: </span><span class="__shiki_141hbl">'Draft 1'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Delete Draft 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">confirmHandle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc">>Delete </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload?.item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">?&#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc">>You can’t undo this action.&#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">>Cancel&#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">>Delete&#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { AlertDialog } from '@subf/ui/alert-dialog'

const confirmHandle = AlertDialog.createHandle<{ item: string }>()

export function DetachedAlertDialogExample() {
  return (
    <>
      <AlertDialog.Trigger handle={confirmHandle} payload={{ item: 'Draft 1' }}>
        Delete Draft 1
      </AlertDialog.Trigger>

      <AlertDialog.Root handle={confirmHandle}>
        {({ payload }) => (
          <AlertDialog.Portal>
            <AlertDialog.Backdrop />
            <AlertDialog.Viewport>
              <AlertDialog.Popup>
                <AlertDialog.Title>Delete {payload?.item}?</AlertDialog.Title>
                <AlertDialog.Description>You can’t undo this action.</AlertDialog.Description>
                <AlertDialog.Close>Cancel</AlertDialog.Close>
                <AlertDialog.Close>Delete</AlertDialog.Close>
              </AlertDialog.Popup>
            </AlertDialog.Viewport>
          </AlertDialog.Portal>
        )}
      </AlertDialog.Root>
    </>
  )
}`,lang:`tsx`,title:`DetachedTriggersAlertDialog.tsx`}),`
`,s(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,s(t.h3,{id:`root`,children:`Root`}),`
`,c(t.p,{children:[`Groups all parts of the alert dialog. Does not render its own HTML element. Always enforces `,s(t.code,{children:`modal={true}`}),`, `,s(t.code,{children:`disablePointerDismissal={true}`}),`, and `,s(t.code,{children:`role="alertdialog"`}),`.`]}),`
`,s(u,{rows:[{name:`open`,type:`boolean`,description:`Whether the alert dialog is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the alert dialog is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: AlertDialogRootChangeEventDetails) => void`,description:`Event handler called when the alert dialog is opened or closed.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Event handler called after enter or exit animations finish.`},{name:`handle`,type:`AlertDialogHandle<Payload>`,description:`Handle created via AlertDialog.createHandle() for detached triggers and imperative control.`},{name:`triggerId`,type:`string | null`,description:`Controlled ID of the trigger currently paired with the alert dialog.`},{name:`defaultTriggerId`,type:`string | null`,description:`Initial ID of the trigger paired with the alert dialog (uncontrolled).`},{name:`actionsRef`,type:`(actions: AlertDialogRootActions) => void`,description:`Callback ref exposing imperative actions (close).`},{name:`children`,type:`JSX.Element | (({ payload }) => JSX.Element)`,description:`Alert dialog content or a render function receiving the active trigger payload.`}]}),`
`,s(t.h3,{id:`trigger`,children:`Trigger`}),`
`,c(t.p,{children:[`A button that opens the alert dialog. Renders a `,s(t.code,{children:`<button>`}),` element.`]}),`
`,s(u,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger ignores user interaction.`},{name:`handle`,type:`AlertDialogHandle<Payload>`,description:`Associates this trigger with a detached AlertDialog.Root sharing the same handle.`},{name:`payload`,type:`Payload`,description:`Reactive payload passed to AlertDialog.Root when this trigger opens it.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Whether the rendered element is a native button. Automatically false for non-button tag strings.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, disabled }.`},{name:`id`,type:`string`,description:"ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the dialog in controlled mode (with the DialogRoot `triggerId` prop)."}]}),`
`,s(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding alert dialog is open.`},{name:`data-disabled`,description:`Present when the trigger is disabled.`}]}),`
`,s(t.h3,{id:`portal`,children:`Portal`}),`
`,c(t.p,{children:[`Renders alert dialog content into a portal container (defaults to `,s(t.code,{children:`document.body`}),`).`]}),`
`,s(u,{rows:[{name:`container`,type:`Element | ShadowRoot | null`,description:`Parent element to render the portal into.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the portal mounted in the DOM while closed.`}]}),`
`,s(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,c(t.p,{children:[`An overlay displayed beneath the popup. Renders a `,s(t.code,{children:`<div>`}),` element.`]}),`
`,s(u,{rows:[{name:`forceRender`,type:`boolean`,defaultValue:`false`,description:`Whether the backdrop is forced to render even when nested.`}]}),`
`,s(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`}]}),`
`,s(t.h3,{id:`viewport`,children:`Viewport`}),`
`,c(t.p,{children:[`A positioning container for the alert dialog popup that can be made scrollable. Renders a `,s(t.code,{children:`<div>`}),` element.`]}),`
`,s(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`},{name:`data-nested`,description:`Present when the alert dialog is nested inside a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the alert dialog has nested dialogs open.`}]}),`
`,s(t.h3,{id:`popup`,children:`Popup`}),`
`,c(t.p,{children:[`A container for the alert dialog contents. Renders a `,s(t.code,{children:`<div>`}),` element with `,s(t.code,{children:`role="alertdialog"`}),` and `,s(t.code,{children:`aria-modal="true"`}),`.`]}),`
`,s(u,{rows:[{name:`initialFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the alert dialog opens.`},{name:`finalFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the alert dialog closes.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, transitionStatus, nested, nestedDialogOpen }.`}]}),`
`,s(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`},{name:`data-nested`,description:`Present when the alert dialog is nested within a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the alert dialog has nested dialogs open.`}]}),`
`,s(r,{rows:[{name:`--nested-dialogs`,description:`The number of nested dialogs that are currently open.`}]}),`
`,s(t.h3,{id:`title-description-close`,children:`Title, Description & Close`}),`
`,c(t.ul,{children:[`
`,c(t.li,{children:[s(t.strong,{children:s(t.code,{children:`AlertDialog.Title`})}),` — Renders an `,s(t.code,{children:`<h2>`}),` element automatically linked to `,s(t.code,{children:`AlertDialog.Popup`}),` via `,s(t.code,{children:`aria-labelledby`}),`.`]}),`
`,c(t.li,{children:[s(t.strong,{children:s(t.code,{children:`AlertDialog.Description`})}),` — Renders a `,s(t.code,{children:`<p>`}),` element automatically linked to `,s(t.code,{children:`AlertDialog.Popup`}),` via `,s(t.code,{children:`aria-describedby`}),`.`]}),`
`,c(t.li,{children:[s(t.strong,{children:s(t.code,{children:`AlertDialog.Close`})}),` — Renders a `,s(t.code,{children:`<button>`}),` element that closes the alert dialog on click (supports `,s(t.code,{children:`disabled`}),`, `,s(t.code,{children:`nativeButton`}),`, and `,s(t.code,{children:`data-disabled`}),`).`]}),`
`]}),`
`,s(t.h3,{id:`handle-create-handle`,children:`Handle & createHandle`}),`
`,c(t.p,{children:[`Call `,s(t.code,{children:`AlertDialog.createHandle<Payload>()`}),` to construct an `,s(t.code,{children:`AlertDialog.Handle<Payload>`}),` instance for imperative control and detached trigger coordination.`]}),`
`,s(u,{rows:[{name:`open(triggerId)`,type:`(triggerId: string | null) => void`,description:`Opens the alert dialog, optionally associating it with a registered trigger ID.`},{name:`openWithPayload(payload)`,type:`(payload: Payload) => void`,description:`Opens the alert dialog directly with the provided payload without pairing a trigger.`},{name:`close()`,type:`() => void`,description:`Closes the currently attached alert dialog.`},{name:`isOpen`,type:`boolean (readonly)`,description:`Reactive getter returning whether the attached alert dialog is currently open.`}]})]})}function w(e={}){let{wrapper:t}=Object.assign({},o(),e.components);return t?s(t,Object.assign({},e,{children:s(C,e)})):C(e)}function T(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var E=t=>{let n=o();return e(n.DocPage,{routePath:`/components/alert-dialog`,title:`Alert Dialog`,description:`A dialog that requires a user response to proceed, always modal with outside pointer dismissal disabled and role="alertdialog".`,section:`Components`,packagePath:`@subf/ui/alert-dialog`,baseUiHref:`https://base-ui.com/react/components/alert-dialog`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Detached triggers & payloads`,slug:`detached-triggers-payloads`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Title, Description & Close`,slug:`title-description-close`},{depth:3,text:`Handle & createHandle`,slug:`handle-create-handle`}],get children(){return e(w,t)}})},D={},O={title:`Alert Dialog`,description:`A dialog that requires a user response to proceed, always modal with outside pointer dismissal disabled and role="alertdialog".`,section:`Components`,package:`@subf/ui/alert-dialog`,baseUi:`https://base-ui.com/react/components/alert-dialog`};export{E as default,O as frontmatter,D as route};