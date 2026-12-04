import{A as e,D as t,K as n,L as r,P as i,Tt as a,V as o,W as s,X as c,g as l,h as u,it as d,nt as f,p,q as m,rt as h,w as g}from"./base-C-JVYg3l.js";import{i as _,n as v,r as y,t as b}from"./mdx-DHImHDFv.js";import{_ as x,a as S,c as C,d as w,f as T,g as ee,h as E,i as D,l as O,m as te,n as k,o as A,p as j,r as M,s as N,t as ne,u as P}from"./basic-BbJTNtly.js";import{r as re,t as F}from"./utils-DyhneKIc.js";import{s as ie}from"./scroll-lock-IJ9c22Q2.js";import{t as I}from"./events-Be9kotf1.js";var ae=r(`<div>`);function L(n){let r=te()??null,[o,l]=c(void 0),[d,g]=c(0);function _(){return g(e=>e+1),()=>{g(e=>Math.max(0,e-1))}}let v=m(()=>r!==null&&r.effectiveQuery().trim()!==``&&d()===0),y=h(n,`render`,`class`,`style`,`hidden`),b=t=>{if(typeof n.render==`function`)return a(()=>n.render(t,F));if(typeof n.render==`string`){let e=p(()=>n.render);return s(e,t)}var r=u(ae);return i(r,t,!1),e(),r};return s(E,{value:{labelId:o,setLabelId:l,registerVisibleItem:_},get children(){return s(b,f({role:`group`,get"aria-labelledby"(){return n[`aria-labelledby`]??o()},get hidden(){return v()||n.hidden||void 0}},y,{get class(){return t(()=>typeof n.class==`function`)()?n.class(F):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(F):n.style}}))}})}var oe=r(`<div>`);function R(r){let o=x(),l=re(()=>r.id,`select-group-label`),[d,m]=c();n(()=>({node:d(),propId:l()}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&o.setLabelId(t),()=>{t&&a(o.labelId)===t&&o.setLabelId(void 0)}});let g=h(r,`render`,`class`,`style`,`id`,`ref`);return s(t=>{if(typeof r.render==`function`)return a(()=>r.render(t,F));if(typeof r.render==`string`){let e=p(()=>r.render);return s(e,t)}var n=u(oe);return i(n,t,!1),e(),n},f({role:`presentation`,get"aria-hidden"(){return r[`aria-hidden`]??`true`}},g,{get id(){return l()},ref:[r.ref,e=>m(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(F):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(F):r.style}}))}var se=r(`<div>`),z=8,B=40;function V(r){let o=ee(),[l,m]=c(!1),g,_,v;function y(){return a(o.listElement)??a(o.popupElement)}function b(e){if(!e)return!1;let t=Math.max(0,e.scrollHeight-e.clientHeight);return t<=0?!1:r.direction===`up`?e.scrollTop>.5:e.scrollTop<t-.5}function x(){let e=y();m(b(e))}function S(){g!==void 0&&(clearTimeout(g),g=void 0)}function C(){g=void 0;let e=y();if(!e){m(!1);return}let t=Math.max(0,e.scrollHeight-e.clientHeight);if(t<=0)m(!1);else{if(r.direction===`up`){let t=e.scrollTop-z;if(t<=1){e.scrollTop=0,m(!1);return}e.scrollTop=t}else{let n=e.scrollTop+z;if(n>=t-1){e.scrollTop=t,m(!1);return}e.scrollTop=n}x(),a(l)&&(g=setTimeout(C,B))}}function w(){if(g!==void 0)return;let e=y();!e||e.scrollHeight<=e.clientHeight||(g=setTimeout(C,B))}n(()=>({isOpen:o.open(),container:o.listElement()??o.popupElement()}),({isOpen:e,container:t})=>{if(!e||!t){S(),m(!1);return}x();let n=ie(t,`scroll`,x);return()=>{n(),S()}}),d(()=>{S()});let T=()=>!!r.keepMounted||l(),E=()=>({direction:r.direction,visible:l(),side:o.side(),align:o.align()}),D=h(r,`direction`,`keepMounted`,`render`,`class`,`style`,`children`,`onMouseMove`,`onPointerLeave`),O=t=>{if(typeof r.render==`function`)return a(()=>r.render(t,E()));if(typeof r.render==`string`){let e=p(()=>r.render);return s(e,t)}var n=u(se);return i(n,t,!1),e(),n};return t(()=>t(()=>!!T())()?s(O,f({"aria-hidden":`true`,get"data-direction"(){return r.direction},get"data-visible"(){return l()?``:void 0},get"data-side"(){return o.side()},get"data-align"(){return o.align()}},D,{get class(){return t(()=>typeof r.class==`function`)()?r.class(E()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(E()):r.style},get onMouseMove(){return I(r.onMouseMove,e=>{(e.movementX!==0||e.movementY!==0||_!==e.clientX||v!==e.clientY)&&(_=e.clientX,v=e.clientY,w())})},get onPointerLeave(){return I(r.onPointerLeave,()=>{S(),_=void 0,v=void 0})},get children(){return r.children??(r.direction===`up`?`▲`:`▼`)}})):void 0)}function H(e){return s(V,f(e,{direction:`down`}))}function U(e){return s(V,f(e,{direction:`up`}))}var W=r(`<div>`);function G(n){let r=h(n,`render`,`class`,`style`);return s(t=>{if(typeof n.render==`function`)return a(()=>n.render(t,F));if(typeof n.render==`string`){let e=p(()=>n.render);return s(e,t)}var r=u(W);return i(r,t,!1),e(),r},f({role:`separator`},r,{get class(){return t(()=>typeof n.class==`function`)()?n.class(F):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(F):n.style}}))}var ce=r(`<span class="i-lucide:chevrons-up-down size-4">`),K=r(`<span class="i-lucide:check size-3.5">`),q={solid:`SolidJS 2.0`,svelte:`Svelte 5`,react:`React`,legacy:`Legacy (Disabled)`};function le(){return s(D,{items:q,defaultValue:`solid`,get children(){return[s(M,{class:`inline-flex h-9 min-w-52 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[s(k,{placeholder:`Select a framework`}),s(j,{class:`flex text-[var(--fg-muted)]`,get children(){return u(ce)}})]}}),s(A,{get children(){return s(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return s(N,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return s(C,{class:`outline-none`,get children(){return[s(L,{get children(){return[s(R,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Fine-grained`}),s(T,{value:`solid`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(K)}}),s(P,{class:`col-start-2`,get children(){return q.solid}})]}}),s(T,{value:`svelte`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(K)}}),s(P,{class:`col-start-2`,get children(){return q.svelte}})]}})]}}),s(G,{class:`my-1 h-px bg-[var(--border)]`}),s(L,{get children(){return[s(R,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Virtual DOM`}),s(T,{value:`react`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(K)}}),s(P,{class:`col-start-2`,get children(){return q.react}})]}}),s(T,{value:`legacy`,disabled:!0,class:`grid cursor-not-allowed grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm opacity-45 outline-none select-none`,get children(){return s(P,{class:`col-start-2`,get children(){return q.legacy}})}})]}})]}})}})}})}})]}})}var ue=r(`<span class="i-lucide:chevron-down size-4">`),de=r(`<span class=text-[var(--fg-subtle)]>Select languages`),fe=r(`<span class="i-lucide:check size-3.5">`),J=[{label:`TypeScript`,value:`ts`},{label:`Rust`,value:`rs`},{label:`Go`,value:`go`},{label:`Zig`,value:`zig`}],Y=Object.fromEntries(J.map(e=>[e.value,e.label]));function pe(){let[e,t]=c([`ts`,`rs`]);return s(D,{multiple:!0,items:J,get value(){return e()},onValueChange:e=>t(e),get children(){return[s(M,{class:`inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[s(k,{placeholder:`Select languages`,children:e=>{let t=Array.isArray(e)?e:[];return t.length===0?u(de):t.length<=2?t.map(e=>Y[e]??e).join(`, `):`${Y[t[0]]??t[0]} (+${t.length-1} more)`}}),s(j,{class:`flex text-[var(--fg-muted)]`,get children(){return u(ue)}})]}}),s(A,{get children(){return s(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return s(N,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return s(C,{class:`outline-none`,get children(){return s(o,{each:J,children:e=>s(T,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(fe)}}),s(P,{class:`col-start-2`,get children(){return e.label}})]}})})}})}})}})}})]}})}var me=r(`<span class="i-lucide:chevron-down size-4">`),he=r(`<div class="flex flex-col gap-1.5"><!$><!/><!$><!/>`),ge=r(`<span class="i-lucide:chevron-up size-3.5">`),X=r(`<span class="i-lucide:chevron-down size-3.5">`),_e=r(`<span class="i-lucide:check size-3.5">`),Z=[{label:`UTC-11:00 — Pago Pago`,value:`Pacific/Pago_Pago`},{label:`UTC-10:00 — Honolulu`,value:`Pacific/Honolulu`},{label:`UTC-08:00 — Los Angeles`,value:`America/Los_Angeles`},{label:`UTC-07:00 — Denver`,value:`America/Denver`},{label:`UTC-06:00 — Chicago`,value:`America/Chicago`},{label:`UTC-05:00 — New York`,value:`America/New_York`},{label:`UTC-03:00 — São Paulo`,value:`America/Sao_Paulo`},{label:`UTC+00:00 — London`,value:`Europe/London`},{label:`UTC+01:00 — Berlin`,value:`Europe/Berlin`},{label:`UTC+02:00 — Cairo`,value:`Africa/Cairo`},{label:`UTC+04:00 — Dubai`,value:`Asia/Dubai`},{label:`UTC+05:30 — Kolkata`,value:`Asia/Kolkata`},{label:`UTC+07:00 — Bangkok`,value:`Asia/Bangkok`},{label:`UTC+08:00 — Shanghai`,value:`Asia/Shanghai`},{label:`UTC+09:00 — Tokyo`,value:`Asia/Tokyo`},{label:`UTC+10:00 — Sydney`,value:`Australia/Sydney`},{label:`UTC+12:00 — Auckland`,value:`Pacific/Auckland`}];function ve(){return s(D,{items:Z,defaultValue:`Asia/Shanghai`,get children(){return[(()=>{var e=u(he),t=e.firstChild,[n,r]=l(t.nextSibling),i=n.nextSibling,[a,o]=l(i.nextSibling);return g(e,s(O,{class:`text-xs font-medium text-[var(--fg-muted)]`,children:`Time zone`}),n,r),g(e,s(M,{class:`inline-flex h-9 min-w-60 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[s(k,{placeholder:`Choose a time zone`}),s(j,{class:`flex text-[var(--fg-muted)] transition-transform duration-150 data-[popup-open]:rotate-180`,get children(){return u(me)}})]}}),a,o),e})(),s(A,{get children(){return s(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return s(N,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[s(U,{class:`flex h-6 cursor-default items-center justify-center border-b border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]`,get children(){return u(ge)}}),s(C,{class:`max-h-52 overflow-y-auto p-1 outline-none`,get children(){return s(o,{each:Z,children:e=>s(T,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(_e)}}),s(P,{class:`col-start-2`,get children(){return e.label}})]}})})}}),s(H,{class:`flex h-6 cursor-default items-center justify-center border-t border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]`,get children(){return u(X)}})]}})}})}})]}})}function Q(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||$(`Demo`,!0),n||$(`CodeBlock`,!0),o||$(`PropsTable`,!0),i||$(`DataAttributesTable`,!0),r||$(`CssVarsTable`,!0),y(b,{children:[v(a,{preview:v(ne,{}),title:`BasicSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FONTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Sans-serif'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'sans'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Serif'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'serif'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Monospace'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mono'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Cursive'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'cursive'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FONTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sans"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium"</span><span class="__shiki_1zt9fc">>Font family&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-44 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose a font"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:chevron-down size-4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FONTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-black data-[highlighted]:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check size-3.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const FONTS = [
  { label: 'Sans-serif', value: 'sans' },
  { label: 'Serif', value: 'serif' },
  { label: 'Monospace', value: 'mono' },
  { label: 'Cursive', value: 'cursive' },
] as const

export function BasicSelectDemo() {
  return (
    <Select.Root items={FONTS} defaultValue="sans">
      <Select.Label class="text-xs font-medium">Font family</Select.Label>
      <Select.Trigger class="inline-flex h-9 min-w-44 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Choose a font" />
        <Select.Icon class="transition-transform data-[popup-open]:rotate-180">
          <span class="i-lucide:chevron-down size-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} class="z-50 outline-none">
          <Select.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <Select.List class="outline-none">
              <For each={FONTS}>
                {(item) => (
                  <Select.Item
                    value={item.value}
                    class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-black data-[highlighted]:text-white"
                  >
                    <Select.ItemIndicator class="col-start-1">
                      <span class="i-lucide:check size-3.5" />
                    </Select.ItemIndicator>
                    <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`BasicSelect.tsx`})}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:[`Import the `,v(t.code,{children:`Select`}),` namespace and compose the parts:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

export default () => (
  <Select.Root>
    <Select.Label />
    <Select.Trigger>
      <Select.Value />
      <Select.Icon />
    </Select.Trigger>
    <Select.Portal>
      <Select.Backdrop />
      <Select.Positioner>
        <Select.Popup>
          <Select.Arrow />
          <Select.ScrollUpArrow />
          <Select.List>
            <Select.Group>
              <Select.GroupLabel />
              <Select.Item>
                <Select.ItemIndicator />
                <Select.ItemText />
              </Select.Item>
            </Select.Group>
            <Select.Separator />
          </Select.List>
          <Select.ScrollDownArrow />
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`grouped-disabled-items`,children:`Grouped & disabled items`}),`
`,y(t.p,{children:[`Organize related options using `,v(t.code,{children:`Select.Group`}),`, `,v(t.code,{children:`Select.GroupLabel`}),`, and `,v(t.code,{children:`Select.Separator`}),`. Disabled items are automatically skipped during keyboard navigation.`]}),`
`,v(a,{preview:v(le,{}),title:`GroupedSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FRAMEWORKS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  solid: </span><span class="__shiki_141hbl">'SolidJS 2.0'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  svelte: </span><span class="__shiki_141hbl">'Svelte 5'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  react: </span><span class="__shiki_141hbl">'React'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  legacy: </span><span class="__shiki_141hbl">'Legacy (Disabled)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FRAMEWORKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-52 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select a framework"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1.5 text-xs font-semibold uppercase"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Fine-grained</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>SolidJS 2.0&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"svelte"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Svelte 5&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"my-1 h-px bg-gray-200"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1.5 text-xs font-semibold uppercase"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Virtual DOM</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"react"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>React&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"legacy"</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Legacy (Disabled)&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

const FRAMEWORKS = {
  solid: 'SolidJS 2.0',
  svelte: 'Svelte 5',
  react: 'React',
  legacy: 'Legacy (Disabled)',
} as const

export function GroupedSelectDemo() {
  return (
    <Select.Root items={FRAMEWORKS} defaultValue="solid">
      <Select.Trigger class="inline-flex h-9 min-w-52 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Select a framework" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6}>
          <Select.Popup class="min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg">
            <Select.List>
              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-xs font-semibold uppercase">
                  Fine-grained
                </Select.GroupLabel>
                <Select.Item value="solid">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>SolidJS 2.0</Select.ItemText>
                </Select.Item>
                <Select.Item value="svelte">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>Svelte 5</Select.ItemText>
                </Select.Item>
              </Select.Group>
              <Select.Separator class="my-1 h-px bg-gray-200" />
              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-xs font-semibold uppercase">
                  Virtual DOM
                </Select.GroupLabel>
                <Select.Item value="react">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>React</Select.ItemText>
                </Select.Item>
                <Select.Item value="legacy" disabled>
                  <Select.ItemText>Legacy (Disabled)</Select.ItemText>
                </Select.Item>
              </Select.Group>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`GroupedSelect.tsx`})}),`
`,v(t.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,y(t.p,{children:[`Pass `,v(t.code,{children:`multiple`}),` to `,v(t.code,{children:`Select.Root`}),` to allow choosing multiple values, and provide a function child to `,v(t.code,{children:`Select.Value`}),` to format the selected summary.`]}),`
`,v(a,{preview:v(pe,{}),title:`MultipleSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LANGUAGES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'ts'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Rust'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'rs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Go'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'go'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Zig'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'zig'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MultipleSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selected</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelected</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'ts'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'rs'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LANGUAGES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSelected</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select languages"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            const</span><span class="__shiki_1xjoh3"> list</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">isArray</span><span class="__shiki_1zt9fc">(value) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'Select languages'</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LANGUAGES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For, createSignal } from 'solid-js'

const LANGUAGES = [
  { label: 'TypeScript', value: 'ts' },
  { label: 'Rust', value: 'rs' },
  { label: 'Go', value: 'go' },
  { label: 'Zig', value: 'zig' },
] as const

export function MultipleSelectDemo() {
  const [selected, setSelected] = createSignal<Array<string>>(['ts', 'rs'])

  return (
    <Select.Root
      multiple
      items={LANGUAGES}
      value={selected()}
      onValueChange={(next) => setSelected(next)}
    >
      <Select.Trigger class="inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Select languages">
          {(value) => {
            const list = Array.isArray(value) ? value : []
            return list.length > 0 ? list.join(', ') : 'Select languages'
          }}
        </Select.Value>
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6}>
          <Select.Popup class="min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg">
            <Select.List>
              <For each={LANGUAGES}>
                {(item) => (
                  <Select.Item value={item.value}>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                    <Select.ItemText>{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`MultipleSelect.tsx`})}),`
`,v(t.h3,{id:`scrollable-list-with-scroll-arrows`,children:`Scrollable list with scroll arrows`}),`
`,y(t.p,{children:[`For long option lists, place `,v(t.code,{children:`Select.ScrollUpArrow`}),` and `,v(t.code,{children:`Select.ScrollDownArrow`}),` around a scrollable `,v(t.code,{children:`Select.List`}),`. Arrows appear automatically when additional items are available in that direction and smoothly auto-scroll while hovered.`]}),`
`,v(a,{preview:v(ve,{}),title:`ScrollableSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TIMEZONES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-08:00 — Los Angeles'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/Los_Angeles'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-05:00 — New York'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/New_York'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+00:00 — London'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Europe/London'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+08:00 — Shanghai'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Shanghai'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+09:00 — Tokyo'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Tokyo'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1cd83c">  // ...additional time zones</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScrollableSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TIMEZONES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Asia/Shanghai"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium"</span><span class="__shiki_1zt9fc">>Time zone&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-60 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose a time zone"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] overflow-hidden rounded-xl border bg-white shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-6 items-center justify-center border-b text-xs"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              ▲</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-52 overflow-y-auto p-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TIMEZONES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-6 items-center justify-center border-t text-xs"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              ▼</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const TIMEZONES = [
  { label: 'UTC-08:00 — Los Angeles', value: 'America/Los_Angeles' },
  { label: 'UTC-05:00 — New York', value: 'America/New_York' },
  { label: 'UTC+00:00 — London', value: 'Europe/London' },
  { label: 'UTC+08:00 — Shanghai', value: 'Asia/Shanghai' },
  { label: 'UTC+09:00 — Tokyo', value: 'Asia/Tokyo' },
  // ...additional time zones
] as const

export function ScrollableSelectDemo() {
  return (
    <Select.Root items={TIMEZONES} defaultValue="Asia/Shanghai">
      <Select.Label class="text-xs font-medium">Time zone</Select.Label>
      <Select.Trigger class="inline-flex h-9 min-w-60 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Choose a time zone" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6}>
          <Select.Popup class="min-w-[var(--anchor-width)] overflow-hidden rounded-xl border bg-white shadow-lg">
            <Select.ScrollUpArrow class="flex h-6 items-center justify-center border-b text-xs">
              ▲
            </Select.ScrollUpArrow>
            <Select.List class="max-h-52 overflow-y-auto p-1">
              <For each={TIMEZONES}>
                {(item) => (
                  <Select.Item value={item.value}>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                    <Select.ItemText>{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
            <Select.ScrollDownArrow class="flex h-6 items-center justify-center border-t text-xs">
              ▼
            </Select.ScrollDownArrow>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`ScrollableSelect.tsx`})}),`
`,v(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(t.p,{children:`Groups all parts of the select. Does not render its own HTML element.`}),`
`,v(o,{rows:[{name:`value`,type:`Value | null | Array<Value>`,description:`Controlled value (single value or array when multiple is true).`},{name:`defaultValue`,type:`Value | null | Array<Value>`,description:`Uncontrolled initial value.`},{name:`onValueChange`,type:`(value, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the selected value changes.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Allows selecting multiple items simultaneously.`},{name:`open`,type:`boolean`,description:`Whether the popup is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the popup is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the popup opens or closes.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Callback fired after open or close animations finish.`},{name:`items`,type:`Record<string, string> | ReadonlyArray<{ label: string; value: Value }>`,description:`Item label map used by Select.Value before the popup mounts.`},{name:`isItemEqualToValue`,type:`(itemValue: Value, value: Value) => boolean`,description:`Custom equality comparator for object values.`},{name:`itemToStringLabel`,type:`(itemValue: Value) => string`,description:`Converts an item value to its display label.`},{name:`itemToStringValue`,type:`(itemValue: Value) => string`,description:`Converts an item value to its form submission value.`},{name:`highlightItemOnHover`,type:`boolean`,defaultValue:`true`,description:`Whether pointer hover highlights options.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Whether the select enters a modal state when open.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables user interaction.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Prevents changing the selected option.`},{name:`required`,type:`boolean`,defaultValue:`false`,description:`Marks the select as required for form validation.`}]}),`
`,v(t.h3,{id:`trigger`,children:`Trigger`}),`
`,y(t.p,{children:[`A button that toggles the select popup. Renders a `,v(t.code,{children:`<button>`}),` element.`]}),`
`,v(i,{rows:[{name:`data-popup-open`,description:`Present when the select popup is open.`},{name:`data-disabled`,description:`Present when the select or trigger is disabled.`},{name:`data-readonly`,description:`Present when the select is read-only.`},{name:`data-required`,description:`Present when the select is required.`},{name:`data-placeholder`,description:`Present when no value is selected and a placeholder is shown.`}]}),`
`,v(t.h3,{id:`value`,children:`Value`}),`
`,y(t.p,{children:[`Displays the selected item label or placeholder. Renders a `,v(t.code,{children:`<span>`}),` element.`]}),`
`,v(o,{rows:[{name:`placeholder`,type:`JSX.Element`,description:`Fallback content rendered when no value is selected.`},{name:`children`,type:`JSX.Element | ((value: unknown) => JSX.Element)`,description:`Custom content or render function receiving the current selected value.`}]}),`
`,v(i,{rows:[{name:`data-placeholder`,description:`Present when displaying the placeholder.`}]}),`
`,v(t.h3,{id:`positioner`,children:`Positioner`}),`
`,y(t.p,{children:[`Positions the popup against the trigger using `,v(t.code,{children:`@floating-ui/dom`}),`. Renders a `,v(t.code,{children:`<div>`}),` element.`]}),`
`,v(o,{rows:[{name:`side`,type:`'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`,defaultValue:`'bottom'`,description:`Side of the anchor element to position against.`},{name:`align`,type:`'start' | 'center' | 'end'`,defaultValue:`'center'`,description:`Alignment along the specified side.`},{name:`sideOffset`,type:`number`,defaultValue:`0`,description:`Distance between the anchor and popup in pixels.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Additional offset along the alignment axis in pixels.`},{name:`collisionPadding`,type:`number`,defaultValue:`5`,description:`Space maintained from the collision boundary in pixels.`},{name:`anchor`,type:`ReferenceElement | (() => ReferenceElement | undefined)`,description:`Custom anchor element to position against.`}]}),`
`,v(i,{rows:[{name:`data-open`,description:`Present when the popup is open.`},{name:`data-closed`,description:`Present when the popup is closed.`},{name:`data-starting-style`,description:`Present when animating in.`},{name:`data-ending-style`,description:`Present when animating out.`},{name:`data-side`,description:`Resolved side relative to the anchor.`},{name:`data-align`,description:`Resolved alignment relative to the side.`}]}),`
`,v(r,{rows:[{name:`--anchor-width`,description:`The anchor element's width.`},{name:`--anchor-height`,description:`The anchor element's height.`},{name:`--available-width`,description:`Available width between the trigger and viewport edge.`},{name:`--available-height`,description:`Available height between the trigger and viewport edge.`},{name:`--transform-origin`,description:`Computed transform origin pointing toward the anchor.`}]}),`
`,v(t.h3,{id:`item-item-indicator`,children:`Item & ItemIndicator`}),`
`,y(t.p,{children:[v(t.code,{children:`Select.Item`}),` renders an individual option (`,v(t.code,{children:`role="option"`}),`). `,v(t.code,{children:`Select.ItemIndicator`}),` renders only when selected (unless `,v(t.code,{children:`keepMounted`}),` is set).`]}),`
`,v(o,{rows:[{name:`value`,type:`Value`,required:!0,description:`Unique value identifying this select item.`},{name:`label`,type:`string`,description:`Explicit text label matched during keyboard typeahead navigation.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the item ignores pointer and keyboard interaction.`}]}),`
`,v(i,{rows:[{name:`data-selected`,description:`Present when the item is currently selected.`},{name:`data-highlighted`,description:`Present when the item is keyboard- or pointer-highlighted.`},{name:`data-disabled`,description:`Present when the item is disabled.`}]}),`
`,v(t.h3,{id:`scroll-up-arrow-scroll-down-arrow`,children:`ScrollUpArrow & ScrollDownArrow`}),`
`,y(t.p,{children:[`Elements that smoothly scroll the select list up or down when hovered. Each renders a `,v(t.code,{children:`<div>`}),` element with `,v(t.code,{children:`aria-hidden="true"`}),` and automatically hides when scrolled to the corresponding edge unless `,v(t.code,{children:`keepMounted`}),` is enabled.`]}),`
`,v(o,{rows:[{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the arrow element mounted in the DOM while hidden.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { direction, visible, side, align }.`}]}),`
`,v(i,{rows:[{name:`data-direction`,description:`The scroll direction ('up' or 'down').`},{name:`data-visible`,description:`Present when the list can scroll further in this direction.`},{name:`data-side`,description:`Resolved side of the popup relative to the trigger.`},{name:`data-align`,description:`Resolved alignment of the popup relative to the trigger.`}]}),`
`,v(t.h3,{id:`additional-parts`,children:`Additional parts`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Label`})}),` — Accessible label linked to the trigger and listbox (`,v(t.code,{children:`data-disabled`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Icon`})}),` — Indicator icon inside the trigger (`,v(t.code,{children:`data-popup-open`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Portal`})}),` — Renders popup into `,v(t.code,{children:`document.body`}),` or a custom `,v(t.code,{children:`container`}),` (supports `,v(t.code,{children:`keepMounted`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Backdrop`})}),` — Backdrop overlay beneath the popup (`,v(t.code,{children:`data-open`}),`, `,v(t.code,{children:`data-closed`}),`, `,v(t.code,{children:`data-starting-style`}),`, `,v(t.code,{children:`data-ending-style`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Popup`})}),` — Popup surface wrapping the list (`,v(t.code,{children:`data-open`}),`, `,v(t.code,{children:`data-closed`}),`, `,v(t.code,{children:`data-starting-style`}),`, `,v(t.code,{children:`data-ending-style`}),`, `,v(t.code,{children:`data-side`}),`, `,v(t.code,{children:`data-align`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.List`})}),` — `,v(t.code,{children:`role="listbox"`}),` container for items.`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.ItemText`})}),` — Text label inside `,v(t.code,{children:`Select.Item`}),`.`]}),`
`,y(t.li,{children:[y(t.strong,{children:[v(t.code,{children:`Select.Group`}),` & `,v(t.code,{children:`Select.GroupLabel`})]}),` — Accessible option grouping (`,v(t.code,{children:`role="group"`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Separator`})}),` — Visual and screen-reader separator (`,v(t.code,{children:`role="separator"`}),`).`]}),`
`,y(t.li,{children:[v(t.strong,{children:v(t.code,{children:`Select.Arrow`})}),` — Floating arrow element (`,v(t.code,{children:`data-open`}),`, `,v(t.code,{children:`data-closed`}),`, `,v(t.code,{children:`data-side`}),`, `,v(t.code,{children:`data-align`}),`).`]}),`
`]})]})}function ye(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var be=e=>{let t=_();return s(t.DocPage,{routePath:`/components/select`,title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,packagePath:`@subf/ui/select`,baseUiHref:`https://base-ui.com/react/components/select`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Grouped & disabled items`,slug:`grouped-disabled-items`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Scrollable list with scroll arrows`,slug:`scrollable-list-with-scroll-arrows`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Item & ItemIndicator`,slug:`item-item-indicator`},{depth:3,text:`ScrollUpArrow & ScrollDownArrow`,slug:`scroll-up-arrow-scroll-down-arrow`},{depth:3,text:`Additional parts`,slug:`additional-parts`}],get children(){return s(ye,e)}})},xe={},Se={title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,package:`@subf/ui/select`,baseUi:`https://base-ui.com/react/components/select`};export{be as default,Se as frontmatter,xe as route};