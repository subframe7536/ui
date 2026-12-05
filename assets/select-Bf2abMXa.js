import{D as e,Et as t,F as n,G as r,H as i,J as a,R as o,Z as s,at as c,g as l,h as u,it as d,j as f,p,q as m,rt as h,w as g}from"./base-BHr6HL0H.js";import{i as _,n as v,r as y,t as b}from"./mdx-BO9lBY3V.js";import{_ as x,a as S,c as C,d as w,f as T,g as E,h as D,i as O,l as k,m as ee,n as A,o as j,p as M,r as N,s as P,t as te,u as F,v as I,y as ne}from"./basic-N0x3NUs6.js";import{t as L}from"./event-details-bAch4_7V.js";import{t as R}from"./events-BaE3rkcC.js";import{t as z}from"./reasons-9a1L_1WR.js";import{r as B,t as V}from"./utils-Djdl5_kl.js";import{r as re}from"./focus-DQD0gLM3.js";import{t as ie}from"./scroll-into-view-B0F7b3Zm.js";import{t as ae}from"./event-listener-DF01zb1S.js";var oe=o(`<button>`);function se(i){let o=E(`Clear`),s=I(),c=a(()=>s.disabled()||!!i.disabled),l=a(()=>o.query()!==``),m=()=>i.nativeButton??(typeof i.render!=`string`||i.render===`button`),g=()=>({disabled:c()}),_={get disabled(){return c()}},v=d(i,`render`,`nativeButton`,`disabled`,`class`,`style`,`type`,`onMouseDown`,`onClick`),y=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,_));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(oe);return n(a,e,!1),f(),a};return e(()=>e(()=>!!l())()?r(y,h({get type(){return e(()=>!!m())()?i.type??`button`:void 0},get role(){return m()?void 0:`button`},tabindex:-1,"aria-hidden":`true`,get disabled(){return e(()=>!!m())()?c():void 0},get"aria-disabled"(){return!m()&&c()?`true`:void 0},get"data-disabled"(){return c()?``:void 0}},v,{get class(){return e(()=>typeof i.class==`function`)()?i.class(g()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(g()):i.style},get onMouseDown(){return R(i.onMouseDown,e=>{e.preventDefault()})},get onClick(){return R(i.onClick,e=>{if(c())return;let n=L(z.clearPress,e,e.currentTarget);o.onQueryChange(``,n),t(o.inputElement)?.focus({preventScroll:!0})})}})):void 0)}var ce=o(`<div>`);function le(i){let a=E(`Empty`),o=d(i,`render`,`class`,`style`),s=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,V));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(ce);return n(a,e,!1),f(),a};return e(()=>e(()=>!!a.isEmpty())()?r(s,h({role:`status`,"aria-live":`polite`,"aria-atomic":`true`},o,{get class(){return e(()=>typeof i.class==`function`)()?i.class(V):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(V):i.style}})):void 0)}function ue(e){return r(ee,{value:{filter:()=>e.filter,autoHighlight:()=>e.autoHighlight??!1,locale:()=>e.locale,value:()=>e.value,defaultValue:()=>e.defaultValue,onValueChange:()=>e.onValueChange},get children(){return e.children}})}var de=o(`<div>`);function H(i){let o=D()??null,[c,l]=s(void 0),[m,g]=s(0);function _(){return g(e=>e+1),()=>{g(e=>Math.max(0,e-1))}}let v=a(()=>o!==null&&o.effectiveQuery().trim()!==``&&m()===0),y=d(i,`render`,`class`,`style`,`hidden`),b=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,V));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(de);return n(a,e,!1),f(),a};return r(x,{value:{labelId:c,setLabelId:l,registerVisibleItem:_},get children(){return r(b,h({role:`group`,get"aria-labelledby"(){return i[`aria-labelledby`]??c()},get hidden(){return v()||i.hidden||void 0}},y,{get class(){return e(()=>typeof i.class==`function`)()?i.class(V):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(V):i.style}}))}})}var fe=o(`<div>`);function U(i){let a=ne(),o=B(()=>i.id,`select-group-label`),[c,l]=s();m(()=>({node:c(),propId:o()}),({node:e})=>{let n=e?.getAttribute(`id`)||void 0;return n&&a.setLabelId(n),()=>{n&&t(a.labelId)===n&&a.setLabelId(void 0)}});let g=d(i,`render`,`class`,`style`,`id`,`ref`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,V));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(fe);return n(a,e,!1),f(),a},h({role:`presentation`,get"aria-hidden"(){return i[`aria-hidden`]??`true`}},g,{get id(){return o()},ref:[i.ref,e=>l(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(V):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(V):i.style}}))}var pe=o(`<input>`),me=`base-ui-filter-input-no-form`;function he(i){let o=E(`Input`),c=I(),l=B(()=>i.id,`select-input`),[g,_]=s(),[v,y]=s(null),b=!1,x=a(()=>c.disabled()||!!i.disabled),S=a(()=>o.inputFocusVisible()&&(!o.keyboardModality()||c.highlightedId()===void 0||c.highlightedId()===null));m(g,e=>(o.setInputElement(e),()=>{t(o.inputElement)===e&&o.setInputElement(void 0)}));function C(e,n){if(!t(c.open))return;let r=e===``?z.inputClear:z.inputChange;o.onQueryChange(e,L(r,n))}function w(e,n,r){let i=t(c.items);if(i.length===0)return-1;if(r){let t=e;for(let e=0;e<i.length;e+=1)if(t=(t+n+i.length)%i.length,!i[t].disabled())return t;return-1}for(let t=e+n;t>=0&&t<i.length;t+=n)if(!i[t].disabled())return t;return-1}function T(e){let n=t(c.items)[e];if(!n||n.disabled())return;c.setHighlightedId(n.id);let r=n.element(),i=t(c.listElement)??t(c.popupElement);r&&i&&ie(r,i)}let D=()=>({highlighted:S()}),O={get highlighted(){return S()}},k=d(i,`render`,`disabled`,`class`,`style`,`ref`,`id`,`type`,`onInput`,`onChange`,`onCompositionStart`,`onCompositionEnd`,`onKeyDown`,`onPointerDown`,`onMouseEnter`,`onFocus`,`onBlur`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,O));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(pe);return n(a,e,!1),f(),a},h({get id(){return l()},get type(){return i.type??`text`},role:`searchbox`,inputmode:`search`,autocomplete:`off`,spellcheck:`false`,autocorrect:`off`,autocapitalize:`none`,get disabled(){return x()},get"aria-controls"(){return c.listId()},get"aria-activedescendant"(){return c.highlightedId()},get"data-highlighted"(){return S()?``:void 0},get value(){return v()??o.query()}},k,{name:`search`,form:me,ref:[i.ref,e=>_(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(D()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(D()):i.style},get onCompositionStart(){return R(i.onCompositionStart,e=>{b=!0,y(e.currentTarget.value)})},get onCompositionEnd(){return R(i.onCompositionEnd,e=>{b&&(b=!1,y(null),C(e.currentTarget.value,e))})},get onInput(){return R(i.onInput,e=>{b?y(e.currentTarget.value):C(e.currentTarget.value,e)})},get onChange(){return R(i.onChange,e=>{b?y(e.currentTarget.value):e.currentTarget.value!==t(o.query)&&C(e.currentTarget.value,e)})},get onKeyDown(){return R(i.onKeyDown,e=>{if(o.setKeyboardModality(!0),!t(c.open)||e.isComposing||e.keyCode===229)return;let n=t(c.items),r=t(c.highlightedId),i=n.findIndex(e=>e.id===r),a=t(o.query)!==``,s=!!t(o.autoHighlight);if(e.key===`Tab`){if(e.shiftKey){e.preventDefault(),e.stopPropagation();let n=L(z.focusOut,e,t(c.triggerElement));if(c.setOpen(!1,n),!n.isCanceled){let e=t(c.triggerElement);e&&re(e)}}}else if(e.key===`Enter`){e.preventDefault(),e.stopPropagation();let r=n[i];if(r&&!r.disabled()&&!t(c.readOnly)){let n=L(z.itemPress,e,r.element());c.selectValue(r.value,n),!n.isCanceled&&!t(c.multiple)&&c.setOpen(!1,L(z.itemPress,e,r.element()))}}else if(e.shiftKey||e.ctrlKey||e.altKey||e.metaKey)(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`||e.key.length===1)&&e.stopPropagation();else if(e.key===` `){if(a)e.stopPropagation();else{e.preventDefault(),e.stopPropagation();let r=n[i];if(r&&!r.disabled()&&!t(c.readOnly)){let n=L(z.itemPress,e,r.element());c.selectValue(r.value,n),!n.isCanceled&&!t(c.multiple)&&c.setOpen(!1,L(z.itemPress,e,r.element()))}}}else if(e.key.length===1)e.stopPropagation();else if(e.key===`Home`||e.key===`End`){if(i>=0&&!a){if(e.preventDefault(),e.stopPropagation(),e.key===`Home`){let e=n.findIndex(e=>!e.disabled());e>=0&&T(e)}else for(let e=n.length-1;e>=0;--e)if(!n[e].disabled()){T(e);break}}else e.stopPropagation()}else if(e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation();let t=w(i,1,s);t>=0?T(t):s||c.setHighlightedId(void 0)}else if(e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation();let t=w(i<0?s?0:n.length:i,-1,s);t>=0?T(t):s||c.setHighlightedId(void 0)}else(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&a&&e.stopPropagation()})},get onPointerDown(){return R(i.onPointerDown,()=>{o.setKeyboardModality(!1)})},get onMouseEnter(){return R(i.onMouseEnter,e=>{o.setKeyboardModality(!1),t(c.open)&&e.currentTarget.focus({preventScroll:!0})})},get onFocus(){return R(i.onFocus,()=>{o.setInputFocusVisible(!0)})},get onBlur(){return R(i.onBlur,()=>{o.setInputFocusVisible(!1)})}}))}var ge=o(`<div>`),W=8,G=40;function K(i){let a=I(),[o,l]=s(!1),g,_,v;function y(){return t(a.listElement)??t(a.popupElement)}function b(e){if(!e)return!1;let t=Math.max(0,e.scrollHeight-e.clientHeight);return t<=0?!1:i.direction===`up`?e.scrollTop>.5:e.scrollTop<t-.5}function x(){let e=y();l(b(e))}function S(){g!==void 0&&(clearTimeout(g),g=void 0)}function C(){g=void 0;let e=y();if(!e){l(!1);return}let n=Math.max(0,e.scrollHeight-e.clientHeight);if(n<=0)l(!1);else{if(i.direction===`up`){let t=e.scrollTop-W;if(t<=1){e.scrollTop=0,l(!1);return}e.scrollTop=t}else{let t=e.scrollTop+W;if(t>=n-1){e.scrollTop=n,l(!1);return}e.scrollTop=t}x(),t(o)&&(g=setTimeout(C,G))}}function w(){if(g!==void 0)return;let e=y();!e||e.scrollHeight<=e.clientHeight||(g=setTimeout(C,G))}m(()=>({isOpen:a.open(),container:a.listElement()??a.popupElement()}),({isOpen:e,container:t})=>{if(!e||!t){S(),l(!1);return}x();let n=ae(t,`scroll`,x);return()=>{n(),S()}}),c(()=>{S()});let T=()=>!!i.keepMounted||o(),E=()=>({direction:i.direction,visible:o(),side:a.side(),align:a.align()}),D=d(i,`direction`,`keepMounted`,`render`,`class`,`style`,`children`,`onMouseMove`,`onPointerLeave`),O=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,E()));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(ge);return n(a,e,!1),f(),a};return e(()=>e(()=>!!T())()?r(O,h({"aria-hidden":`true`,get"data-direction"(){return i.direction},get"data-visible"(){return o()?``:void 0},get"data-side"(){return a.side()},get"data-align"(){return a.align()}},D,{get class(){return e(()=>typeof i.class==`function`)()?i.class(E()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(E()):i.style},get onMouseMove(){return R(i.onMouseMove,e=>{(e.movementX!==0||e.movementY!==0||_!==e.clientX||v!==e.clientY)&&(_=e.clientX,v=e.clientY,w())})},get onPointerLeave(){return R(i.onPointerLeave,()=>{S(),_=void 0,v=void 0})},get children(){return i.children??(i.direction===`up`?`▲`:`▼`)}})):void 0)}function _e(e){return r(K,h(e,{direction:`down`}))}function ve(e){return r(K,h(e,{direction:`up`}))}var ye=o(`<div>`);function be(i){let a=()=>i.orientation??`horizontal`,o=()=>({orientation:a()}),s=d(i,`render`,`orientation`,`class`,`style`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,o()));if(typeof i.render==`string`){let t=p(()=>i.render);return r(t,e)}var a=u(ye);return n(a,e,!1),f(),a},h({role:`separator`,get"aria-orientation"(){return a()}},s,{get class(){return e(()=>typeof i.class==`function`)()?i.class(o()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(o()):i.style}}))}var xe=o(`<span class="i-lucide:chevron-down size-4">`),Se=o(`<div class="flex flex-col gap-1.5"><!$><!/><!$><!/>`),Ce=o(`<span class="i-lucide:x size-3.5">`),we=o(`<div class="relative flex items-center border-b border-[var(--border)] px-2.5"><span class="i-lucide:search size-3.5 shrink-0 text-[var(--fg-muted)]"></span><!$><!/><!$><!/>`),Te=o(`<span class="i-lucide:check size-3.5">`),q=[{label:`SolidJS`,value:`solid`},{label:`React`,value:`react`},{label:`Vue`,value:`vue`},{label:`Svelte`,value:`svelte`},{label:`Preact`,value:`preact`},{label:`Qwik`,value:`qwik`},{label:`Angular`,value:`angular`},{label:`Lit`,value:`lit`}];function Ee(){return r(ue,{autoHighlight:!0,get children(){return r(O,{items:q,defaultValue:`solid`,get children(){return[(()=>{var e=u(Se),t=e.firstChild,[n,i]=l(t.nextSibling),a=n.nextSibling,[o,s]=l(a.nextSibling);return g(e,r(k,{class:`text-xs font-medium text-[var(--fg-muted)]`,children:`Framework`}),n,i),g(e,r(N,{class:`inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[r(A,{placeholder:`Choose a framework`}),r(M,{class:`flex text-[var(--fg-muted)] transition-transform duration-150 data-[popup-open]:rotate-180`,get children(){return u(xe)}})]}}),o,s),e})(),r(j,{get children(){return r(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return r(P,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[(()=>{var e=u(we),t=e.firstChild.nextSibling,[n,i]=l(t.nextSibling),a=n.nextSibling,[o,s]=l(a.nextSibling);return g(e,r(he,{"aria-label":`Filter frameworks`,placeholder:`Search frameworks...`,class:`h-9 w-full bg-transparent px-2 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]`}),n,i),g(e,r(se,{class:`flex size-5 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]`,get children(){return u(Ce)}}),o,s),e})(),r(le,{class:`px-3 py-4 text-center text-sm text-[var(--fg-muted)]`,children:`No frameworks found.`}),r(C,{class:`max-h-52 overflow-y-auto p-1 outline-none`,get children(){return r(i,{each:q,children:e=>r(T,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(Te)}}),r(F,{class:`col-start-2`,get children(){return e.label}})]}})})}})]}})}})}})]}})}})}var De=o(`<span class="i-lucide:chevrons-up-down size-4">`),J=o(`<span class="i-lucide:check size-3.5">`),Y={solid:`SolidJS 2.0`,svelte:`Svelte 5`,react:`React`,legacy:`Legacy (Disabled)`};function Oe(){return r(O,{items:Y,defaultValue:`solid`,get children(){return[r(N,{class:`inline-flex h-9 min-w-52 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[r(A,{placeholder:`Select a framework`}),r(M,{class:`flex text-[var(--fg-muted)]`,get children(){return u(De)}})]}}),r(j,{get children(){return r(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return r(P,{class:`min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:transition-none`,get children(){return r(C,{class:`outline-none`,get children(){return[r(H,{get children(){return[r(U,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Fine-grained`}),r(T,{value:`solid`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(J)}}),r(F,{class:`col-start-2`,get children(){return Y.solid}})]}}),r(T,{value:`svelte`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(J)}}),r(F,{class:`col-start-2`,get children(){return Y.svelte}})]}})]}}),r(be,{class:`my-1 h-px bg-[var(--border)]`}),r(H,{get children(){return[r(U,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Virtual DOM`}),r(T,{value:`react`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(J)}}),r(F,{class:`col-start-2`,get children(){return Y.react}})]}}),r(T,{value:`legacy`,disabled:!0,class:`grid cursor-not-allowed grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm opacity-45 outline-none select-none`,get children(){return r(F,{class:`col-start-2`,get children(){return Y.legacy}})}})]}})]}})}})}})}})]}})}var ke=o(`<span class="i-lucide:chevron-down size-4">`),Ae=o(`<span class=text-[var(--fg-subtle)]>Select languages`),je=o(`<span class="i-lucide:check size-3.5">`),X=[{label:`TypeScript`,value:`ts`},{label:`Rust`,value:`rs`},{label:`Go`,value:`go`},{label:`Zig`,value:`zig`}],Z=Object.fromEntries(X.map(e=>[e.value,e.label]));function Me(){let[e,t]=s([`ts`,`rs`]);return r(O,{multiple:!0,items:X,get value(){return e()},onValueChange:e=>t(e),get children(){return[r(N,{class:`inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[r(A,{placeholder:`Select languages`,children:e=>{let t=Array.isArray(e)?e:[];return t.length===0?u(Ae):t.length<=2?t.map(e=>Z[e]??e).join(`, `):`${Z[t[0]]??t[0]} (+${t.length-1} more)`}}),r(M,{class:`flex text-[var(--fg-muted)]`,get children(){return u(ke)}})]}}),r(j,{get children(){return r(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return r(P,{class:`min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:transition-none`,get children(){return r(C,{class:`outline-none`,get children(){return r(i,{each:X,children:e=>r(T,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(je)}}),r(F,{class:`col-start-2`,get children(){return e.label}})]}})})}})}})}})}})]}})}var Ne=o(`<span class="i-lucide:chevron-down size-4">`),Pe=o(`<div class="flex flex-col gap-1.5"><!$><!/><!$><!/>`),Fe=o(`<span class="i-lucide:chevron-up size-3.5">`),Ie=o(`<span class="i-lucide:chevron-down size-3.5">`),Le=o(`<span class="i-lucide:check size-3.5">`),Q=[{label:`UTC-11:00 — Pago Pago`,value:`Pacific/Pago_Pago`},{label:`UTC-10:00 — Honolulu`,value:`Pacific/Honolulu`},{label:`UTC-08:00 — Los Angeles`,value:`America/Los_Angeles`},{label:`UTC-07:00 — Denver`,value:`America/Denver`},{label:`UTC-06:00 — Chicago`,value:`America/Chicago`},{label:`UTC-05:00 — New York`,value:`America/New_York`},{label:`UTC-03:00 — São Paulo`,value:`America/Sao_Paulo`},{label:`UTC+00:00 — London`,value:`Europe/London`},{label:`UTC+01:00 — Berlin`,value:`Europe/Berlin`},{label:`UTC+02:00 — Cairo`,value:`Africa/Cairo`},{label:`UTC+04:00 — Dubai`,value:`Asia/Dubai`},{label:`UTC+05:30 — Kolkata`,value:`Asia/Kolkata`},{label:`UTC+07:00 — Bangkok`,value:`Asia/Bangkok`},{label:`UTC+08:00 — Shanghai`,value:`Asia/Shanghai`},{label:`UTC+09:00 — Tokyo`,value:`Asia/Tokyo`},{label:`UTC+10:00 — Sydney`,value:`Australia/Sydney`},{label:`UTC+12:00 — Auckland`,value:`Pacific/Auckland`}];function Re(){return r(O,{items:Q,defaultValue:`Asia/Shanghai`,get children(){return[(()=>{var e=u(Pe),t=e.firstChild,[n,i]=l(t.nextSibling),a=n.nextSibling,[o,s]=l(a.nextSibling);return g(e,r(k,{class:`text-xs font-medium text-[var(--fg-muted)]`,children:`Time zone`}),n,i),g(e,r(N,{class:`inline-flex h-9 min-w-60 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[r(A,{placeholder:`Choose a time zone`}),r(M,{class:`flex text-[var(--fg-muted)] transition-transform duration-150 data-[popup-open]:rotate-180`,get children(){return u(Ne)}})]}}),o,s),e})(),r(j,{get children(){return r(S,{sideOffset:6,class:`z-50 outline-none`,get children(){return r(P,{class:`min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:transition-none`,get children(){return[r(ve,{class:`flex h-6 cursor-default items-center justify-center border-b border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]`,get children(){return u(Fe)}}),r(C,{class:`max-h-52 overflow-y-auto p-1 outline-none`,get children(){return r(i,{each:Q,children:e=>r(T,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[r(w,{class:`col-start-1 flex items-center justify-center`,get children(){return u(Le)}}),r(F,{class:`col-start-2`,get children(){return e.label}})]}})})}}),r(_e,{class:`flex h-6 cursor-default items-center justify-center border-t border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]`,get children(){return u(Ie)}})]}})}})}})]}})}function ze(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||$(`Demo`,!0),n||$(`CodeBlock`,!0),o||$(`PropsTable`,!0),i||$(`DataAttributesTable`,!0),r||$(`CssVarsTable`,!0),y(b,{children:[v(a,{preview:v(te,{}),title:`BasicSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:transition-none"</span><span class="__shiki_1zt9fc">></span></span>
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
          <Select.Popup class="min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:transition-none">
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
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

export default () => (
  <Select.FilterProvider>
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
            <Select.Input />
            <Select.Clear />
            <Select.Empty />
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
  </Select.FilterProvider>
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Input-triggered popups`}),`: Use `,v(t.a,{href:`/components/combobox`,children:`Combobox`}),` when you want an input to trigger the popup.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Special positioning behavior`}),`: The select popup by default overlaps its trigger so the selected item's text is aligned with the trigger's value text (`,v(t.code,{children:`alignItemWithTrigger={true}`}),`). Set `,v(t.code,{children:`alignItemWithTrigger={false}`}),` to position the popup below or above the trigger instead.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: Prefer `,v(t.code,{children:`<Select.Label>`}),`, or provide an `,v(t.code,{children:`aria-label`}),` on `,v(t.code,{children:`<Select.Trigger>`}),` when no visible label is rendered. See the `,v(t.a,{href:`/handbook/forms`,children:`Forms handbook`}),`.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Closing animations`}),`: The popup stays mounted until its closing CSS transition or animation completes. See `,v(t.a,{href:`/handbook/animation`,children:`Animation`}),`.`]}),`
`]}),`
`,v(t.h2,{id:`positioning`,children:`Positioning`}),`
`,y(t.p,{children:[v(t.code,{children:`<Select.Positioner>`}),` has a special prop called `,v(t.code,{children:`alignItemWithTrigger`}),` (default `,v(t.code,{children:`true`}),`) which makes the select popup overlap the trigger so the selected item's text is aligned with the trigger's value text.`]}),`
`,y(t.p,{children:[`For styling, `,v(t.code,{children:`data-side`}),` is `,v(t.code,{children:`"none"`}),` on both `,v(t.code,{children:`Select.Popup`}),` and `,v(t.code,{children:`Select.Positioner`}),` when this mode is active.`]}),`
`,y(t.p,{children:[`To prevent the select popup from overlapping its trigger, set `,v(t.code,{children:`alignItemWithTrigger={false}`}),` (or wrap `,v(t.code,{children:`Select.Root`}),` in `,v(t.code,{children:`Select.FilterProvider`}),`). When `,v(t.code,{children:`alignItemWithTrigger`}),` is `,v(t.code,{children:`true`}),`:`]}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Viewport space dependent`}),`: There must be enough space in the viewport to align the selected item's text with the trigger's value text without making the popup too short; otherwise it falls back to standard directional positioning. You can customize the threshold by setting `,v(t.code,{children:`min-height`}),` on `,v(t.code,{children:`<Select.Positioner>`}),` (and the trigger must stay at least `,v(t.code,{children:`20px`}),` from the top and bottom viewport edges).`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Other positioning props are ignored`}),`: Props like `,v(t.code,{children:`side`}),` or `,v(t.code,{children:`align`}),` have no effect unless `,v(t.code,{children:`alignItemWithTrigger={false}`}),` or the positioner enters fallback mode.`]}),`
`]}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`filterable-select`,children:`Filterable select`}),`
`,y(t.p,{children:[`Wrap `,v(t.code,{children:`Select.Root`}),` in `,v(t.code,{children:`Select.FilterProvider`}),` and add `,v(t.code,{children:`Select.Input`}),`, `,v(t.code,{children:`Select.Clear`}),`, and `,v(t.code,{children:`Select.Empty`}),` inside `,v(t.code,{children:`Select.Popup`}),` to enable locale-aware filtering.`]}),`
`,v(a,{preview:v(Ee,{}),title:`FilterableSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FRAMEWORKS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'SolidJS'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'solid'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'React'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'react'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Vue'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'vue'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Svelte'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'svelte'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Preact'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'preact'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Qwik'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'qwik'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Angular'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'angular'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Lit'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'lit'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FilterableSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_29s5v0"> autoHighlight</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FRAMEWORKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium"</span><span class="__shiki_1zt9fc">>Framework&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose a framework"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] overflow-hidden rounded-xl border bg-white shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center border-b px-2.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter frameworks"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Search frameworks..."</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-9 w-full bg-transparent px-2 text-sm outline-none"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-1 text-xs"</span><span class="__shiki_1zt9fc">>Clear&#x3C;/</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-4 text-center text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No frameworks found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-52 overflow-y-auto p-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FRAMEWORKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const FRAMEWORKS = [
  { label: 'SolidJS', value: 'solid' },
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Preact', value: 'preact' },
  { label: 'Qwik', value: 'qwik' },
  { label: 'Angular', value: 'angular' },
  { label: 'Lit', value: 'lit' },
] as const

export function FilterableSelectDemo() {
  return (
    <Select.FilterProvider autoHighlight>
      <Select.Root items={FRAMEWORKS} defaultValue="solid">
        <Select.Label class="text-xs font-medium">Framework</Select.Label>
        <Select.Trigger class="inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm">
          <Select.Value placeholder="Choose a framework" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={6}>
            <Select.Popup class="min-w-[var(--anchor-width)] overflow-hidden rounded-xl border bg-white shadow-lg">
              <div class="flex items-center border-b px-2.5">
                <Select.Input
                  aria-label="Filter frameworks"
                  placeholder="Search frameworks..."
                  class="h-9 w-full bg-transparent px-2 text-sm outline-none"
                />
                <Select.Clear class="px-1 text-xs">Clear</Select.Clear>
              </div>
              <Select.Empty class="px-3 py-4 text-center text-sm">
                No frameworks found.
              </Select.Empty>
              <Select.List class="max-h-52 overflow-y-auto p-1">
                <For each={FRAMEWORKS}>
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
    </Select.FilterProvider>
  )
}`,lang:`tsx`,title:`FilterableSelect.tsx`})}),`
`,v(t.h3,{id:`grouped-disabled-items`,children:`Grouped & disabled items`}),`
`,y(t.p,{children:[`Organize related options using `,v(t.code,{children:`Select.Group`}),`, `,v(t.code,{children:`Select.GroupLabel`}),`, and `,v(t.code,{children:`Select.Separator`}),`. Disabled items are automatically skipped during keyboard navigation.`]}),`
`,v(a,{preview:v(Oe,{}),title:`GroupedSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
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
`,v(a,{preview:v(Me,{}),title:`MultipleSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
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
`,v(a,{preview:v(Re,{}),title:`ScrollableSelect.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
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
`,v(o,{rows:[{name:`value`,type:`Value | null | Array<Value>`,description:`Controlled value (single value or array when multiple is true).`},{name:`defaultValue`,type:`Value | null | Array<Value>`,description:`Uncontrolled initial value.`},{name:`onValueChange`,type:`(value, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the selected value changes.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Allows selecting multiple items simultaneously.`},{name:`open`,type:`boolean`,description:`Whether the popup is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the popup is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the popup opens or closes.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Callback fired after open or close animations finish.`},{name:`items`,type:`Record<string, string> | ReadonlyArray<{ label: string; value: Value }>`,description:`Item label map used by Select.Value before the popup mounts.`},{name:`isItemEqualToValue`,type:`(itemValue: Value, value: Value) => boolean`,description:`Custom equality comparator for object values.`},{name:`itemToStringLabel`,type:`(itemValue: Value) => string`,description:`Converts an item value to its display label.`},{name:`itemToStringValue`,type:`(itemValue: Value) => string`,description:`Converts an item value to its form submission value.`},{name:`highlightItemOnHover`,type:`boolean`,defaultValue:`true`,description:`Whether pointer hover highlights options.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Whether the select enters a modal state when open.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables user interaction.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Prevents changing the selected option.`},{name:`required`,type:`boolean`,defaultValue:`false`,description:`Marks the select as required for form validation.`},{name:`name`,type:`string`,description:`Identifies the field when a form is submitted.`},{name:`actionsRef`,type:`JSX.Ref<Select.Root.Actions | null>`,description:"A ref to imperative actions. `unmount`: Ends the closing phase of the select after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the select completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal.`close`: Closes the select imperatively when called."},{name:`autoComplete`,type:`string`,description:`Provides a hint to the browser for autofill.`},{name:`form`,type:`string`,description:`Identifies the form that owns the hidden input. Useful when the select is rendered outside the form.`},{name:`onItemHighlighted`,type:`((itemValue: Value | undefined, eventDetails: Select.Root.HighlightEventDetails) => void)`,description:"Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item value (or `undefined` if no item is highlighted) and event details with a `reason` property describing why the highlight changed. The `reason` can be: `'keyboard'`: the highlight changed due to keyboard navigation or typeahead.`'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`.`'none'`: the highlight changed for another reason, such as filtering, the item list changing, or the popup opening or closing."},{name:`inputRef`,type:`JSX.Ref<HTMLInputElement>`,description:`A ref to access the hidden input element.`},{name:`id`,type:`string`,description:`The id of the Select.`}]}),`
`,v(t.h3,{id:`trigger`,children:`Trigger`}),`
`,y(t.p,{children:[`A button that toggles the select popup. Renders a `,v(t.code,{children:`<button>`}),` element.`]}),`
`,v(o,{rows:[{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:"Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`)."},{name:`disabled`,type:`boolean`,description:`Whether the component should ignore user interaction.`}]}),`
`,v(i,{rows:[{name:`data-popup-open`,description:`Present when the select popup is open.`},{name:`data-disabled`,description:`Present when the select or trigger is disabled.`},{name:`data-readonly`,description:`Present when the select is read-only.`},{name:`data-required`,description:`Present when the select is required.`},{name:`data-placeholder`,description:`Present when no value is selected and a placeholder is shown.`}]}),`
`,v(t.h3,{id:`value`,children:`Value`}),`
`,y(t.p,{children:[`Displays the selected item label or placeholder. Renders a `,v(t.code,{children:`<span>`}),` element.`]}),`
`,v(o,{rows:[{name:`placeholder`,type:`JSX.Element`,description:`Fallback content rendered when no value is selected.`},{name:`children`,type:`JSX.Element | ((value: unknown) => JSX.Element)`,description:`Custom content or render function receiving the current selected value.`}]}),`
`,v(i,{rows:[{name:`data-placeholder`,description:`Present when displaying the placeholder.`}]}),`
`,v(t.h3,{id:`positioner`,children:`Positioner`}),`
`,y(t.p,{children:[`Positions the popup against the trigger using `,v(t.code,{children:`@floating-ui/dom`}),`. Renders a `,v(t.code,{children:`<div>`}),` element.`]}),`
`,v(o,{rows:[{name:`side`,type:`'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`,defaultValue:`'bottom'`,description:`Side of the anchor element to position against.`},{name:`align`,type:`'start' | 'center' | 'end'`,defaultValue:`'center'`,description:`Alignment along the specified side.`},{name:`sideOffset`,type:`number`,defaultValue:`0`,description:`Distance between the anchor and popup in pixels.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Additional offset along the alignment axis in pixels.`},{name:`collisionPadding`,type:`number`,defaultValue:`5`,description:`Space maintained from the collision boundary in pixels.`},{name:`anchor`,type:`ReferenceElement | (() => ReferenceElement | undefined)`,description:`Custom anchor element to position against.`},{name:`alignItemWithTrigger`,type:`boolean`,defaultValue:`true`,description:`Whether the positioner overlaps the trigger so the selected item's text is aligned with the trigger's value text. This only applies to mouse input and is automatically disabled if there is not enough space. Ignored in a filterable select.`},{name:`disableAnchorTracking`,type:`boolean`,defaultValue:`false`,description:`Whether to disable the popup from tracking any layout shift of its positioning anchor.`},{name:`arrowPadding`,type:`number`,defaultValue:`5`,description:`Minimum distance to maintain between the arrow and the edges of the popup. Use it to prevent the arrow element from hanging out of the rounded corners of a popup.`},{name:`collisionAvoidance`,type:`CollisionAvoidance`,description:"Determines how to handle collisions when positioning the popup. `side` controls overflow on the preferred placement axis (`top`/`bottom` or `left`/`right`): `'flip'`: keep the requested side when it fits; otherwise try the opposite side (`top` and `bottom`, or `left` and `right`).`'shift'`: never change side; keep the requested side and move the popup within the clipping boundary so it stays visible.`'none'`: do not correct side-axis overflow. `align` controls overflow on the alignment axis (`start`/`center`/`end`): `'flip'`: keep side, but swap `start` and `end` when the requested alignment overflows.`'shift'`: keep side and requested alignment, then nudge the popup along the alignment axis to fit.`'none'`: do not correct alignment-axis overflow. `fallbackAxisSide` controls fallback behavior on the perpendicular axis when the preferred axis cannot fit: `'start'`: allow perpendicular fallback and try the logical start side first (`top` before `bottom`, or `left` before `right` in LTR).`'end'`: allow perpendicular fallback and try the logical end side first (`bottom` before `top`, or `right` before `left` in LTR).`'none'`: do not fallback to the perpendicular axis. When `side` is `'shift'`, explicitly setting `align` only supports `'shift'` or `'none'`. If `align` is omitted, it defaults to `'flip'`."},{name:`collisionBoundary`,type:`Boundary`,defaultValue:`'clipping-ancestors'`,description:`An element or a rectangle that delimits the area that the popup is confined to.`},{name:`sticky`,type:`boolean`,defaultValue:`false`,description:`Whether to maintain the popup in the viewport after the anchor element was scrolled out of view.`},{name:`positionMethod`,type:`'absolute' | 'fixed'`,defaultValue:`'absolute'`,description:"Determines which CSS `position` property to use."}]}),`
`,v(i,{rows:[{name:`data-open`,description:`Present when the popup is open.`},{name:`data-closed`,description:`Present when the popup is closed.`},{name:`data-starting-style`,description:`Present when animating in.`},{name:`data-ending-style`,description:`Present when animating out.`},{name:`data-side`,description:`Resolved side relative to the anchor.`},{name:`data-align`,description:`Resolved alignment relative to the side.`},{name:`data-anchor-hidden`,description:`Present when the anchor is hidden.`},{name:`data-instant`,description:`Present when CSS transitions should be disabled.`}]}),`
`,v(r,{rows:[{name:`--anchor-width`,description:`The anchor element's width.`},{name:`--anchor-height`,description:`The anchor element's height.`},{name:`--available-width`,description:`Available width between the trigger and viewport edge.`},{name:`--available-height`,description:`Available height between the trigger and viewport edge.`},{name:`--transform-origin`,description:`Computed transform origin pointing toward the anchor.`}]}),`
`,v(t.h3,{id:`item-item-indicator`,children:`Item & ItemIndicator`}),`
`,y(t.p,{children:[v(t.code,{children:`Select.Item`}),` renders an individual option (`,v(t.code,{children:`role="option"`}),`). `,v(t.code,{children:`Select.ItemIndicator`}),` renders only when selected (unless `,v(t.code,{children:`keepMounted`}),` is set).`]}),`
`,v(o,{rows:[{name:`value`,type:`Value`,required:!0,description:`Unique value identifying this select item.`},{name:`label`,type:`string`,description:`Explicit text label matched during keyboard typeahead navigation.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the item ignores pointer and keyboard interaction.`},{name:`nativeButton`,type:`boolean`,defaultValue:`false`,description:"Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button."}]}),`
`,v(i,{rows:[{name:`data-selected`,description:`Present when the item is currently selected.`},{name:`data-highlighted`,description:`Present when the item is keyboard- or pointer-highlighted.`},{name:`data-disabled`,description:`Present when the item is disabled.`}]}),`
`,v(t.h3,{id:`scroll-up-arrow-scroll-down-arrow`,children:`ScrollUpArrow & ScrollDownArrow`}),`
`,y(t.p,{children:[`Elements that smoothly scroll the select list up or down when hovered. Each renders a `,v(t.code,{children:`<div>`}),` element with `,v(t.code,{children:`aria-hidden="true"`}),` and automatically hides when scrolled to the corresponding edge unless `,v(t.code,{children:`keepMounted`}),` is enabled.`]}),`
`,v(o,{rows:[{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the arrow element mounted in the DOM while hidden.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state) => ClassValue)`,description:`CSS class value or function receiving { direction, visible, side, align }.`}]}),`
`,v(i,{rows:[{name:`data-direction`,description:`The scroll direction ('up' or 'down').`},{name:`data-visible`,description:`Present when the list can scroll further in this direction.`},{name:`data-side`,description:`Resolved side of the popup relative to the trigger.`},{name:`data-align`,description:`Resolved alignment of the popup relative to the trigger.`}]}),`
`,v(t.h3,{id:`filter-provider`,children:`FilterProvider`}),`
`,y(t.p,{children:[`Enables filtering for the `,v(t.code,{children:`<Select.Root>`}),` it wraps. Does not render its own HTML element.`]}),`
`,v(o,{rows:[{name:`value`,type:`string`,description:`Controlled filter query value (distinct from the selected value on Select.Root).`},{name:`defaultValue`,type:`string`,defaultValue:`''`,description:`Uncontrolled initial filter query.`},{name:`onValueChange`,type:`(value: string, eventDetails: SelectFilterProviderChangeEventDetails) => void`,description:`Event handler called when the filter query changes.`},{name:`filter`,type:`((text: string, query: string) => boolean) | null`,description:`Custom item matcher receiving item text and trimmed query. Pass null when filtering items manually.`},{name:`autoHighlight`,type:`boolean | 'always'`,defaultValue:`false`,description:`Whether filtering highlights the first matching item automatically (true while query is non-empty, or 'always' even when empty).`},{name:`locale`,type:`Intl.LocalesArgument`,description:`Locale used by the default Intl.Collator filter.`}]}),`
`,v(t.h3,{id:`input`,children:`Input`}),`
`,y(t.p,{children:[`A search field (`,v(t.code,{children:`<input role="searchbox">`}),`) that filters the select items. Must be placed inside a select wrapped in `,v(t.code,{children:`Select.FilterProvider`}),`.`]}),`
`,v(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the input ignores user interaction.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state: SelectInputState) => ClassValue)`,description:`CSS class value or function receiving { highlighted }.`}]}),`
`,v(i,{rows:[{name:`data-highlighted`,description:`Present while the input shows its focus ring; cleared when keyboard navigation highlights an item.`}]}),`
`,v(t.h3,{id:`clear`,children:`Clear`}),`
`,y(t.p,{children:[`A button (`,v(t.code,{children:`<button tabindex="-1" aria-hidden="true">`}),`) that clears the filter query without changing the selected value. Renders only when the filter input has text and requires `,v(t.code,{children:`Select.FilterProvider`}),`.`]}),`
`,v(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the clear button ignores user interaction.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:`Whether the rendered element is a native <button> element.`},{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`}]}),`
`,v(i,{rows:[{name:`data-disabled`,description:`Present when the clear button is disabled.`}]}),`
`,v(t.h3,{id:`empty`,children:`Empty`}),`
`,y(t.p,{children:[`A live status region (`,v(t.code,{children:`<div role="status" aria-live="polite" aria-atomic="true">`}),`) rendered only when no matching items are visible. Requires `,v(t.code,{children:`Select.FilterProvider`}),`.`]}),`
`,v(o,{rows:[{name:`render`,type:`ComponentRenderProp`,description:`HTML tag string or render function (props, state) => JSX.Element.`},{name:`class`,type:`ClassValue | ((state: SelectEmptyState) => ClassValue)`,description:`CSS class value or function.`}]}),`
`,v(t.h3,{id:`use-filter`,children:`useFilter`}),`
`,y(t.p,{children:[v(t.code,{children:`Select.useFilter(options?: SelectFilterOptions)`}),` returns a cached locale-aware `,v(t.code,{children:`SelectFilter`}),` (`,v(t.code,{children:`{ contains, startsWith, endsWith }`}),`) backed by `,v(t.code,{children:`Intl.Collator`}),` for custom filtering logic.`]}),`
`,v(t.h3,{id:`portal`,children:`Portal`}),`
`,y(t.p,{children:[`A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `,v(t.code,{children:`<body>`}),`. Renders a `,v(t.code,{children:`<div>`}),` element.`]}),`
`,v(o,{rows:[{name:`container`,type:`HTMLElement | ShadowRoot | JSX.Ref<HTMLElement | ShadowRoot | null> | null`,description:`A parent element to render the portal element into.`}]}),`
`,v(t.h3,{id:`popup`,children:`Popup`}),`
`,y(t.p,{children:[`A container for the select list. Renders a `,v(t.code,{children:`<div>`}),` element.`]}),`
`,v(o,{rows:[{name:`finalFocus`,type:`boolean | JSX.Ref<HTMLElement | null> | ((closeType: InteractionType) => boolean | void | HTMLElement | null)`,description:"Determines the element to focus when the select popup is closed. `false`: Do not move focus.`true`: Move focus based on the default behavior (trigger or previously focused element).`RefObject`: Move focus to the ref element.`function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing."}]}),`
`,v(i,{rows:[{name:`data-align`,description:"`'start' | 'center' | 'end'`"},{name:`data-instant`,description:"`'click' | 'dismiss'`"},{name:`data-side`,description:"`'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'`"}]}),`
`,v(t.h3,{id:`separator`,children:`Separator`}),`
`,y(t.p,{children:[`A visual separator between items or groups. Renders a `,v(t.code,{children:`<div>`}),` element.`]}),`
`,v(o,{rows:[{name:`orientation`,type:`Orientation`,defaultValue:`'horizontal'`,description:`The orientation of the separator.`}]}),`
`,v(i,{rows:[{name:`data-orientation`,description:"`'horizontal' | 'vertical'`"}]}),`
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
`]})]})}function Be(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(ze,e)})):ze(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ve=e=>{let t=_();return r(t.DocPage,{routePath:`/components/select`,title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,packagePath:`@subf/ui/select`,baseUiHref:`https://base-ui.com/react/components/select`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Positioning`,slug:`positioning`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Filterable select`,slug:`filterable-select`},{depth:3,text:`Grouped & disabled items`,slug:`grouped-disabled-items`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Scrollable list with scroll arrows`,slug:`scrollable-list-with-scroll-arrows`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Item & ItemIndicator`,slug:`item-item-indicator`},{depth:3,text:`ScrollUpArrow & ScrollDownArrow`,slug:`scroll-up-arrow-scroll-down-arrow`},{depth:3,text:`FilterProvider`,slug:`filter-provider`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`useFilter`,slug:`use-filter`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Additional parts`,slug:`additional-parts`}],get children(){return r(Be,e)}})},He={},Ue={title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,package:`@subf/ui/select`,baseUi:`https://base-ui.com/react/components/select`};export{Ve as default,Ue as frontmatter,He as route};