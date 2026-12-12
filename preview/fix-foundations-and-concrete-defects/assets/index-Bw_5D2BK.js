import{c as e,o as t,s as n,t as r}from"./mdx-components-CnhmAPZ9.js";import{$ as i,D as a,M as o,Nt as s,Q as c,U as l,X as u,c as d,d as f,et as p,g as m,h,j as g,lt as _,q as v,rt as y,ut as b,w as x,z as S}from"./base-C12oLAEZ.js";import{t as C}from"./Form-UA5Fn1lq.js";import{t as w}from"./createTypes-DFbk7-cS.js";import{$t as T,Ar as E,Cr as D,Dr as O,Et as k,Gt as ee,Ir as A,Ot as j,Sn as M,Ut as N,Vt as te,Wt as ne,Xt as re,Zt as ie,_r as P,ai as ae,dr as F,en as oe,hr as I,ir as L,kr as se,mr as R,pr as z,ut as ce,zt as le}from"./DocsLayout-C8Jsz519.js";import{t as ue}from"./useFieldValidation-DEVpvaef.js";import{n as B,t as V}from"./FieldRoot-Cj3_U6YR.js";import{n as de}from"./FieldsetRootContext-B8TkqOBn.js";import{r as H}from"./ToolbarRootContext-BW6EV1dH.js";var[fe,U]=A(`SegmentedControlRoot`);function W(e){let t=N(!0),n=re(),r=T(),i=de(!0),a=H(!0),o=ce(),l=()=>!!(t.disabled()||i?.disabled()||e.disabled),d=()=>!!a?.disabled(),f=()=>l()||d(),m=()=>!!e.readOnly,h=()=>!!e.required,g=()=>e.loop??!0,v=()=>e.orientation??`horizontal`,x=()=>t.name()??e.name,S=()=>e.form,[C,w]=M({value:()=>e.value,defaultValue:()=>e.defaultValue??null,onChange:(t,n)=>e.onValueChange?.(t??null,n)}),O=()=>C()??null,k=null,ee=p(e=>{let t=O();k!==null&&k!==t&&delete e[k],t!==null&&(e[t]=!0),k=t},{}),A=e=>ee[e]===!0;ie({id:null});let P=se(()=>e.id,`segmented-control`),[L,z]=y(null),[B,V]=y(!1),U=oe({orientation:()=>`both`,direction:o,loop:g,manageFocus:()=>!0,defaultActiveIndex:e=>{let t=O();return t===null?-1:e.findIndex(e=>e.value()===t)},preserveActiveIndex:B}),W=e=>{let t=U.items().find(t=>s(t.value)===e);return t?s(t.element):void 0},G=(e,t)=>{let n=t?.reason??F.imperativeAction;if(n!==F.reset){if(s(f)||s(m))return!1;if(e!==null){let t=s(U.items).find(t=>s(t.value)===e);if(t&&s(t.itemDisabled))return!1}}let r=s(O);if(Object.is(r,e))return!1;let i=I(n,t?.event,t?.trigger);return w(e,i),!i.isCanceled},K=()=>{let e=s(U.items).filter(e=>!s(e.itemDisabled)&&!s(l));if(e.length===0)return;let t=s(O),n=(t===null?void 0:e.find(e=>s(e.value)===t))??e[0];n&&s(n.element)?.focus()};c(()=>e.actionsRef,e=>{e?.({getValue:()=>ae(O),setValue:(e,t)=>G(e,{reason:t?.reason??F.imperativeAction,event:t?.event}),focus:K})}),ne({field:t,enabled:()=>!f(),id:P,name:()=>e.name,value:O,getControlElement:()=>t.validation.getInputControl(),getValue:()=>{let e=s(O),n=r.getElement();if(!n)return e;for(let r of t.validation.registeredInputs.keys())if(r.checked&&ue(r,n))return e;return null}}),le({field:t,value:O,name:x,isFilled:e=>e!==null,isDirty:(e,t)=>!Object.is(e,t)}),j(()=>{let e=L(),t=S();return e&&t?e.ownerDocument.getElementById(t)??e:e},t=>{if(s(()=>e.value!==void 0))return;let n=s(()=>e.defaultValue??null),r=s(O);if(Object.is(r,n))return;let i=I(F.reset,t);w(n,i),i.isCanceled&&t.preventDefault()},S);let pe=e=>{V(!0);let t=s(U.items).indexOf(e);t>=0&&U.setActiveIndex(t)},me=e=>{if(!(e.defaultPrevented||s(f)||a)&&!(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)&&e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)){let t=s(L)?.ownerDocument??document,n=t.activeElement;U.handleKeyDown(e);let r=t.activeElement;if(r&&r!==n&&!s(m)){let t=s(U.items).find(e=>s(e.element)===r);t&&G(s(t.value),{reason:F.listNavigation,event:e,trigger:r})}}},q=e=>{e.currentTarget.contains(e.relatedTarget)||(V(!1),t.setTouched(!0),t.setFocused(!1),s(t.validationMode)===`onBlur`&&t.validation.commit(s(O)))},J=E(t.state,{get value(){return O()},get disabled(){return f()},get readOnly(){return m()},get required(){return h()},get orientation(){return v()}}),he={rootElement:L,value:O,disabled:f,rootDisabled:l,toolbarDisabled:d,readOnly:m,required:h,orientation:v,loop:g,name:x,groupName:P,form:S,items:U.items,isChecked:A,selectValue:G,registerItem:U.registerItem,getItemTabIndex:U.getItemTabIndex,setActiveItem:pe,getItemElement:W,validation:t.validation},{ariaInvalid:ge,ariaDescribedBy:_e}=te({validation:t.validation,disabled:f,stateInvalid:()=>J.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),ve=t=>{R(t,e.onKeyDown,me)},ye=t=>{R(t,e.onBlur,q)},Y=b(e,`ref`,`id`,`value`,`defaultValue`,`onValueChange`,`disabled`,`readOnly`,`required`,`name`,`form`,`loop`,`orientation`,`actionsRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onKeyDown`,`onBlur`);return u(fe,{value:he,get children(){return u(D,_({defaultTag:`div`,state:J,get id(){return e.id},role:`radiogroup`,get"aria-orientation"(){return v()},get"aria-required"(){return h()?`true`:void 0},get"aria-disabled"(){return f()?`true`:void 0},get"aria-readonly"(){return m()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??i?.legendId()},get"aria-describedby"(){return _e()},get"aria-invalid"(){return ge()},get"data-orientation"(){return v()},get"data-disabled"(){return f()},get"data-readonly"(){return m()},get"data-required"(){return h()},get"data-valid"(){return J.valid===!0},get"data-invalid"(){return J.valid===!1},get"data-touched"(){return J.touched},get"data-dirty"(){return J.dirty},get"data-filled"(){return J.filled},get"data-focused"(){return J.focused}},Y,{ref:[e.ref,e=>z(e)],onKeyDown:ve,onBlur:ye}))}})}var G=e=>{e.preventDefault()};function K(e){let t=U(),n=H(!0),r=()=>!!e.disabled,o=()=>!!(r()||t.disabled()),l=()=>t.readOnly(),d=()=>t.required(),f=()=>t.orientation(),p=()=>e.nativeButton??!0,m=()=>t.isChecked(e.value),[h,g]=y(null),[v,x]=y(null),S=ee(o,h),C={element:()=>h()??void 0,disabled:()=>r()||t.rootDisabled(),value:()=>e.value,itemDisabled:r};c(h,e=>{if(e)return t.registerItem(C)});let w={element:()=>h()??void 0,disabled:()=>r()||t.rootDisabled()};c(h,e=>{if(e&&n)return n.registerItem(w)}),c(v,e=>{if(!e)return;let n=t.validation.registerInput(e,{getControlElement:()=>h(),value:void 0});return()=>{n?.()}}),c(()=>[v(),m()],([e,t])=>{e&&e.checked!==t&&(e.checked=t)});let T=i(()=>{if(typeof e.tabindex==`number`||typeof e.tabindex==`string`)return e.tabindex;if(!r())return t.rootDisabled()?-1:n?n.getItemTabIndex(w):m()?0:t.getItemTabIndex(C)}),E=P({disabled:o,focusableWhenDisabled:()=>!(!n||!t.toolbarDisabled()||r()||t.rootDisabled()),nativeButton:p,tabIndex:T,type:()=>`button`}),A=n=>{s(o)||s(l)||t.selectValue(s(()=>e.value),{reason:F.itemPress,event:n,trigger:s(h)??void 0})},j=e=>{s(o)?e.preventDefault():A(e)},M=e=>{(s(r)||s(t.rootDisabled))&&e.preventDefault()},N=()=>{t.setActiveItem(C),S(!0)},te=e=>{e.altKey||e.ctrlKey||e.metaKey||(n&&e.key===`Enter`?(e.preventDefault(),s(o)||A(e)):e.key===`Enter`?(e.preventDefault(),e.repeat||(s(v)?.form??s(h)?.closest(`form`)??null)?.requestSubmit?.()):e.key===` `&&!s(p)?e.preventDefault():E.handleKeyDown(e))},ne=e=>{e.key===` `&&!s(p)?s(o)||A(e):E.handleKeyUp(e)},re={get checked(){return m()},get disabled(){return o()},get readOnly(){return l()},get required(){return d()},get orientation(){return f()}},ie=t=>{s(o)?(t.preventDefault(),z(t).preventBaseUIHandler()):R(t,e.onClick,j)},ae=n=>{s(r)||s(t.rootDisabled)?(M(n),z(n).preventBaseUIHandler()):e.onMouseDown&&O(z(n),e.onMouseDown)},oe=t=>{R(t,e.onFocus,N)},I=t=>{R(t,e.onKeyDown,te)},L=t=>{R(t,e.onKeyUp,ne)},se=()=>t.name()??(t.required()?t.groupName():void 0),ce=b(e,`value`,`disabled`,`nativeButton`,`inputRef`,`tabindex`,`ref`,`onClick`,`onMouseDown`,`onFocus`,`onKeyDown`,`onKeyUp`);return[u(D,_({defaultTag:`button`,state:re,get type(){return p()?`button`:void 0},role:`radio`,get"aria-checked"(){return m()?`true`:`false`},get disabled(){return p()&&r()?!0:void 0},get"aria-disabled"(){return o()?`true`:void 0},get tabindex(){return T()},get"data-checked"(){return m()},get"data-unchecked"(){return!m()},get"data-disabled"(){return o()},get"data-readonly"(){return l()},get"data-required"(){return d()},get"data-orientation"(){return f()}},ce,{ref:[e.ref,e=>g(e)],onClick:ie,onMouseDown:ae,onFocus:oe,onKeyDown:I,onKeyUp:L})),u(k,{ref:[e.inputRef,e=>x(e)],type:`radio`,get name(){return se()},get form(){return t.form()},get value(){return e.value},get checked(){return m()},get disabled(){return o()},get required(){return a(()=>!!d())()?!t.toolbarDisabled():d()},tabindex:-1,"aria-hidden":`true`,onInvalid:G,onChange:()=>{}})]}var pe=`--segmented-control-indicator-left`,me=`--segmented-control-indicator-right`,q=`--segmented-control-indicator-top`,J=`--segmented-control-indicator-bottom`,he=`--segmented-control-indicator-width`,ge=`--segmented-control-indicator-height`;function _e(e,t){return e===t?!0:!e||!t?!1:e.left===t.left&&e.right===t.right&&e.top===t.top&&e.bottom===t.bottom&&e.width===t.width&&e.height===t.height}function ve(e,t){let n=e.ownerDocument.defaultView??window,r=n.getComputedStyle(e),i=Number.parseFloat(r.width)||0,a=Number.parseFloat(r.height)||0;(Math.round(i)!==e.offsetWidth||Math.round(a)!==e.offsetHeight)&&(i=e.offsetWidth,a=e.offsetHeight);let o=e.getBoundingClientRect(),s=t.getBoundingClientRect();i===0&&o.width>0&&(i=o.width),a===0&&o.height>0&&(a=o.height);let c=n.getComputedStyle(t),l=Number.parseFloat(c.width)||0,u=Number.parseFloat(c.height)||0;(Math.round(l)!==t.offsetWidth||Math.round(u)!==t.offsetHeight)&&(l=t.offsetWidth,u=t.offsetHeight);let d=l>0&&s.width>0?s.width/l:1,f=u>0&&s.height>0?s.height/u:1,p=(o.left-s.left)/d+t.scrollLeft-t.clientLeft,m=(o.top-s.top)/f+t.scrollTop-t.clientTop,h=t.scrollWidth||s.width,g=t.scrollHeight||s.height;return{left:p,right:Math.max(0,h-p-i),top:m,bottom:Math.max(0,g-m-a),width:i,height:a}}function ye(e,t,n){if(!e||!t)return`none`;let[r,i]=n===`vertical`?[e.top,t.top]:[e.left,t.left];return i===r?`none`:n===`vertical`?i>r?`down`:`up`:i>r?`right`:`left`}function Y(e){let t=U(),[n,r]=y(null,{equals:_e}),[i,a]=y(`none`),[o,l]=y(null),f=s(t.value),p,m=()=>{let n=s(t.rootElement);if(!n){r(null);return}if(typeof n.checkVisibility==`function`&&n.checkVisibility()===!1)return;let i=s(()=>e.followHover?o():null),a=s(t.value),c=a===null?void 0:s(()=>t.getItemElement(a)),l=i&&n.contains(i)?i:c;r(l?ve(l,n):null)};c(()=>({value:t.value(),orientation:t.orientation(),items:t.items(),rootEl:t.rootElement(),hovered:e.followHover?o():null}),({value:e,orientation:n})=>{let r=(e===null?void 0:s(()=>t.getItemElement(e)))?.getBoundingClientRect();if(e!==f){let i=f,o=(i===null?void 0:s(()=>t.getItemElement(i)))?.getBoundingClientRect()??p;a(ye(o,r,n)),f=e}r?p={left:r.left,top:r.top}:e===null&&(p=void 0),s(m)}),c(()=>[t.rootElement(),t.items()],([e])=>{if(!e)return;let t=typeof ResizeObserver<`u`?new ResizeObserver(()=>s(m)):null;if(t){t.observe(e);for(let n of e.querySelectorAll(`[role="radio"]`))t.observe(n)}let n=typeof MutationObserver<`u`?new MutationObserver(()=>s(m)):null,r=e.ownerDocument?.documentElement;return n&&r&&n.observe(r,{attributeFilter:[`dir`],subtree:!0}),()=>{t?.disconnect(),n?.disconnect()}});let h=()=>{l(null)};c(()=>[t.rootElement(),!!e.followHover],([e,t])=>{if(!e||!t){l(null);return}let n=L(e,`pointerover`,t=>{if(t.pointerType===`touch`)return;let n=(t.target instanceof Element?t.target:null)?.closest(`[role="radio"]`);n&&e.contains(n)&&!n.matches(`[disabled], [aria-disabled="true"]`)&&l(n)}),r=L(e,`pointerleave`,h);return()=>{n(),r()}});let g=()=>n()!==null,v=()=>{let e=n();if(e)return{[pe]:`${e.left}px`,[me]:`${e.right}px`,[q]:`${e.top}px`,[J]:`${e.bottom}px`,[he]:`${e.width}px`,[ge]:`${e.height}px`}},x={get value(){return t.value()},get orientation(){return t.orientation()},get direction(){return i()},get visible(){return g()}},S=b(e,`followHover`,`ref`);return u(D,_({defaultTag:`span`,state:x,role:`presentation`,get"data-orientation"(){return t.orientation()},get"data-activation-direction"(){return i()},get"data-visible"(){return g()}},S,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?d(n,t):e.ref=t},get baseStyle(){return v()}}))}var be=[{value:`list`,label:`List`},{value:`grid`,label:`Grid`},{value:`board`,label:`Board`}],xe=`relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900`,Se=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,Ce=`relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function we(){return u(W,{"aria-label":`View`,defaultValue:`list`,class:xe,get children(){return[u(Y,{class:Se}),u(l,{each:be,children:e=>u(K,{get value(){return e.value},class:Ce,get children(){return e.label}})})]}})}var Te=S(`<div class="flex flex-col items-start gap-3"><div class="flex flex-wrap items-center gap-3"><!$><!/><button type=button class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Show Month</button></div><p class="text-xs text-neutral-600 dark:text-neutral-400">Value: <span class="font-mono text-neutral-950 dark:text-white"></span> (reason: <span class=font-mono></span>)`),Ee=`relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900`,De=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,X=`relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Oe(){let[e,t]=y(`week`),[n,r]=y(`initial`),i;var a=h(Te),s=a.firstChild,c=s.firstChild,[l,d]=m(c.nextSibling),f=l.nextSibling,p=s.nextSibling.firstChild.nextSibling,_=p.nextSibling.nextSibling;return x(s,u(W,{"aria-label":`Date range`,get value(){return e()},onValueChange:(e,n)=>{t(e),r(n.reason)},actionsRef:e=>{i=e},class:Ee,get children(){return[u(Y,{class:De}),u(K,{value:`day`,class:X,children:`Day`}),u(K,{value:`week`,class:X,children:`Week`}),u(K,{value:`month`,class:X,children:`Month`})]}}),l,d),f._$$click=()=>i?.setValue(`month`),x(p,o(()=>e()??`null`)),x(_,o(()=>n())),g(),a}f([`click`]);var ke=S(`<div class="flex flex-col items-start gap-4"><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">Disabled control</span><!$><!/></div><div class="flex flex-col gap-1.5"><span class="text-xs font-medium text-neutral-500 dark:text-neutral-400">Disabled item</span><!$><!/>`),Ae=`relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-white dark:bg-neutral-900`,je=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,Z=`relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Me(){var e=h(ke),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=m(n.nextSibling),a=t.nextSibling,o=a.firstChild.nextSibling,[s,c]=m(o.nextSibling);return x(t,u(W,{"aria-label":`Theme`,defaultValue:`system`,disabled:!0,class:Ae,get children(){return[u(Y,{class:je}),u(K,{value:`light`,class:Z,children:`Light`}),u(K,{value:`dark`,class:Z,children:`Dark`}),u(K,{value:`system`,class:Z,children:`System`})]}}),r,i),x(a,u(W,{"aria-label":`Billing period`,defaultValue:`monthly`,class:Ae,get children(){return[u(Y,{class:je}),u(K,{value:`monthly`,class:Z,children:`Monthly`}),u(K,{value:`yearly`,class:Z,children:`Yearly`}),u(K,{value:`lifetime`,disabled:!0,class:Z,children:`Lifetime`})]}}),s,c),e}var Ne=[{value:`overview`,label:`Overview`},{value:`analytics`,label:`Analytics`},{value:`reports`,label:`Reports`}],Pe=`relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900`,Fe=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,Ie=`relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Le(){return u(W,{"aria-label":`Section`,defaultValue:`overview`,class:Pe,get children(){return[u(Y,{followHover:!0,class:Fe}),u(l,{each:Ne,children:e=>u(K,{get value(){return e.value},class:Ie,get children(){return e.label}})})]}})}var Re=S(`<div class="flex items-center gap-2"><button type=submit class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white">Save</button><button type=reset class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Reset`),ze=S(`<p class="min-h-4 text-xs leading-4 text-neutral-600 dark:text-neutral-400"aria-live=polite>`),Be=S(`<span class="font-mono text-neutral-950 dark:text-white">`),Ve=`relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900`,He=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,Q=`relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Ue(){let[e,t]=y(null);return u(C,{class:`flex w-full max-w-sm flex-col items-start gap-4`,onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(`theme=${String(n.get(`theme`))}, density=${String(n.get(`density`))}`)},onReset:()=>t(null),get children(){return[u(V,{name:`theme`,class:`flex flex-col items-start gap-1.5`,get children(){return[u(B,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Theme`}),u(W,{defaultValue:`light`,required:!0,class:Ve,get children(){return[u(Y,{class:He}),u(K,{value:`light`,class:Q,children:`Light`}),u(K,{value:`dark`,class:Q,children:`Dark`})]}})]}}),u(V,{name:`density`,class:`flex flex-col items-start gap-1.5`,get children(){return[u(B,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Density`}),u(W,{defaultValue:`comfortable`,class:Ve,get children(){return[u(Y,{class:He}),u(K,{value:`comfortable`,class:Q,children:`Comfortable`}),u(K,{value:`compact`,class:Q,children:`Compact`})]}})]}}),h(Re),(()=>{var t=h(ze);return x(t,u(v,{get when(){return e()},fallback:`Not submitted yet.`,children:e=>[`Submitted: `,(()=>{var t=h(Be);return x(t,o(()=>e())),t})()]})),t})()]}})}var We=[{value:`top`,label:`Top`},{value:`middle`,label:`Middle`},{value:`bottom`,label:`Bottom`}],Ge=`relative isolate inline-flex flex-col border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900`,Ke=`pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950`,qe=`relative z-1 flex h-8 min-w-28 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white`;function Je(){return u(W,{"aria-label":`Alignment`,orientation:`vertical`,defaultValue:`top`,class:Ge,get children(){return[u(Y,{class:Ke}),u(l,{each:We,children:e=>u(K,{get value(){return e.value},class:qe,get children(){return e.label}})})]}})}var $=w(`# Segmented Control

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
`,[`Root`,`Item`,`Indicator`]);function Ye(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ze(`Demo`,!0),o||Ze(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Segmented Control is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(we,{}),title:`SegmentedControl.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const VIEWS = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'board', label: 'Board' },
] as const

const rootClass =
  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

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
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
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
`,n(s,{preview:n(Le,{}),title:`SegmentedControlFollowHover.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const OPTIONS = [
  { value: 'overview', label: 'Overview' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'reports', label: 'Reports' },
] as const

const rootClass =
  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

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
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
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
`,n(s,{preview:n(Je,{}),title:`SegmentedControlVertical.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import { For } from 'solid-js'

const POSITIONS = [
  { value: 'top', label: 'Top' },
  { value: 'middle', label: 'Middle' },
  { value: 'bottom', label: 'Bottom' },
] as const

const rootClass =
  'relative isolate inline-flex flex-col border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 min-w-28 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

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
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex flex-col border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 min-w-28 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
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
`,n(s,{preview:n(Me,{}),title:`SegmentedControlDisabled.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'

const rootClass =
  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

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
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 data-[disabled]:opacity-50 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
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
`,n(s,{preview:n(Oe,{}),title:`SegmentedControlControlled.tsx`,code:`import { SegmentedControl } from '@subf/ui/segmented-control'
import type { SegmentedControlRootActions } from '@subf/ui/segmented-control'
import { createSignal } from 'solid-js'

type Range = 'day' | 'week' | 'month'

const rootClass =
  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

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
          class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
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
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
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
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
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
`,n(s,{preview:n(Ue,{}),title:`SegmentedControlForm.tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { SegmentedControl } from '@subf/ui/segmented-control'
import { createSignal, Show } from 'solid-js'

const rootClass =
  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlFormDemo() {
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  return (
    <Form
      class="flex w-full max-w-sm flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        setSubmitted(
          \`theme=\${String(formData.get('theme'))}, density=\${String(formData.get('density'))}\`,
        )
      }}
      onReset={() => setSubmitted(null)}
    >
      <Field.Root name="theme" class="flex flex-col items-start gap-1.5">
        <Field.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
          Theme
        </Field.Label>
        <SegmentedControl.Root defaultValue="light" required class={rootClass}>
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="light" class={itemClass}>
            Light
          </SegmentedControl.Item>
          <SegmentedControl.Item value="dark" class={itemClass}>
            Dark
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </Field.Root>

      <Field.Root name="density" class="flex flex-col items-start gap-1.5">
        <Field.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
          Density
        </Field.Label>
        <SegmentedControl.Root defaultValue="comfortable" class={rootClass}>
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="comfortable" class={itemClass}>
            Comfortable
          </SegmentedControl.Item>
          <SegmentedControl.Item value="compact" class={itemClass}>
            Compact
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </Field.Root>

      <div class="flex items-center gap-2">
        <button
          type="submit"
          class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
        >
          Save
        </button>
        <button
          type="reset"
          class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
        >
          Reset
        </button>
      </div>

      <p
        class="min-h-4 text-xs leading-4 text-neutral-600 dark:text-neutral-400"
        aria-live="polite"
      >
        <Show when={submitted()} fallback="Not submitted yet.">
          {(value) => (
            <>
              Submitted: <span class="font-mono text-neutral-950 dark:text-white">{value()}</span>
            </>
          )}
        </Show>
      </p>
    </Form>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SegmentedControl } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/segmented-control'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> rootClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative isolate inline-flex items-center border border-neutral-950 bg-neutral-100 p-0.5 dark:border-white dark:bg-neutral-900'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> indicatorClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pointer-events-none absolute -z-1 border border-neutral-950 bg-white top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:border-white dark:bg-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative z-1 flex h-8 items-center justify-center bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SegmentedControlFormDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">submitted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSubmitted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-sm flex-col items-start gap-4"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> formData</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> FormData</span><span class="__shiki_1zt9fc">(event.currentTarget)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSubmitted</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_141hbl">          \`theme=\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">formData</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_141hbl">(</span><span class="__shiki_141hbl">'theme'</span><span class="__shiki_141hbl">))</span><span class="__shiki_141hbl">}, density=\${</span><span class="__shiki_27bdsv">String</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">formData</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_141hbl">(</span><span class="__shiki_141hbl">'density'</span><span class="__shiki_141hbl">))</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onReset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"theme"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Theme</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"light"</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"light"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Light</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"dark"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Dark</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"density"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Density</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"comfortable"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">rootClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">indicatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"comfortable"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Comfortable</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"compact"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Compact</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">SegmentedControl.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Save</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"reset"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Reset</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-h-4 text-xs leading-4 text-neutral-600 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-live</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"polite"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Not submitted yet."</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Submitted: &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`indicator`,children:`Indicator`}),`
`,n($.Indicator,{})]})}function Xe(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Ye,e)})):Ye(e)}function Ze(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Qe=e=>n(Xe,Object.assign({frontmatter:et,headings:tt,routePath:`/components/segmented-control`,path:`components/segmented-control/index`},e)),$e={info:{title:`Segmented Control`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,section:`Components`},metadata:{title:`Segmented Control — @subf/ui`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,meta:[{property:`og:title`,content:`Segmented Control — @subf/ui`},{property:`og:description`,content:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`},{property:`og:url`,content:`https://ui.subf.dev/components/segmented-control`},{name:`twitter:title`,content:`Segmented Control — @subf/ui`},{name:`twitter:description`,content:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/segmented-control`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/segmented-control`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/segmented-control.md`}]}},et={title:`Segmented Control`,description:`Pick one of a few options from a row or column of buttons, with an indicator that slides to the choice.`,section:`Components`,package:`@subf/ui/segmented-control`},tt=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Hover-following indicator`,slug:`hover-following-indicator`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:3,text:`Controlled and imperative actions`,slug:`controlled-and-imperative-actions`},{depth:3,text:`Form integration`,slug:`form-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Indicator`,slug:`indicator`}];export{Qe as default,et as frontmatter,tt as headings,$e as route};