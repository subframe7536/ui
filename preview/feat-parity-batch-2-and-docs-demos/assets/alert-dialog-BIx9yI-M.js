import{G as e,M as t,R as n,Z as r,g as i,h as a,rt as o,w as s}from"./base-BR8VIg1r.js";import{i as c,n as l,r as u,t as d}from"./mdx-CJGk-9D5.js";import{n as f,r as p,t as m}from"./DialogViewport-Dr1CBqiR.js";import{i as h,n as g,o as _,r as v,s as y,t as b}from"./DialogTrigger-7Lm-U3pt.js";import{t as x}from"./DialogHandle-BRVCKRNh.js";import{c as S,d as C,l as w,t as T,u as E}from"./MenuRoot-DRs67UOa.js";import{t as D}from"./MenuTrigger-BZPI8RHm.js";import{t as O}from"./Separator-Bfrbs4eB.js";function k(t){return e(v,o(t,{modal:!0,disablePointerDismissal:!0,role:`alertdialog`}))}function A(t){return e(b,t)}var j=class extends x{};function M(){return new j}var N=n(`<div class="mt-6 flex justify-end gap-2"><!$><!/><!$><!/>`);function P(){return e(k,{get children(){return[e(A,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-red-600 shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2 dark:text-red-400`,children:`Discard draft`}),e(h,{get children(){return[e(p,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(m,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(f,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(g,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,children:`Discard draft?`}),e(_,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,children:`You can’t undo this action. Clicking outside this dialog will not dismiss it—choose an action or press Escape.`}),(()=>{var t=a(N),n=t.firstChild,[r,o]=i(n.nextSibling),c=r.nextSibling,[l,u]=i(c.nextSibling);return s(t,e(y,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Cancel`}),r,o),s(t,e(y,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Discard`}),l,u),t})()]}})}})]}})]}})}var F=n(`<span class="i-lucide:chevron-down size-4">`),I=n(`<div class="mt-5 flex justify-end gap-2"><!$><!/><!$><!/>`);function L(){let[t,n]=r(!1);return[e(T,{get children(){return[e(D,{class:`inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900`,get children(){return[`Actions`,a(F)]}}),e(w,{get children(){return e(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return e(E,{class:`min-w-40 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950`,get children(){return[e(C,{class:`flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:bg-neutral-900 data-[highlighted]:text-white dark:text-neutral-200 dark:data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:text-neutral-900`,children:`Duplicate`}),e(O,{class:`my-1 h-px bg-neutral-200 dark:bg-neutral-800`}),e(C,{onClick:()=>n(!0),class:`flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-red-600 outline-none data-[highlighted]:bg-red-600 data-[highlighted]:text-white dark:text-red-400`,children:`Delete project...`})]}})}})}})]}}),e(k,{get open(){return t()},onOpenChange:e=>n(e),get children(){return e(h,{get children(){return[e(p,{class:`fixed inset-0 z-50 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(f,{class:`fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950`,get children(){return[e(g,{class:`text-base font-semibold text-neutral-900 dark:text-neutral-100`,children:`Delete project?`}),e(_,{class:`mt-2 text-sm text-neutral-600 dark:text-neutral-300`,children:`This action permanently deletes the project and cannot be undone.`}),(()=>{var t=a(I),n=t.firstChild,[r,o]=i(n.nextSibling),c=r.nextSibling,[l,u]=i(c.nextSibling);return s(t,e(y,{class:`inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900`,children:`Cancel`}),r,o),s(t,e(y,{class:`inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700`,children:`Delete`}),l,u),t})()]}})]}})}})]}var R=n(`<div class="flex flex-wrap gap-2"><!$><!/><!$><!/><!$><!/>`),z=n(`<strong>`),B=n(`<div class="mt-5 flex justify-end gap-2"><!$><!/><!$><!/>`),V=M();function H(){var n=a(R),r=n.firstChild,[o,c]=i(r.nextSibling),l=o.nextSibling,[u,d]=i(l.nextSibling),m=u.nextSibling,[v,b]=i(m.nextSibling);return s(n,e(A,{handle:V,payload:{item:`Draft invoice #104`},class:`inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900`,children:`Discard draft`}),o,c),s(n,e(A,{handle:V,payload:{item:`API key prod-9f2a`},class:`inline-flex h-9 items-center rounded-lg border border-red-300 bg-white px-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-neutral-950 dark:text-red-400`,children:`Revoke API key`}),u,d),s(n,e(k,{handle:V,children:({payload:n})=>e(h,{get children(){return[e(p,{class:`fixed inset-0 z-50 bg-black/40`}),e(f,{class:`fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950`,get children(){return[e(g,{class:`text-base font-semibold text-neutral-900 dark:text-neutral-100`,children:`Confirm removal`}),e(_,{class:`mt-2 text-sm text-neutral-600 dark:text-neutral-300`,get children(){return[`Are you sure you want to remove `,(()=>{var e=a(z);return s(e,t(()=>n?.item)),e})(),`?`]}}),(()=>{var t=a(B),n=t.firstChild,[r,o]=i(n.nextSibling),c=r.nextSibling,[l,u]=i(c.nextSibling);return s(t,e(y,{class:`inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-200`,children:`Cancel`}),r,o),s(t,e(y,{class:`inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white`,children:`Confirm`}),l,u),t})()]}})]}})}),v,b),n}function U(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},c(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||G(`Demo`,!0),n||G(`CodeBlock`,!0),o||G(`PropsTable`,!0),i||G(`DataAttributesTable`,!0),r||G(`CssVarsTable`,!0),u(d,{children:[l(a,{preview:l(P,{}),title:`BasicAlertDialog.tsx`,children:l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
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
`,l(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,l(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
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
`,l(t.h2,{id:`detached-triggers-payloads`,children:`Detached triggers & payloads`}),`
`,u(t.p,{children:[`Create a shared handle with `,l(t.code,{children:`AlertDialog.createHandle<Payload>()`}),` to place `,l(t.code,{children:`AlertDialog.Trigger`}),` elements outside `,l(t.code,{children:`AlertDialog.Root`}),`, pass typed payloads per trigger, or open and close the alert dialog imperatively.`]}),`
`,l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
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
`,l(t.h2,{id:`examples`,children:`Examples`}),`
`,l(t.h3,{id:`open-from-a-menu`,children:`Open from a menu`}),`
`,u(t.p,{children:[`Control `,l(t.code,{children:`<AlertDialog.Root>`}),` with a signal when opening a confirmation dialog from a `,l(t.code,{children:`<Menu.Item>`}),` so the menu closes cleanly while the alert dialog opens.`]}),`
`,l(a,{preview:l(L,{}),title:`AlertDialogOpenFromMenu.tsx`,children:l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AlertDialogOpenFromMenuDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">dialogOpen</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDialogOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Actions</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:chevron-down size-4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-40 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:bg-neutral-900 data-[highlighted]:text-white dark:text-neutral-200 dark:data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:text-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Duplicate</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"my-1 h-px bg-neutral-200 dark:bg-neutral-800"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDialogOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-red-600 outline-none data-[highlighted]:bg-red-600 data-[highlighted]:text-white dark:text-red-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Delete project...</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_29s5v0"> open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dialogOpen</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDialogOpen</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Delete project?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              This action permanently deletes the project and cannot be undone.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-5 flex justify-end gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Cancel</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Delete</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { AlertDialog } from '@subf/ui/alert-dialog'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function AlertDialogOpenFromMenuDemo() {
  const [dialogOpen, setDialogOpen] = createSignal(false)

  return (
    <>
      <Menu.Root>
        <Menu.Trigger class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900">
          Actions
          <span class="i-lucide:chevron-down size-4" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} class="z-50 outline-none">
            <Menu.Popup class="min-w-40 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
              <Menu.Item class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:bg-neutral-900 data-[highlighted]:text-white dark:text-neutral-200 dark:data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:text-neutral-900">
                Duplicate
              </Menu.Item>
              <Menu.Separator class="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />
              <Menu.Item
                onClick={() => setDialogOpen(true)}
                class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-red-600 outline-none data-[highlighted]:bg-red-600 data-[highlighted]:text-white dark:text-red-400"
              >
                Delete project...
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <AlertDialog.Root open={dialogOpen()} onOpenChange={(next) => setDialogOpen(next)}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop class="fixed inset-0 z-50 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <AlertDialog.Popup class="fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
            <AlertDialog.Title class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Delete project?
            </AlertDialog.Title>
            <AlertDialog.Description class="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              This action permanently deletes the project and cannot be undone.
            </AlertDialog.Description>
            <div class="mt-5 flex justify-end gap-2">
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700">
                Delete
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  )
}`,lang:`tsx`,title:`AlertDialogOpenFromMenu.tsx`})}),`
`,l(t.h3,{id:`detached-triggers-with-payload`,children:`Detached triggers with payload`}),`
`,u(t.p,{children:[`Create a handle with `,l(t.code,{children:`AlertDialog.createHandle()`}),` to share a single alert dialog across multiple triggers with typed per-trigger payloads.`]}),`
`,l(a,{preview:l(H,{}),title:`AlertDialogDetachedTriggers.tsx`,children:l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { AlertDialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/alert-dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> deleteHandle</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> AlertDialog.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AlertDialogDetachedTriggersDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">deleteHandle</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ item: </span><span class="__shiki_141hbl">'Draft invoice #104'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Discard draft</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">deleteHandle</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ item: </span><span class="__shiki_141hbl">'API key prod-9f2a'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border border-red-300 bg-white px-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-neutral-950 dark:text-red-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Revoke API key</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">deleteHandle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 bg-black/40"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Confirm removal</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Are you sure you want to remove &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload?.item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>?</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-5 flex justify-end gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-200"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Cancel</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Confirm</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">AlertDialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { AlertDialog } from '@subf/ui/alert-dialog'

const deleteHandle = AlertDialog.createHandle<{ item: string }>()

export function AlertDialogDetachedTriggersDemo() {
  return (
    <div class="flex flex-wrap gap-2">
      <AlertDialog.Trigger
        handle={deleteHandle}
        payload={{ item: 'Draft invoice #104' }}
        class="inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900"
      >
        Discard draft
      </AlertDialog.Trigger>
      <AlertDialog.Trigger
        handle={deleteHandle}
        payload={{ item: 'API key prod-9f2a' }}
        class="inline-flex h-9 items-center rounded-lg border border-red-300 bg-white px-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-neutral-950 dark:text-red-400"
      >
        Revoke API key
      </AlertDialog.Trigger>

      <AlertDialog.Root handle={deleteHandle}>
        {({ payload }) => (
          <AlertDialog.Portal>
            <AlertDialog.Backdrop class="fixed inset-0 z-50 bg-black/40" />
            <AlertDialog.Popup class="fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
              <AlertDialog.Title class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                Confirm removal
              </AlertDialog.Title>
              <AlertDialog.Description class="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                Are you sure you want to remove <strong>{payload?.item}</strong>?
              </AlertDialog.Description>
              <div class="mt-5 flex justify-end gap-2">
                <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-200">
                  Cancel
                </AlertDialog.Close>
                <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white">
                  Confirm
                </AlertDialog.Close>
              </div>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        )}
      </AlertDialog.Root>
    </div>
  )
}`,lang:`tsx`,title:`AlertDialogDetachedTriggers.tsx`})}),`
`,l(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,l(t.h3,{id:`root`,children:`Root`}),`
`,u(t.p,{children:[`Groups all parts of the alert dialog. Does not render its own HTML element. Always enforces `,l(t.code,{children:`modal={true}`}),`, `,l(t.code,{children:`disablePointerDismissal={true}`}),`, and `,l(t.code,{children:`role="alertdialog"`}),`.`]}),`
`,l(o,{rows:[{name:`open`,type:`boolean`,description:`Whether the alert dialog is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the alert dialog is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: AlertDialogRootChangeEventDetails) => void`,description:`Event handler called when the alert dialog is opened or closed.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Event handler called after enter or exit animations finish.`},{name:`handle`,type:`AlertDialogHandle<Payload>`,description:`Handle created via AlertDialog.createHandle() for detached triggers and imperative control.`},{name:`triggerId`,type:`string | null`,description:`Controlled ID of the trigger currently paired with the alert dialog.`},{name:`defaultTriggerId`,type:`string | null`,description:`Initial ID of the trigger paired with the alert dialog (uncontrolled).`},{name:`actionsRef`,type:`(actions: AlertDialogRootActions) => void`,description:`Callback ref exposing imperative actions (close).`},{name:`children`,type:`JSX.Element | (({ payload }) => JSX.Element)`,description:`Alert dialog content or a render function receiving the active trigger payload.`}]}),`
`,l(t.h3,{id:`trigger`,children:`Trigger`}),`
`,u(t.p,{children:[`A button that opens the alert dialog. Renders a `,l(t.code,{children:`<button>`}),` element.`]}),`
`,l(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger ignores user interaction.`},{name:`handle`,type:`AlertDialogHandle<Payload>`,description:`Associates this trigger with a detached AlertDialog.Root sharing the same handle.`},{name:`payload`,type:`Payload`,description:`Reactive payload passed to AlertDialog.Root when this trigger opens it.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Whether the rendered element is a native button. Automatically false for non-button tag strings.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, disabled }.`},{name:`id`,type:`string`,description:"ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the dialog in controlled mode (with the DialogRoot `triggerId` prop)."}]}),`
`,l(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding alert dialog is open.`},{name:`data-disabled`,description:`Present when the trigger is disabled.`}]}),`
`,l(t.h3,{id:`portal`,children:`Portal`}),`
`,u(t.p,{children:[`Renders alert dialog content into a portal container (defaults to `,l(t.code,{children:`document.body`}),`).`]}),`
`,l(o,{rows:[{name:`container`,type:`Element | ShadowRoot | null`,description:`Parent element to render the portal into.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the portal mounted in the DOM while closed.`}]}),`
`,l(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,u(t.p,{children:[`An overlay displayed beneath the popup. Renders a `,l(t.code,{children:`<div>`}),` element.`]}),`
`,l(o,{rows:[{name:`forceRender`,type:`boolean`,defaultValue:`false`,description:`Whether the backdrop is forced to render even when nested.`}]}),`
`,l(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`}]}),`
`,l(t.h3,{id:`viewport`,children:`Viewport`}),`
`,u(t.p,{children:[`A positioning container for the alert dialog popup that can be made scrollable. Renders a `,l(t.code,{children:`<div>`}),` element.`]}),`
`,l(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`},{name:`data-nested`,description:`Present when the alert dialog is nested inside a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the alert dialog has nested dialogs open.`}]}),`
`,l(t.h3,{id:`popup`,children:`Popup`}),`
`,u(t.p,{children:[`A container for the alert dialog contents. Renders a `,l(t.code,{children:`<div>`}),` element with `,l(t.code,{children:`role="alertdialog"`}),` and `,l(t.code,{children:`aria-modal="true"`}),`.`]}),`
`,l(o,{rows:[{name:`initialFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the alert dialog opens.`},{name:`finalFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the alert dialog closes.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, transitionStatus, nested, nestedDialogOpen }.`}]}),`
`,l(i,{rows:[{name:`data-open`,description:`Present when the alert dialog is open.`},{name:`data-closed`,description:`Present when the alert dialog is closed.`},{name:`data-starting-style`,description:`Present when the alert dialog is animating in.`},{name:`data-ending-style`,description:`Present when the alert dialog is animating out.`},{name:`data-nested`,description:`Present when the alert dialog is nested within a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the alert dialog has nested dialogs open.`}]}),`
`,l(r,{rows:[{name:`--nested-dialogs`,description:`The number of nested dialogs that are currently open.`}]}),`
`,l(t.h3,{id:`title-description-close`,children:`Title, Description & Close`}),`
`,u(t.ul,{children:[`
`,u(t.li,{children:[l(t.strong,{children:l(t.code,{children:`AlertDialog.Title`})}),` — Renders an `,l(t.code,{children:`<h2>`}),` element automatically linked to `,l(t.code,{children:`AlertDialog.Popup`}),` via `,l(t.code,{children:`aria-labelledby`}),`.`]}),`
`,u(t.li,{children:[l(t.strong,{children:l(t.code,{children:`AlertDialog.Description`})}),` — Renders a `,l(t.code,{children:`<p>`}),` element automatically linked to `,l(t.code,{children:`AlertDialog.Popup`}),` via `,l(t.code,{children:`aria-describedby`}),`.`]}),`
`,u(t.li,{children:[l(t.strong,{children:l(t.code,{children:`AlertDialog.Close`})}),` — Renders a `,l(t.code,{children:`<button>`}),` element that closes the alert dialog on click (supports `,l(t.code,{children:`disabled`}),`, `,l(t.code,{children:`nativeButton`}),`, and `,l(t.code,{children:`data-disabled`}),`).`]}),`
`]}),`
`,l(t.h3,{id:`handle-create-handle`,children:`Handle & createHandle`}),`
`,u(t.p,{children:[`Call `,l(t.code,{children:`AlertDialog.createHandle<Payload>()`}),` to construct an `,l(t.code,{children:`AlertDialog.Handle<Payload>`}),` instance for imperative control and detached trigger coordination.`]}),`
`,l(o,{rows:[{name:`open(triggerId)`,type:`(triggerId: string | null) => void`,description:`Opens the alert dialog, optionally associating it with a registered trigger ID.`},{name:`openWithPayload(payload)`,type:`(payload: Payload) => void`,description:`Opens the alert dialog directly with the provided payload without pairing a trigger.`},{name:`close()`,type:`() => void`,description:`Closes the currently attached alert dialog.`},{name:`isOpen`,type:`boolean (readonly)`,description:`Reactive getter returning whether the attached alert dialog is currently open.`}]})]})}function W(e={}){let{wrapper:t}=Object.assign({},c(),e.components);return t?l(t,Object.assign({},e,{children:l(U,e)})):U(e)}function G(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var K=t=>{let n=c();return e(n.DocPage,{routePath:`/components/alert-dialog`,title:`Alert Dialog`,description:`A dialog that requires a user response to proceed, always modal with outside pointer dismissal disabled and role="alertdialog".`,section:`Components`,packagePath:`@subf/ui/alert-dialog`,baseUiHref:`https://base-ui.com/react/components/alert-dialog`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Detached triggers & payloads`,slug:`detached-triggers-payloads`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Open from a menu`,slug:`open-from-a-menu`},{depth:3,text:`Detached triggers with payload`,slug:`detached-triggers-with-payload`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Title, Description & Close`,slug:`title-description-close`},{depth:3,text:`Handle & createHandle`,slug:`handle-create-handle`}],get children(){return e(W,t)}})},q={},J={title:`Alert Dialog`,description:`A dialog that requires a user response to proceed, always modal with outside pointer dismissal disabled and role="alertdialog".`,section:`Components`,package:`@subf/ui/alert-dialog`,baseUi:`https://base-ui.com/react/components/alert-dialog`};export{K as default,J as frontmatter,q as route};