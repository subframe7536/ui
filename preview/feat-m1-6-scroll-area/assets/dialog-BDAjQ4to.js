import{A as e,L as t,N as n,V as r,W as i,X as a,d as o,g as s,h as c,j as l,m as u,w as d}from"./base-C89WO9oC.js";import{i as f,n as p,r as m,t as h}from"./mdx-DK7ePhEN.js";import{a as g,c as _,i as v,l as y,n as b,o as x,r as S,s as C,t as w,u as T}from"./basic-BI76F1EE.js";var E=class{roots=[];triggers=new Map;activeRootSignal=a(void 0);get activeRoot(){return this.activeRootSignal[0]}attachRoot(e){return this.roots.includes(e)||this.roots.push(e),this.activeRootSignal[1](this.roots.at(-1)),()=>{let t=this.roots.indexOf(e);t!==-1&&this.roots.splice(t,1),this.activeRootSignal[1](this.roots.at(-1))}}registerRootSync(e){this.roots.includes(e)||this.roots.push(e)}registerTrigger(e){return this.triggers.set(e.id,e),()=>{this.triggers.get(e.id)===e&&this.triggers.delete(e.id)}}getTrigger(e){return this.triggers.get(e)}open(e){let t=this.roots.at(-1);t&&t.openByTrigger(e)}openWithPayload(e){let t=this.roots.at(-1);t&&t.openWithPayload(e)}close(){let e=this.roots.at(-1);e&&e.close()}get isOpen(){let e=this.activeRootSignal[0]()??this.roots.at(-1);return e?e.context.open():!1}},D=class extends E{};function O(){return new D}var k=t(`<code class=docs-inline-code>--nested-dialogs`),A=t(`<div class="mt-5 flex justify-end gap-2"><!$><!/><!$><!/>`),j=t(`<div class="mt-6 flex items-center justify-between gap-2"><!$><!/><!$><!/>`);function M(){return i(g,{get children(){return[i(S,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Open parent dialog`}),i(x,{get children(){return[i(T,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),i(b,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return i(C,{style:`transform: translateY(calc(-1.25rem * var(--nested-dialogs, 0))) scale(calc(1 - 0.06 * var(--nested-dialogs, 0)))`,class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[nested-dialog-open]:opacity-85 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[i(v,{class:`text-base font-semibold tracking-tight`,children:`Manage account`}),i(_,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return[`Nested dialogs automatically coordinate Escape key handling, focus return, and expose the `,c(k),` CSS variable.`]}}),(()=>{var e=c(j),t=e.firstChild,[n,r]=s(t.nextSibling),a=n.nextSibling,[o,l]=s(a.nextSibling);return d(e,i(g,{get children(){return[i(S,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90`,children:`Delete workspace…`}),i(x,{get children(){return i(b,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return i(C,{class:`w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[i(v,{class:`text-base font-semibold tracking-tight`,children:`Confirm deletion`}),i(_,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,children:`Pressing Escape closes only this inner dialog while keeping the parent open.`}),(()=>{var e=c(A),t=e.firstChild,[n,r]=s(t.nextSibling),a=n.nextSibling,[o,l]=s(a.nextSibling);return d(e,i(y,{class:`inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Cancel`}),n,r),d(e,i(y,{class:`inline-flex h-8 cursor-pointer items-center justify-center rounded-lg bg-rose-600 px-3 text-sm font-medium text-white hover:bg-rose-700`,children:`Confirm`}),o,l),e})()]}})}})}})]}}),n,r),d(e,i(y,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Done`}),o,l),e})()]}})}})]}})]}})}var N=t(`<code class=docs-inline-code>details.reason`),P=t(`<code class=docs-inline-code>onOpenChange`),F=t(`<code class=docs-inline-code>details.cancel()`),I=t(`<div class="mt-6 flex justify-end gap-2">`),L=t(`<div class="flex flex-col items-center gap-4"><div class="flex flex-wrap items-center gap-3"><button type=button class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90">Open controlled dialog</button><label class="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--fg-muted)]"><input type=checkbox class="size-3.5 accent-[var(--accent)]"><span>Cancel outside-press dismissal</span></label></div><div class="font-mono text-xs text-[var(--fg-subtle)]">Last reason: <span class=text-[var(--fg)]></span></div><!$><!/>`);function R(){let[t,r]=a(!1),[o,f]=a(!0),[p,m]=a(`none`);var h=c(L),S=h.firstChild,w=S.firstChild,E=w.nextSibling.firstChild,D=S.nextSibling,O=D.firstChild.nextSibling,k=D.nextSibling,[A,j]=s(k.nextSibling);return w._$$click=()=>r(!0),E.addEventListener(`change`,e=>f(e.currentTarget.checked)),d(O,l(()=>p())),d(h,i(g,{get open(){return t()},onOpenChange:(e,t)=>{m(t.reason),!e&&o()&&t.reason===`outside-press`?t.cancel():r(e)},get children(){return i(x,{get children(){return[i(T,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),i(b,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return i(C,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[i(v,{class:`text-base font-semibold tracking-tight`,children:`Controlled state`}),i(_,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return[`Inspect `,c(N),` in`,` `,c(P),` and call`,` `,c(F),` to intercept specific dismissal sources.`]}}),(()=>{var e=c(I);return d(e,i(y,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Close`})),e})()]}})}})]}})}}),A,j),u(()=>o(),e=>{n(E,`checked`,e)}),e(),h}o([`click`]);var z=t(`<div class="flex flex-wrap items-center gap-2"><!$><!/><!$><!/>`),B=t(`<div class="mt-6 flex justify-end gap-2">`),V=[{id:`rename`,label:`Rename project`,payload:{title:`Rename project`,description:`Update the display name without changing existing repository URLs.`}},{id:`archive`,label:`Archive project`,payload:{title:`Archive project`,description:`Archived projects become read-only until restored by an administrator.`}}];function H(){let e=O();var t=c(z),n=t.firstChild,[a,o]=s(n.nextSibling),l=a.nextSibling,[u,f]=s(l.nextSibling);return d(t,i(r,{each:V,children:t=>i(S,{handle:e,get id(){return t.id},get payload(){return t.payload},class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return t.label}})}),a,o),d(t,i(g,{handle:e,children:({payload:e})=>i(x,{get children(){return[i(T,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),i(b,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return i(C,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[i(v,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,get children(){return e?.title??`Project action`}}),i(_,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return e?.description}}),(()=>{var e=c(B);return d(e,i(y,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Close`})),e})()]}})}})]}})}),u,f),t}function U(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},f(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||G(`Demo`,!0),n||G(`CodeBlock`,!0),o||G(`PropsTable`,!0),i||G(`DataAttributesTable`,!0),r||G(`CssVarsTable`,!0),m(h,{children:[p(a,{preview:p(w,{}),title:`BasicDialog.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        View notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold"</span><span class="__shiki_1zt9fc">>Notifications&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-gray-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              You are all caught up. Good job!</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-6 flex justify-end"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function BasicDialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium">
        View notifications
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup class="w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <Dialog.Title class="text-base font-semibold">Notifications</Dialog.Title>
            <Dialog.Description class="mt-2 text-sm text-gray-600">
              You are all caught up. Good job!
            </Dialog.Description>
            <div class="mt-6 flex justify-end">
              <Dialog.Close class="inline-flex h-9 items-center rounded-lg border px-3.5 text-sm font-medium">
                Close
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`BasicDialog.tsx`})}),`
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,p(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export default () => (
  <Dialog.Root>
    <Dialog.Trigger />
    <Dialog.Portal>
      <Dialog.Backdrop />
      <Dialog.Viewport>
        <Dialog.Popup>
          <Dialog.Title />
          <Dialog.Description />
          <Dialog.Close />
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  </Dialog.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,p(t.h2,{id:`examples`,children:`Examples`}),`
`,p(t.h3,{id:`nested-dialogs`,children:`Nested dialogs`}),`
`,m(t.p,{children:[`Nest `,p(t.code,{children:`Dialog.Root`}),` inside another dialog to stack overlays. The parent popup automatically receives `,p(t.code,{children:`data-nested-dialog-open`}),` and `,p(t.code,{children:`--nested-dialogs`}),` so you can smoothly recess it behind the active child dialog.`]}),`
`,p(a,{preview:p(M,{}),title:`NestedDialog.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NestedDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg border px-3.5 py-2 text-sm font-medium"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open parent dialog</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-40 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">            style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transform: translateY(calc(-1.25rem * var(--nested-dialogs, 0))) scale(calc(1 - 0.06 * var(--nested-dialogs, 0)))"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-200 data-[nested-dialog-open]:opacity-85 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold"</span><span class="__shiki_1zt9fc">>Manage account&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-2 text-sm text-gray-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Nested dialogs expose --nested-dialogs and coordinate Escape dismissal.</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-6 flex justify-between"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg bg-black px-3.5 py-2 text-sm text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Delete workspace…</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-sm rounded-xl border bg-white p-6 shadow-xl"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-semibold"</span><span class="__shiki_1zt9fc">>Confirm deletion&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mt-4 rounded-lg border px-3 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        Cancel</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg border px-3.5 py-2 text-sm"</span><span class="__shiki_1zt9fc">>Done&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function NestedDialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger class="rounded-lg border px-3.5 py-2 text-sm font-medium">
        Open parent dialog
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop class="fixed inset-0 z-40 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup
            style="transform: translateY(calc(-1.25rem * var(--nested-dialogs, 0))) scale(calc(1 - 0.06 * var(--nested-dialogs, 0)))"
            class="w-full max-w-md rounded-xl border bg-white p-6 shadow-xl transition-all duration-200 data-[nested-dialog-open]:opacity-85 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
          >
            <Dialog.Title class="text-base font-semibold">Manage account</Dialog.Title>
            <Dialog.Description class="mt-2 text-sm text-gray-600">
              Nested dialogs expose --nested-dialogs and coordinate Escape dismissal.
            </Dialog.Description>
            <div class="mt-6 flex justify-between">
              <Dialog.Root>
                <Dialog.Trigger class="rounded-lg bg-black px-3.5 py-2 text-sm text-white">
                  Delete workspace…
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Viewport class="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <Dialog.Popup class="w-full max-w-sm rounded-xl border bg-white p-6 shadow-xl">
                      <Dialog.Title class="text-base font-semibold">Confirm deletion</Dialog.Title>
                      <Dialog.Close class="mt-4 rounded-lg border px-3 py-1.5 text-sm">
                        Cancel
                      </Dialog.Close>
                    </Dialog.Popup>
                  </Dialog.Viewport>
                </Dialog.Portal>
              </Dialog.Root>
              <Dialog.Close class="rounded-lg border px-3.5 py-2 text-sm">Done</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`NestedDialog.tsx`})}),`
`,p(t.h3,{id:`controlled-state-cancelable-dismissal`,children:`Controlled state & cancelable dismissal`}),`
`,m(t.p,{children:[`Control open state with `,p(t.code,{children:`open`}),` and `,p(t.code,{children:`onOpenChange`}),`. Inspect `,p(t.code,{children:`details.reason`}),` and call `,p(t.code,{children:`details.cancel()`}),` to block specific dismissal triggers such as outside pointer clicks.`]}),`
`,p(a,{preview:p(R,{}),title:`ControlledDialog.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ControlledDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open controlled dialog</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextOpen</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">details</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">nextOpen </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> details.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'outside-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            details.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_27bdsv">          setOpen</span><span class="__shiki_1zt9fc">(nextOpen)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 bg-black/40"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl bg-white p-6 shadow-xl"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Controlled state&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'
import { createSignal } from 'solid-js'

export function ControlledDialogDemo() {
  const [open, setOpen] = createSignal(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open controlled dialog
      </button>

      <Dialog.Root
        open={open()}
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen && details.reason === 'outside-press') {
            details.cancel()
            return
          }
          setOpen(nextOpen)
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop class="fixed inset-0 bg-black/40" />
          <Dialog.Viewport class="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Popup class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
              <Dialog.Title>Controlled state</Dialog.Title>
              <Dialog.Close>Close</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}`,lang:`tsx`,title:`ControlledDialog.tsx`})}),`
`,p(t.h3,{id:`detached-triggers-payloads`,children:`Detached triggers & payloads`}),`
`,m(t.p,{children:[`Create a shared handle with `,p(t.code,{children:`Dialog.createHandle<Payload>()`}),` to render triggers outside `,p(t.code,{children:`Dialog.Root`}),`, pass typed payloads per trigger, or control the dialog imperatively.`]}),`
`,p(a,{preview:p(H,{}),title:`DetachedTriggersDialog.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ActionPayload</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  description</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ACTIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'rename'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Rename project'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    payload: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Rename project'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'Update the display name without changing existing repository URLs.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'archive'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Archive project'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    payload: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Archive project'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'Archived projects become read-only until restored by an administrator.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DetachedTriggersDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> handle</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Dialog.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ActionPayload</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ACTIONS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">action</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">action.id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">action.payload</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">action.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 bg-black/40"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-center justify-center p-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md rounded-xl bg-white p-6 shadow-xl"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload?.title </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> 'Project action'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload?.description</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'
import { For } from 'solid-js'

interface ActionPayload {
  title: string
  description: string
}

const ACTIONS = [
  {
    id: 'rename',
    label: 'Rename project',
    payload: {
      title: 'Rename project',
      description: 'Update the display name without changing existing repository URLs.',
    },
  },
  {
    id: 'archive',
    label: 'Archive project',
    payload: {
      title: 'Archive project',
      description: 'Archived projects become read-only until restored by an administrator.',
    },
  },
] as const

export function DetachedTriggersDialogDemo() {
  const handle = Dialog.createHandle<ActionPayload>()

  return (
    <div class="flex flex-wrap items-center gap-2">
      <For each={ACTIONS}>
        {(action) => (
          <Dialog.Trigger handle={handle} id={action.id} payload={action.payload}>
            {action.label}
          </Dialog.Trigger>
        )}
      </For>

      <Dialog.Root handle={handle}>
        {({ payload }) => (
          <Dialog.Portal>
            <Dialog.Backdrop class="fixed inset-0 bg-black/40" />
            <Dialog.Viewport class="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Popup class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                <Dialog.Title>{payload?.title ?? 'Project action'}</Dialog.Title>
                <Dialog.Description>{payload?.description}</Dialog.Description>
                <Dialog.Close>Close</Dialog.Close>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </div>
  )
}`,lang:`tsx`,title:`DetachedTriggersDialog.tsx`})}),`
`,p(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,p(t.h3,{id:`root`,children:`Root`}),`
`,p(t.p,{children:`Groups all parts of the dialog. Does not render its own HTML element.`}),`
`,p(o,{rows:[{name:`open`,type:`boolean`,description:`Whether the dialog is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the dialog is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: DialogRootChangeEventDetails) => void`,description:`Event handler called when the dialog is opened or closed.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Event handler called after enter or exit animations finish.`},{name:`modal`,type:`boolean | 'trap-focus'`,defaultValue:`true`,description:`Controls modal behavior: true locks scroll & inerting, false allows outside interaction, 'trap-focus' traps focus only.`},{name:`disablePointerDismissal`,type:`boolean`,defaultValue:`false`,description:`Prevents dismissing the dialog on outside pointer clicks.`},{name:`role`,type:`'dialog' | 'alertdialog'`,defaultValue:`'dialog'`,description:`The ARIA role applied to Dialog.Popup.`},{name:`handle`,type:`DialogHandle<Payload>`,description:`Handle created via Dialog.createHandle() for detached triggers and imperative control.`},{name:`triggerId`,type:`string | null`,description:`Controlled ID of the trigger currently paired with the dialog.`},{name:`defaultTriggerId`,type:`string | null`,description:`Initial ID of the trigger paired with the dialog (uncontrolled).`},{name:`actionsRef`,type:`(actions: DialogRootActions) => void`,description:`Callback ref exposing imperative actions (close).`},{name:`children`,type:`JSX.Element | (({ payload }) => JSX.Element)`,description:`Dialog content or a render function receiving the active trigger payload.`}]}),`
`,p(t.h3,{id:`trigger`,children:`Trigger`}),`
`,m(t.p,{children:[`A button that opens the dialog. Renders a `,p(t.code,{children:`<button>`}),` element.`]}),`
`,p(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger ignores user interaction.`},{name:`handle`,type:`DialogHandle<Payload>`,description:`Associates this trigger with a detached Dialog.Root sharing the same handle.`},{name:`payload`,type:`Payload`,description:`Reactive payload passed to Dialog.Root when this trigger opens the dialog.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Whether the rendered element is a native button. Automatically false for non-button tag strings.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, disabled }.`}]}),`
`,p(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding dialog is open.`},{name:`data-disabled`,description:`Present when the trigger is disabled.`}]}),`
`,p(t.h3,{id:`portal`,children:`Portal`}),`
`,m(t.p,{children:[`Renders dialog content into a portal container (defaults to `,p(t.code,{children:`document.body`}),`).`]}),`
`,p(o,{rows:[{name:`container`,type:`Element | ShadowRoot | null`,description:`Parent element to render the portal into.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the portal mounted in the DOM while closed.`}]}),`
`,p(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,m(t.p,{children:[`An overlay displayed beneath the popup. Renders a `,p(t.code,{children:`<div>`}),` element.`]}),`
`,p(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`}]}),`
`,p(t.h3,{id:`viewport`,children:`Viewport`}),`
`,m(t.p,{children:[`A positioning container for the dialog popup that can be made scrollable. Renders a `,p(t.code,{children:`<div>`}),` element.`]}),`
`,p(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`},{name:`data-nested`,description:`Present when the dialog is nested inside a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the dialog has nested dialogs open.`}]}),`
`,p(t.h3,{id:`popup`,children:`Popup`}),`
`,m(t.p,{children:[`A container for the dialog contents. Renders a `,p(t.code,{children:`<div>`}),` element.`]}),`
`,p(o,{rows:[{name:`initialFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the dialog opens.`},{name:`finalFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the dialog closes.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, transitionStatus, nested, nestedDialogOpen }.`}]}),`
`,p(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`},{name:`data-nested`,description:`Present when the dialog is nested within a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the dialog has nested dialogs open.`}]}),`
`,p(r,{rows:[{name:`--nested-dialogs`,description:`The number of nested dialogs that are currently open.`}]}),`
`,p(t.h3,{id:`title-description-close`,children:`Title, Description & Close`}),`
`,m(t.ul,{children:[`
`,m(t.li,{children:[p(t.strong,{children:p(t.code,{children:`Dialog.Title`})}),` — Renders an `,p(t.code,{children:`<h2>`}),` element automatically linked to `,p(t.code,{children:`Dialog.Popup`}),` via `,p(t.code,{children:`aria-labelledby`}),`.`]}),`
`,m(t.li,{children:[p(t.strong,{children:p(t.code,{children:`Dialog.Description`})}),` — Renders a `,p(t.code,{children:`<p>`}),` element automatically linked to `,p(t.code,{children:`Dialog.Popup`}),` via `,p(t.code,{children:`aria-describedby`}),`.`]}),`
`,m(t.li,{children:[p(t.strong,{children:p(t.code,{children:`Dialog.Close`})}),` — Renders a `,p(t.code,{children:`<button>`}),` element that closes the dialog on click (supports `,p(t.code,{children:`disabled`}),`, `,p(t.code,{children:`nativeButton`}),`, and `,p(t.code,{children:`data-disabled`}),`).`]}),`
`]}),`
`,p(t.h3,{id:`handle-create-handle`,children:`Handle & createHandle`}),`
`,m(t.p,{children:[`Call `,p(t.code,{children:`Dialog.createHandle<Payload>()`}),` to construct a `,p(t.code,{children:`Dialog.Handle<Payload>`}),` instance for imperative control and detached trigger coordination.`]}),`
`,p(o,{rows:[{name:`open(triggerId)`,type:`(triggerId: string | null) => void`,description:`Opens the dialog, optionally associating it with a registered trigger ID.`},{name:`openWithPayload(payload)`,type:`(payload: Payload) => void`,description:`Opens the dialog directly with the provided payload without pairing a trigger.`},{name:`close()`,type:`() => void`,description:`Closes the currently attached dialog.`},{name:`isOpen`,type:`boolean (readonly)`,description:`Reactive getter returning whether the attached dialog is currently open.`}]})]})}function W(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(U,e)})):U(e)}function G(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var K=e=>{let t=f();return i(t.DocPage,{routePath:`/components/dialog`,title:`Dialog`,description:`A popup that opens on top of the entire page, managing focus containment, scroll locking, backdrop inerting, and nested dialog stacks.`,section:`Components`,packagePath:`@subf/ui/dialog`,baseUiHref:`https://base-ui.com/react/components/dialog`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Nested dialogs`,slug:`nested-dialogs`},{depth:3,text:`Controlled state & cancelable dismissal`,slug:`controlled-state-cancelable-dismissal`},{depth:3,text:`Detached triggers & payloads`,slug:`detached-triggers-payloads`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Title, Description & Close`,slug:`title-description-close`},{depth:3,text:`Handle & createHandle`,slug:`handle-create-handle`}],get children(){return i(W,e)}})},q={},J={title:`Dialog`,description:`A popup that opens on top of the entire page, managing focus containment, scroll locking, backdrop inerting, and nested dialog stacks.`,section:`Components`,package:`@subf/ui/dialog`,baseUi:`https://base-ui.com/react/components/dialog`};export{K as default,J as frontmatter,q as route};