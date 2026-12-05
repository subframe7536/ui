import{G as e,H as t,M as n,P as r,R as i,Z as a,d as o,g as s,h as c,j as l,k as u,m as d,w as f}from"./base-BR8VIg1r.js";import{i as p,n as m,o as h,r as g,s as _,t as v}from"./DialogTrigger-CoczASHz.js";import{n as y,r as b,t as x}from"./DialogViewport-lKS8BOQ8.js";import{n as S}from"./DialogHandle-BRVCKRNh.js";import{i as C,n as w,r as T,t as E}from"./mdx-CJGk-9D5.js";import{t as D}from"./basic-QcfbM6tC.js";var O=i(`<code class=docs-inline-code>--nested-dialogs`),k=i(`<div class="mt-5 flex justify-end gap-2"><!$><!/><!$><!/>`),A=i(`<div class="mt-6 flex items-center justify-between gap-2"><!$><!/><!$><!/>`);function j(){return e(g,{get children(){return[e(v,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Open parent dialog`}),e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(y,{style:`transform: translateY(calc(-1.25rem * var(--nested-dialogs, 0))) scale(calc(1 - 0.06 * var(--nested-dialogs, 0)))`,class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-200 data-[nested-dialog-open]:opacity-85 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight`,children:`Manage account`}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return[`Nested dialogs automatically coordinate Escape key handling, focus return, and expose the `,c(O),` CSS variable.`]}}),(()=>{var t=c(A),n=t.firstChild,[r,i]=s(n.nextSibling),a=r.nextSibling,[o,l]=s(a.nextSibling);return f(t,e(g,{get children(){return[e(v,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90`,children:`Delete workspace…`}),e(p,{get children(){return e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(y,{class:`w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight`,children:`Confirm deletion`}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,children:`Pressing Escape closes only this inner dialog while keeping the parent open.`}),(()=>{var t=c(k),n=t.firstChild,[r,i]=s(n.nextSibling),a=r.nextSibling,[o,l]=s(a.nextSibling);return f(t,e(_,{class:`inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Cancel`}),r,i),f(t,e(_,{class:`inline-flex h-8 cursor-pointer items-center justify-center rounded-lg bg-rose-600 px-3 text-sm font-medium text-white hover:bg-rose-700`,children:`Confirm`}),o,l),t})()]}})}})}})]}}),r,i),f(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Done`}),o,l),t})()]}})}})]}})]}})}var ee=i(`<code class=docs-inline-code>details.reason`),te=i(`<code class=docs-inline-code>onOpenChange`),ne=i(`<code class=docs-inline-code>details.cancel()`),M=i(`<div class="mt-6 flex justify-end gap-2">`),N=i(`<div class="flex flex-col items-center gap-4"><div class="flex flex-wrap items-center gap-3"><button type=button class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent)] px-3.5 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90">Open controlled dialog</button><label class="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--fg-muted)]"><input type=checkbox class="size-3.5 accent-[var(--accent)]"><span>Cancel outside-press dismissal</span></label></div><div class="font-mono text-xs text-[var(--fg-subtle)]">Last reason: <span class=text-[var(--fg)]></span></div><!$><!/>`);function P(){let[t,i]=a(!1),[o,u]=a(!0),[v,S]=a(`none`);var C=c(N),w=C.firstChild,T=w.firstChild,E=T.nextSibling.firstChild,D=w.nextSibling,O=D.firstChild.nextSibling,k=D.nextSibling,[A,j]=s(k.nextSibling);return T._$$click=()=>i(!0),E.addEventListener(`change`,e=>u(e.currentTarget.checked)),f(O,n(()=>v())),f(C,e(g,{get open(){return t()},onOpenChange:(e,t)=>{S(t.reason),!e&&o()&&t.reason===`outside-press`?t.cancel():i(e)},get children(){return e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(y,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight`,children:`Controlled state`}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return[`Inspect `,c(ee),` in`,` `,c(te),` and call`,` `,c(ne),` to intercept specific dismissal sources.`]}}),(()=>{var t=c(M);return f(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Close`})),t})()]}})}})]}})}}),A,j),d(()=>o(),e=>{r(E,`checked`,e)}),l(),C}o([`click`]);var F=i(`<div class="flex flex-wrap items-center gap-2"><!$><!/><!$><!/>`),I=i(`<div class="mt-6 flex justify-end gap-2">`),L=[{id:`rename`,label:`Rename project`,payload:{title:`Rename project`,description:`Update the display name without changing existing repository URLs.`}},{id:`archive`,label:`Archive project`,payload:{title:`Archive project`,description:`Archived projects become read-only until restored by an administrator.`}}];function R(){let n=S();var r=c(F),i=r.firstChild,[a,o]=s(i.nextSibling),l=a.nextSibling,[u,d]=s(l.nextSibling);return f(r,e(t,{each:L,children:t=>e(v,{handle:n,get id(){return t.id},get payload(){return t.payload},class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return t.label}})}),a,o),f(r,e(g,{handle:n,children:({payload:t})=>e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(y,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,get children(){return t?.title??`Project action`}}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return t?.description}}),(()=>{var t=c(I);return f(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Close`})),t})()]}})}})]}})}),u,d),r}var z=i(`<div class=mt-4><label for=focus-dialog-name class="block text-xs font-medium text-[var(--fg-muted)]">Project name</label><input id=focus-dialog-name type=text value=subf-ui class="mt-1.5 h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--fg)] outline-none focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2">`),B=i(`<div class="mt-6 flex justify-end gap-2">`),V=i(`<div class="flex flex-wrap items-center gap-2"><!$><!/><button type=button class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed border-[var(--border)] px-3 text-xs text-[var(--fg-muted)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2">Focus returns here`);function H(){let t,n;var r=c(V),i=r.firstChild,[a,o]=s(i.nextSibling),l=a.nextSibling;f(r,e(g,{get children(){return[e(v,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Rename project`}),e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return e(y,{initialFocus:()=>t??null,finalFocus:()=>n??null,class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,children:`Rename project`}),e(h,{class:`mt-1.5 text-sm text-[var(--fg-muted)]`,children:`Opening focuses the input directly; closing returns focus to the status button.`}),(()=>{var e=c(z),n=e.firstChild.nextSibling,r=t;return typeof r==`function`||Array.isArray(r)?u(()=>r,n):t=n,e})(),(()=>{var t=c(B);return f(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Done`})),t})()]}})}})]}})]}}),a,o);var d=n;return typeof d==`function`||Array.isArray(d)?u(()=>d,l):n=l,r}var U=i(`<div class="mt-4 space-y-4 text-sm leading-relaxed text-[var(--fg-muted)]">`),W=i(`<div class="mt-6 flex justify-end">`),G=i(`<div class="flex min-h-full items-start justify-center py-8">`),K=i(`<p class="rounded-lg bg-[var(--bg)] p-3">`),q=[`1. Acceptance of Terms — By accessing this service, you agree to the guidelines below.`,`2. Privacy & Data Handling — We collect only the minimum telemetry required to operate.`,`3. Keyboard Accessibility — All interactive primitives follow WAI-ARIA authoring practices.`,`4. Licensing — Released under the MIT license for personal and commercial projects.`,`5. Versioning — Semantic versioning is strictly followed across minor and patch releases.`,`6. Contributions — Pull requests should include unit tests and documentation updates.`,`7. Security — Report vulnerabilities privately before public disclosure.`,`8. Contact — Reach out through the repository issue tracker for support.`];function J(){return e(g,{get children(){return[e(v,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Read terms`}),e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8`,get children(){var n=c(G);return f(n,e(y,{class:`w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,children:`Terms of Service`}),e(h,{class:`mt-1.5 text-sm text-[var(--fg-muted)]`,children:`The outer viewport scrolls smoothly when the popup exceeds screen height.`}),(()=>{var n=c(U);return f(n,e(t,{each:q,children:e=>(()=>{var t=c(K);return f(t,e),t})()})),n})(),(()=>{var t=c(W);return f(t,e(_,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-hover)]`,children:`Close`})),t})()]}})),n}})]}})]}})}var Y=i(`<span class="i-lucide:x size-4">`),X=i(`<code>Dialog.Viewport`),re=i(`<code>Dialog.Popup`);function ie(){return e(g,{get children(){return[e(v,{class:`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,children:`Open media preview`}),e(p,{get children(){return[e(b,{class:`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`}),e(x,{class:`fixed inset-0 z-50 flex items-center justify-center p-4`,get children(){return[e(_,{"aria-label":`Close preview`,class:`fixed top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black/80`,get children(){return c(Y)}}),e(y,{class:`w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[e(m,{class:`text-base font-semibold tracking-tight text-[var(--fg)]`,children:`Uncontained controls`}),e(h,{class:`mt-2 text-sm leading-relaxed text-[var(--fg-muted)]`,get children(){return[`Elements rendered inside `,c(X),` remain interactive and accessible even when positioned outside `,c(re),`, such as the top-right close button.`]}})]}})]}})]}})]}})}function Z(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},C(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||$(`Demo`,!0),n||$(`CodeBlock`,!0),o||$(`PropsTable`,!0),i||$(`DataAttributesTable`,!0),r||$(`CssVarsTable`,!0),T(E,{children:[w(a,{preview:w(D,{}),title:`BasicDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,w(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,w(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,w(t.h2,{id:`examples`,children:`Examples`}),`
`,w(t.h3,{id:`nested-dialogs`,children:`Nested dialogs`}),`
`,T(t.p,{children:[`Nest `,w(t.code,{children:`Dialog.Root`}),` inside another dialog to stack overlays. The parent popup automatically receives `,w(t.code,{children:`data-nested-dialog-open`}),` and `,w(t.code,{children:`--nested-dialogs`}),` so you can smoothly recess it behind the active child dialog.`]}),`
`,w(a,{preview:w(j,{}),title:`NestedDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,w(t.h3,{id:`controlled-state-cancelable-dismissal`,children:`Controlled state & cancelable dismissal`}),`
`,T(t.p,{children:[`Control open state with `,w(t.code,{children:`open`}),` and `,w(t.code,{children:`onOpenChange`}),`. Inspect `,w(t.code,{children:`details.reason`}),` and call `,w(t.code,{children:`details.cancel()`}),` to block specific dismissal triggers such as outside pointer clicks.`]}),`
`,w(a,{preview:w(P,{}),title:`ControlledDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,w(t.h3,{id:`detached-triggers-payloads`,children:`Detached triggers & payloads`}),`
`,T(t.p,{children:[`Create a shared handle with `,w(t.code,{children:`Dialog.createHandle<Payload>()`}),` to render triggers outside `,w(t.code,{children:`Dialog.Root`}),`, pass typed payloads per trigger, or control the dialog imperatively.`]}),`
`,w(a,{preview:w(R,{}),title:`DetachedTriggersDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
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
`,w(t.h3,{id:`custom-focus-management`,children:`Custom focus management`}),`
`,T(t.p,{children:[`Use `,w(t.code,{children:`initialFocus`}),` and `,w(t.code,{children:`finalFocus`}),` on `,w(t.code,{children:`Dialog.Popup`}),` to move focus directly to a specific control when opening or closing.`]}),`
`,w(a,{preview:w(H,{}),title:`FocusManagementDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FocusManagementDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> inputRef</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> HTMLInputElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> returnFocusRef</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> HTMLButtonElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">>Rename project&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">            initialFocus</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> inputRef </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            finalFocus</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> returnFocusRef </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Rename project&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">input</span><span class="__shiki_29s5v0"> ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputRef</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"subf-ui"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Done&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function FocusManagementDialogDemo() {
  let inputRef: HTMLInputElement | undefined
  let returnFocusRef: HTMLButtonElement | undefined

  return (
    <Dialog.Root>
      <Dialog.Trigger>Rename project</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Popup
            initialFocus={() => inputRef ?? null}
            finalFocus={() => returnFocusRef ?? null}
          >
            <Dialog.Title>Rename project</Dialog.Title>
            <input ref={inputRef} type="text" value="subf-ui" />
            <Dialog.Close>Done</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`FocusManagementDialog.tsx`})}),`
`,w(t.h3,{id:`outside-scroll-dialog`,children:`Outside scroll dialog`}),`
`,T(t.p,{children:[`Make `,w(t.code,{children:`Dialog.Viewport`}),` scrollable (`,w(t.code,{children:`overflow-y-auto`}),`) when dialog content can exceed the viewport height.`]}),`
`,w(a,{preview:w(J,{}),title:`OutsideScrollDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OutsideScrollDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">>Read terms&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-h-full items-start justify-center py-8"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Terms of Service&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function OutsideScrollDialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Read terms</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport class="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8">
          <div class="flex min-h-full items-start justify-center py-8">
            <Dialog.Popup>
              <Dialog.Title>Terms of Service</Dialog.Title>
              <Dialog.Close>Close</Dialog.Close>
            </Dialog.Popup>
          </div>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`OutsideScrollDialog.tsx`})}),`
`,w(t.h3,{id:`placing-elements-outside-the-popup`,children:`Placing elements outside the popup`}),`
`,T(t.p,{children:[`Render controls like floating close buttons inside `,w(t.code,{children:`Dialog.Viewport`}),` alongside `,w(t.code,{children:`Dialog.Popup`}),` so they remain interactive while the rest of the page is inert.`]}),`
`,w(a,{preview:w(ie,{}),title:`UncontainedDialog.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> UncontainedDialogDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">>Open media preview&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Close preview"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-4 right-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            ×</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Uncontained controls&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function UncontainedDialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open media preview</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Close aria-label="Close preview" class="fixed top-4 right-4">
            ×
          </Dialog.Close>
          <Dialog.Popup>
            <Dialog.Title>Uncontained controls</Dialog.Title>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`UncontainedDialog.tsx`})}),`
`,w(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,w(t.h3,{id:`root`,children:`Root`}),`
`,w(t.p,{children:`Groups all parts of the dialog. Does not render its own HTML element.`}),`
`,w(o,{rows:[{name:`open`,type:`boolean`,description:`Whether the dialog is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the dialog is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: DialogRootChangeEventDetails) => void`,description:`Event handler called when the dialog is opened or closed.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Event handler called after enter or exit animations finish.`},{name:`modal`,type:`boolean | 'trap-focus'`,defaultValue:`true`,description:`Controls modal behavior: true locks scroll & inerting, false allows outside interaction, 'trap-focus' traps focus only.`},{name:`disablePointerDismissal`,type:`boolean`,defaultValue:`false`,description:`Prevents dismissing the dialog on outside pointer clicks.`},{name:`role`,type:`'dialog' | 'alertdialog'`,defaultValue:`'dialog'`,description:`The ARIA role applied to Dialog.Popup.`},{name:`handle`,type:`DialogHandle<Payload>`,description:`Handle created via Dialog.createHandle() for detached triggers and imperative control.`},{name:`triggerId`,type:`string | null`,description:`Controlled ID of the trigger currently paired with the dialog.`},{name:`defaultTriggerId`,type:`string | null`,description:`Initial ID of the trigger paired with the dialog (uncontrolled).`},{name:`actionsRef`,type:`(actions: DialogRootActions) => void`,description:`Callback ref exposing imperative actions (close).`},{name:`children`,type:`JSX.Element | (({ payload }) => JSX.Element)`,description:`Dialog content or a render function receiving the active trigger payload.`}]}),`
`,w(t.h3,{id:`trigger`,children:`Trigger`}),`
`,T(t.p,{children:[`A button that opens the dialog. Renders a `,w(t.code,{children:`<button>`}),` element.`]}),`
`,w(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger ignores user interaction.`},{name:`handle`,type:`DialogHandle<Payload>`,description:`Associates this trigger with a detached Dialog.Root sharing the same handle.`},{name:`payload`,type:`Payload`,description:`Reactive payload passed to Dialog.Root when this trigger opens the dialog.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Whether the rendered element is a native button. Automatically false for non-button tag strings.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, disabled }.`},{name:`id`,type:`string`,description:"ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the dialog in controlled mode (with the Dialog.Root `triggerId` prop)."}]}),`
`,w(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding dialog is open.`},{name:`data-disabled`,description:`Present when the trigger is disabled.`}]}),`
`,w(t.h3,{id:`portal`,children:`Portal`}),`
`,T(t.p,{children:[`Renders dialog content into a portal container (defaults to `,w(t.code,{children:`document.body`}),`).`]}),`
`,w(o,{rows:[{name:`container`,type:`Element | ShadowRoot | null`,description:`Parent element to render the portal into.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the portal mounted in the DOM while closed.`}]}),`
`,w(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,T(t.p,{children:[`An overlay displayed beneath the popup. Renders a `,w(t.code,{children:`<div>`}),` element.`]}),`
`,w(o,{rows:[{name:`forceRender`,type:`boolean`,defaultValue:`false`,description:`Whether the backdrop is forced to render even when nested.`}]}),`
`,w(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`}]}),`
`,w(t.h3,{id:`viewport`,children:`Viewport`}),`
`,T(t.p,{children:[`A positioning container for the dialog popup that can be made scrollable. Renders a `,w(t.code,{children:`<div>`}),` element.`]}),`
`,w(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`},{name:`data-nested`,description:`Present when the dialog is nested inside a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the dialog has nested dialogs open.`}]}),`
`,w(t.h3,{id:`popup`,children:`Popup`}),`
`,T(t.p,{children:[`A container for the dialog contents. Renders a `,w(t.code,{children:`<div>`}),` element.`]}),`
`,w(o,{rows:[{name:`initialFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the dialog opens.`},{name:`finalFocus`,type:`boolean | HTMLElement | null | (() => HTMLElement | null | undefined)`,defaultValue:`true`,description:`Determines the element to focus when the dialog closes.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { open, transitionStatus, nested, nestedDialogOpen }.`}]}),`
`,w(i,{rows:[{name:`data-open`,description:`Present when the dialog is open.`},{name:`data-closed`,description:`Present when the dialog is closed.`},{name:`data-starting-style`,description:`Present when the dialog is animating in.`},{name:`data-ending-style`,description:`Present when the dialog is animating out.`},{name:`data-nested`,description:`Present when the dialog is nested within a parent dialog.`},{name:`data-nested-dialog-open`,description:`Present when the dialog has nested dialogs open.`}]}),`
`,w(r,{rows:[{name:`--nested-dialogs`,description:`The number of nested dialogs that are currently open.`}]}),`
`,w(t.h3,{id:`title-description-close`,children:`Title, Description & Close`}),`
`,T(t.ul,{children:[`
`,T(t.li,{children:[w(t.strong,{children:w(t.code,{children:`Dialog.Title`})}),` — Renders an `,w(t.code,{children:`<h2>`}),` element automatically linked to `,w(t.code,{children:`Dialog.Popup`}),` via `,w(t.code,{children:`aria-labelledby`}),`.`]}),`
`,T(t.li,{children:[w(t.strong,{children:w(t.code,{children:`Dialog.Description`})}),` — Renders a `,w(t.code,{children:`<p>`}),` element automatically linked to `,w(t.code,{children:`Dialog.Popup`}),` via `,w(t.code,{children:`aria-describedby`}),`.`]}),`
`,T(t.li,{children:[w(t.strong,{children:w(t.code,{children:`Dialog.Close`})}),` — Renders a `,w(t.code,{children:`<button>`}),` element that closes the dialog on click (supports `,w(t.code,{children:`disabled`}),`, `,w(t.code,{children:`nativeButton`}),`, and `,w(t.code,{children:`data-disabled`}),`).`]}),`
`]}),`
`,w(t.h3,{id:`handle-create-handle`,children:`Handle & createHandle`}),`
`,T(t.p,{children:[`Call `,w(t.code,{children:`Dialog.createHandle<Payload>()`}),` to construct a `,w(t.code,{children:`Dialog.Handle<Payload>`}),` instance for imperative control and detached trigger coordination.`]}),`
`,w(o,{rows:[{name:`open(triggerId)`,type:`(triggerId: string | null) => void`,description:`Opens the dialog, optionally associating it with a registered trigger ID.`},{name:`openWithPayload(payload)`,type:`(payload: Payload) => void`,description:`Opens the dialog directly with the provided payload without pairing a trigger.`},{name:`close()`,type:`() => void`,description:`Closes the currently attached dialog.`},{name:`isOpen`,type:`boolean (readonly)`,description:`Reactive getter returning whether the attached dialog is currently open.`}]})]})}function Q(e={}){let{wrapper:t}=Object.assign({},C(),e.components);return t?w(t,Object.assign({},e,{children:w(Z,e)})):Z(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ae=t=>{let n=C();return e(n.DocPage,{routePath:`/components/dialog`,title:`Dialog`,description:`A popup that opens on top of the entire page, managing focus containment, scroll locking, backdrop inerting, and nested dialog stacks.`,section:`Components`,packagePath:`@subf/ui/dialog`,baseUiHref:`https://base-ui.com/react/components/dialog`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Nested dialogs`,slug:`nested-dialogs`},{depth:3,text:`Controlled state & cancelable dismissal`,slug:`controlled-state-cancelable-dismissal`},{depth:3,text:`Detached triggers & payloads`,slug:`detached-triggers-payloads`},{depth:3,text:`Custom focus management`,slug:`custom-focus-management`},{depth:3,text:`Outside scroll dialog`,slug:`outside-scroll-dialog`},{depth:3,text:`Placing elements outside the popup`,slug:`placing-elements-outside-the-popup`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Title, Description & Close`,slug:`title-description-close`},{depth:3,text:`Handle & createHandle`,slug:`handle-create-handle`}],get children(){return e(Q,t)}})},oe={},se={title:`Dialog`,description:`A popup that opens on top of the entire page, managing focus containment, scroll locking, backdrop inerting, and nested dialog stacks.`,section:`Components`,package:`@subf/ui/dialog`,baseUi:`https://base-ui.com/react/components/dialog`};export{ae as default,se as frontmatter,oe as route};