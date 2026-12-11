import{c as e,o as t,s as n,t as r}from"./mdx-components-DSwrjRrb.js";import{$ as i,D as a,M as o,Nt as s,Q as c,U as l,X as u,c as d,d as f,et as p,g as m,h,j as g,lt as _,rt as v,ut as y,w as b,z as x}from"./base-Bjfm4Dkq.js";import{t as S}from"./createTypes-BfFPp64n.js";import{$t as C,Er as w,Et as T,Fr as E,Gt as D,Or as O,Ot as k,Sn as A,Sr as j,Ut as ee,Vt as M,Wt as te,Xt as ne,Zt as re,en as ie,fr as N,gr as P,ii as F,kr as ae,mr as I,pr as L,rr as R,ur as z,ut as oe,zt as se}from"./DocsLayout-BZijVZD-.js";import{t as ce}from"./useFieldValidation-DKc9Qv_L.js";import{n as le}from"./FieldsetRootContext-0Y-PZ9MB.js";import{r as B}from"./ToolbarRootContext-D5rOV0BO.js";var[ue,V]=E(`SegmentedControlRoot`);function H(e){let t=ee(!0),n=ne(),r=C(),i=le(!0),a=B(!0),o=oe(),l=()=>!!(t.disabled()||i?.disabled()||e.disabled),d=()=>!!a?.disabled(),f=()=>l()||d(),m=()=>!!e.readOnly,h=()=>!!e.required,g=()=>e.loop??!0,b=()=>e.orientation??`horizontal`,x=()=>t.name()??e.name,S=()=>e.form,[w,T]=A({value:()=>e.value,defaultValue:()=>e.defaultValue??null,onChange:(t,n)=>e.onValueChange?.(t??null,n)}),E=()=>w()??null,D=null,N=p(e=>{let t=E();D!==null&&D!==t&&delete e[D],t!==null&&(e[t]=!0),D=t},{}),P=e=>N[e]===!0;re({id:null});let R=O(()=>e.id,`segmented-control`),[V,H]=v(null),[U,W]=v(!1),G=ie({orientation:()=>`both`,direction:o,loop:g,manageFocus:()=>!0,defaultActiveIndex:e=>{let t=E();return t===null?-1:e.findIndex(e=>e.value()===t)},preserveActiveIndex:U}),de=e=>{let t=G.items().find(t=>s(t.value)===e);return t?s(t.element):void 0},K=(e,t)=>{let n=t?.reason??z.imperativeAction;if(n!==z.reset){if(s(f)||s(m))return!1;if(e!==null){let t=s(G.items).find(t=>s(t.value)===e);if(t&&s(t.itemDisabled))return!1}}let r=s(E);if(Object.is(r,e))return!1;let i=I(n,t?.event,t?.trigger);return T(e,i),!i.isCanceled},fe=()=>{let e=s(G.items).filter(e=>!s(e.itemDisabled)&&!s(l));if(e.length===0)return;let t=s(E),n=(t===null?void 0:e.find(e=>s(e.value)===t))??e[0];n&&s(n.element)?.focus()};c(()=>e.actionsRef,e=>{e?.({getValue:()=>F(E),setValue:(e,t)=>K(e,{reason:t?.reason??z.imperativeAction,event:t?.event}),focus:fe})}),te({field:t,enabled:()=>!f(),id:R,name:()=>e.name,value:E,getControlElement:()=>t.validation.getInputControl(),getValue:()=>{let e=s(E),n=r.getElement();if(!n)return e;for(let r of t.validation.registeredInputs.keys())if(r.checked&&ce(r,n))return e;return null}}),se({field:t,value:E,name:x,isFilled:e=>e!==null,isDirty:(e,t)=>!Object.is(e,t)}),k(()=>{let e=V(),t=S();return e&&t?e.ownerDocument.getElementById(t)??e:e},t=>{if(s(()=>e.value!==void 0))return;let n=s(()=>e.defaultValue??null),r=s(E);if(Object.is(r,n))return;let i=I(z.reset,t);T(n,i),i.isCanceled&&t.preventDefault()},S);let pe=e=>{W(!0);let t=s(G.items).indexOf(e);t>=0&&G.setActiveIndex(t)},me=e=>{if(!(e.defaultPrevented||s(f)||a)&&!(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)&&e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)){let t=s(V)?.ownerDocument??document,n=t.activeElement;G.handleKeyDown(e);let r=t.activeElement;if(r&&r!==n&&!s(m)){let t=s(G.items).find(e=>s(e.element)===r);t&&K(s(t.value),{reason:z.listNavigation,event:e,trigger:r})}}},he=e=>{e.currentTarget.contains(e.relatedTarget)||(W(!1),t.setTouched(!0),t.setFocused(!1),s(t.validationMode)===`onBlur`&&t.validation.commit(s(E)))},q=ae(t.state,{get value(){return E()},get disabled(){return f()},get readOnly(){return m()},get required(){return h()},get orientation(){return b()}}),ge={rootElement:V,value:E,disabled:f,rootDisabled:l,toolbarDisabled:d,readOnly:m,required:h,orientation:b,loop:g,name:x,groupName:R,form:S,items:G.items,isChecked:P,selectValue:K,registerItem:G.registerItem,getItemTabIndex:G.getItemTabIndex,setActiveItem:pe,getItemElement:de,validation:t.validation},{ariaInvalid:J,ariaDescribedBy:_e}=M({validation:t.validation,disabled:f,stateInvalid:()=>q.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),Y=t=>{L(t,e.onKeyDown,me)},ve=t=>{L(t,e.onBlur,he)},ye=y(e,`ref`,`id`,`value`,`defaultValue`,`onValueChange`,`disabled`,`readOnly`,`required`,`name`,`form`,`loop`,`orientation`,`actionsRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onKeyDown`,`onBlur`);return u(ue,{value:ge,get children(){return u(j,_({defaultTag:`div`,state:q,get id(){return e.id},role:`radiogroup`,get"aria-orientation"(){return b()},get"aria-required"(){return h()?`true`:void 0},get"aria-disabled"(){return f()?`true`:void 0},get"aria-readonly"(){return m()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??i?.legendId()},get"aria-describedby"(){return _e()},get"aria-invalid"(){return J()},get"data-orientation"(){return b()},get"data-disabled"(){return f()},get"data-readonly"(){return m()},get"data-required"(){return h()},get"data-valid"(){return q.valid===!0},get"data-invalid"(){return q.valid===!1},get"data-touched"(){return q.touched},get"data-dirty"(){return q.dirty},get"data-filled"(){return q.filled},get"data-focused"(){return q.focused}},ye,{ref:[e.ref,e=>H(e)],onKeyDown:Y,onBlur:ve}))}})}var U=e=>{e.preventDefault()};function W(e){let t=V(),n=B(!0),r=()=>!!e.disabled,o=()=>!!(r()||t.disabled()),l=()=>t.readOnly(),d=()=>t.required(),f=()=>t.orientation(),p=()=>e.nativeButton??!0,m=()=>t.isChecked(e.value),[h,g]=v(null),[b,x]=v(null),S=D(o,h),C={element:()=>h()??void 0,disabled:()=>r()||t.rootDisabled(),value:()=>e.value,itemDisabled:r};c(h,e=>{if(e)return t.registerItem(C)});let E={element:()=>h()??void 0,disabled:()=>r()||t.rootDisabled()};c(h,e=>{if(e&&n)return n.registerItem(E)}),c(b,e=>{if(!e)return;let n=t.validation.registerInput(e,{getControlElement:()=>h(),value:void 0});return()=>{n?.()}}),c(()=>[b(),m()],([e,t])=>{e&&e.checked!==t&&(e.checked=t)});let O=i(()=>{if(typeof e.tabindex==`number`||typeof e.tabindex==`string`)return e.tabindex;if(!r())return t.rootDisabled()?-1:n?n.getItemTabIndex(E):m()?0:t.getItemTabIndex(C)}),k=P({disabled:o,focusableWhenDisabled:()=>!(!n||!t.toolbarDisabled()||r()||t.rootDisabled()),nativeButton:p,tabIndex:O,type:()=>`button`}),A=n=>{s(o)||s(l)||t.selectValue(s(()=>e.value),{reason:z.itemPress,event:n,trigger:s(h)??void 0})},ee=e=>{s(o)?e.preventDefault():A(e)},M=e=>{(s(r)||s(t.rootDisabled))&&e.preventDefault()},te=()=>{t.setActiveItem(C),S(!0)},ne=e=>{e.altKey||e.ctrlKey||e.metaKey||(n&&e.key===`Enter`?(e.preventDefault(),s(o)||A(e)):e.key===`Enter`?(e.preventDefault(),e.repeat||(s(b)?.form??s(h)?.closest(`form`)??null)?.requestSubmit?.()):e.key===` `&&!s(p)?e.preventDefault():k.handleKeyDown(e))},re=e=>{e.key===` `&&!s(p)?s(o)||A(e):k.handleKeyUp(e)},ie={get checked(){return m()},get disabled(){return o()},get readOnly(){return l()},get required(){return d()},get orientation(){return f()}},F=t=>{s(o)?(t.preventDefault(),N(t).preventBaseUIHandler()):L(t,e.onClick,ee)},ae=n=>{s(r)||s(t.rootDisabled)?(M(n),N(n).preventBaseUIHandler()):e.onMouseDown&&w(N(n),e.onMouseDown)},I=t=>{L(t,e.onFocus,te)},R=t=>{L(t,e.onKeyDown,ne)},oe=t=>{L(t,e.onKeyUp,re)},se=()=>t.name()??(t.required()?t.groupName():void 0),ce=y(e,`value`,`disabled`,`nativeButton`,`inputRef`,`tabindex`,`ref`,`onClick`,`onMouseDown`,`onFocus`,`onKeyDown`,`onKeyUp`);return[u(j,_({defaultTag:`button`,state:ie,get type(){return p()?`button`:void 0},role:`radio`,get"aria-checked"(){return m()?`true`:`false`},get disabled(){return p()&&r()?!0:void 0},get"aria-disabled"(){return o()?`true`:void 0},get tabindex(){return O()},get"data-checked"(){return m()},get"data-unchecked"(){return!m()},get"data-disabled"(){return o()},get"data-readonly"(){return l()},get"data-required"(){return d()},get"data-orientation"(){return f()}},ce,{ref:[e.ref,e=>g(e)],onClick:F,onMouseDown:ae,onFocus:I,onKeyDown:R,onKeyUp:oe})),u(T,{ref:[e.inputRef,e=>x(e)],type:`radio`,get name(){return se()},get form(){return t.form()},get value(){return e.value},get checked(){return m()},get disabled(){return o()},get required(){return a(()=>!!d())()?!t.toolbarDisabled():d()},tabindex:-1,"aria-hidden":`true`,onInvalid:U,onChange:()=>{}})]}var G=`--segmented-control-indicator-left`,de=`--segmented-control-indicator-right`,K=`--segmented-control-indicator-top`,fe=`--segmented-control-indicator-bottom`,pe=`--segmented-control-indicator-width`,me=`--segmented-control-indicator-height`;function he(e,t){return e===t?!0:!e||!t?!1:e.left===t.left&&e.right===t.right&&e.top===t.top&&e.bottom===t.bottom&&e.width===t.width&&e.height===t.height}function q(e,t){let n=e.ownerDocument.defaultView??window,r=n.getComputedStyle(e),i=Number.parseFloat(r.width)||0,a=Number.parseFloat(r.height)||0;(Math.round(i)!==e.offsetWidth||Math.round(a)!==e.offsetHeight)&&(i=e.offsetWidth,a=e.offsetHeight);let o=e.getBoundingClientRect(),s=t.getBoundingClientRect();i===0&&o.width>0&&(i=o.width),a===0&&o.height>0&&(a=o.height);let c=n.getComputedStyle(t),l=Number.parseFloat(c.width)||0,u=Number.parseFloat(c.height)||0;(Math.round(l)!==t.offsetWidth||Math.round(u)!==t.offsetHeight)&&(l=t.offsetWidth,u=t.offsetHeight);let d=l>0&&s.width>0?s.width/l:1,f=u>0&&s.height>0?s.height/u:1,p=(o.left-s.left)/d+t.scrollLeft-t.clientLeft,m=(o.top-s.top)/f+t.scrollTop-t.clientTop,h=t.scrollWidth||s.width,g=t.scrollHeight||s.height;return{left:p,right:Math.max(0,h-p-i),top:m,bottom:Math.max(0,g-m-a),width:i,height:a}}function ge(e,t,n){if(!e||!t)return`none`;let[r,i]=n===`vertical`?[e.top,t.top]:[e.left,t.left];return i===r?`none`:n===`vertical`?i>r?`down`:`up`:i>r?`right`:`left`}function J(e){let t=V(),[n,r]=v(null,{equals:he}),[i,a]=v(`none`),[o,l]=v(null),f=s(t.value),p,m=()=>{let n=s(t.rootElement);if(!n){r(null);return}if(typeof n.checkVisibility==`function`&&n.checkVisibility()===!1)return;let i=s(()=>e.followHover?o():null),a=s(t.value),c=a===null?void 0:s(()=>t.getItemElement(a)),l=i&&n.contains(i)?i:c;r(l?q(l,n):null)};c(()=>({value:t.value(),orientation:t.orientation(),items:t.items(),rootEl:t.rootElement(),hovered:e.followHover?o():null}),({value:e,orientation:n})=>{let r=(e===null?void 0:s(()=>t.getItemElement(e)))?.getBoundingClientRect();if(e!==f){let i=f,o=(i===null?void 0:s(()=>t.getItemElement(i)))?.getBoundingClientRect()??p;a(ge(o,r,n)),f=e}r?p={left:r.left,top:r.top}:e===null&&(p=void 0),s(m)}),c(()=>[t.rootElement(),t.items()],([e])=>{if(!e)return;let t=typeof ResizeObserver<`u`?new ResizeObserver(()=>s(m)):null;if(t){t.observe(e);for(let n of e.querySelectorAll(`[role="radio"]`))t.observe(n)}let n=typeof MutationObserver<`u`?new MutationObserver(()=>s(m)):null,r=e.ownerDocument?.documentElement;return n&&r&&n.observe(r,{attributeFilter:[`dir`],subtree:!0}),()=>{t?.disconnect(),n?.disconnect()}});let h=()=>{l(null)};c(()=>[t.rootElement(),!!e.followHover],([e,t])=>{if(!e||!t){l(null);return}let n=R(e,`pointerover`,t=>{if(t.pointerType===`touch`)return;let n=(t.target instanceof Element?t.target:null)?.closest(`[role="radio"]`);n&&e.contains(n)&&!n.matches(`[disabled], [aria-disabled="true"]`)&&l(n)}),r=R(e,`pointerleave`,h);return()=>{n(),r()}});let g=()=>n()!==null,b=()=>{let e=n();if(e)return{[G]:`${e.left}px`,[de]:`${e.right}px`,[K]:`${e.top}px`,[fe]:`${e.bottom}px`,[pe]:`${e.width}px`,[me]:`${e.height}px`}},x={get value(){return t.value()},get orientation(){return t.orientation()},get direction(){return i()},get visible(){return g()}},S=y(e,`followHover`,`ref`);return u(j,_({defaultTag:`span`,state:x,role:`presentation`,get"data-orientation"(){return t.orientation()},get"data-activation-direction"(){return i()},get"data-visible"(){return g()}},S,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?d(n,t):e.ref=t},get baseStyle(){return b()}}))}var _e=[{value:`list`,label:`List`},{value:`grid`,label:`Grid`},{value:`board`,label:`Board`}],Y=`relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900`,ve=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,ye=`relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function be(){return u(H,{"aria-label":`View`,defaultValue:`list`,class:Y,get children(){return[u(J,{class:ve}),u(l,{each:_e,children:e=>u(W,{get value(){return e.value},class:ye,get children(){return e.label}})})]}})}var xe=x(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-3"><!$><!/><button type=button class="h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">Show Month</button></div><p class="text-xs text-neutral-600 dark:text-neutral-400">Value: <span class="font-mono text-neutral-950 dark:text-white"></span> (reason: <span class=font-mono></span>)`),Se=`relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900`,Ce=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,X=`relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function we(){let[e,t]=v(`week`),[n,r]=v(`initial`),i;var a=h(xe),s=a.firstChild,c=s.firstChild,[l,d]=m(c.nextSibling),f=l.nextSibling,p=s.nextSibling.firstChild.nextSibling,_=p.nextSibling.nextSibling;return b(s,u(H,{"aria-label":`Date range`,get value(){return e()},onValueChange:(e,n)=>{t(e),r(n.reason)},actionsRef:e=>{i=e},class:Se,get children(){return[u(J,{class:Ce}),u(W,{value:`day`,class:X,children:`Day`}),u(W,{value:`week`,class:X,children:`Week`}),u(W,{value:`month`,class:X,children:`Month`})]}}),l,d),f._$$click=()=>i?.setValue(`month`),b(p,o(()=>e()??`null`)),b(_,o(()=>n())),g(),a}f([`click`]);var Te=x(`<div class="flex flex-col items-start gap-4"><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">Disabled control</span><!$><!/></div><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">Disabled item</span><!$><!/>`),Ee=`relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-neutral-800 dark:bg-neutral-900`,De=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,Z=`relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Oe(){var e=h(Te),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=m(n.nextSibling),a=t.nextSibling,o=a.firstChild.nextSibling,[s,c]=m(o.nextSibling);return b(t,u(H,{"aria-label":`Theme`,defaultValue:`system`,disabled:!0,class:Ee,get children(){return[u(J,{class:De}),u(W,{value:`light`,class:Z,children:`Light`}),u(W,{value:`dark`,class:Z,children:`Dark`}),u(W,{value:`system`,class:Z,children:`System`})]}}),r,i),b(a,u(H,{"aria-label":`Billing period`,defaultValue:`monthly`,class:Ee,get children(){return[u(J,{class:De}),u(W,{value:`monthly`,class:Z,children:`Monthly`}),u(W,{value:`yearly`,class:Z,children:`Yearly`}),u(W,{value:`lifetime`,disabled:!0,class:Z,children:`Lifetime`})]}}),s,c),e}var ke=[{value:`overview`,label:`Overview`},{value:`analytics`,label:`Analytics`},{value:`reports`,label:`Reports`}],Ae=`relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900`,je=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,Me=`relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Ne(){return u(H,{"aria-label":`Section`,defaultValue:`overview`,class:Ae,get children(){return[u(J,{followHover:!0,class:je}),u(l,{each:ke,children:e=>u(W,{get value(){return e.value},class:Me,get children(){return e.label}})})]}})}var Pe=x(`<form class="flex flex-col items-start gap-4"><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Theme</span><!$><!/></div><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Density</span><!$><!/></div><div class="flex items-center gap-2"><button type=submit class="h-8 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">Save</button><button type=reset class="h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">Reset</button></div><!$><!/>`),Fe=x(`<p class="text-xs text-neutral-600 dark:text-neutral-400">Submitted: <span class="font-mono text-neutral-950 dark:text-white">`),Ie=`relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900`,Le=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,Q=`relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Re(){let[e,t]=v(null),n=e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(`theme=${String(n.get(`theme`))}, density=${String(n.get(`density`))}`)};var r=h(Pe),i=r.firstChild,s=i.firstChild.nextSibling,[c,l]=m(s.nextSibling),d=i.nextSibling,f=d.firstChild.nextSibling,[p,_]=m(f.nextSibling),y=d.nextSibling,x=y.firstChild.nextSibling,S=y.nextSibling,[C,w]=m(S.nextSibling);return r.addEventListener(`submit`,n),b(i,u(H,{"aria-label":`Theme`,name:`theme`,defaultValue:`light`,required:!0,class:Ie,get children(){return[u(J,{class:Le}),u(W,{value:`light`,class:Q,children:`Light`}),u(W,{value:`dark`,class:Q,children:`Dark`})]}}),c,l),b(d,u(H,{"aria-label":`Density`,name:`density`,defaultValue:`comfortable`,class:Ie,get children(){return[u(J,{class:Le}),u(W,{value:`comfortable`,class:Q,children:`Comfortable`}),u(W,{value:`compact`,class:Q,children:`Compact`})]}}),p,_),x._$$click=()=>t(null),b(r,o((()=>{var t=a(()=>!!e());return()=>t()?(()=>{var t=h(Fe),n=t.firstChild.nextSibling;return b(n,o(()=>e())),t})():void 0})()),C,w),g(),r}f([`click`]);var ze=[{value:`top`,label:`Top`},{value:`middle`,label:`Middle`},{value:`bottom`,label:`Bottom`}],Be=`relative isolate inline-flex flex-col rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900`,Ve=`pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800`,He=`relative z-1 flex h-8 min-w-28 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Ue(){return u(H,{"aria-label":`Alignment`,orientation:`vertical`,defaultValue:`top`,class:Be,get children(){return[u(J,{class:Ve}),u(l,{each:ze,children:e=>u(W,{get value(){return e.value},class:He,get children(){return e.label}})})]}})}var $=S(`# Segmented Control

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

