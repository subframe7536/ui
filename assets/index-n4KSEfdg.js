import{$ as e,D as t,I as n,M as r,Ot as i,U as a,X as o,Y as s,at as c,g as l,h as u,j as d,ot as f,q as p,w as m,z as h}from"./base-CtiRzem-.js";import{i as g,n as _,r as v,t as y}from"./mdx-0y01ATTS.js";import{t as b}from"./createTypes-Bh5tgg1Z.js";import{t as x}from"./event-details-bAch4_7V.js";import{t as S}from"./events-Dx91Lqr0.js";import{t as C}from"./reasons-9a1L_1WR.js";import{o as w,s as T,t as E}from"./render-Bfz0jehF.js";import{a as D,c as O,d as ee,f as k,g as te,h as A,i as j,l as M,m as ne,n as N,o as P,p as re,r as F,s as I,t as L,u as R}from"./SelectValue-6nBNcS4B.js";import{a as ie,i as z,r as ae}from"./composite-DsnDm235.js";import{r as oe}from"./focus-u96ZndmY.js";import{t as se}from"./event-listener-DF01zb1S.js";import{t as ce}from"./timeout-manager-9gUtSt1O.js";function le(e){let n=k(`Clear`),r=A(),a=o(()=>r.disabled()||!!e.disabled),s=o(()=>n.query()!==``),l=()=>e.nativeButton??(typeof e.render!=`string`||e.render===`button`),u={get disabled(){return a()}},d=f(e,`nativeButton`,`disabled`,`type`,`onMouseDown`,`onClick`);return t(()=>t(()=>!!s())()?p(E,c({defaultTag:`button`,state:u,get type(){return t(()=>!!l())()?e.type??`button`:void 0},get role(){return l()?void 0:`button`},tabindex:-1,"aria-hidden":`true`,get disabled(){return t(()=>!!l())()?a():void 0},get"aria-disabled"(){return!l()&&a()?`true`:void 0},get"data-disabled"(){return a()?``:void 0}},d,{get onMouseDown(){return S(e.onMouseDown,e=>{e.preventDefault()})},get onClick(){return S(e.onClick,e=>{if(a())return;let t=x(C.clearPress,e,e.currentTarget);n.onQueryChange(``,t),i(n.inputElement)?.focus({preventScroll:!0})})}})):void 0)}function ue(e){let n=k(`Empty`);return t(()=>t(()=>!!n.isEmpty())()?p(E,c({defaultTag:`div`,role:`status`,"aria-live":`polite`,"aria-atomic":`true`},e)):void 0)}function de(e){return p(ee,{value:{filter:()=>e.filter,autoHighlight:()=>e.autoHighlight??!1,locale:()=>e.locale,value:()=>e.value,defaultValue:()=>e.defaultValue,onValueChange:()=>e.onValueChange},get children(){return e.children}})}function fe(t){let n=ne()?.filter??null,[r,i]=e(void 0),[a,s]=e(0);function l(){return s(e=>e+1),()=>{s(e=>Math.max(0,e-1))}}let u=o(()=>n!==null&&n.effectiveQuery().trim()!==``&&a()===0),d=f(t,`hidden`);return p(re,{value:{labelId:r,setLabelId:i,registerVisibleItem:l},get children(){return p(E,c({defaultTag:`div`,role:`group`,get"aria-labelledby"(){return t[`aria-labelledby`]??r()},get hidden(){return u()||t.hidden||void 0}},d))}})}function pe(t){let n=te(),r=w(()=>t.id,`select-group-label`),[a,o]=e();s(()=>({node:a(),propId:r()}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&n.setLabelId(t),()=>{t&&i(n.labelId)===t&&n.setLabelId(void 0)}});let l=f(t,`id`,`ref`);return p(E,c({defaultTag:`div`,role:`presentation`,get"aria-hidden"(){return t[`aria-hidden`]??`true`}},l,{get id(){return r()},ref:[t.ref,e=>o(e)]}))}var me=`base-ui-filter-input-no-form`;function he(t){let n=k(`Input`),r=A(),a=w(()=>t.id,`select-input`),[l,u]=e(),[d,m]=e(null),h=!1,g=o(()=>r.disabled()||!!t.disabled),_=o(()=>n.inputFocusVisible()&&(!n.keyboardModality()||r.highlightedId()===void 0||r.highlightedId()===null));s(l,e=>(n.setInputElement(e),()=>{i(n.inputElement)===e&&n.setInputElement(void 0)}));function v(e,t){if(!i(r.open))return;let a=e===``?C.inputClear:C.inputChange;n.onQueryChange(e,x(a,t))}function y(e,t){ie(i(r.items),e,{onHighlight(e){r.setHighlightedId(e.id,C.keyboard,t)},scrollContainer:i(r.listElement)??i(r.popupElement)})}let b={get highlighted(){return _()}},T=f(t,`disabled`,`ref`,`id`,`type`,`onInput`,`onChange`,`onCompositionStart`,`onCompositionEnd`,`onKeyDown`,`onPointerDown`,`onMouseEnter`,`onFocus`,`onBlur`);return p(E,c({defaultTag:`input`,state:b,get id(){return a()},get type(){return t.type??`text`},role:`searchbox`,inputmode:`search`,autocomplete:`off`,spellcheck:`false`,autocorrect:`off`,autocapitalize:`none`,get disabled(){return g()},get"aria-controls"(){return r.listId()},get"aria-activedescendant"(){return r.highlightedId()},get"data-highlighted"(){return _()?``:void 0},get value(){return d()??n.query()}},T,{name:`search`,form:me,ref:[t.ref,e=>u(e)],get onCompositionStart(){return S(t.onCompositionStart,e=>{h=!0,m(e.currentTarget.value)})},get onCompositionEnd(){return S(t.onCompositionEnd,e=>{h&&(h=!1,m(null),v(e.currentTarget.value,e))})},get onInput(){return S(t.onInput,e=>{h?m(e.currentTarget.value):v(e.currentTarget.value,e)})},get onChange(){return S(t.onChange,e=>{h?m(e.currentTarget.value):e.currentTarget.value!==i(n.query)&&v(e.currentTarget.value,e)})},get onKeyDown(){return S(t.onKeyDown,e=>{if(n.setKeyboardModality(!0),!i(r.open)||e.isComposing||e.keyCode===229)return;let t=i(r.items),a=i(r.highlightedId),o=t.findIndex(e=>e.id===a),s=i(n.query)!==``,c=!!i(n.autoHighlight);if(e.key===`Tab`){if(e.shiftKey){e.preventDefault(),e.stopPropagation();let t=x(C.focusOut,e,i(r.triggerElement));if(r.setOpen(!1,t),!t.isCanceled){let e=i(r.triggerElement);e&&oe(e)}}}else if(e.key===`Enter`){e.preventDefault(),e.stopPropagation();let n=t[o];if(n&&!n.disabled()&&!i(r.readOnly)){let t=x(C.itemPress,e,n.element());r.selectValue(n.value,t),!t.isCanceled&&!i(r.multiple)&&r.setOpen(!1,x(C.itemPress,e,n.element()))}}else if(e.shiftKey||e.ctrlKey||e.altKey||e.metaKey)(e.key.startsWith(`Arrow`)||e.key===`Home`||e.key===`End`||e.key.length===1)&&e.stopPropagation();else if(e.key===` `){if(s)e.stopPropagation();else{e.preventDefault(),e.stopPropagation();let n=t[o];if(n&&!n.disabled()&&!i(r.readOnly)){let t=x(C.itemPress,e,n.element());r.selectValue(n.value,t),!t.isCanceled&&!i(r.multiple)&&r.setOpen(!1,x(C.itemPress,e,n.element()))}}}else if(e.key.length===1)e.stopPropagation();else if(e.key===`Home`||e.key===`End`){if(o>=0&&!s){e.preventDefault(),e.stopPropagation();let n=ae(t,e.key===`End`);n>=0&&y(n)}else e.stopPropagation()}else if(e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation();let n=z(t,o,1,c);n>=0?y(n,e):c||r.setHighlightedId(void 0,C.keyboard,e)}else if(e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation();let n=z(t,o,-1,c);n>=0?y(n,e):c||r.setHighlightedId(void 0,C.keyboard,e)}else(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&s&&e.stopPropagation()})},get onPointerDown(){return S(t.onPointerDown,()=>{n.setKeyboardModality(!1)})},get onMouseEnter(){return S(t.onMouseEnter,e=>{n.setKeyboardModality(!1),i(r.open)&&e.currentTarget.focus({preventScroll:!0})})},get onFocus(){return S(t.onFocus,()=>{n.setInputFocusVisible(!0)})},get onBlur(){return S(t.onBlur,()=>{n.setInputFocusVisible(!1)})}}))}function B(t){let n=A(),r=w(()=>t.id,`select-label`),[a,o]=e();s(()=>({node:a(),propId:r()}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&n.setLabelId(t),()=>{t&&i(n.labelId)===t&&n.setLabelId(void 0)}});let l=T(n.fieldState,{get disabled(){return n.disabled()}}),u=f(t,`id`,`ref`,`onClick`);return p(E,c({defaultTag:`div`,state:l,get"data-disabled"(){return n.disabled()?``:void 0}},u,{get id(){return r()},ref:[t.ref,e=>o(e)],get onClick(){return S(t.onClick,()=>{n.triggerElement()?.focus()})}}))}var ge={position:`relative`,"max-height":`100%`,"overflow-x":`hidden`,"overflow-y":`auto`};function V(t){let n=A(),[r,i]=e();s(()=>!0,()=>(n.setHasExplicitList(!0),()=>{n.setHasExplicitList(!1)})),s(r,e=>(n.setListElement(e),()=>{n.setListElement(void 0)})),s(()=>t.id,e=>{typeof e==`string`&&e&&n.setListId(e)});let a=()=>{if(n.alignItemWithTriggerActive())return{...ge}},o=f(t,`ref`);return p(E,c({defaultTag:`div`,get id(){return t.id??n.listId()},role:`listbox`,get"aria-multiselectable"(){return n.multiple()?`true`:void 0},get"aria-readonly"(){return n.readOnly()?`true`:void 0},get"aria-labelledby"(){return t[`aria-labelledby`]??n.labelId()}},o,{ref:[t.ref,e=>i(e)],get baseStyle(){return a()}}))}var H=8,U=40;function W(n){let r=A(),[a,o]=e(!1),l=ce(),u,d;function m(){return i(r.listElement)??i(r.popupElement)}function h(e){if(!e)return!1;let t=Math.max(0,e.scrollHeight-e.clientHeight);return t<=0?!1:n.direction===`up`?e.scrollTop>.5:e.scrollTop<t-.5}function g(){let e=m();o(h(e))}function _(){let e=m();if(!e){o(!1);return}let t=Math.max(0,e.scrollHeight-e.clientHeight);if(t<=0)o(!1);else{if(n.direction===`up`){let t=e.scrollTop-H;if(t<=1){e.scrollTop=0,o(!1);return}e.scrollTop=t}else{let n=e.scrollTop+H;if(n>=t-1){e.scrollTop=t,o(!1);return}e.scrollTop=n}g(),i(a)&&l.start(U,_)}}function v(){if(l.isStarted())return;let e=m();!e||e.scrollHeight<=e.clientHeight||l.start(U,_)}s(()=>({isOpen:r.open(),container:r.listElement()??r.popupElement()}),({isOpen:e,container:t})=>{if(!e||!t){l.clear(),o(!1);return}g();let n=se(t,`scroll`,g),r;return typeof ResizeObserver==`function`&&(r=new ResizeObserver(g),r.observe(t)),()=>{n(),r?.disconnect(),l.clear()}});let y=()=>!!n.keepMounted||a(),b={get direction(){return n.direction},get visible(){return a()},get side(){return r.side()},get align(){return r.align()}},x=f(n,`direction`,`keepMounted`,`children`,`onMouseMove`,`onPointerLeave`);return t(()=>t(()=>!!y())()?p(E,c({defaultTag:`div`,state:b,"aria-hidden":`true`,get"data-direction"(){return n.direction},get"data-visible"(){return a()?``:void 0},get"data-side"(){return r.side()},get"data-align"(){return r.align()}},x,{baseStyle:{position:`absolute`},get onMouseMove(){return S(n.onMouseMove,e=>{(e.movementX!==0||e.movementY!==0||u!==e.clientX||d!==e.clientY)&&(u=e.clientX,d=e.clientY,v())})},get onPointerLeave(){return S(n.onPointerLeave,()=>{l.clear(),u=void 0,d=void 0})},get children(){return n.children??(n.direction===`up`?`▲`:`▼`)}})):void 0)}function G(e){return p(W,c(e,{direction:`down`}))}function K(e){return p(W,c(e,{direction:`up`}))}function _e(e){let t=()=>e.orientation??`horizontal`,n={get orientation(){return t()}},r=f(e,`orientation`);return p(E,c({defaultTag:`div`,state:n,role:`separator`,get"aria-orientation"(){return t()}},r))}var ve=h(`<div class="flex flex-col items-start gap-1">`),ye=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),be=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),xe=h(`<svg><path d="M12 10H4l4-4.5z">`),Se=h(`<svg><path d="M12 6H4l4 4.5z">`),q=[{label:`Gala`,value:`gala`},{label:`Fuji`,value:`fuji`},{label:`Honeycrisp`,value:`honeycrisp`},{label:`Granny Smith`,value:`granny-smith`},{label:`Pink Lady`,value:`pink-lady`}];function Ce(){var e=u(ve);return m(e,p(F,{items:q,get children(){return[p(B,{class:`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,children:`Apple`}),p(N,{class:`flex h-8 min-w-40 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[p(L,{class:`data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400`,placeholder:`Select apple`}),p(R,{get children(){return p(we,{})}})]}}),p(D,{get children(){return p(j,{class:`outline-hidden z-10`,sideOffset:4,get children(){return p(P,{class:`group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(K,{class:`top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950`,get children(){return p(Ee,{})}}),p(V,{class:`relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]`,get children(){return p(a,{each:q,children:({label:e,value:t})=>p(M,{value:t,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[p(O,{class:`col-start-1`,get children(){return p(Te,{})}}),p(I,{class:`col-start-2`,children:e})]}})})}}),p(G,{class:`bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950`,get children(){return p(De,{})}})]}})}})}})]}})),e}function we(e){var t=u(ye);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function Te(e){var t=u(be);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,style:{display:`block`}},e],!0),d(),t}function Ee(e){var t=u(xe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function De(e){var t=u(Se);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}var Oe=h(`<div class="flex flex-wrap gap-4"><div class="flex flex-col items-start gap-1"></div><div class="flex flex-col items-start gap-1">`),ke=h(`<div class="flex items-center border-b border-neutral-300 has-data-[highlighted]:border-neutral-950 has-data-[highlighted]:ring-1 has-data-[highlighted]:ring-neutral-950 has-data-[highlighted]:ring-inset dark:border-neutral-700 dark:has-data-[highlighted]:border-white dark:has-data-[highlighted]:ring-white"><!$><!/><!$><!/>`),Ae=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),je=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),Me=h(`<svg><path d="m3.5 3.5 9 9m0-9-9 9">`),J=[{value:`ar`,label:`Argentina`},{value:`au`,label:`Australia`},{value:`br`,label:`Brazil`},{value:`ca`,label:`Canada`},{value:`fr`,label:`France`},{value:`de`,label:`Germany`},{value:`in`,label:`India`},{value:`jp`,label:`Japan`},{value:`mx`,label:`Mexico`},{value:`nl`,label:`Netherlands`},{value:`es`,label:`Spain`},{value:`gb`,label:`United Kingdom`}],Y=[{value:`en`,label:`English`},{value:`fr`,label:`French`},{value:`de`,label:`German`},{value:`hi`,label:`Hindi`},{value:`ja`,label:`Japanese`},{value:`pt`,label:`Portuguese`},{value:`es`,label:`Spanish`}];function Ne(e){let t=Array.isArray(e)?e:[];if(t.length===0)return`Select languages`;let n=Y.find(e=>e.value===t[0])?.label,r=t.length>1?` (+${t.length-1} more)`:``;return`${n??t[0]}${r}`}function Pe(){var e=u(Oe),t=e.firstChild,n=t.nextSibling;return m(t,p(de,{get children(){return p(F,{items:J,get children(){return[p(B,{class:Fe,children:`Country`}),p(N,{class:Le,get children(){return[p(L,{class:Ie,placeholder:`Select country`}),p(R,{get children(){return p(We,{})}})]}}),p(D,{get children(){return p(j,{class:`z-10 outline-hidden`,sideOffset:4,get children(){return p(X,{items:J,inputLabel:`Filter countries`,placeholder:`e.g. Japan`,emptyText:`No countries found.`})}})}})]}})}})),m(n,p(de,{get children(){return p(F,{multiple:!0,items:Y,defaultValue:[`en`],get children(){return[p(B,{class:Fe,children:`Languages`}),p(N,{class:Le,get children(){return[p(L,{class:Ie,children:Ne}),p(R,{get children(){return p(We,{})}})]}}),p(D,{get children(){return p(j,{class:`z-10 outline-hidden`,sideOffset:4,get children(){return p(X,{items:Y,inputLabel:`Filter languages`,placeholder:`e.g. French`,emptyText:`No languages found.`})}})}})]}})}})),e}function X(e){return p(P,{class:Re,get children(){return[(()=>{var t=u(ke),n=t.firstChild,[r,i]=l(n.nextSibling),a=r.nextSibling,[o,s]=l(a.nextSibling);return m(t,p(he,{class:ze,get"aria-label"(){return e.inputLabel},get placeholder(){return e.placeholder}}),r,i),m(t,p(le,{class:Be,get children(){return p(Ke,{})}}),o,s),t})(),p(ue,{class:Ve,get children(){return e.emptyText}}),p(V,{class:He,get children(){return p(a,{get each(){return e.items},children:({label:e,value:t})=>p(M,{value:t,class:Ue,get children(){return[p(O,{class:`col-start-1`,get children(){return p(Ge,{})}}),p(I,{class:`col-start-2`,children:e})]}})})}})]}})}var Fe=`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,Ie=`data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400`,Le=`flex h-8 min-w-48 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,Re=`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,ze=`min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400`,Be=`flex size-8 items-center justify-center bg-transparent`,Ve=`p-3 text-sm text-neutral-500 dark:text-neutral-400`,He=`relative max-h-[min(16rem,calc(var(--available-height)-2.0625rem))] overflow-y-auto py-1 outline-hidden scroll-py-1 empty:py-0`,Ue=`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`;function We(e){var t=u(Ae);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}function Ge(e){var t=u(je);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function Ke(e){var t=u(Me);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}var qe=h(`<div class="flex flex-col items-start gap-1">`),Je=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),Ye=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),Xe=h(`<svg><path d="M12 10H4l4-4.5z">`),Ze=h(`<svg><path d="M12 6H4l4 4.5z">`),Z=[{value:`Fruits`,items:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`mango`,label:`Mango`},{value:`kiwi`,label:`Kiwi`},{value:`grape`,label:`Grape`},{value:`orange`,label:`Orange`},{value:`strawberry`,label:`Strawberry`},{value:`watermelon`,label:`Watermelon`}]},{value:`Vegetables`,items:[{value:`broccoli`,label:`Broccoli`},{value:`carrot`,label:`Carrot`},{value:`cauliflower`,label:`Cauliflower`},{value:`cucumber`,label:`Cucumber`},{value:`kale`,label:`Kale`},{value:`pepper`,label:`Bell pepper`},{value:`spinach`,label:`Spinach`},{value:`zucchini`,label:`Zucchini`}]}],Qe=Z.flatMap(e=>e.items);function $e(){var e=u(qe);return m(e,p(F,{items:Qe,get children(){return[p(B,{class:`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,children:`Produce`}),p(N,{class:`flex h-8 min-w-44 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[p(L,{class:`data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400`,placeholder:`Select produce`}),p(R,{get children(){return p(et,{})}})]}}),p(D,{get children(){return p(j,{class:`outline-hidden z-10`,sideOffset:4,get children(){return p(P,{class:`group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(K,{class:`top-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950`,get children(){return p(nt,{})}}),p(V,{class:`relative py-1 scroll-pt-6 scroll-pb-6 overflow-y-auto max-h-[var(--available-height)]`,get children(){return p(a,{each:Z,children:(e,n)=>[p(fe,{class:`block pb-0.5 last:pb-0`,get children(){return[p(pe,{class:`py-1.5 pr-4 pl-[2.125rem] text-sm leading-5 text-neutral-500 select-none dark:text-neutral-400`,get children(){return e.value}}),p(a,{get each(){return e.items},children:e=>p(M,{get value(){return e.value},class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none group-data-[side=none]:pr-12 data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[p(O,{class:`col-start-1`,get children(){return p(tt,{})}}),p(I,{class:`col-start-2`,get children(){return e.label}})]}})})]}}),t(()=>t(()=>n()<Z.length-1)()?p(_e,{class:`mx-4 my-1 h-px bg-neutral-950 dark:bg-white`}):void 0)]})}}),p(G,{class:`bottom-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950`,get children(){return p(rt,{})}})]}})}})}})]}})),e}function et(e){var t=u(Je);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function tt(e){var t=u(Ye);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,style:{display:`block`}},e],!0),d(),t}function nt(e){var t=u(Xe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function rt(e){var t=u(Ze);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}var it=h(`<div class="flex flex-col items-start gap-1">`),at=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),ot=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),Q={javascript:`JavaScript`,typescript:`TypeScript`,python:`Python`,java:`Java`,csharp:`C#`,php:`PHP`,cpp:`C++`,rust:`Rust`,go:`Go`,swift:`Swift`},st=Object.keys(Q);function ct(e){let t=Array.isArray(e)?e:[];return t.length===0?`Select languages`:Q[t[0]]+(t.length>1?` (+${t.length-1} more)`:``)}function lt(){var e=u(it);return m(e,p(F,{multiple:!0,defaultValue:[`javascript`,`typescript`],get children(){return[p(B,{class:`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,children:`Languages`}),p(N,{class:`flex h-8 min-w-[14rem] items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[p(L,{class:`data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400`,children:ct}),p(R,{get children(){return p(ut,{})}})]}}),p(D,{get children(){return p(j,{class:`outline-hidden z-10`,sideOffset:4,alignItemWithTrigger:!1,get children(){return p(P,{class:`group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding overflow-y-auto border border-neutral-950 bg-white py-1 text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return p(a,{each:st,children:e=>p(M,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-2.5 pl-2.5 text-sm outline-hidden select-none scroll-my-1 [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950`,get children(){return[p(O,{class:`col-start-1`,get children(){return p(dt,{})}}),p(I,{class:`col-start-2`,get children(){return Q[e]}})]}})})}})}})}})]}})),e}function ut(e){var t=u(at);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function dt(e){var t=u(ot);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,style:{display:`block`}},e],!0),d(),t}var ft=h(`<div class="flex flex-col items-start gap-1">`),pt=h(`<span class="flex flex-col items-start gap-0.5"><span class=text-sm></span><span class="text-xs text-neutral-600 dark:text-neutral-400"><!$><!/> (<!$><!/>)`),mt=h(`<span class=text-sm>`),ht=h(`<span class="text-xs text-neutral-600 group-data-[highlighted]/item:text-neutral-400 dark:text-neutral-400 dark:group-data-[highlighted]/item:text-neutral-600"><!$><!/> (<!$><!/>)`),gt=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),_t=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),vt=h(`<svg><path d="M12 10H4l4-4.5z">`),yt=h(`<svg><path d="M12 6H4l4 4.5z">`);function bt(){var e=u(ft);return m(e,p(F,{get defaultValue(){return xt[0]},itemToStringValue:e=>e.id,get children(){return[p(B,{class:`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,children:`Shipping method`}),p(N,{class:`flex min-h-8 min-w-[16rem] items-center justify-between gap-3 pl-2 pr-1 py-1.5 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[p(L,{children:e=>{let t=e;if(!t)return null;var n=u(pt),i=n.firstChild,a=i.nextSibling,o=a.firstChild,[s,c]=l(o.nextSibling),d=s.nextSibling.nextSibling,[f,p]=l(d.nextSibling);return m(i,r(()=>t.name)),m(a,r(()=>t.duration),s,c),m(a,r(()=>t.price),f,p),n}}),p(R,{get children(){return p(St,{})}})]}}),p(D,{get children(){return p(j,{class:`outline-hidden z-10`,sideOffset:4,get children(){return p(P,{class:`group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(K,{class:`top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950`,get children(){return p(wt,{})}}),p(V,{class:`relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]`,get children(){return p(a,{each:xt,children:e=>p(M,{value:e,class:`group/item grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[p(O,{class:`col-start-1 flex items-center justify-center self-start relative top-[0.4em]`,get children(){return p(Ct,{})}}),p(I,{class:`col-start-2 flex flex-col gap-0.5`,get children(){return[(()=>{var t=u(mt);return m(t,r(()=>e.name)),t})(),(()=>{var t=u(ht),n=t.firstChild,[i,a]=l(n.nextSibling),o=i.nextSibling.nextSibling,[s,c]=l(o.nextSibling);return m(t,r(()=>e.duration),i,a),m(t,r(()=>e.price),s,c),t})()]}})]}})})}}),p(G,{class:`bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950`,get children(){return p(Tt,{})}})]}})}})}})]}})),e}var xt=[{id:`standard`,name:`Standard`,duration:`Delivers in 4-6 business days`,price:`$4.99`},{id:`express`,name:`Express`,duration:`Delivers in 2-3 business days`,price:`$9.99`},{id:`overnight`,name:`Overnight`,duration:`Delivers next business day`,price:`$19.99`}];function St(e){var t=u(gt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}function Ct(e){var t=u(_t);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function wt(e){var t=u(vt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}function Tt(e){var t=u(yt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}var Et=h(`<div class="flex flex-col items-start gap-1">`),Dt=h(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),Ot=h(`<svg><path d="m2.5 8.5 4 4 7-9">`),kt=h(`<svg><path d="M12 10H4l4-4.5z">`),At=h(`<svg><path d="M12 6H4l4 4.5z">`),jt=[{label:`UTC-11:00 — Pago Pago`,value:`Pacific/Pago_Pago`},{label:`UTC-10:00 — Honolulu`,value:`Pacific/Honolulu`},{label:`UTC-08:00 — Los Angeles`,value:`America/Los_Angeles`},{label:`UTC-07:00 — Denver`,value:`America/Denver`},{label:`UTC-06:00 — Chicago`,value:`America/Chicago`},{label:`UTC-05:00 — New York`,value:`America/New_York`},{label:`UTC-03:00 — São Paulo`,value:`America/Sao_Paulo`},{label:`UTC+00:00 — London`,value:`Europe/London`},{label:`UTC+01:00 — Berlin`,value:`Europe/Berlin`},{label:`UTC+02:00 — Cairo`,value:`Africa/Cairo`},{label:`UTC+04:00 — Dubai`,value:`Asia/Dubai`},{label:`UTC+05:30 — Kolkata`,value:`Asia/Kolkata`},{label:`UTC+07:00 — Bangkok`,value:`Asia/Bangkok`},{label:`UTC+08:00 — Shanghai`,value:`Asia/Shanghai`},{label:`UTC+09:00 — Tokyo`,value:`Asia/Tokyo`},{label:`UTC+10:00 — Sydney`,value:`Australia/Sydney`},{label:`UTC+12:00 — Auckland`,value:`Pacific/Auckland`}];function Mt(){var e=u(Et);return m(e,p(F,{items:jt,defaultValue:`Asia/Shanghai`,get children(){return[p(B,{class:`cursor-default text-sm font-bold text-neutral-950 dark:text-white`,children:`Time zone`}),p(N,{class:`flex h-8 min-w-60 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[p(L,{class:`data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400`,placeholder:`Choose a time zone`}),p(R,{get children(){return p(Nt,{})}})]}}),p(D,{get children(){return p(j,{class:`outline-hidden z-10`,sideOffset:4,get children(){return p(P,{class:`group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(K,{class:`top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950`,get children(){return p(Ft,{})}}),p(V,{class:`relative py-1 scroll-py-6 overflow-y-auto max-h-[min(14rem,var(--available-height))]`,get children(){return p(a,{each:jt,children:e=>p(M,{get value(){return e.value},class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[p(O,{class:`col-start-1`,get children(){return p(Pt,{})}}),p(I,{class:`col-start-2`,get children(){return e.label}})]}})})}}),p(G,{class:`bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950`,get children(){return p(It,{})}})]}})}})}})]}})),e}function Nt(e){var t=u(Dt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function Pt(e){var t=u(Ot);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,style:{display:`block`}},e],!0),d(),t}function Ft(e){var t=u(kt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}function It(e){var t=u(At);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,style:{display:`block`}},e],!0),d(),t}var $=b(`# Select

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Arrow

Displays an element positioned against the select popup anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the select popup is open. |
| data-closed | - | Present when the select popup is closed. |
| data-side | 'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the select arrow is uncentered. |

### Backdrop

An overlay displayed beneath the select popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectBackdropState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | - |
| data-closed | - | - |
| data-starting-style | - | - |
| data-ending-style | - | - |

### Clear

A button that clears the input text, not the selected value.
It's hidden from assistive technology and isn't focusable.
Requires the select to be wrapped in \`Select.FilterProvider\`.
Renders a \`<button>\` element when the input has text.

**Clear Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: SelectClearState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectClearState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectClearState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Clear Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the button is disabled. |

### Empty

A message shown when the select has no matching items.
Requires the select to be wrapped in \`Select.FilterProvider\`.
Renders a \`<div>\` element.

**Empty Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectEmptyState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectEmptyState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectEmptyState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### FilterProvider

Enables filtering for the select it wraps. Add \`Select.Input\` to the popup and place its items
in \`Select.List\`.
Doesn't render its own HTML element.

**FilterProvider Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| filter | \`((text: string, query: string) => boolean) \\| null\` | - | Function used to match items against the query. Receives each item's \`label\` (or its rendered text) and the trimmed query, and keeps the item when it returns \`true\`. By default, items match when they contain the query, ignoring case, accents, and punctuation. Pass \`null\` when rendering filtered items yourself. |
| autoHighlight | \`boolean \\| 'always'\` | \`false\` | Whether filtering highlights the first matching item automatically. - \`true\`: highlight it while the query is not empty. - \`'always'\`: highlight it even when the query is empty. Opening the select from the keyboard highlights the selected item either way, or, when none is selected, the first item (the last with ArrowUp). With either value, the arrow keys wrap within the list rather than returning to the input, and with \`'always'\` a pointer highlight stays when the pointer leaves. |
| locale | \`Intl.LocalesArgument\` | - | The locale the default \`filter\` uses for string comparison. Defaults to the user's runtime locale. |
| defaultValue | \`string\` | - | The uncontrolled filter query when the select is initially rendered. To render a controlled query, use the \`value\` prop instead. |
| value | \`string\` | - | The filter query, not the selected value (\`value\` on \`<Select.Root>\`). Use when controlled. Once the popup finishes closing, \`onValueChange\` is called with an empty query. The controlled value changes only when the consumer updates this prop. |
| onValueChange | \`((value: string, eventDetails: SelectFilterProviderChangeEventDetails) => void)\` | - | Event handler called when the filter query changes. |
| children | \`JSX.Element\` | - | The \`<Select.Root>\` to make filterable. |

### Group

Groups related select items with the corresponding label.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### GroupLabel

An accessible label that is automatically associated with its parent group.
Renders a \`<div>\` element.

**GroupLabel Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectGroupLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectGroupLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectGroupLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Icon

An icon that indicates that the trigger button opens a select.
Renders a \`<span>\` element.

**Icon Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectIconState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectIconState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectIconState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Icon Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | - |

### Input

A search field that filters the select items.
Requires the select to be wrapped in \`Select.FilterProvider\`.
Renders an \`<input>\` element.

**Input Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the input should ignore user interaction. |
| class | \`ClassValue \\| ((state: SelectInputState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectInputState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectInputState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-highlighted | - | Present while the input shows its focus ring. Cleared when keyboard navigation highlights an item. |

### Item

An individual option in the select popup.
Renders a \`<div>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value* | \`Value\` | - | A unique value that identifies this select item. |
| label | \`string\` | - | Specifies the text label to use when the item is matched during keyboard text navigation. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| nativeButton | \`boolean\` | \`false\` | Whether the component renders a native \`<button>\` element. |
| class | \`ClassValue \\| ((state: SelectItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectItemState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-selected | - | Present when the select item is selected. |
| data-highlighted | - | Present when the select item is highlighted. |
| data-disabled | - | Present when the select item is disabled. |

### ItemIndicator

Indicates whether the select item is selected.
Renders a \`<span>\` element.

**ItemIndicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element in the DOM when the item is not selected. |
| class | \`ClassValue \\| ((state: SelectItemIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectItemIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectItemIndicatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ItemIndicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-starting-style | - | Present when the indicator begins animating in. |
| data-ending-style | - | Present when the indicator is animating out. |

### ItemText

A text label of the select item.
Renders a \`<div>\` element.

**ItemText Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectItemTextState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectItemTextState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectItemTextState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Label

An accessible label for the select trigger.
Renders a \`<div>\` element.

**Label Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### List

A container for the list of select items.
Renders a \`<div>\` element with \`role="listbox"\`.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SelectListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectListState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Popup

A container for the select list.
Renders a \`<div>\` element.

**Popup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| finalFocus | \`boolean \\| HTMLElement \\| (() => HTMLElement \\| null)\` | - | Determines the element to focus when the select popup is closed. |
| class | \`ClassValue \\| ((state: SelectPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectPopupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the select popup is open. |
| data-closed | - | Present when the select popup is closed. |
| data-starting-style | - | Present when the select popup is animating in. |
| data-ending-style | - | Present when the select popup is animating out. |
| data-side | 'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-instant | 'click' | 'dismiss' | Present if animations should be instant. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.
Renders a \`<div>\` element.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| container | \`Element \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| class | \`ClassValue \\| ((state: SelectPortalState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectPortalState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectPortalState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Positioner

Positions the select popup against the trigger.
Renders a \`<div>\` element.

**Positioner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| anchor | \`ReferenceElement \\| (() => ReferenceElement) \\| null\` | - | An element to position the popup against. |
| positionMethod | \`PositionMethod\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| side | \`Side\` | \`'bottom'\` | Which side of the anchor element to align the popup against. |
| align | \`Align\` | \`'center'\` | How to align the popup relative to the specified side. |
| sideOffset | \`number\` | \`0\` | Distance between the anchor and the popup in pixels. |
| alignOffset | \`number\` | \`0\` | Additional offset along the alignment axis in pixels. |
| collisionBoundary | \`CollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the popup is confined to. |
| collisionPadding | \`CollisionPadding\` | \`5\` | Additional space to maintain from the edge of the collision boundary. |
| arrowPadding | \`number\` | \`5\` | Minimum distance to maintain between the arrow and the edges of the popup. |
| sticky | \`boolean\` | \`false\` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the popup tracking any layout shift of its positioning anchor. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| alignItemWithTrigger | \`boolean\` | \`true\` | Whether the positioner overlaps the trigger so the selected item's text is aligned with the trigger's value text. Ignored in a filterable select. |
| class | \`ClassValue \\| ((state: SelectPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectPositionerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the select popup is open. |
| data-closed | - | Present when the select popup is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-instant | 'click' | 'dismiss' | Present if animations should be instant. |

**Positioner CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --available-width | - | The available width between the trigger and the edge of the viewport. |
| --available-height | - | The available height between the trigger and the edge of the viewport. |
| --anchor-width | - | The anchor's width. |
| --anchor-height | - | The anchor's height. |
| --transform-origin | - | The coordinates that this element is anchored to. Useful for setting transitions. |

### Root

Groups all parts of the select.
Doesn't render its own HTML element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`SelectRootValue<Value, Multiple>\` | - | The controlled value of the select. |
| defaultValue | \`SelectRootValue<Value, Multiple>\` | - | The uncontrolled value of the select when it is initially rendered. To render a controlled select, use the \`value\` prop instead. |
| onValueChange | \`(( value: SelectRootValue<Value, Multiple>, eventDetails: SelectRootChangeEventDetails, ) => void)\` | - | Callback fired when the value of the select changes. |
| onItemHighlighted | \`((value: Value, eventDetails: SelectRootHighlightEventDetails) => void)\` | - | Callback fired when an item is highlighted or unhighlighted. |
| multiple | \`Multiple\` | \`false\` | When \`true\`, multiple items can be selected at once. |
| open | \`boolean\` | - | Whether the select popup is currently open. |
| defaultOpen | \`boolean\` | \`false\` | Whether the select popup is initially open. To render a controlled select, use the \`open\` prop instead. |
| onOpenChange | \`((open: boolean, eventDetails: SelectRootOpenChangeEventDetails) => void)\` | - | Event handler called when the select popup is opened or closed. |
| onOpenChangeComplete | \`((open: boolean) => void)\` | - | Event handler called after any animations complete when the select popup is opened or closed. |
| items | \`SelectItemsInput<Value>\` | - | Data structure of the items rendered in the select popup, used for label lookup before the popup mounts. |
| isItemEqualToValue | \`((itemValue: Value, value: Value) => boolean)\` | - | Custom comparison logic used to determine if a select item value matches the current selected value. |
| itemToStringLabel | \`((itemValue: Value) => string)\` | - | Converts an item value to its human-readable label string. |
| itemToStringValue | \`((itemValue: Value) => string)\` | - | Converts an item value to its form submission string value. |
| highlightItemOnHover | \`boolean\` | \`true\` | Whether moving the pointer over items should highlight them. |
| modal | \`boolean\` | \`true\` | Determines if the select enters a modal state when open. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| readOnly | \`boolean\` | \`false\` | Whether the user should be unable to choose a different option from the select popup. |
| required | \`boolean\` | \`false\` | Whether the user must choose a value before submitting a form. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| autoComplete | \`string\` | - | Hints at the type of data that might be entered by the user while editing the element or its contents. |
| form | \`string\` | - | Identifies the form that owns the hidden input. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to the hidden \`<input>\` element. |
| id | \`string\` | - | The id of the select. |
| actionsRef | \`((actions: SelectRootActions) => void)\` | - | A callback ref to imperative actions. |
| children | \`JSX.Element\` | - | - |

### ScrollDownArrow

An element that scrolls the select popup down when hovered.
Renders a \`<div>\` element.

**ScrollDownArrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element in the DOM while the arrow is hidden. |
| class | \`ClassValue \\| ((state: SelectScrollArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectScrollArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectScrollArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ScrollDownArrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-starting-style | - | Present when the scroll arrow begins animating in. |
| data-ending-style | - | Present when the scroll arrow is animating out. |
| data-direction | 'down' | Indicates the direction of the scroll arrow. |
| data-visible | - | Present when the scroll arrow is visible. |
| data-side | 'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |

### ScrollUpArrow

An element that scrolls the select popup up when hovered.
Renders a \`<div>\` element.

**ScrollUpArrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element in the DOM while the arrow is hidden. |
| class | \`ClassValue \\| ((state: SelectScrollArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectScrollArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectScrollArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ScrollUpArrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-starting-style | - | Present when the scroll arrow begins animating in. |
| data-ending-style | - | Present when the scroll arrow is animating out. |
| data-direction | 'up' | Indicates the direction of the scroll arrow. |
| data-visible | - | Present when the scroll arrow is visible. |
| data-side | 'none' | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |

### Separator

A separator element accessible to screen readers.
Renders a \`<div>\` element.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`Orientation\` | \`'horizontal'\` | The orientation of the separator. |
| class | \`ClassValue \\| ((state: SelectSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectSeparatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator. |

### Trigger

A button that opens the select popup.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: SelectTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding select is open. |
| data-pressed | - | Present when the trigger is pressed. |
| data-disabled | - | Present when the select trigger is disabled. |
| data-readonly | - | Present when the select is read-only. |
| data-popup-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-required | - | Present when the select is required. |
| data-valid | - | Present when the select is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the select is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the select has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the select's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the select has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the select trigger is focused (when wrapped in Field.Root). |
| data-placeholder | - | Present when the select has no selected value and displays a placeholder. |

### Value

A text label of the currently selected item.
Renders a \`<span>\` element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| placeholder | \`JSX.Element\` | - | Placeholder content displayed when no value is selected. |
| children | \`JSX.Element \\| ((value: unknown) => JSX.Element)\` | - | Custom content or render function receiving the current selected value. |
| class | \`ClassValue \\| ((state: SelectValueState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SelectValueState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SelectValueState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Value Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-placeholder | - | - |

### useFilter

Creates or returns a cached locale-aware string filter powered by \`Intl.Collator\`.

**useFilter Parameters:**

| Parameter | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| options | \`GetFilterParameters\` | \`{}\` | - |
`,[`Arrow`,`Backdrop`,`Clear`,`Empty`,`FilterProvider`,`Group`,`GroupLabel`,`Icon`,`Input`,`Item`,`ItemIndicator`,`ItemText`,`Label`,`List`,`Popup`,`Portal`,`Positioner`,`Root`,`ScrollDownArrow`,`ScrollUpArrow`,`Separator`,`Trigger`,`Value`,`useFilter`]);function Lt(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,kbd:`kbd`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},g(),e.components),{CodeBlock:n,Demo:r}=t;return r||zt(`Demo`,!0),n||zt(`CodeBlock`,!0),v(y,{children:[_(r,{preview:_(Ce,{}),title:`BasicSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> apples</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Gala'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'gala'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Fuji'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'fuji'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Honeycrisp'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'honeycrisp'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Granny Smith'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'granny-smith'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Pink Lady'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'pink-lady'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">apples</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Apple</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-40 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select apple"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden z-10"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">apples</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 10H4l4-4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const apples = [
  { label: 'Gala', value: 'gala' },
  { label: 'Fuji', value: 'fuji' },
  { label: 'Honeycrisp', value: 'honeycrisp' },
  { label: 'Granny Smith', value: 'granny-smith' },
  { label: 'Pink Lady', value: 'pink-lady' },
]

export function BasicSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-col items-start gap-1">
      <Select.Root items={apples}>
        <Select.Label class="cursor-default text-sm font-bold text-neutral-950 dark:text-white">
          Apple
        </Select.Label>
        <Select.Trigger class="flex h-8 min-w-40 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
          <Select.Value
            class="data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"
            placeholder="Select apple"
          />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner class="outline-hidden z-10" sideOffset={4}>
            <Select.Popup class="group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <Select.ScrollUpArrow class="top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950">
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List class="relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]">
                <For each={apples}>
                  {({ label, value }) => (
                    <Select.Item
                      value={value}
                      class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
                    >
                      <Select.ItemIndicator class="col-start-1">
                        <CheckIcon />
                      </Select.ItemIndicator>
                      <Select.ItemText class="col-start-2">{label}</Select.ItemText>
                    </Select.Item>
                  )}
                </For>
              </Select.List>
              <Select.ScrollDownArrow class="bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950">
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

function CaretUpIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 10H4l4-4.5z" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,lang:`tsx`,title:`BasicSelect.tsx`})}),`
`,_(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,v(t.p,{children:[`Import the `,_(t.code,{children:`Select`}),` namespace and compose the parts:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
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
`,_(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,v(t.ul,{children:[`
`,v(t.li,{children:[_(t.strong,{children:`Input-triggered popups`}),`: Use `,_(t.a,{href:`/components/combobox`,children:`Combobox`}),` when you want an input to trigger the popup.`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Special positioning behavior`}),`: The select popup by default overlaps its trigger so the selected item's text is aligned with the trigger's value text. This behavior `,_(t.a,{href:`/components/select#positioning`,children:`can be disabled or customized`}),`.`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Form controls must have an accessible name`}),`: Prefer `,_(t.code,{children:`<Select.Label>`}),`, or provide an `,_(t.code,{children:`aria-label`}),` on `,_(t.code,{children:`<Select.Trigger>`}),` when no visible label is rendered. See `,_(t.a,{href:`#labeling-a-select`,children:`Labeling a select`}),` and the `,_(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Closing animations`}),`: The popup stays rendered until its closing animation finishes. See `,_(t.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.`]}),`
`]}),`
`,_(t.h2,{id:`positioning`,children:`Positioning`}),`
`,v(t.p,{children:[_(t.code,{children:`<Select.Positioner>`}),` has a special prop called `,_(t.code,{children:`alignItemWithTrigger`}),` (default `,_(t.code,{children:`true`}),`) which makes the select popup overlap the trigger so the selected item's text is aligned with the trigger's value text.`]}),`
`,v(t.p,{children:[`For styling, `,_(t.code,{children:`data-side`}),` is `,_(t.code,{children:`"none"`}),` on both `,_(t.code,{children:`Select.Popup`}),` and `,_(t.code,{children:`Select.Positioner`}),` when this mode is active.`]}),`
`,v(t.p,{children:[`To prevent the select popup from overlapping its trigger, set `,_(t.code,{children:`alignItemWithTrigger={false}`}),` (or wrap `,_(t.code,{children:`Select.Root`}),` in `,_(t.code,{children:`Select.FilterProvider`}),`). When `,_(t.code,{children:`alignItemWithTrigger`}),` is `,_(t.code,{children:`true`}),`:`]}),`
`,v(t.ul,{children:[`
`,v(t.li,{children:[_(t.strong,{children:`Interaction type dependent`}),`: For UX reasons, the `,_(t.code,{children:`alignItemWithTrigger`}),` positioning mode is disabled if touch was the pointer type used to open the popup.`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Viewport space dependent`}),`: There must be enough space in the viewport to align the selected item's text with the trigger's value text without making the popup too short; otherwise it falls back to standard directional positioning. You can customize the threshold by setting `,_(t.code,{children:`min-height`}),` on `,_(t.code,{children:`<Select.Positioner>`}),` (and the trigger must stay at least `,_(t.code,{children:`20px`}),` from the top and bottom viewport edges).`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Other positioning props are ignored`}),`: Props like `,_(t.code,{children:`side`}),` or `,_(t.code,{children:`align`}),` have no effect unless `,_(t.code,{children:`alignItemWithTrigger={false}`}),` or the positioner enters fallback mode.`]}),`
`]}),`
`,_(t.h2,{id:`examples`,children:`Examples`}),`
`,_(t.h3,{id:`typed-wrapper-component`,children:`Typed wrapper component`}),`
`,_(t.p,{children:`The following example shows a typed wrapper around the Select component with correct type inference and type safety:`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MySelect</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1k5ro0"> extends</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> false</span><span class="__shiki_1zt9fc">>(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from 'solid-js'
import { Select } from '@subf/ui/select'

export function MySelect<Value, Multiple extends boolean | undefined = false>(
  props: Select.Root.Props<Value, Multiple>,
): JSX.Element {
  return <Select.Root {...props}>{/* ... */}</Select.Root>
}`,lang:`tsx`,title:`Specifying generic type parameters`}),`
`,_(t.h3,{id:`formatting-the-value`,children:`Formatting the value`}),`
`,v(t.p,{children:[`By default, the `,_(t.code,{children:`<Select.Value>`}),` component renders the raw `,_(t.code,{children:`value`}),`.`]}),`
`,v(t.p,{children:[`Passing the `,_(t.code,{children:`items`}),` prop to `,_(t.code,{children:`<Select.Root>`}),` instead renders the matching label for the rendered value:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> <mark>items</mark></span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Select theme'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'system'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'System default'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'light'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Light'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'dark'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Dark'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> <mark>items</mark></span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><mark class="__shiki_1zt9fc">items</mark><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const items = [
  { value: null, label: 'Select theme' },
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

<Select.Root items={items}>
  <Select.Value />
</Select.Root>`,lang:`tsx`,title:`items prop`}),`
`,v(t.p,{children:[`A function can also be passed as the `,_(t.code,{children:`children`}),` prop of `,_(t.code,{children:`<Select.Value>`}),` to render a formatted value:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  monospace: </span><span class="__shiki_141hbl">'Monospace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  serif: </span><span class="__shiki_141hbl">'Serif'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'sans-serif'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'Sans-serif'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="start"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1k5ro0"> keyof</span><span class="__shiki_1k5ro0"> typeof</span><span class="__shiki_1zt9fc"> items) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ </span><span class="__shiki_141hbl">'font-family'</span><span class="__shiki_1zt9fc">: value }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl=""><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">items[value]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="end"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const items = {
  monospace: 'Monospace',
  serif: 'Serif',
  'sans-serif': 'Sans-serif',
}

<Select.Value>
  {(value: keyof typeof items) => (
    <span style={{ 'font-family': value }}>
      {items[value]}
    </span>
  )}
</Select.Value>`,lang:`tsx`,title:`Lookup map`}),`
`,v(t.p,{children:[`To avoid lookup, `,_(t.a,{href:`#object-values`,children:`object values`}),` for each item can also be used.`]}),`
`,_(t.h3,{id:`labeling-a-select`,children:`Labeling a select`}),`
`,v(t.p,{children:[`Use `,_(t.code,{children:`<Select.Label>`}),` to provide a visible label for the select trigger:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">>Theme&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.Root>
  <Select.Label>Theme</Select.Label>
  {/* ... */}
</Select.Root>`,lang:`tsx`,title:`Using Select.Label to label a select`}),`
`,v(t.p,{children:[_(t.code,{children:`<Select.Label>`}),` renders a `,_(t.code,{children:`<div>`}),`, so clicking it focuses the select trigger without opening the popup.`]}),`
`,_(t.h3,{id:`placeholder-values`,children:`Placeholder values`}),`
`,v(t.p,{children:[`To show a placeholder value, use the `,_(t.code,{children:`placeholder`}),` prop on `,_(t.code,{children:`<Select.Value>`}),`:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'system'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'System default'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'light'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Light'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'dark'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Dark'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select theme"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const items = [
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

<Select.Root items={items}>
  <Select.Value placeholder="Select theme" />
</Select.Root>`,lang:`tsx`,title:`Placeholder item`}),`
`,v(t.p,{children:[`With placeholders, users cannot clear selected values using the select itself. If the select value should be clearable from the popup (instead of an external "reset" button), use a `,_(t.code,{children:`null`}),` item rendered in the list itself:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Select theme'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'system'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'System default'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'light'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Light'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'dark'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Dark'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const items = [
  { value: null, label: 'Select theme' },
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

<Select.Root items={items}>
  <Select.Value />
</Select.Root>`,lang:`tsx`,title:`Clearable item`}),`
`,_(t.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,v(t.p,{children:[`Add the `,_(t.code,{children:`multiple`}),` prop to the `,_(t.code,{children:`<Select.Root>`}),` component to allow multiple selections, and provide a function child to `,_(t.code,{children:`Select.Value`}),` to format the selected summary.`]}),`
`,_(r,{preview:_(lt,{}),title:`MultipleSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> languages</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  javascript: </span><span class="__shiki_141hbl">'JavaScript'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  typescript: </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  python: </span><span class="__shiki_141hbl">'Python'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  java: </span><span class="__shiki_141hbl">'Java'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  csharp: </span><span class="__shiki_141hbl">'C#'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  php: </span><span class="__shiki_141hbl">'PHP'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  cpp: </span><span class="__shiki_141hbl">'C++'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  rust: </span><span class="__shiki_141hbl">'Rust'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  go: </span><span class="__shiki_141hbl">'Go'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  swift: </span><span class="__shiki_141hbl">'Swift'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> Language</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> keyof</span><span class="__shiki_1k5ro0"> typeof</span><span class="__shiki_1zt9fc"> languages</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> values</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Object.</span><span class="__shiki_27bdsv">keys</span><span class="__shiki_1zt9fc">(languages) </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Language</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> renderValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> unknown</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> list</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">isArray</span><span class="__shiki_1zt9fc">(value) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> (value </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Language</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_141hbl"> 'Select languages'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> firstLanguage</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> languages[list[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> additionalLanguages</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> \` (+\${</span><span class="__shiki_1zt9fc">list</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} more)\`</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> ''</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> firstLanguage </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1zt9fc"> additionalLanguages</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MultipleSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> multiple</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'javascript'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'typescript'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Languages</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-[14rem] items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">renderValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden z-10"</span></span>
<span class="line"><span class="__shiki_29s5v0">            sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            alignItemWithTrigger</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding overflow-y-auto border border-neutral-950 bg-white py-1 text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">values</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-2.5 pl-2.5 text-sm outline-hidden select-none scroll-my-1 [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">languages[value]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const languages = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  csharp: 'C#',
  php: 'PHP',
  cpp: 'C++',
  rust: 'Rust',
  go: 'Go',
  swift: 'Swift',
}

type Language = keyof typeof languages

const values = Object.keys(languages) as Array<Language>

function renderValue(value: unknown) {
  const list = Array.isArray(value) ? (value as Array<Language>) : []
  if (list.length === 0) {
    return 'Select languages'
  }

  const firstLanguage = languages[list[0]!]
  const additionalLanguages = list.length > 1 ? \` (+\${list.length - 1} more)\` : ''
  return firstLanguage + additionalLanguages
}

export function MultipleSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-col items-start gap-1">
      <Select.Root multiple defaultValue={['javascript', 'typescript']}>
        <Select.Label class="cursor-default text-sm font-bold text-neutral-950 dark:text-white">
          Languages
        </Select.Label>
        <Select.Trigger class="flex h-8 min-w-[14rem] items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
          <Select.Value class="data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400">
            {renderValue}
          </Select.Value>
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            class="outline-hidden z-10"
            sideOffset={4}
            alignItemWithTrigger={false}
          >
            <Select.Popup class="group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding overflow-y-auto border border-neutral-950 bg-white py-1 text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <For each={values}>
                {(value) => (
                  <Select.Item
                    value={value}
                    class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-2.5 pl-2.5 text-sm outline-hidden select-none scroll-my-1 [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"
                  >
                    <Select.ItemIndicator class="col-start-1">
                      <CheckIcon />
                    </Select.ItemIndicator>
                    <Select.ItemText class="col-start-2">{languages[value]}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}`,lang:`tsx`,title:`MultipleSelect.tsx`})}),`
`,_(t.h3,{id:`object-values`,children:`Object values`}),`
`,v(t.p,{children:[`Select items can use objects as values instead of primitives.
This lets you access the full object in custom render functions, and can avoid needing to specify `,_(t.code,{children:`items`}),` for lookup.`]}),`
`,_(r,{preview:_(bt,{}),title:`ObjectValuesSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ObjectValuesSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">shippingMethods[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> itemToStringValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Shipping method</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-h-8 min-w-[16rem] items-center justify-between gap-3 pl-2 pr-1 py-1.5 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> unknown</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">              const</span><span class="__shiki_1xjoh3"> method</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> ShippingMethod</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1k5ro0">              if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">method) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">                return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span></span>
<span class="line"><span class="__shiki_1k5ro0">              return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-0.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">method.name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">method.duration</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">method.price</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span></span>
<span class="line"><span class="__shiki_1zt9fc">            }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden z-10"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">shippingMethods</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">method</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">method</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group/item grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1 flex items-center justify-center self-start relative top-[0.4em]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 flex flex-col gap-0.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">method.name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 group-data-[highlighted]/item:text-neutral-400 dark:text-neutral-400 dark:group-data-[highlighted]/item:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">method.duration</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">method.price</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ShippingMethod</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  duration</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  price</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> shippingMethods</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ShippingMethod</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'standard'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Standard'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    duration: </span><span class="__shiki_141hbl">'Delivers in 4-6 business days'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    price: </span><span class="__shiki_141hbl">'$4.99'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'express'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Express'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    duration: </span><span class="__shiki_141hbl">'Delivers in 2-3 business days'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    price: </span><span class="__shiki_141hbl">'$9.99'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'overnight'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Overnight'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    duration: </span><span class="__shiki_141hbl">'Delivers next business day'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    price: </span><span class="__shiki_141hbl">'$19.99'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 10H4l4-4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

export function ObjectValuesSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-col items-start gap-1">
      <Select.Root defaultValue={shippingMethods[0]} itemToStringValue={(item) => item.id}>
        <Select.Label class="cursor-default text-sm font-bold text-neutral-950 dark:text-white">
          Shipping method
        </Select.Label>
        <Select.Trigger class="flex min-h-8 min-w-[16rem] items-center justify-between gap-3 pl-2 pr-1 py-1.5 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
          <Select.Value>
            {(value: unknown) => {
              const method = value as ShippingMethod | null
              if (!method) {
                return null
              }
              return (
                <span class="flex flex-col items-start gap-0.5">
                  <span class="text-sm">{method.name}</span>
                  <span class="text-xs text-neutral-600 dark:text-neutral-400">
                    {method.duration} ({method.price})
                  </span>
                </span>
              )
            }}
          </Select.Value>
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner class="outline-hidden z-10" sideOffset={4}>
            <Select.Popup class="group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <Select.ScrollUpArrow class="top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950">
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List class="relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]">
                <For each={shippingMethods}>
                  {(method) => (
                    <Select.Item
                      value={method}
                      class="group/item grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
                    >
                      <Select.ItemIndicator class="col-start-1 flex items-center justify-center self-start relative top-[0.4em]">
                        <CheckIcon />
                      </Select.ItemIndicator>
                      <Select.ItemText class="col-start-2 flex flex-col gap-0.5">
                        <span class="text-sm">{method.name}</span>
                        <span class="text-xs text-neutral-600 group-data-[highlighted]/item:text-neutral-400 dark:text-neutral-400 dark:group-data-[highlighted]/item:text-neutral-600">
                          {method.duration} ({method.price})
                        </span>
                      </Select.ItemText>
                    </Select.Item>
                  )}
                </For>
              </Select.List>
              <Select.ScrollDownArrow class="bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950">
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

interface ShippingMethod {
  id: string
  name: string
  duration: string
  price: string
}

const shippingMethods: Array<ShippingMethod> = [
  {
    id: 'standard',
    name: 'Standard',
    duration: 'Delivers in 4-6 business days',
    price: '$4.99',
  },
  {
    id: 'express',
    name: 'Express',
    duration: 'Delivers in 2-3 business days',
    price: '$9.99',
  },
  {
    id: 'overnight',
    name: 'Overnight',
    duration: 'Delivers next business day',
    price: '$19.99',
  },
]

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      class="block"
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

function CaretUpIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 10H4l4-4.5z" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,lang:`tsx`,title:`ObjectValuesSelect.tsx`})}),`
`,_(t.h3,{id:`grouped`,children:`Grouped`}),`
`,v(t.p,{children:[`Organize related options with `,_(t.code,{children:`<Select.Group>`}),` and `,_(t.code,{children:`<Select.GroupLabel>`}),` to add section headings inside the popup. Disabled items are automatically skipped during keyboard navigation.`]}),`
`,v(t.p,{children:[`Groups are represented by an array of objects with an `,_(t.code,{children:`items`}),` property, which itself is an array of individual items for each group. An extra property, such as `,_(t.code,{children:`value`}),`, can be provided for the heading text when rendering the group label.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[]</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc">[] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Carrot'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Lettuce'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Spinach'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`interface ProduceGroupItem {
  value: string
  items: string[]
}

const groups: ProduceGroupItem[] = [
  {
    value: 'Fruits',
    items: ['Apple', 'Banana', 'Orange'],
  },
  {
    value: 'Vegetables',
    items: ['Carrot', 'Lettuce', 'Spinach'],
  },
]`,lang:`tsx`,title:`Example`}),`
`,_(r,{preview:_($e,{}),title:`GroupedSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groupedProduce</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    items: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'apple'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'banana'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'mango'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Mango'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'kiwi'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Kiwi'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'grape'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Grape'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'orange'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'strawberry'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Strawberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'watermelon'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Watermelon'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    items: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'broccoli'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Broccoli'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'carrot'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Carrot'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'cauliflower'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Cauliflower'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'cucumber'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Cucumber'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'kale'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Kale'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'pepper'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Bell pepper'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'spinach'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Spinach'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      { value: </span><span class="__shiki_141hbl">'zucchini'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Zucchini'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> flatProduce</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> groupedProduce.</span><span class="__shiki_27bdsv">flatMap</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> group.items)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">flatProduce</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Produce</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-44 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select produce"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden z-10"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative py-1 scroll-pt-6 scroll-pb-6 overflow-y-auto max-h-[var(--available-height)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupedProduce</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block pb-0.5 last:pb-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-1.5 pr-4 pl-[2.125rem] text-sm leading-5 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">group.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group.items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                              value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none group-data-[side=none]:pr-12 data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">index</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1zt9fc"> groupedProduce.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-4 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bottom-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 10H4l4-4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For, Show } from 'solid-js'

const groupedProduce = [
  {
    value: 'Fruits',
    items: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'mango', label: 'Mango' },
      { value: 'kiwi', label: 'Kiwi' },
      { value: 'grape', label: 'Grape' },
      { value: 'orange', label: 'Orange' },
      { value: 'strawberry', label: 'Strawberry' },
      { value: 'watermelon', label: 'Watermelon' },
    ],
  },
  {
    value: 'Vegetables',
    items: [
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'carrot', label: 'Carrot' },
      { value: 'cauliflower', label: 'Cauliflower' },
      { value: 'cucumber', label: 'Cucumber' },
      { value: 'kale', label: 'Kale' },
      { value: 'pepper', label: 'Bell pepper' },
      { value: 'spinach', label: 'Spinach' },
      { value: 'zucchini', label: 'Zucchini' },
    ],
  },
]

const flatProduce = groupedProduce.flatMap((group) => group.items)

export function GroupedSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-col items-start gap-1">
      <Select.Root items={flatProduce}>
        <Select.Label class="cursor-default text-sm font-bold text-neutral-950 dark:text-white">
          Produce
        </Select.Label>
        <Select.Trigger class="flex h-8 min-w-44 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
          <Select.Value
            class="data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"
            placeholder="Select produce"
          />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner class="outline-hidden z-10" sideOffset={4}>
            <Select.Popup class="group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <Select.ScrollUpArrow class="top-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950">
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List class="relative py-1 scroll-pt-6 scroll-pb-6 overflow-y-auto max-h-[var(--available-height)]">
                <For each={groupedProduce}>
                  {(group, index) => (
                    <>
                      <Select.Group class="block pb-0.5 last:pb-0">
                        <Select.GroupLabel class="py-1.5 pr-4 pl-[2.125rem] text-sm leading-5 text-neutral-500 select-none dark:text-neutral-400">
                          {group.value}
                        </Select.GroupLabel>
                        <For each={group.items}>
                          {(item) => (
                            <Select.Item
                              value={item.value}
                              class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none group-data-[side=none]:pr-12 data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
                            >
                              <Select.ItemIndicator class="col-start-1">
                                <CheckIcon />
                              </Select.ItemIndicator>
                              <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                            </Select.Item>
                          )}
                        </For>
                      </Select.Group>
                      <Show when={index() < groupedProduce.length - 1}>
                        <Select.Separator class="mx-4 my-1 h-px bg-neutral-950 dark:bg-white" />
                      </Show>
                    </>
                  )}
                </For>
              </Select.List>
              <Select.ScrollDownArrow class="bottom-0 z-[2] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950">
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

function CaretUpIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 10H4l4-4.5z" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,lang:`tsx`,title:`GroupedSelect.tsx`})}),`
`,_(t.h3,{id:`scrollable-list-with-scroll-arrows`,children:`Scrollable list with scroll arrows`}),`
`,v(t.p,{children:[`For long option lists, place `,_(t.code,{children:`Select.ScrollUpArrow`}),` and `,_(t.code,{children:`Select.ScrollDownArrow`}),` around a scrollable `,_(t.code,{children:`Select.List`}),`. Arrows appear automatically when additional items are available in that direction and smoothly auto-scroll while hovered.`]}),`
`,_(r,{preview:_(Mt,{}),title:`ScrollableSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TIMEZONES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-11:00 — Pago Pago'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Pacific/Pago_Pago'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-10:00 — Honolulu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Pacific/Honolulu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-08:00 — Los Angeles'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/Los_Angeles'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-07:00 — Denver'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/Denver'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-06:00 — Chicago'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/Chicago'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-05:00 — New York'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/New_York'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC-03:00 — São Paulo'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'America/Sao_Paulo'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+00:00 — London'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Europe/London'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+01:00 — Berlin'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Europe/Berlin'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+02:00 — Cairo'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Africa/Cairo'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+04:00 — Dubai'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Dubai'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+05:30 — Kolkata'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Kolkata'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+07:00 — Bangkok'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Bangkok'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+08:00 — Shanghai'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Shanghai'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+09:00 — Tokyo'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Asia/Tokyo'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+10:00 — Sydney'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Australia/Sydney'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'UTC+12:00 — Auckland'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Pacific/Auckland'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScrollableSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TIMEZONES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Asia/Shanghai"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Time zone</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-60 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose a time zone"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden z-10"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollUpArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative py-1 scroll-py-6 overflow-y-auto max-h-[min(14rem,var(--available-height))]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TIMEZONES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ScrollDownArrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 10H4l4-4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const TIMEZONES = [
  { label: 'UTC-11:00 — Pago Pago', value: 'Pacific/Pago_Pago' },
  { label: 'UTC-10:00 — Honolulu', value: 'Pacific/Honolulu' },
  { label: 'UTC-08:00 — Los Angeles', value: 'America/Los_Angeles' },
  { label: 'UTC-07:00 — Denver', value: 'America/Denver' },
  { label: 'UTC-06:00 — Chicago', value: 'America/Chicago' },
  { label: 'UTC-05:00 — New York', value: 'America/New_York' },
  { label: 'UTC-03:00 — São Paulo', value: 'America/Sao_Paulo' },
  { label: 'UTC+00:00 — London', value: 'Europe/London' },
  { label: 'UTC+01:00 — Berlin', value: 'Europe/Berlin' },
  { label: 'UTC+02:00 — Cairo', value: 'Africa/Cairo' },
  { label: 'UTC+04:00 — Dubai', value: 'Asia/Dubai' },
  { label: 'UTC+05:30 — Kolkata', value: 'Asia/Kolkata' },
  { label: 'UTC+07:00 — Bangkok', value: 'Asia/Bangkok' },
  { label: 'UTC+08:00 — Shanghai', value: 'Asia/Shanghai' },
  { label: 'UTC+09:00 — Tokyo', value: 'Asia/Tokyo' },
  { label: 'UTC+10:00 — Sydney', value: 'Australia/Sydney' },
  { label: 'UTC+12:00 — Auckland', value: 'Pacific/Auckland' },
] as const

export function ScrollableSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-col items-start gap-1">
      <Select.Root items={TIMEZONES} defaultValue="Asia/Shanghai">
        <Select.Label class="cursor-default text-sm font-bold text-neutral-950 dark:text-white">
          Time zone
        </Select.Label>
        <Select.Trigger class="flex h-8 min-w-60 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
          <Select.Value
            class="data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400"
            placeholder="Choose a time zone"
          />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner class="outline-hidden z-10" sideOffset={4}>
            <Select.Popup class="group min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[side=none]:translate-y-px data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <Select.ScrollUpArrow class="top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-[''] dark:bg-neutral-950">
                <CaretUpIcon />
              </Select.ScrollUpArrow>
              <Select.List class="relative py-1 scroll-py-6 overflow-y-auto max-h-[min(14rem,var(--available-height))]">
                <For each={TIMEZONES}>
                  {(item) => (
                    <Select.Item
                      value={item.value}
                      class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
                    >
                      <Select.ItemIndicator class="col-start-1">
                        <CheckIcon />
                      </Select.ItemIndicator>
                      <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                    </Select.Item>
                  )}
                </For>
              </Select.List>
              <Select.ScrollDownArrow class="bottom-0 z-[1] flex h-4 w-full cursor-default items-center justify-center bg-white text-center text-xs before:absolute before:left-0 before:h-full before:w-full before:content-[''] data-[side=none]:before:bottom-[-100%] dark:bg-neutral-950">
                <CaretDownIcon />
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

function CaretUpIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 10H4l4-4.5z" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      style={{ display: 'block' }}
      {...props}
    >
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,lang:`tsx`,title:`ScrollableSelect.tsx`})}),`
`,_(t.h3,{id:`filtering`,children:`Filtering`}),`
`,v(t.p,{children:[`Wrap `,_(t.code,{children:`<Select.Root>`}),` in `,_(t.code,{children:`<Select.FilterProvider>`}),`, add `,_(t.code,{children:`<Select.Input>`}),` to the popup, and put the items inside `,_(t.code,{children:`<Select.List>`}),`.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">countries</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">>Country&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select country"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter countries"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_1zt9fc">>Clear&#x3C;/</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_1zt9fc">>No results.&#x3C;/</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">countries.</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">country</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">country.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">country.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            ))</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.FilterProvider>
  <Select.Root items={countries}>
    <Select.Label>Country</Select.Label>
    <Select.Trigger>
      <Select.Value placeholder="Select country" />
    </Select.Trigger>
    <Select.Portal>
      <Select.Positioner>
        <Select.Popup>
          <Select.Input aria-label="Filter countries" />
          <Select.Clear>Clear</Select.Clear>
          <Select.Empty>No results.</Select.Empty>
          <Select.List>
            {countries.map((country) => (
              <Select.Item value={country.value}>
                <Select.ItemText>{country.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
</Select.FilterProvider>`,lang:`tsx`,title:`Filterable select`}),`
`,v(t.p,{children:[`Label the input with `,_(t.code,{children:`aria-label`}),`, `,_(t.code,{children:`aria-labelledby`}),`, or a visible `,_(t.code,{children:`<label>`}),`.
Type to narrow the items, then use the arrow keys to move through matching items.`]}),`
`,_(r,{preview:_(Pe,{}),title:`FilterSelect.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> countries</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'ar'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Argentina'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'au'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Australia'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'br'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Brazil'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'ca'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Canada'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'fr'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'France'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'de'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Germany'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'in'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'India'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'jp'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Japan'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'mx'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Mexico'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'nl'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Netherlands'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'es'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Spain'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'gb'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'United Kingdom'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> languages</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'en'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'English'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'fr'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'French'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'de'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'German'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'hi'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Hindi'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'ja'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Japanese'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'pt'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Portuguese'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'es'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Spanish'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> renderLanguages</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> unknown</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> list</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">isArray</span><span class="__shiki_1zt9fc">(value) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> (value </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_141hbl"> 'Select languages'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> first</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> languages.</span><span class="__shiki_27bdsv">find</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">language</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> language.value </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> list[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">])?.label</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> additional</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> \` (+\${</span><span class="__shiki_1zt9fc">list</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} more)\`</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> ''</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">first</span><span class="__shiki_1k5ro0"> ??</span><span class="__shiki_1zt9fc"> list</span><span class="__shiki_141hbl">[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_141hbl">]</span><span class="__shiki_141hbl">}\${</span><span class="__shiki_1zt9fc">additional</span><span class="__shiki_141hbl">}\`</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FilterSelectDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">countries</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">labelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Country&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">valueClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select country"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-10 outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">FilterablePopup</span></span>
<span class="line"><span class="__shiki_29s5v0">                  items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">countries</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  inputLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter countries"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Japan"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  emptyText</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"No countries found."</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> multiple</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">languages</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'en'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">labelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Languages&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">valueClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">renderLanguages</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-10 outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">FilterablePopup</span></span>
<span class="line"><span class="__shiki_29s5v0">                  items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">languages</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  inputLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter languages"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. French"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  emptyText</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"No languages found."</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> FilterablePopupProps</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ReadonlyArray</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }></span></span>
<span class="line"><span class="__shiki_2c9pt5">  inputLabel</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  placeholder</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  emptyText</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FilterablePopup</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FilterablePopupProps</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputContainerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.inputLabel</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.placeholder</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">clearClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ClearIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">emptyClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.emptyText</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">listClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> labelClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'cursor-default text-sm font-bold text-neutral-950 dark:text-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> valueClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 min-w-48 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> inputContainerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex items-center border-b border-neutral-300 has-data-[highlighted]:border-neutral-950 has-data-[highlighted]:ring-1 has-data-[highlighted]:ring-neutral-950 has-data-[highlighted]:ring-inset dark:border-neutral-700 dark:has-data-[highlighted]:border-white dark:has-data-[highlighted]:ring-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> inputClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> clearClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'flex size-8 items-center justify-center bg-transparent'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> emptyClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'p-3 text-sm text-neutral-500 dark:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> listClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative max-h-[min(16rem,calc(var(--available-height)-2.0625rem))] overflow-y-auto py-1 outline-hidden scroll-py-1 empty:py-0'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ClearIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">IntrinsicElements</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'svg'</span><span class="__shiki_1zt9fc">]) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 3.5 9 9m0-9-9 9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const countries = [
  { value: 'ar', label: 'Argentina' },
  { value: 'au', label: 'Australia' },
  { value: 'br', label: 'Brazil' },
  { value: 'ca', label: 'Canada' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'in', label: 'India' },
  { value: 'jp', label: 'Japan' },
  { value: 'mx', label: 'Mexico' },
  { value: 'nl', label: 'Netherlands' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' },
]

const languages = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'hi', label: 'Hindi' },
  { value: 'ja', label: 'Japanese' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'es', label: 'Spanish' },
]

function renderLanguages(value: unknown) {
  const list = Array.isArray(value) ? (value as Array<string>) : []
  if (list.length === 0) {
    return 'Select languages'
  }

  const first = languages.find((language) => language.value === list[0])?.label
  const additional = list.length > 1 ? \` (+\${list.length - 1} more)\` : ''
  return \`\${first ?? list[0]}\${additional}\`
}

export function FilterSelectDemo(): JSX.Element {
  return (
    <div class="flex flex-wrap gap-4">
      <div class="flex flex-col items-start gap-1">
        <Select.FilterProvider>
          <Select.Root items={countries}>
            <Select.Label class={labelClass}>Country</Select.Label>
            <Select.Trigger class={triggerClass}>
              <Select.Value class={valueClass} placeholder="Select country" />
              <Select.Icon>
                <CaretUpDownIcon />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner class="z-10 outline-hidden" sideOffset={4}>
                <FilterablePopup
                  items={countries}
                  inputLabel="Filter countries"
                  placeholder="e.g. Japan"
                  emptyText="No countries found."
                />
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Select.FilterProvider>
      </div>

      <div class="flex flex-col items-start gap-1">
        <Select.FilterProvider>
          <Select.Root multiple items={languages} defaultValue={['en']}>
            <Select.Label class={labelClass}>Languages</Select.Label>
            <Select.Trigger class={triggerClass}>
              <Select.Value class={valueClass}>{renderLanguages}</Select.Value>
              <Select.Icon>
                <CaretUpDownIcon />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner class="z-10 outline-hidden" sideOffset={4}>
                <FilterablePopup
                  items={languages}
                  inputLabel="Filter languages"
                  placeholder="e.g. French"
                  emptyText="No languages found."
                />
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Select.FilterProvider>
      </div>
    </div>
  )
}

interface FilterablePopupProps {
  items: ReadonlyArray<{ value: string; label: string }>
  inputLabel: string
  placeholder: string
  emptyText: string
}

function FilterablePopup(props: FilterablePopupProps) {
  return (
    <Select.Popup class={popupClass}>
      <div class={inputContainerClass}>
        <Select.Input
          class={inputClass}
          aria-label={props.inputLabel}
          placeholder={props.placeholder}
        />
        <Select.Clear class={clearClass}>
          <ClearIcon />
        </Select.Clear>
      </div>
      <Select.Empty class={emptyClass}>{props.emptyText}</Select.Empty>
      <Select.List class={listClass}>
        <For each={props.items}>
          {({ label, value }) => (
            <Select.Item value={value} class={itemClass}>
              <Select.ItemIndicator class="col-start-1">
                <CheckIcon />
              </Select.ItemIndicator>
              <Select.ItemText class="col-start-2">{label}</Select.ItemText>
            </Select.Item>
          )}
        </For>
      </Select.List>
    </Select.Popup>
  )
}

const labelClass = 'cursor-default text-sm font-bold text-neutral-950 dark:text-white'
const valueClass = 'data-[placeholder]:text-neutral-500 dark:data-[placeholder]:text-neutral-400'
const triggerClass =
  'flex h-8 min-w-48 items-center justify-between gap-3 pl-2 pr-1 text-sm leading-none whitespace-nowrap border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white select-none hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 data-[pressed]:bg-neutral-100 dark:data-[pressed]:bg-neutral-800 font-normal focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'
const popupClass =
  'min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-clip-padding border border-neutral-950 bg-white text-neutral-950 outline-hidden shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const inputContainerClass =
  'flex items-center border-b border-neutral-300 has-data-[highlighted]:border-neutral-950 has-data-[highlighted]:ring-1 has-data-[highlighted]:ring-neutral-950 has-data-[highlighted]:ring-inset dark:border-neutral-700 dark:has-data-[highlighted]:border-white dark:has-data-[highlighted]:ring-white'
const inputClass =
  'min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400'
const clearClass = 'flex size-8 items-center justify-center bg-transparent'
const emptyClass = 'p-3 text-sm text-neutral-500 dark:text-neutral-400'
const listClass =
  'relative max-h-[min(16rem,calc(var(--available-height)-2.0625rem))] overflow-y-auto py-1 outline-hidden scroll-py-1 empty:py-0'
const itemClass =
  'grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-hidden select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950'

function CaretUpDownIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      class="block"
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

function ClearIcon(props: JSX.IntrinsicElements['svg']) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      class="block"
      {...props}
    >
      <path d="m3.5 3.5 9 9m0-9-9 9" />
    </svg>
  )
}`,lang:`tsx`,title:`FilterSelect.tsx`})}),`
`,_(t.h4,{id:`matching-items`,children:`Matching items`}),`
`,v(t.p,{children:[`Items match all of their text by default, including the text of `,_(t.code,{children:`<Select.ItemIndicator>`}),` or any other part inside them. Use `,_(t.code,{children:`label`}),` to override it.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"nl"</span><span class="__shiki_29s5v0"> label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Netherlands"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>The Netherlands&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.Item value="nl" label="Netherlands">
  <Select.ItemText>The Netherlands</Select.ItemText>
</Select.Item>`,lang:`tsx`,title:`Labels`}),`
`,v(t.p,{children:[`Groups with no matching items get the `,_(t.code,{children:`hidden`}),` attribute and stay mounted. If your styles set `,_(t.code,{children:`display`}),` on a group, add a `,_(t.code,{children:`[hidden]`}),` rule so it still hides.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Group</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  display</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">flex</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Group</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">hidden</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  display</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">none</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Group {
  display: flex;
}

.Group[hidden] {
  display: none;
}`,lang:`css`,title:`Hiding styled groups`}),`
`,v(t.p,{children:[_(t.code,{children:`<Select.Empty>`}),` appears when no items match.`]}),`
`,v(t.p,{children:[`By default, an item matches when its text contains the query, ignoring case, accents, and punctuation.
Use `,_(t.code,{children:`filter`}),` to replace the matching. It receives each item's text and the trimmed query, and keeps the item when it returns `,_(t.code,{children:`true`}),`.
`,_(t.code,{children:`Select.useFilter`}),` provides the same locale-aware comparisons.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">startsWith</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Select.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_29s5v0"> filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">startsWith</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* select parts */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const { startsWith } = Select.useFilter()

<Select.FilterProvider filter={startsWith}>
  <Select.Root>{/* select parts */}</Select.Root>
</Select.FilterProvider>`,lang:`tsx`,title:`Custom matching`}),`
`,v(t.p,{children:[`For external filtering, pass `,_(t.code,{children:`filter={null}`}),` and render the results yourself, omitting empty groups.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">contains</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Select.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">query</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setQuery</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_27bdsv"> results</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> countries.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">country</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> contains</span><span class="__shiki_1zt9fc">(country.label, </span><span class="__shiki_27bdsv">query</span><span class="__shiki_1zt9fc">()))</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_29s5v0"> filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">query</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setQuery</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">countries</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* render \`results()\` */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const { contains } = Select.useFilter()
const [query, setQuery] = createSignal('')
const results = () => countries.filter((country) => contains(country.label, query()))

<Select.FilterProvider filter={null} value={query()} onValueChange={setQuery}>
  <Select.Root items={countries}>{/* render \`results()\` */}</Select.Root>
</Select.FilterProvider>`,lang:`tsx`,title:`External filtering`}),`
`,_(t.h4,{id:`selected-values`,children:`Selected values`}),`
`,v(t.p,{children:[`Filtering an item out does not clear its selection, and the form still submits it.
`,_(t.code,{children:`<Select.Value>`}),` shows labels from `,_(t.code,{children:`items`}),` or `,_(t.code,{children:`itemToStringLabel`}),` on `,_(t.code,{children:`<Select.Root>`}),`, so it keeps showing the label of a selected item that is filtered out.
A single select closes when an item is selected. A multiple select stays open and clears the query.
To keep the query, cancel the clear, marked with `,_(t.code,{children:`eventDetails.isItemPress`}),`:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Select.FilterProvider</span></span>
<span class="line"><span class="__shiki_29s5v0">  onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (eventDetails.isItemPress) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> multiple</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* select parts */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Select.FilterProvider
  onValueChange={(value, eventDetails) => {
    if (eventDetails.isItemPress) {
      eventDetails.cancel()
    }
  }}
>
  <Select.Root multiple>{/* select parts */}</Select.Root>
</Select.FilterProvider>`,lang:`tsx`,title:`Keeping the query after selection`}),`
`,_(t.h4,{id:`controlling-the-query`,children:`Controlling the query`}),`
`,v(t.p,{children:[_(t.code,{children:`value`}),` and `,_(t.code,{children:`onValueChange`}),` on `,_(t.code,{children:`<Select.FilterProvider>`}),` control the query.
It resets to an empty string once the select finishes closing, reported with the `,_(t.code,{children:`'popup-close'`}),` reason. Cancel that change to keep the query.`]}),`
`,_(t.h4,{id:`highlighting`,children:`Highlighting`}),`
`,v(t.p,{children:[`The popup opens on the selected item: it is highlighted and scrolled into view.
Without a selection, opening the select from the keyboard highlights the first item, or the last item with `,_(t.kbd,{children:`ArrowUp`}),`.
Use `,_(t.code,{children:`autoHighlight`}),` to highlight the first match while filtering, or `,_(t.code,{children:`autoHighlight="always"`}),` to highlight it even when the query is empty.
The highlighted item has the `,_(t.code,{children:`data-highlighted`}),` attribute, and `,_(t.code,{children:`onItemHighlighted`}),` on `,_(t.code,{children:`<Select.Root>`}),` reports each change with the item's value.
Its `,_(t.code,{children:`index`}),` is the item's position among the items that currently match, not in `,_(t.code,{children:`items`}),`.`]}),`
`,_(t.h4,{id:`focus-and-keyboard`,children:`Focus and keyboard`}),`
`,v(t.p,{children:[`Opening the select with a click or the keyboard focuses the input. Opening it with touch or a pen does not, so the on-screen keyboard stays hidden.
Typing on the closed trigger selects the first item whose label starts with the typed text, as in a plain select, without opening it.
The arrow keys move the highlight while the input keeps focus. `,_(t.kbd,{children:`Tab`}),` closes the select, and `,_(t.kbd,{children:`Shift`}),`+`,_(t.kbd,{children:`Tab`}),` returns focus to the trigger.
Pressing `,_(t.kbd,{children:`Enter`}),` selects the highlighted item, and does nothing while no item is highlighted.
Pressing `,_(t.kbd,{children:`Space`}),` selects the highlighted item while the input is empty, so a query can't start with a space. Once the input has text, it types a space.
The trigger keeps its `,_(t.code,{children:`combobox`}),` role and opens a `,_(t.code,{children:`dialog`}),` that holds the `,_(t.code,{children:`searchbox`}),` input and the `,_(t.code,{children:`listbox`}),` list.
`,_(t.code,{children:`alignItemWithTrigger`}),` has no effect in a filterable select.`]}),`
`,_(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,_(t.h3,{id:`filter-provider`,children:`FilterProvider`}),`
`,_($.FilterProvider,{}),`
`,_(t.h3,{id:`root`,children:`Root`}),`
`,_($.Root,{}),`
`,_(t.h3,{id:`label`,children:`Label`}),`
`,_($.Label,{}),`
`,_(t.h3,{id:`trigger`,children:`Trigger`}),`
`,_($.Trigger,{}),`
`,_(t.h3,{id:`value`,children:`Value`}),`
`,_($.Value,{}),`
`,_(t.h3,{id:`icon`,children:`Icon`}),`
`,_($.Icon,{}),`
`,_(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,_($.Backdrop,{}),`
`,_(t.h3,{id:`portal`,children:`Portal`}),`
`,_($.Portal,{}),`
`,_(t.h3,{id:`positioner`,children:`Positioner`}),`
`,_($.Positioner,{}),`
`,_(t.h3,{id:`popup`,children:`Popup`}),`
`,_($.Popup,{}),`
`,_(t.h3,{id:`input`,children:`Input`}),`
`,_($.Input,{}),`
`,_(t.h3,{id:`clear`,children:`Clear`}),`
`,_($.Clear,{}),`
`,_(t.h3,{id:`empty`,children:`Empty`}),`
`,_($.Empty,{}),`
`,_(t.h3,{id:`list`,children:`List`}),`
`,_($.List,{}),`
`,_(t.h3,{id:`arrow`,children:`Arrow`}),`
`,_($.Arrow,{}),`
`,_(t.h3,{id:`item`,children:`Item`}),`
`,_($.Item,{}),`
`,_(t.h3,{id:`item-text`,children:`ItemText`}),`
`,_($.ItemText,{}),`
`,_(t.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,_($.ItemIndicator,{}),`
`,_(t.h3,{id:`group`,children:`Group`}),`
`,_($.Group,{}),`
`,_(t.h3,{id:`group-label`,children:`GroupLabel`}),`
`,_($.GroupLabel,{}),`
`,_(t.h3,{id:`scroll-up-arrow`,children:`ScrollUpArrow`}),`
`,_($.ScrollUpArrow,{}),`
`,_(t.h3,{id:`scroll-down-arrow`,children:`ScrollDownArrow`}),`
`,_($.ScrollDownArrow,{}),`
`,_(t.h3,{id:`separator`,children:`Separator`}),`
`,_($.Separator,{}),`
`,_(t.h2,{id:`use-filter`,children:`useFilter`}),`
`,_($.useFilter,{})]})}function Rt(e={}){let{wrapper:t}=Object.assign({},g(),e.components);return t?_(t,Object.assign({},e,{children:_(Lt,e)})):Lt(e)}function zt(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Bt=e=>{let t=g();return p(t.DocPage,{routePath:`/components/select`,title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,packagePath:`@subf/ui/select`,baseUiHref:`https://base-ui.com/react/components/select`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Positioning`,slug:`positioning`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Typed wrapper component`,slug:`typed-wrapper-component`},{depth:3,text:`Formatting the value`,slug:`formatting-the-value`},{depth:3,text:`Labeling a select`,slug:`labeling-a-select`},{depth:3,text:`Placeholder values`,slug:`placeholder-values`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:3,text:`Object values`,slug:`object-values`},{depth:3,text:`Grouped`,slug:`grouped`},{depth:3,text:`Scrollable list with scroll arrows`,slug:`scrollable-list-with-scroll-arrows`},{depth:3,text:`Filtering`,slug:`filtering`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`FilterProvider`,slug:`filter-provider`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Label`,slug:`label`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemText`,slug:`item-text`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`GroupLabel`,slug:`group-label`},{depth:3,text:`ScrollUpArrow`,slug:`scroll-up-arrow`},{depth:3,text:`ScrollDownArrow`,slug:`scroll-down-arrow`},{depth:3,text:`Separator`,slug:`separator`},{depth:2,text:`useFilter`,slug:`use-filter`}],get children(){return p(Rt,e)}})},Vt={},Ht={title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,package:`@subf/ui/select`,baseUi:`https://base-ui.com/react/components/select`};export{Bt as default,Ht as frontmatter,Vt as route};