A row or column of options where at most one is checked, like a radio group
drawn as buttons, with an optional sliding indicator.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`T \\| null\` | - | The checked item's value. Pass it to control the segmented control. \`null\` checks nothing. |
| defaultValue | \`T \\| null\` | - | The item checked at first, when uncontrolled. A form reset returns to it. |
| onValueChange | \`((value: T \\| null, eventDetails: SegmentedControlRootChangeEventDetails) => void)\` | - | Callback fired when the checked value wants to change. \`eventDetails.reason\` says why, and \`eventDetails.cancel()\` stops it. |
| disabled | \`boolean\` | \`false\` | Disables every item: they can't be focused or changed, and the value isn't submitted. |
| readOnly | \`boolean\` | \`false\` | Keeps the items focusable and the value submitted, but stops changes. |
| required | \`boolean\` | \`false\` | Blocks form submission until an item is checked. |
| name | \`string\` | - | The name the value submits under. Without one, the segmented control submits nothing. |
| form | \`string\` | - | The id of a form to belong to, when the segmented control isn't inside that form. |
| loop | \`boolean\` | \`true\` | Whether arrow keys wrap from the last item to the first. |
| orientation | \`SegmentedControlOrientation\` | \`'horizontal'\` | Which way the items run, for styling and for screen readers. Arrow keys on both axes move between items either way outside a toolbar. |
| actionsRef | \`((actions: SegmentedControlRootActions<T>) => void)\` | - | A ref to imperative actions (\`getValue\`, \`setValue\`, \`focus\`). |
| class | \`ClassValue \\| ((state: SegmentedControlRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SegmentedControlRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SegmentedControlRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | - | Indicates the orientation of the segmented control. |
| data-disabled | - | Present when the segmented control is disabled. |
| data-readonly | - | Present when the segmented control is read-only. |
| data-required | - | Present when a selection is required before form submission. |

### Item

One selectable option in a segmented control, along with a hidden native radio
input for form submission, reset, and validation.
Renders a \`<button>\` element and a hidden \`<input type="radio">\`.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| value* | \`string\` | - | What the value becomes when this item is checked. |
| disabled | \`boolean\` | \`false\` | Skips the item: arrow keys pass it and it can't be focused or checked. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden native radio \`<input>\` element. |
| class | \`ClassValue \\| ((state: SegmentedControlItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SegmentedControlItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SegmentedControlItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-checked | - | Present when the item is checked. |
| data-unchecked | - | Present when the item is not checked. |
| data-disabled | - | Present when the item is disabled. |
| data-readonly | - | Present when the segmented control is read-only. |
| data-required | - | Present when a selection is required before form submission. |
| data-orientation | - | Indicates the orientation of the segmented control. |

### Indicator

A visual indicator that sits behind the checked item (or the hovered item when
\`followHover\` is enabled) and exposes \`--segmented-control-indicator-*\` CSS variables.
Renders a \`<span>\` element.

**Indicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| followHover | \`boolean\` | \`false\` | Whether the indicator follows the item under the pointer, and returns to the checked item when the pointer leaves the control. |
| class | \`ClassValue \\| ((state: SegmentedControlIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SegmentedControlIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SegmentedControlIndicatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Indicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | - | Indicates the orientation of the segmented control. |
| data-activation-direction | - | Indicates which direction the checked item moved relative to the previous checked item. |
| data-visible | - | Present once the indicator has a measured position and size. |

**Indicator CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --segmented-control-indicator-left | length | The distance from the left edge of the segmented control root to the indicator. |
| --segmented-control-indicator-right | length | The distance from the right edge of the segmented control root to the indicator. |
| --segmented-control-indicator-top | length | The distance from the top edge of the segmented control root to the indicator. |
| --segmented-control-indicator-bottom | length | The distance from the bottom edge of the segmented control root to the indicator. |
| --segmented-control-indicator-width | length | The width of the indicator. |
| --segmented-control-indicator-height | length | The height of the indicator. |
`,[`Root`,`Item`,`Indicator`]);function We(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ke(`Demo`,!0),o||Ke(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Segmented Control is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(be,{}),title:`SegmentedControl.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const VIEWS = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'board', label: 'Board' },
] as const

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlBasicDemo() {
  return (
    <SegmentedControl.Root aria-label="View" defaultValue="list" class={rootClass}>
      <SegmentedControl.Indicator class={indicatorClass} />
      <For each={VIEWS}>
        {(item) => (
          <SegmentedControl.Item value={item.value} class={itemClass}>
            {item.label}
          </SegmentedControl.Item>
        )}
      </For>
    </SegmentedControl.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> VIEWS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'list'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'List'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'grid'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Grid'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'board'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Board'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"View"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"list"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">VIEWS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Accessible naming`}),`: Name the control with `,n(a.code,{children:`aria-label`}),`, or nest `,n(a.code,{children:`SegmentedControl.Root`}),` inside `,n(a.code,{children:`Field.Root`}),` with `,n(a.code,{children:`Field.Label`}),` so the `,n(a.code,{children:`radiogroup`}),` receives an `,n(a.code,{children:`aria-labelledby`}),` association.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Sliding indicator`}),`: Place `,n(a.code,{children:`SegmentedControl.Indicator`}),` inside `,n(a.code,{children:`SegmentedControl.Root`}),` and style it with `,n(a.code,{children:`--segmented-control-indicator-top`}),`, `,n(a.code,{children:`--segmented-control-indicator-left`}),`, `,n(a.code,{children:`--segmented-control-indicator-width`}),`, and `,n(a.code,{children:`--segmented-control-indicator-height`}),`. Skip transitions while `,n(a.code,{children:`data-activation-direction="none"`}),` so the indicator does not slide on initial placement, and hide it until `,n(a.code,{children:`data-visible`}),` is present.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Hover preview`}),`: Enable `,n(a.code,{children:`followHover`}),` on `,n(a.code,{children:`SegmentedControl.Indicator`}),` so the indicator tracks the item under the pointer and returns to the checked item on pointer leave.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Forms & toolbars`}),`: Pass `,n(a.code,{children:`name`}),`, `,n(a.code,{children:`required`}),`, or `,n(a.code,{children:`form`}),` to participate in native form submission, validation, and reset. Inside `,n(a.code,{children:`Toolbar.Root`}),`, items automatically join the toolbar's roving focus without auto-checking on arrow movement.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and compose them inside `,n(a.code,{children:`SegmentedControl.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"View"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"list"</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"list"</span><span class="__shiki_1zt9fc">>List&#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid"</span><span class="__shiki_1zt9fc">>Grid&#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"board"</span><span class="__shiki_1zt9fc">>Board&#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'

export default () => (
  <SegmentedControl.Root aria-label="View" defaultValue="list">
    <SegmentedControl.Indicator />
    <SegmentedControl.Item value="list">List</SegmentedControl.Item>
    <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
    <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
  </SegmentedControl.Root>
)`,title:`Anatomy`}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`hover-following-indicator`,children:`Hover-following indicator`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`followHover`}),` on `,n(a.code,{children:`SegmentedControl.Indicator`}),` to follow the hovered item and return to the checked item when the pointer leaves.`]}),`
`,n(s,{preview:n(Ne,{}),title:`SegmentedControlFollowHover.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'reports', label: 'Reports' },
] as const

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlFollowHoverDemo() {
  return (
    <SegmentedControl.Root aria-label="Section" defaultValue="overview" class={rootClass}>
      <SegmentedControl.Indicator followHover class={indicatorClass} />
      <For each={OPTIONS}>
        {(item) => (
          <SegmentedControl.Item value={item.value} class={itemClass}>
            {item.label}
          </SegmentedControl.Item>
        )}
      </For>
    </SegmentedControl.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> OPTIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'overview'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Overview'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'analytics'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Analytics'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'reports'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Reports'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlFollowHoverDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Section"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"overview"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> followHover</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">OPTIONS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`vertical-orientation`,children:`Vertical orientation`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`orientation="vertical"`}),` to stack options in a column while keeping radio-group arrow navigation and directional indicator updates.`]}),`
`,n(s,{preview:n(Ue,{}),title:`SegmentedControlVertical.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const POSITIONS = [
  { value: 'top', label: 'Top' },
  { value: 'middle', label: 'Middle' },
  { value: 'bottom', label: 'Bottom' },
] as const

const rootClass =
  'relative isolate inline-flex flex-col rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 min-w-28 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlVerticalDemo() {
  return (
    <SegmentedControl.Root
      aria-label="Alignment"
      orientation="vertical"
      defaultValue="top"
      class={rootClass}
    >
      <SegmentedControl.Indicator class={indicatorClass} />
      <For each={POSITIONS}>
        {(item) => (
          <SegmentedControl.Item value={item.value} class={itemClass}>
            {item.label}
          </SegmentedControl.Item>
        )}
      </For>
    </SegmentedControl.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> POSITIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'top'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Top'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'middle'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Middle'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'bottom'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Bottom'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex flex-col rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 min-w-28 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlVerticalDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Alignment"</span></span>
<span class="line"><span class="__shiki_29s5v0">      orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"top"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">POSITIONS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`disabled`,children:`Disabled`}),`
`,n(a.p,{children:`Disable the entire control or individual items. Disabled items cannot be focused or checked and are skipped by arrow keys.`}),`
`,n(s,{preview:n(Oe,{}),title:`SegmentedControlDisabled.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlDisabledDemo() {
  return (
    <div class="flex flex-col items-start gap-4">
      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Disabled control
        </span>
        <SegmentedControl.Root aria-label="Theme" defaultValue="system" disabled class={rootClass}>
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="light" class={itemClass}>
            Light
          </SegmentedControl.Item>
          <SegmentedControl.Item value="dark" class={itemClass}>
            Dark
          </SegmentedControl.Item>
          <SegmentedControl.Item value="system" class={itemClass}>
            System
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Disabled item
        </span>
        <SegmentedControl.Root aria-label="Billing period" defaultValue="monthly" class={rootClass}>
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="monthly" class={itemClass}>
            Monthly
          </SegmentedControl.Item>
          <SegmentedControl.Item value="yearly" class={itemClass}>
            Yearly
          </SegmentedControl.Item>
          <SegmentedControl.Item value="lifetime" disabled class={itemClass}>
            Lifetime
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>
    </div>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlDisabledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Disabled control</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Theme"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"system"</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"light"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Light</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"dark"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Dark</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"system"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            System</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Disabled item</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Billing period"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"monthly"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"monthly"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Monthly</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"yearly"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Yearly</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"lifetime"</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Lifetime</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`controlled-and-imperative-actions`,children:`Controlled and imperative actions`}),`
`,e(a.p,{children:[`Control the value with `,n(a.code,{children:`value`}),` and `,n(a.code,{children:`onValueChange`}),`, or call `,n(a.code,{children:`actionsRef`}),` methods (`,n(a.code,{children:`getValue`}),`, `,n(a.code,{children:`setValue`}),`, `,n(a.code,{children:`focus`}),`) from outside the control.`]}),`
`,n(s,{preview:n(we,{}),title:`SegmentedControlControlled.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import type { SegmentedControlRootActions } from '@subf/ui/segmented-control'
import { createSignal } from 'solid-js'

type Range = 'day' | 'week' | 'month'

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlControlledDemo() {
  const [value, setValue] = createSignal<Range | null>('week')
  const [lastReason, setLastReason] = createSignal<string>('initial')
  let actions: SegmentedControlRootActions<Range> | undefined

  return (
    <div class="flex flex-col items-start gap-3">
      <div class="flex flex-wrap items-center gap-3">
        <SegmentedControl.Root<Range>
          aria-label="Date range"
          value={value()}
          onValueChange={(next, details) => {
            setValue(next)
            setLastReason(details.reason)
          }}
          actionsRef={(api) => {
            actions = api
          }}
          class={rootClass}
        >
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="day" class={itemClass}>
            Day
          </SegmentedControl.Item>
          <SegmentedControl.Item value="week" class={itemClass}>
            Week
          </SegmentedControl.Item>
          <SegmentedControl.Item value="month" class={itemClass}>
            Month
          </SegmentedControl.Item>
        </SegmentedControl.Root>

        <button
          type="button"
          class="h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
          onClick={() => actions?.setValue('month')}
        >
          Show Month
        </button>
      </div>

      <p class="text-xs text-neutral-600 dark:text-neutral-400">
        Value: <span class="font-mono text-neutral-950 dark:text-white">{value() ?? 'null'}</span>{' '}
        (reason: <span class="font-mono">{lastReason()}</span>)
      </p>
    </div>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { SegmentedControlRootActions } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> Range</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'day'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'week'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'month'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Range</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'week'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">lastReason</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLastReason</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'initial'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> actions</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> SegmentedControlRootActions</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Range</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">|</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Range</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Date range"</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">details</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setValue</span><span class="__shiki_1zt9fc">(next)</span></span>
<span class="line"><span class="__shiki_27bdsv">            setLastReason</span><span class="__shiki_1zt9fc">(details.reason)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          actionsRef</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">api</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            actions </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> api</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"day"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Day</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"week"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Week</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"month"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Month</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actions?.</span><span class="__shiki_27bdsv">setValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'month'</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Show Month</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Value: &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> 'null'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        (reason: &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">lastReason</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`form-integration`,children:`Form integration`}),`
`,e(a.p,{children:[`Each item renders a hidden native radio input so the control participates in native form submission, `,n(a.code,{children:`required`}),` validation, and `,n(a.code,{children:`<form>`}),` reset.`]}),`
`,n(s,{preview:n(Re,{}),title:`SegmentedControlForm.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { createSignal, Show } from 'solid-js'

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlFormDemo() {
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget as HTMLFormElement)
    setSubmitted(
      \`theme=\${String(formData.get('theme'))}, density=\${String(formData.get('density'))}\`,
    )
  }

  return (
    <form class="flex flex-col items-start gap-4" onSubmit={handleSubmit}>
      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Theme</span>
        <SegmentedControl.Root
          aria-label="Theme"
          name="theme"
          defaultValue="light"
          required
          class={rootClass}
        >
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="light" class={itemClass}>
            Light
          </SegmentedControl.Item>
          <SegmentedControl.Item value="dark" class={itemClass}>
            Dark
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Density</span>
        <SegmentedControl.Root
          aria-label="Density"
          name="density"
          defaultValue="comfortable"
          class={rootClass}
        >
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="comfortable" class={itemClass}>
            Comfortable
          </SegmentedControl.Item>
          <SegmentedControl.Item value="compact" class={itemClass}>
            Compact
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="submit"
          class="h-8 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Save
        </button>
        <button
          type="reset"
          class="h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
          onClick={() => setSubmitted(null)}
        >
          Reset
        </button>
      </div>

      <Show when={submitted()}>
        <p class="text-xs text-neutral-600 dark:text-neutral-400">
          Submitted: <span class="font-mono text-neutral-950 dark:text-white">{submitted()}</span>
        </p>
      </Show>
    </form>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlFormDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">submitted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSubmitted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleSubmit</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> SubmitEvent</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> formData</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> FormData</span><span class="__shiki_1zt9fc">(event.currentTarget </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> HTMLFormElement</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setSubmitted</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_141hbl">      \`theme=\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">formData</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_141hbl">(</span><span class="__shiki_141hbl">'theme'</span><span class="__shiki_141hbl">))</span><span class="__shiki_141hbl">}, density=\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">formData</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_141hbl">(</span><span class="__shiki_141hbl">'density'</span><span class="__shiki_141hbl">))</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">form</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-4"</span><span class="__shiki_29s5v0"> onSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleSubmit</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Theme&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Theme"</span></span>
<span class="line"><span class="__shiki_29s5v0">          name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"theme"</span></span>
<span class="line"><span class="__shiki_29s5v0">          defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"light"</span></span>
<span class="line"><span class="__shiki_29s5v0">          required</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"light"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Light</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"dark"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Dark</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Density&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Density"</span></span>
<span class="line"><span class="__shiki_29s5v0">          name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"density"</span></span>
<span class="line"><span class="__shiki_29s5v0">          defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"comfortable"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"comfortable"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Comfortable</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"compact"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Compact</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Save</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"reset"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Reset</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Submitted: &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`indicator`,children:`Indicator`}),`
`,n($.Indicator,{})]})}function Ge(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(We,e)})):We(e)}function Ke(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var qe=e=>n(Ge,Object.assign({frontmatter:Ye,headings:Xe,routePath:`/components/segmented-control`,path:`components/segmented-control/index`},e)),Je={info:{title:`Segmented Control`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,section:`Components`},metadata:{title:`Segmented Control — @subf/ui`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,meta:[{property:`og:title`,content:`Segmented Control — @subf/ui`},{property:`og:description`,content:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`},{property:`og:url`,content:`https://ui.subf.dev/components/segmented-control`},{name:`twitter:title`,content:`Segmented Control — @subf/ui`},{name:`twitter:description`,content:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/segmented-control`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/segmented-control`},{rel:`alternate`,href:`/preview/feat-segmented-control/components/segmented-control.md`}]}},Ye={title:`Segmented Control`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,section:`Components`,package:`@subf/ui/segmented-control`},Xe=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Hover-following indicator`,slug:`hover-following-indicator`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:3,text:`Controlled and imperative actions`,slug:`controlled-and-imperative-actions`},{depth:3,text:`Form integration`,slug:`form-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Indicator`,slug:`indicator`}];export{qe as default,Ye as frontmatter,Xe as headings,Je as route};