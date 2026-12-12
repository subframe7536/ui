import{c as e,o as t,s as n,t as r}from"./mdx-components-h6bad-y3.js";import{$ as i,D as a,I as o,L as s,M as c,Nt as l,O as u,Q as d,U as f,X as p,a as m,c as h,d as g,ft as _,g as v,h as y,it as b,j as x,lt as S,m as C,pt as w,q as T,rt as E,ut as D,w as O,z as k}from"./base-C12oLAEZ.js";import{t as A}from"./Button-C4OA9Df6.js";import{t as j}from"./createTypes-vkIhx68h.js";import{$ as M,Cr as N,Dr as P,Er as F,Fn as I,In as ee,Ir as L,Jn as R,Kn as z,Mn as te,Mr as ne,N as re,Nn as ie,Pn as ae,Q as oe,Xn as se,Z as ce,_r as le,et as ue,fr as B,jn as de,kr as fe,qn as V,rr as pe}from"./DocsLayout-07muur_N.js";function me(){let e=0;return()=>(e+=1,`toast-${e}-${Math.random().toString(36).slice(2,8)}`)}function he(){let e=new Set,t=me();function n(t){e.forEach(e=>e(t))}return{" subscribe":function(t){return e.add(t),()=>{e.delete(t)}},add(e){let r=e.id||t();return n({action:`add`,options:{...e,id:r,transitionStatus:`starting`}}),r},close(e){n({action:`close`,options:{id:e}})},update(e,t){n({action:`update`,options:{id:e,updates:t}})},promise(e,t){let r=e;return n({action:`promise`,options:{...t,promise:e,setPromise(e){r=e}}}),r}}}function ge(e){let t=new Map,n=`running`;function r(){t.size===0&&n===`paused`&&(n=`running`)}function i(e){t.delete(e),r()}function a(e,t,n,r,a){let o=n>0?n:t,s=a??re();return s.start(o,()=>{i(e),r()}),{status:`running`,timeout:s,start:Date.now(),delay:t,remaining:o,callback:r}}function o(e){if(e.status!==`running`)return e;let t=e.timeout.isStarted()?Date.now()-e.start:0;return e.timeout.clear(),{status:`paused`,delay:e.delay,remaining:Math.max(e.remaining-t,0),callback:e.callback}}function s(){for(let[e,n]of t.entries())n.status===`running`&&t.set(e,o(n))}function c(){for(let[e,n]of t.entries()){let r=n.status===`running`?n.timeout:void 0;t.set(e,a(e,n.delay,n.remaining,n.callback,r))}}function l(){n===`running`&&(n=`paused`,s())}function u(){n===`paused`&&(n=`running`,c())}function d(){for(let e of t.values())e.status===`running`&&e.timeout.clear();t.clear(),n===`paused`&&(n=`running`)}function f(e){let n=t.get(e);n?.status===`running`&&n.timeout.clear(),t.delete(e),r()}function p(r,i,o){let s=t.get(r);s?.status===`running`&&s.timeout.clear(),n!==`disposed`&&!e.isExpandedOrOutOfFocusNow()?t.set(r,a(r,i,i,o)):t.set(r,{status:`paused`,delay:i,remaining:i,callback:o})}function m(){n=`disposed`,s(),d()}return{hasTimer:e=>t.has(e),scheduleTimer:p,pauseTimers:l,resumeTimers:u,clearTimer:f,clearTimers:d,dispose:m}}function _e(e){if(!e||typeof e.matches!=`function`)return!1;try{return e.matches(`:focus-visible`)}catch{return!0}}function ve(e,t){if(typeof e==`string`)return{description:e};if(typeof e==`function`){let n=e(t);return typeof n==`string`?{description:n}:n}return e}function ye(e){let t=new Map,n=0,r=0;return e.forEach((e,i)=>{let a=e.transitionStatus===`ending`;t.set(e.id,{value:e,domIndex:i,visibleIndex:a?-1:n,offsetY:r}),r+=e.height||0,a||(n+=1)}),t}function be(e,t){let n=0;for(let r of e){if(r.transitionStatus===`ending`)continue;let e=n>=t;n+=1,r.limited!==e&&(r.limited=e)}}function xe(e,t){let n=me(),[r,a]=b({toasts:[]}),o=()=>r.toasts,[s,c]=E(!1),[u,f]=E(!1),[p,m]=E(null),[h,g]=E(null),_=!1,v=!1,y=!0,x=!0;w(()=>{typeof document<`u`&&(x=document.visibilityState!==`hidden`)});function S(e){_=e,c(e)}function C(e){v=e,f(e)}function T(e){y=e}function D(e){x=e}function O(){return _||v||!y||!x}let k=new Map,A=new Map,j=!1,M=new Map,N,P=!1,F=new Map,I=i(()=>ye(r.toasts)),ee=i(()=>r.toasts.length===0),L=i(()=>s()||u()),R=new Set,{hasTimer:te,scheduleTimer:ne,pauseTimers:re,resumeTimers:ie,clearTimer:ae,clearTimers:oe,dispose:se}=ge({isExpandedOrOutOfFocusNow:O});function ce(e,t){t?k.set(e,t):k.delete(e)}function le(e){return k.get(e)??null}function ue(e){return I().get(e)?.domIndex??-1}function B(e){return I().get(e)?.visibleIndex??-1}function de(e){return I().get(e)?.offsetY??0}d(t,e=>{l(()=>{r.toasts.length>0&&a(t=>{be(t.toasts,e)})})},{defer:!0});function fe(e,t=!1){e.size!==0&&l(()=>{let n=[];for(let i of r.toasts)if(e.has(i.id)){!t&&i.onRemove&&n.push(i.onRemove),k.delete(i.id),R.delete(i.id),A.delete(i.id),M.delete(i.id);let e=F.get(i.id);e&&(e(),F.delete(i.id))}for(let e of n)e();let i=0;a(t=>{for(let n=t.toasts.length-1;n>=0;--n)e.has(t.toasts[n].id)&&t.toasts.splice(n,1);i=t.toasts.length}),i===0&&(S(!1),C(!1))})}function pe(e,t=!1){l(()=>{let n=r.toasts.findIndex(t=>t.id===e);if(n===-1)return;let i=r.toasts[n]?.onRemove;t||i?.(),k.delete(e),R.delete(e),A.delete(e),M.delete(e);let o=F.get(e);o&&(o(),F.delete(e));let s=0;a(t=>{let n=t.toasts.findIndex(t=>t.id===e);n!==-1&&t.toasts.splice(n,1),s=t.toasts.length}),s===0&&(S(!1),C(!1))})}function he(){if(j=!1,A.size===0)return;let e=Array.from(A.entries());A.clear();let t=[];for(let[,n]of e){let e=n.style.height;e!==`auto`&&(t.push([n,e]),n.style.height=`auto`)}let n=new Map;for(let[t,r]of e)n.set(t,r.offsetHeight);for(let[e,n]of t)e.style.height=n;l(()=>{let e=!1;for(let t of r.toasts){let r=n.get(t.id);if(r!==void 0&&t.transitionStatus!==`ending`&&(t.height!==r||t.transitionStatus===`starting`)){e=!0;break}}e&&a(e=>{for(let t of e.toasts){let e=n.get(t.id);e!==void 0&&t.transitionStatus!==`ending`&&(t.height=e,t.transitionStatus=void 0)}})})}function xe(e,t){A.set(e,t)}function Se(e,t){A.set(e,t),j||(j=!0,queueMicrotask(he))}function H(){if(N=void 0,P=!1,M.size===0)return;let e=Array.from(M.entries());M.clear();let t=new Set;for(let[n,r]of e){let e=typeof r.getAnimations==`function`?r.getAnimations().filter(e=>{let t=e.effect?.getComputedTiming();return!t||Number.isFinite(t.duration)}):[];if(e.length===0)t.add(n);else{let t=!1,r=()=>{t=!0};F.get(n)?.(),F.set(n,r),Promise.allSettled(e.map(e=>e.finished)).then(()=>{F.get(n)===r&&F.delete(n),t||pe(n)})}}t.size>0&&fe(t)}function U(e,t){return M.set(e,t),typeof requestAnimationFrame==`function`?N===void 0&&(N=requestAnimationFrame(H)):P||(P=!0,queueMicrotask(H)),()=>{M.delete(e);let t=F.get(e);t&&(t(),F.delete(e)),M.size===0&&N!==void 0&&typeof cancelAnimationFrame==`function`&&(cancelAnimationFrame(N),N=void 0)}}function Ce(t,n,i=!1,o=!1){l(()=>{let s=r.toasts.find(e=>e.id===t);if(!s||s.transitionStatus===`ending`)return;let c=s.timeout??l(e),u=s.type===`loading`,d=c,f=s.type,p=s.transitionStatus;a(r=>{let i=r.toasts.find(e=>e.id===t);i&&i.transitionStatus!==`ending`&&(Object.assign(i,n),o&&(i.updateKey+=1),d=i.timeout??l(e),f=i.type,p=i.transitionStatus)});let m=Object.hasOwn(n,`timeout`),h=p!==`ending`&&f!==`loading`&&d>0,g=te(t);!h&&g?ae(t):h&&(!g||c!==d||m||u||i)&&(ae(t),ne(t,d,()=>G(t)),O()&&re())})}function we(i){return l(()=>{let o=i.id||n();if(i.id){let e=r.toasts.find(e=>e.id===i.id);if(e){if(e.transitionStatus===`ending`)pe(i.id,!0);else{let{id:e,transitionStatus:t,...n}=i;return Ce(i.id,n,!0,!0),i.id}}}let s={...i,id:o,updateKey:0,transitionStatus:`starting`};a(e=>{e.toasts.unshift(s),be(e.toasts,l(t))});let c=s.timeout??l(e);return s.type!==`loading`&&c>0&&ne(o,c,()=>G(o)),O()&&re(),o})}function Te(e,t){l(()=>{let n=r.toasts.find(t=>t.id===e);n&&n.transitionStatus!==`ending`&&Ce(e,typeof t==`function`?t({...n}):t,!1,!0)})}function Ee(){return l(()=>{let e=h(),t=p(),n=e?.ownerDocument??t?.ownerDocument??document;e===n.body?V(n)?.blur():e?.focus({preventScroll:!0});let r=V(n),i=!t||!r||!z(t,r);return i&&g(null),i})}function W(e){l(()=>{let t=p(),n=t?.ownerDocument??document,i=V(n);if(!t||!i||!z(t,i)||!_e(i))return;if(e===void 0){Ee();return}let a=r.toasts.findIndex(t=>t.id===e),o=(e,t)=>{for(let n=e;n>=0&&n<r.toasts.length;n+=t){let e=r.toasts[n],t=e?le(e.id):null;if(e&&e.transitionStatus!==`ending`&&t&&!t.inert)return t}return null},s=o(a+1,1)??o(a-1,-1);s?s.focus():Ee()})}function G(e){l(()=>{let n=e===void 0,i;if(n)i=r.toasts.map(e=>{let t=e.transitionStatus===`ending`||R.has(e.id);return R.add(e.id),{onClose:e.onClose,wasEnding:t}}),oe();else{let t=r.toasts.find(t=>t.id===e);if(!t)return;let n=t.transitionStatus===`ending`||R.has(e);R.add(e),i=[{onClose:t.onClose,wasEnding:n}],ae(e)}let o=!1;a(r=>{for(let t of r.toasts)(n||t.id===e)&&(t.transitionStatus=`ending`,t.height=0);be(r.toasts,l(t)),o=r.toasts.some(e=>e.transitionStatus!==`ending`)}),o||(S(!1),C(!1)),i.forEach(e=>{e.wasEnding||e.onClose?.()}),W(e)})}function De(e,t){let n=we({...ve(t.loading),type:`loading`}),r=e.then(e=>{let r=ve(t.success,e);return Te(n,{...r,type:`success`,timeout:r.timeout}),e}).catch(e=>{let r=ve(t.error,e);throw Te(n,{...r,type:`error`,timeout:r.timeout}),e});return Object.hasOwn(t,`setPromise`)&&t.setPromise(r),r}function Oe(e){if(e.pointerType!==`touch`)return;let t=l(p),n=e.composedPath()[0]??e.target;t&&n&&z(t,n)||(ie(),S(!1),C(!1))}return{toasts:o,isEmpty:ee,hovering:s,setHovering:S,focused:u,setFocused:C,setIsWindowFocused:T,setIsDocumentVisible:D,expanded:L,isExpandedOrOutOfFocusNow:O,viewport:p,setViewport:m,prevFocusElement:h,setPrevFocusElement:g,setToastElement:ce,getToastElement:le,getToastIndex:ue,getToastVisibleIndex:B,getToastOffsetY:de,addToast:we,updateToast:Te,updateToastInternal:Ce,closeToast:G,removeToast:pe,registerPendingMeasurement:xe,flushMeasurements:he,scheduleMeasureHeight:Se,scheduleExitCheck:U,promiseToast:De,pauseTimers:re,resumeTimers:ie,restoreFocusToPrevElement:Ee,handleDocumentPointerDown:Oe,disposeTimers:se}}var[Se,H]=L(`ToastProvider`);function U(e){let t=xe(()=>e.timeout??5e3,()=>e.limit??3);return _(()=>{t.disposeTimers()}),d(()=>e.toastManager,e=>{if(e)return e[` subscribe`](({action:e,options:n})=>{let r=n?.id;e===`promise`&&n?.promise?t.promiseToast(n.promise,n):e===`update`&&r?t.updateToast(r,n.updates):e===`close`?t.closeToast(r):t.addToast(n)})}),p(Se,{value:t,get children(){return e.children}})}var Ce=`--toast-frontmost-height`,we=k(`<span tabindex=0 role=button aria-hidden=true data-base-ui-focus-guard>`),Te=k(`<div>`),Ee=k(`<div role=alert aria-atomic=true><div></div><div>`);function W(e){let t=H(),n=re(),[r,o]=E(null),m=!1,h=!1,g=i(()=>t.toasts()[0]?.height),_=i(()=>t.toasts().some(e=>e.transitionStatus===`ending`)),v=i(()=>t.toasts().filter(e=>e.priority===`high`)),b=ne(e=>(t.setViewport(e),()=>{l(t.viewport)===e&&t.setViewport(null)}));function x(e){e.relatedTarget||n.start(0,()=>{t.setIsWindowFocused(!0),t.isExpandedOrOutOfFocusNow()||t.resumeTimers()})}d(()=>[r(),t.isEmpty()],([e,r])=>{if(!e)return;let i=e.ownerDocument,a=i.defaultView??window;function o(n){n.key!==`F6`||n.defaultPrevented||(n.preventDefault(),t.setPrevFocusElement(V(i)),e?.focus({preventScroll:!0}))}function s(e){let r=R(e);(r===a||r===e.currentTarget)&&(n.clear(),t.setIsWindowFocused(!1),t.pauseTimers())}function c(){i.visibilityState===`hidden`?(n.clear(),t.setIsDocumentVisible(!1),t.pauseTimers()):(t.setIsDocumentVisible(!0),t.isExpandedOrOutOfFocusNow()||t.resumeTimers())}return a.addEventListener(`blur`,s,!0),a.addEventListener(`focus`,x,!0),i.addEventListener(`visibilitychange`,c),r||(a.addEventListener(`keydown`,o),i.addEventListener(`pointerdown`,t.handleDocumentPointerDown,!0)),()=>{a.removeEventListener(`blur`,s,!0),a.removeEventListener(`focus`,x,!0),i.removeEventListener(`visibilitychange`,c),r||(a.removeEventListener(`keydown`,o),i.removeEventListener(`pointerdown`,t.handleDocumentPointerDown,!0))}});function w(){l(()=>t.toasts().some(e=>e.transitionStatus===`ending`))||h||!m||(t.setHovering(!1),t.isExpandedOrOutOfFocusNow()||t.resumeTimers(),m=!1)}d(_,()=>{w()},{defer:!0});function T(){t.pauseTimers(),t.setHovering(!0),m=!1}function k(){m=!0,w()}d(()=>[t.expanded(),r()],([e,n])=>{if(!e||!n)return;let r=n.ownerDocument;function i(e){let r=R(e);!l(t.hovering)||r&&z(n,r)||k()}return r.addEventListener(`mouseover`,i,!0),()=>{r.removeEventListener(`mouseover`,i,!0)}});function A(e){let n=l(t.viewport),r=e.relatedTarget===n?l(()=>t.toasts().find(e=>e.transitionStatus!==`ending`&&!e.limited)):void 0;r?t.getToastElement(r.id)?.focus():t.restoreFocusToPrevElement()}function j(e){if(e.defaultPrevented)return;let n=e.key===`F6`;n&&e.stopPropagation();let r=R(e);(n||e.key===`Tab`&&e.shiftKey&&r===l(t.viewport))&&l(t.prevFocusElement)&&t.restoreFocusToPrevElement()&&e.preventDefault()}function M(e){e.pointerType===`touch`&&(h=!0)}function P(e){e.pointerType===`touch`&&(h=!1,w())}function I(){if(l(t.focused))return;let e=l(t.viewport);if(!e)return;let n=V(e.ownerDocument);n&&z(e,n)&&_e(n)&&(t.setFocused(!0),t.pauseTimers())}function ee(e){let n=l(t.viewport),r=e.relatedTarget;!l(t.focused)||n&&r&&z(n,r)||(t.setFocused(!1),t.isExpandedOrOutOfFocusNow()||t.resumeTimers())}let L={get expanded(){return t.expanded()}},te=()=>{let e=g();return{...e?{[Ce]:`${e}px`}:{}}},ie=D(e,`ref`,`children`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onFocus`,`onBlur`,`onKeyDown`,`onClick`,`onPointerDown`,`onPointerUp`,`onPointerCancel`),ae=()=>!t.isEmpty()&&!!t.prevFocusElement(),oe=()=>a(()=>a(()=>!!ae())()?(()=>{var e=y(we);return e.addEventListener(`focus`,A),C(()=>u(F),(t,n)=>{s(e,t,n)}),e})():void 0);return[a(oe),p(N,S({defaultTag:`div`,state:L,tabindex:-1,role:`region`,"aria-live":`polite`,"aria-atomic":`false`,"aria-relevant":`additions text`,"aria-label":`Notifications`,get"data-expanded"(){return t.expanded()}},ie,{ref:[e.ref,b,e=>o(e)],get baseStyle(){return te()},get onMouseEnter(){return B(e.onMouseEnter,T)},get onMouseMove(){return B(e.onMouseMove,T)},get onMouseLeave(){return B(e.onMouseLeave,k)},get onFocus(){return B(e.onFocus,I)},get onBlur(){return B(e.onBlur,ee)},get onKeyDown(){return B(e.onKeyDown,j)},get onClick(){return B(e.onClick,I)},get onPointerDown(){return B(e.onPointerDown,M)},get onPointerUp(){return B(e.onPointerUp,P)},get onPointerCancel(){return B(e.onPointerCancel,P)},get children(){return[a(()=>oe()),a(()=>e.children),a(()=>oe())]}})),a(()=>a(()=>!t.focused()&&v().length>0)()?(()=>{var e=y(Te);return O(e,p(f,{get each(){return v()},children:e=>(()=>{var t=y(Ee),n=t.firstChild,r=n.nextSibling;return O(n,c(()=>e.title)),O(r,c(()=>e.description)),t})()})),C(()=>u(F),(t,n)=>{s(e,t,n)}),e})():void 0)]}var G=40,De=1,Oe=`[data-base-ui-swipe-ignore],[data-swipe-ignore]`,ke={status:`idle`};function Ae(e){let t=()=>e.swipeDirections().length>0,[n,r]=E(void 0),[i,a]=E(!1),[o,s]=E({x:0,y:0}),[c,u]=E({x:0,y:0,scale:1}),f=ke;function p(e){f.status===`swiping`&&(f.dragOffset=e),s(e)}function m(){r(void 0),u({x:0,y:0,scale:1}),p({x:0,y:0})}_(()=>{f.status===`swiping`&&(f.abortController.abort(),f=ke)}),d(()=>[t(),e.element()],([e,t])=>{if(!e||!t)return;function n(e){let n=R(e);f.status===`swiping`&&n&&z(t,n)&&e.preventDefault()}return t.addEventListener(`touchmove`,n,{passive:!1}),()=>{t.removeEventListener(`touchmove`,n)}});function h(t){if(f.status!==`swiping`||t.pointerId!==f.pointerId)return;let n=f;f=ke,n.abortController.abort(),a(!1);let i=n.dragOffset.x-n.initialTransform.x,o=n.dragOffset.y-n.initialTransform.y,s=l(e.swipeDirections),c=n.intent.kind===`locked`&&n.intent.cancelled,u=t.type===`pointercancel`||c?void 0:te(s,i,o,G);u?(r(u),e.onDismiss()):(p({x:n.initialTransform.x,y:n.initialTransform.y}),r(void 0))}function g(n){if(!l(t)||n.button!==0)return;n.pointerType===`touch`&&e.onPauseTimers();let r=R(n);if(r&&typeof r.closest==`function`&&r.closest(`button,a,input,textarea,[role="button"],${Oe}`))return;f.status===`swiping`&&f.abortController.abort();let i={x:n.clientX,y:n.clientY},o=n.currentTarget,c=ae(o),d=new AbortController;f={status:`swiping`,pointerId:n.pointerId,abortController:d,initialTransform:c,dragStartPos:i,swipeCancelBaseline:i,dragOffset:{x:c.x,y:c.y},isFirstPointerMove:!0,isRealSwipe:!1,lockedDirection:null,intent:{kind:`undetermined`}},u(c),s({x:c.x,y:c.y}),e.onSetHovering(!0),a(!0);let p=o.ownerDocument;p.addEventListener(`pointerup`,h,{signal:d.signal}),p.addEventListener(`pointercancel`,h,{signal:d.signal}),pe(o,n.pointerId,`setPointerCapture`)}function v(n){if(!l(t)||f.status!==`swiping`||n.pointerId!==f.pointerId)return;n.preventDefault(),f.isFirstPointerMove&&(f.dragStartPos={x:n.clientX,y:n.clientY},f.isFirstPointerMove=!1);let{clientY:i,clientX:a,movementX:o,movementY:s}=n;f.swipeCancelBaseline=ee(f.swipeCancelBaseline,{x:a,y:i},{x:o??0,y:s??0});let c=a-f.dragStartPos.x,u=i-f.dragStartPos.y,d=i-f.swipeCancelBaseline.y,m=a-f.swipeCancelBaseline.x,h=l(e.swipeDirections),g=h.includes(`left`)||h.includes(`right`),_=h.includes(`up`)||h.includes(`down`);if(!f.isRealSwipe&&Math.hypot(c,u)>=De&&(f.isRealSwipe=!0,g&&_&&(f.lockedDirection=Math.abs(c)>Math.abs(u)?`horizontal`:`vertical`)),f.intent.kind===`undetermined`){let e;f.lockedDirection===`vertical`?u!==0&&(e=u>0?`down`:`up`):f.lockedDirection===`horizontal`?c!==0&&(e=c>0?`right`:`left`):e=Math.abs(c)>=Math.abs(u)?c>0?`right`:`left`:u>0?`down`:`up`,e&&h.includes(e)&&(f.intent={kind:`locked`,direction:e,maxDisplacement:ie(e,c,u),cancelled:!1},r(e))}else{let{direction:e}=f.intent,t=ie(e,m,d);f.intent.maxDisplacement=Math.max(f.intent.maxDisplacement,t),t>G?(f.intent.cancelled=!1,r(e)):I(h,f.intent.maxDisplacement,t)&&(f.intent.cancelled=!0)}let v=de(c,u,h),y=f.initialTransform.x,b=f.initialTransform.y;f.lockedDirection!==`vertical`&&g&&(y+=v.x),f.lockedDirection!==`horizontal`&&_&&(b+=v.y),p({x:y,y:b})}return{currentSwipeDirection:n,isSwiping:i,dragOffset:o,initialTransform:c,resetSwipe:m,handlePointerDown:g,handlePointerMove:v,handleSwipeEnd:h}}var[je,Me]=L(`ToastRoot`),Ne=`--toast-index`,Pe=`--toast-offset-y`,Fe=`--toast-height`,Ie=`--toast-swipe-movement-x`,Le=`--toast-swipe-movement-y`;function K(e){let t=H(),n=()=>e.toast,r=()=>n().positionerProps?.anchor!==void 0,a=i(()=>{if(r())return[];let t=e.swipeDirection??[`down`,`right`];return Array.isArray(t)?t:[t]}),[o,s]=E(void 0),[c,u]=E(void 0),[f,m]=E(null),h,g=i(()=>t.getToastIndex(n().id)),_=i(()=>t.getToastVisibleIndex(n().id)),v=i(()=>t.getToastOffsetY(n().id)),{currentSwipeDirection:y,isSwiping:b,dragOffset:x,initialTransform:C,resetSwipe:w,handlePointerDown:T,handlePointerMove:O,handleSwipeEnd:k}=Ae({element:f,swipeDirections:a,onDismiss:()=>t.closeToast(l(()=>n().id)),onPauseTimers:t.pauseTimers,onSetHovering:t.setHovering});d(()=>[f(),!!n().limited],([e,t])=>{e&&(e.inert=t,t?e.setAttribute(`inert`,``):e.removeAttribute(`inert`))}),d(()=>[n().id,n().transitionStatus,f()],([e,n,r])=>{if(n===`ending`){if(!r||typeof r.getAnimations!=`function`)t.removeToast(e);else return t.scheduleExitCheck(e,r)}});function A(){l(()=>{let e=f();if(!e)return;let r=n();t.setToastElement(r.id,e),t.scheduleMeasureHeight(r.id,e)})}d(()=>[n().id,n().transitionStatus,f()],([e,r,i])=>i?(t.setToastElement(e,i),r!==`starting`&&h===e||(h!==void 0&&w(),h=e,l(()=>n().transitionStatus)===`starting`&&t.registerPendingMeasurement(e,i),t.flushMeasurements()),()=>{t.setToastElement(e,null)}):void 0);function j(e){if(e.key===`Escape`){let e=l(f),r=e?V(e.ownerDocument):null;if(!e||!r||!z(e,r))return;t.closeToast(l(()=>n().id))}}let M=()=>n().priority===`high`,P={get transitionStatus(){return n().transitionStatus},get expanded(){return t.expanded()},get limited(){return!!n().limited},get type(){return n().type},get swiping(){return b()},get swipeDirection(){return y()}},F=()=>{let e=x(),t=C(),r=e.x-t.x,i=e.y-t.y,a=b(),o=n();return{transition:a?`none`:void 0,transform:a?`translateX(${e.x}px) translateY(${e.y}px) scale(${t.scale})`:void 0,[Ie]:`${r}px`,[Le]:`${i}px`,[Ne]:o.transitionStatus===`ending`?g():_(),[Pe]:`${v()}px`,...o.height?{[Fe]:`${o.height}px`}:{}}},I=D(e,`toast`,`swipeDirection`,`ref`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`,`onKeyDown`);return p(je,{get value(){return{toast:n,titleId:o,setTitleId:s,descriptionId:c,setDescriptionId:u,visibleIndex:_,expanded:t.expanded,recalculateHeight:A}},get children(){return p(N,S({defaultTag:`div`,state:P,get role(){return M()?`alertdialog`:`dialog`},tabindex:0,"aria-modal":`false`,get"aria-labelledby"(){return o()},get"aria-describedby"(){return c()},get"aria-hidden"(){return M()&&!t.focused()?`true`:void 0},get"data-starting-style"(){return n().transitionStatus===`starting`},get"data-ending-style"(){return n().transitionStatus===`ending`},get"data-expanded"(){return t.expanded()},get"data-limited"(){return n().limited},get"data-type"(){return n().type},get"data-swiping"(){return b()},get"data-swipe-direction"(){return y()}},I,{ref:[e.ref,e=>{let r=e;if(r){let e=l(()=>n().id);t.setToastElement(e,r),t.registerPendingMeasurement(e,r)}m(r)}],get baseStyle(){return F()},get onPointerDown(){return B(e.onPointerDown,T)},get onPointerMove(){return B(e.onPointerMove,O)},get onPointerUp(){return B(e.onPointerUp,k)},get onPointerCancel(){return B(e.onPointerCancel,k)},get onKeyDown(){return B(e.onKeyDown,j)}}))}})}function q(e){let t=Me(),[n,r]=E(null);d(n,e=>{if(t.recalculateHeight(),!e||typeof ResizeObserver!=`function`||typeof MutationObserver!=`function`)return;let n=new ResizeObserver(()=>t.recalculateHeight()),r=new MutationObserver(()=>t.recalculateHeight());return n.observe(e),r.observe(e,{childList:!0,subtree:!0,characterData:!0}),()=>{n.disconnect(),r.disconnect()}});let i=()=>t.visibleIndex()>0,a={get expanded(){return t.expanded()},get behind(){return i()}},o=D(e,`ref`);return p(N,S({defaultTag:`div`,state:a,get"data-expanded"(){return t.expanded()},get"data-behind"(){return i()}},o,{ref:[e.ref,e=>r(e)]}))}function Re(e){return e==null||typeof e==`boolean`||e===``?!1:!Array.isArray(e)||e.some(Re)}function ze(e){let t=Me(),{props:n}=e,r=fe(()=>n.id,e.idPrefix),[i,o]=E(null),s=()=>n.children??e.getDefaultContent(t),c=()=>Re(s());d(()=>[c(),i(),r(),n.render],([n,r])=>{if(!n||!r)return;let i=r.getAttribute(`id`)||void 0;return i&&e.setContextId(t,i),()=>{i&&l(e.getContextId(t))===i&&e.setContextId(t,void 0)}});let u={get type(){return t.toast().type}},f=D(n,`id`,`children`,`ref`);return a(()=>a(()=>!!c())()?p(N,S({get defaultTag(){return e.defaultTag},state:u,get"data-type"(){return t.toast().type}},f,{get id(){return r()},ref:[n.ref,e=>o(e)],get children(){return s()}})):void 0)}function J(e){return ze({defaultTag:`p`,idPrefix:`toast-description`,getDefaultContent:e=>e.toast().description,getContextId:e=>e.descriptionId,setContextId:(e,t)=>e.setDescriptionId(t),props:e})}function Y(e){return ze({defaultTag:`h2`,idPrefix:`toast-title`,getDefaultContent:e=>e.toast().title,getContextId:e=>e.titleId,setContextId:(e,t)=>e.setTitleId(t),props:e})}function X(e){let t=H(),n=Me(),[r,i]=E(!1),a=le({disabled:()=>!!e.disabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),o={get type(){return n.toast().type}},s=D(e,`disabled`,`nativeButton`,`ref`,`type`,`tabindex`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return p(N,S({defaultTag:`button`,state:o,get"aria-hidden"(){return!n.expanded()&&!r()?`true`:`false`},get"data-type"(){return n.toast().type}},s,{get type(){return a.type()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get"data-disabled"(){return a.dataDisabled()},get role(){return a.role()},get tabindex(){return a.tabIndex()},ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get onClick(){return B(e.onClick,e=>{a.handleClick(e,()=>{t.closeToast(l(()=>n.toast().id))})})},get onFocus(){return B(e.onFocus,()=>{i(!0)})},get onBlur(){return B(e.onBlur,()=>{i(!1)})},get onKeyDown(){return B(e.onKeyDown,e=>{a.handleKeyDown(e)})},get onKeyUp(){return B(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}function Be(e){let t=Me(),n=()=>t.toast().actionProps,r=()=>n()?.children??e.children,i=()=>Re(r()),o=le({disabled:()=>!!(e.disabled??n()?.disabled),nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex??n()?.tabindex,type:()=>e.type??n()?.type}),s={get type(){return t.toast().type}},c=D(e,`disabled`,`nativeButton`,`children`,`ref`,`type`,`tabindex`,`style`,`onClick`,`onKeyDown`,`onKeyUp`),l=()=>{let e=n();if(!e)return;let{children:t,disabled:r,type:i,tabindex:a,style:o,onClick:s,onKeyDown:c,onKeyUp:l,...u}=e;return u};return a(()=>a(()=>!!i())()?p(N,S({defaultTag:`button`,state:s,get"data-type"(){return t.toast().type}},c,()=>l(),{get style(){return n()?.style||e.style},get type(){return o.type()},get disabled(){return o.disabled()},get"aria-disabled"(){return o.ariaDisabled()},get"data-disabled"(){return o.dataDisabled()},get role(){return o.role()},get tabindex(){return o.tabIndex()},ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get onClick(){return B(e.onClick,e=>{o.handleClick(e,e=>{let t=n()?.onClick;t&&P(e,t)})})},get onKeyDown(){return B(e.onKeyDown,e=>{let t=n()?.onKeyDown;t&&P(e,t),o.handleKeyDown(e)})},get onKeyUp(){return B(e.onKeyUp,e=>{let t=n()?.onKeyUp;t&&P(e,t),o.handleKeyUp(e)})},get children(){return r()}})):void 0)}function Z(e){let t=D(e,`container`,`ref`);return p(m,{get mount(){return e.container??void 0},get children(){return p(N,S({defaultTag:`div`},t,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t}}))}})}var[Ve,He]=L(`ToastPositioner`);function Ue(e){let t=H(),[n,r]=E(void 0),[a,o]=E(void 0),[s,c]=E(void 0),[l,u]=E(!1),d=()=>e.toast,f=()=>d().positionerProps,m=i(()=>e.side??f()?.side??`top`),h=i(()=>e.align??f()?.align??`center`),[g,_]=E(()=>m()),[v,y]=E(()=>h()),b=i(()=>{let t=e.collisionPadding??f()?.collisionPadding;return typeof t==`number`?t:t&&typeof t==`object`?t.top??t.right??t.bottom??t.left??5:5});ue({open:()=>!0,floatingElement:n,arrowElement:a,arrowPadding:()=>e.arrowPadding??f()?.arrowPadding,getReferenceElement:()=>{let t=e.anchor??f()?.anchor;return se(t)?t:void 0},placement:()=>oe(m(),h()),gutter:()=>e.sideOffset??f()?.sideOffset??0,shift:()=>e.alignOffset??f()?.alignOffset??0,overflowPadding:b,positionMethod:()=>e.positionMethod??f()?.positionMethod,collisionBoundary:()=>e.collisionBoundary??f()?.collisionBoundary,collisionAvoidance:()=>e.collisionAvoidance,disableAnchorTracking:()=>!!(e.disableAnchorTracking??f()?.disableAnchorTracking),flip:()=>!0,slide:()=>!0,overlap:()=>!!(e.sticky??f()?.sticky),sameWidth:()=>!1,onArrowPositionChange:c,onAnchorHiddenChange:u,onPlacementChange(e){let t=ce(e);_(t.side),y(t.align)},onPositionedChange(){}});let x=i(()=>t.getToastIndex(d().id)),C=i(()=>t.getToastVisibleIndex(d().id)),w=i(()=>M(s())),T=()=>(s()?.centerOffset??0)!==0,O=e=>{o(e)},k={get side(){return g()},get align(){return v()},get anchorHidden(){return l()}},A=()=>{let t=e.positionMethod??f()?.positionMethod??`absolute`,n=d().transitionStatus===`ending`?x():C();return{position:t,top:`0`,left:`0`,[Ne]:n}},j=D(e,`toast`,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`disableAnchorTracking`,`ref`,`collisionAvoidance`);return p(Ve,{value:{side:g,align:v,arrowUncentered:T,arrowStyles:w,setArrowElement:O},get children(){return p(N,S({defaultTag:`div`,state:k,role:`presentation`,get"data-side"(){return g()},get"data-align"(){return v()},get"data-anchor-hidden"(){return l()}},j,{ref:[e.ref,e=>r(e)],get baseStyle(){return A()}}))}})}function Q(){let e=H();return{get toasts(){return e.toasts()},add:e.addToast,close:e.closeToast,update:e.updateToast,promise:e.promiseToast}}var We=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Create toast`),Ge=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function Ke(){return p(U,{get children(){return[p(qe,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p(Je,{})}})}})]}})}function qe(){let e=Q(),t=0;var n=y(We);return n._$$click=function(){t+=1,e.add({title:`Toast ${t} created`,description:`This is a toast notification.`})},x(),n}function Je(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var e=y(Ge),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return O(e,p(Y,{class:`text-sm font-bold`}),n,r),O(e,p(J,{class:`text-sm`}),a,o),e})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})})}g([`click`]);var Ye=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Perform action`),Xe=k(`<div class="flex min-w-0 flex-1 flex-col items-start gap-3"><div class="flex flex-col gap-1"><!$><!/><!$><!/></div><!$><!/>`);function Ze(){return p(U,{get children(){return[p(Qe,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p($e,{})}})}})]}})}function Qe(){let e=Q();var t=y(Ye);return t._$$click=function(){let t=e.add({title:`Action performed`,description:`You can undo this action.`,type:`success`,timeout:1e4,actionProps:{children:`Undo`,onClick(){e.close(t),e.add({title:`Action undone`})}}})},x(),t}function $e(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){var e=y(Xe),t=e.firstChild,n=t.firstChild,[r,i]=v(n.nextSibling),a=r.nextSibling,[o,s]=v(a.nextSibling),c=t.nextSibling,[l,u]=v(c.nextSibling);return O(t,p(Y,{class:`text-sm font-bold`}),r,i),O(t,p(J,{class:`text-sm`}),o,s),O(e,p(Be,{class:`inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`}),l,u),e}})}})})}g([`click`]);var et=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Run promise`),tt=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function nt(){return p(U,{get children(){return[p(rt,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p(it,{})}})}})]}})}function rt(){let e=Q();var t=y(et);return t._$$click=function(){e.promise(new Promise((e,t)=>{let n=Math.random()>.3;setTimeout(()=>{n?e(`operation completed`):t(Error(`operation failed`))},2e3)}),{loading:`Loading data…`,success:e=>`Success: ${e}`,error:e=>`Error: ${e.message}`})},x(),t}function it(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var e=y(tt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return O(e,p(Y,{class:`text-sm font-bold`}),n,r),O(e,p(J,{class:`text-sm`}),a,o),e})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})})}g([`click`]);var at=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Create toast`),ot=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function st(){return p(U,{get children(){return[p(ct,{}),p(Z,{get children(){return p(W,{class:`fixed top-[1rem] right-0 bottom-auto left-0 z-1 mx-auto w-[calc(100vw-2rem)] max-w-[22.5rem]`,get children(){return p(lt,{})}})}})]}})}function ct(){let e=Q(),t=0;var n=y(at);return n._$$click=function(){t+=1,e.add({title:`Toast ${t} created`,description:`This is a toast notification.`})},x(),n}function lt(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,swipeDirection:`up`,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)+(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))] absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto h-(--height) w-full origin-top [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:bottom-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(-150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var e=y(ot),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return O(e,p(Y,{class:`text-sm font-bold`}),n,r),O(e,p(J,{class:`text-sm`}),a,o),e})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})})}g([`click`]);var ut=k(`<svg><rect width=8 height=4 x=8 y=2 rx=1 ry=1></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2">`),dt=k(`<svg><path d="m2.5 8.5 4 4 7-9">`),ft=he();function pt(){return p(U,{toastManager:ft,get children(){return[p(ht,{}),p(mt,{})]}})}function mt(){let[e,t]=E(!1),n;function r(){t(!0),ft.add({description:`Copied`,positionerProps:{anchor:n,sideOffset:10},timeout:1500,onClose(){t(!1)}})}return p(A,{ref:e=>{n=e},class:`flex h-8 w-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,onClick:r,"aria-label":`Copy to clipboard`,get disabled(){return e()},focusableWhenDisabled:!0,get children(){return a(()=>a(()=>!!e())()?p(_t,{}):p(gt,{}))}})}function ht(){let e=Q();return p(Z,{get children(){return p(W,{class:`outline-0`,get children(){return p(f,{get each(){return e.toasts},children:e=>p(Ue,{toast:e,class:`z-[calc(1000-var(--toast-index))]`,get children(){return p(K,{toast:e,class:`w-max origin-(--transform-origin) border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{get children(){return p(J,{})}})}})}})})}})}})}function gt(e){var t=y(ut);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,class:`block`},e],!0),x(),t}function _t(e){var t=y(dt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}var vt=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Create custom toast`),yt=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function bt(e){return e.data?.userId!==void 0}function xt(){return p(U,{get children(){return[p(St,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p(Ct,{})}})}})]}})}function St(){let e=Q();var t=y(vt);return t._$$click=function(){e.add({title:`Toast with custom data`,data:{userId:`123`}})},x(),t}function Ct(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var t=y(yt),n=t.firstChild,[r,i]=v(n.nextSibling),o=r.nextSibling,[s,c]=v(o.nextSibling);return O(t,p(Y,{class:`text-sm font-bold`,get children(){return e.title}}),r,i),O(t,p(T,{get when(){return a(()=>!!bt(e))()?e.data:void 0},get fallback(){return p(J,{class:`text-sm`})},children:e=>p(J,{class:`text-sm`,get children(){return[`data.userId is `,a(()=>e().userId)]}})}),s,c),t})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})})}g([`click`]);var wt=k(`<style>
        @keyframes toast-pulse-even { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }
        @keyframes toast-pulse-odd { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }
      `),Tt=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Save draft`),Et=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function Dt(){return p(U,{get children(){return[y(wt),p(Ot,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p(kt,{})}})}})]}})}function Ot(){let e=Q();var t=y(Tt);return t._$$click=function(){e.add({id:`save-status`,title:`Draft saved`,description:`Click again while it is visible to replay the pulse.`})},x(),t}function kt(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(At,{toast:e})})}function At(e){let t=()=>{if(e.toast.updateKey)return{animation:e.toast.updateKey%2==0?`toast-pulse-even 0.28s ease`:`toast-pulse-odd 0.28s ease`}};return p(K,{get toast(){return e.toast},get style(){return t()},class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var e=y(Et),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return O(e,p(Y,{class:`text-sm font-bold`}),n,r),O(e,p(J,{class:`text-sm`}),a,o),e})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})}g([`click`]);var jt=k(`<button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white">Create varying height toast`),Mt=k(`<div class="flex min-w-0 flex-1 flex-col gap-1"><!$><!/><!$><!/>`);function Nt(){return p(U,{get children(){return[p(Pt,{}),p(Z,{get children(){return p(W,{class:`fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]`,get children(){return p(Ft,{})}})}})]}})}function Pt(){let e=Q(),t=0;var n=y(jt);return n._$$click=function(){t+=1;let n=It[Math.floor(Math.random()*It.length)];e.add({title:`Toast ${t} created`,description:n})},x(),n}function Ft(){let e=Q();return p(f,{get each(){return e.toasts},children:e=>p(K,{toast:e,class:`[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white`,get children(){return p(q,{class:`flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100`,get children(){return[(()=>{var e=y(Mt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return O(e,p(Y,{class:`text-sm font-bold`}),n,r),O(e,p(J,{class:`text-sm`}),a,o),e})(),p(X,{class:`flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Dismiss`})]}})}})})}var It=[`Short message.`,`A bit longer message that spans two lines.`,`This is a longer description that intentionally takes more vertical space to demonstrate stacking with varying heights.`,`An even longer description that should span multiple lines so we can verify the clamped collapsed height and smooth expansion animation when hovering or focusing the viewport.`];g([`click`]);var $=j(`# Toast

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Provider

Provides a context for creating and managing toasts.

**Provider Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | - |
| timeout | \`number\` | \`5000\` | The default amount of time (in ms) before a toast is auto dismissed. A value of \`0\` will prevent the toast from being dismissed automatically. |
| limit | \`number\` | \`3\` | The maximum number of toasts that can be displayed at once. When the limit is exceeded, the oldest toasts are marked as \`limited\` (via the \`data-limited\` attribute) rather than removed, so they can be hidden or animated out. |
| toastManager | \`ToastManager\` | - | A global manager for toasts to use outside of a component. |

### Viewport

A container viewport for toasts.
Renders a \`<div>\` element.

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToastViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastViewportState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Viewport Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-expanded | boolean | Indicates toasts are expanded in the viewport. |

**Viewport CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --toast-frontmost-height | number | Indicates the height of the frontmost toast. |

### Root

Groups all parts of an individual toast.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| toast* | \`ToastRootToastObject<any>\` | - | The toast to render. |
| swipeDirection | \`SwipeDirection \\| Array<SwipeDirection>\` | \`['down', 'right']\` | Direction(s) in which the toast can be swiped to dismiss. |
| class | \`ClassValue \\| ((state: ToastRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-expanded | boolean | Present when the toast is expanded in the viewport. |
| data-limited | boolean | Present when the toast was limited because the toast limit was exceeded. |
| data-type | string | The type of the toast. |
| data-swiping | boolean | Present when the toast is being swiped. |
| data-swipe-direction | 'up' \\| 'down' \\| 'left' \\| 'right' | The direction the toast was swiped. |
| data-starting-style | - | Present when the toast begins animating in. |
| data-ending-style | - | Present when the toast is animating out. |

**Root CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --toast-index | number | Indicates the index of the toast in the list. |
| --toast-offset-y | number | Indicates the vertical pixels offset of the toast in the list when expanded. |
| --toast-height | number | Indicates the measured natural height of the toast in pixels. |
| --toast-swipe-movement-x | number | Indicates the horizontal swipe movement of the toast. |
| --toast-swipe-movement-y | number | Indicates the vertical swipe movement of the toast. |

### Content

A container for the contents of a toast.
Renders a \`<div>\` element.

**Content Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToastContentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastContentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastContentState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Content Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-expanded | boolean | Present when the toast viewport is expanded. |
| data-behind | boolean | Present when the toast is behind the frontmost toast in the stack. |

### Description

A description that describes the toast.
Can be used as the default message for the toast when no title is provided.
Renders a \`<p>\` element.

**Description Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToastDescriptionState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastDescriptionState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastDescriptionState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Description Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-type | string | The type of the toast. |

### Title

A title that labels the toast.
Renders an \`<h2>\` element.

**Title Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToastTitleState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastTitleState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastTitleState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Title Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-type | string | The type of the toast. |

### Close

Closes the toast when clicked.
Renders a \`<button>\` element.

**Close Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| class | \`ClassValue \\| ((state: ToastCloseState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastCloseState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastCloseState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Close Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-type | string | The type of the toast. |

### Action

Performs an action when clicked.
Renders a \`<button>\` element.

**Action Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| class | \`ClassValue \\| ((state: ToastActionState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastActionState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastActionState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Action Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-type | string | The type of the toast. |

### Portal

A portal element that moves the viewport to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.
Renders a \`<div>\` element.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| container | \`HTMLElement \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| class | \`ClassValue \\| ((state: ToastPortalState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastPortalState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastPortalState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Positioner

Positions the toast against the anchor.
Renders a \`<div>\` element.

**Positioner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| anchor | \`Element \\| null\` | - | An element to position the toast against. |
| positionMethod | \`'absolute' \\| 'fixed'\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| side | \`Side\` | \`'top'\` | Which side of the anchor element to align the toast against. May automatically change to avoid collisions. |
| sideOffset | \`number\` | \`0\` | Distance between the anchor and the toast in pixels. |
| align | \`Align\` | \`'center'\` | How to align the toast relative to the specified side. |
| alignOffset | \`number\` | \`0\` | Additional offset along the alignment axis in pixels. |
| collisionBoundary | \`ToastCollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the toast is confined to. |
| collisionPadding | \`number \\| { top?: number; right?: number; bottom?: number; left?: number }\` | \`5\` | Additional space to maintain from the edge of the collision boundary. |
| arrowPadding | \`number\` | \`5\` | Minimum distance to maintain between the arrow and the edges of the toast. |
| sticky | \`boolean\` | \`false\` | Whether to maintain the toast in the viewport after the anchor element was scrolled out of view. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the toast tracking any layout shift of its positioning anchor. |
| toast* | \`ToastObject<any>\` | - | The toast object associated with the positioner. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| class | \`ClassValue \\| ((state: ToastPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastPositionerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the toast is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the toast is aligned relative to specified side. |

**Positioner CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --available-width | number | The available width between the anchor and the edge of the viewport. |
| --available-height | number | The available height between the anchor and the edge of the viewport. |
| --anchor-width | number | The anchor's width. |
| --anchor-height | number | The anchor's height. |
| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |

### Arrow

Displays an element positioned against the toast anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToastArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToastArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToastArrowState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the toast is positioned relative to the anchor. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the toast is aligned relative to specified side. |
| data-uncentered | - | Present when the toast arrow is uncentered. |

### useToastManager

Returns the array of toasts and methods to manage them.

### createToastManager

Creates a new toast manager.
`,[`Provider`,`Viewport`,`Root`,`Content`,`Description`,`Title`,`Close`,`Action`,`Portal`,`Positioner`,`Arrow`,`useToastManager`,`createToastManager`]);function Lt(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,kbd:`kbd`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||zt(`Demo`,!0),o||zt(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(Ke,{}),title:`BasicToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function BasicToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <ToastButton />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function ToastButton(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let count = 0

  function createToast() {
    count += 1
    toastManager.add({
      title: \`Toast \${count} created\`,
      description: 'This is a toast notification.',
    })
  }

  return (
    <button
      type="button"
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
      onClick={createToast}
    >
      Create toast
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <Toast.Title class="text-sm font-bold" />
              <Toast.Description class="text-sm" />
            </div>
            <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
              Dismiss
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToastButton</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastButton</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> count </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> createToast</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    count </span><span class="__shiki_1k5ro0">+=</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">    toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">\`Toast \${</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">} created\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'This is a toast notification.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">createToast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Create toast</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1cd83c">/* Stacked toasts */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_29s5v0"> toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Action</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1cd83c">/* Anchored toasts */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Positioner</span><span class="__shiki_29s5v0"> toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_29s5v0"> toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Action</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Toast } from '@subf/ui/toast'

export default () => (
  <Toast.Provider>
    <Toast.Portal>
      <Toast.Viewport>
        {/* Stacked toasts */}
        <Toast.Root toast={toast}>
          <Toast.Content>
            <Toast.Title />
            <Toast.Description />
            <Toast.Action />
            <Toast.Close />
          </Toast.Content>
        </Toast.Root>

        {/* Anchored toasts */}
        <Toast.Positioner toast={toast}>
          <Toast.Root toast={toast}>
            <Toast.Arrow />
            <Toast.Content>
              <Toast.Title />
              <Toast.Description />
              <Toast.Action />
              <Toast.Close />
            </Toast.Content>
          </Toast.Root>
        </Toast.Positioner>
      </Toast.Viewport>
    </Toast.Portal>
  </Toast.Provider>
)`,title:`Anatomy`}),`
`,n(a.h2,{id:`general-usage`,children:`General usage`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.code,{children:`<Toast.Provider>`}),` can be wrapped around your entire app, ensuring all toasts are rendered in the same viewport.`]}),`
`,e(a.li,{children:[n(a.kbd,{children:`F6`}),` lets users jump into the toast viewport landmark region to navigate toasts with
keyboard focus. Pressing `,n(a.kbd,{children:`F6`}),` again returns focus to where it was.`]}),`
`,e(a.li,{children:[`The `,n(a.code,{children:`data-base-ui-swipe-ignore`}),` attribute can be manually added to elements inside of a toast to prevent swipe-to-dismiss gestures on them. Interactive elements are automatically prevented.`]}),`
`]}),`
`,n(a.h2,{id:`global-manager`,children:`Global manager`}),`
`,e(a.p,{children:[`A global toast manager can be created by passing the `,n(a.code,{children:`toastManager`}),` prop to the `,n(a.code,{children:`<Toast.Provider>`}),`.
This enables you to queue a toast from anywhere in the app (such as in functions outside the component tree) while still using the same toast renderer.`]}),`
`,e(a.p,{children:[`The created `,n(a.code,{children:`toastManager`}),` exposes the same `,n(a.code,{children:`add`}),`, `,n(a.code,{children:`close`}),`, `,n(a.code,{children:`update`}),`, and `,n(a.code,{children:`promise`}),` methods as `,n(a.code,{children:`Toast.useToastManager()`}),`. Unlike the hook, it does not return the reactive `,n(a.code,{children:`toasts`}),` array, since it lives outside the component tree.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">createToastManager</span><span class="__shiki_1zt9fc">()</span></span></code></pre>`,lang:`tsx`,code:`const toastManager = Toast.createToastManager()`,title:`Creating a manager instance`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_29s5v0"> toastManager</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Toast.Provider toastManager={toastManager}>`,title:`Using the instance`}),`
`,n(a.h2,{id:`stacking-and-animations`,children:`Stacking and animations`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`--toast-index`}),` CSS variable can be used to determine the stacking order of the toasts.
The 0th index toast appears at the front.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Toast</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  z-index</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-index</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">max</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_2c9pt5"> (var(--toast-index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 0.1</span><span class="__shiki_1zt9fc">))));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Toast {
  z-index: calc(1000 - var(--toast-index));
  transform: scale(calc(max(0, 1 - (var(--toast-index) * 0.1))));
}`,title:`z-index stacking`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`--toast-offset-y`}),` CSS variable can be used to determine the vertical offset of the toasts when positioned absolutely with a translation offset — this is usually used with the `,n(a.code,{children:`data-expanded`}),` attribute, present when the toast viewport is being hovered or has focus.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Toast</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-expanded</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-offset-y</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Toast[data-expanded] {
  transform: translateY(var(--toast-offset-y));
}`,title:`Expanded offset`}),`
`,e(a.p,{children:[`While the stack is collapsed, each toast's height can be clamped to the frontmost toast's height using the `,n(a.code,{children:`--toast-frontmost-height`}),` CSS variable, and `,n(a.code,{children:`<Toast.Content>`}),` is used to hide the content of the toasts behind it.
The `,n(a.code,{children:`data-behind`}),` attribute marks content that sits behind the frontmost toast and pairs with the `,n(a.code,{children:`data-expanded`}),` attribute so the content fades back in when the viewport expands:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Toast</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-frontmost-height</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-height</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.ToastContent</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition</span><span class="__shiki_1zt9fc">: opacity </span><span class="__shiki_1xjoh3">0.25</span><span class="__shiki_1k5ro0">s</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.ToastContent</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-behind</mark><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.ToastContent</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-expanded</mark><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Toast {
  height: var(--toast-frontmost-height, var(--toast-height));
}

.ToastContent {
  transition: opacity 0.25s;
}

.ToastContent[data-behind] {
  opacity: 0;
}

.ToastContent[data-expanded] {
  opacity: 1;
}`,title:`Collapsed content`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`--toast-swipe-movement-x`}),` and `,n(a.code,{children:`--toast-swipe-movement-y`}),` CSS variables are used to determine the swipe movement of the toasts in order to add a translation offset.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Toast</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">max</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_2c9pt5"> (var(--toast-index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 0.1</span><span class="__shiki_1zt9fc">))))</span></span>
<span class="line"><span class="__shiki_1zt9fc">    translateX(var(<mark>--toast-swipe-movement-x</mark>))</span></span>
<span class="line"><span class="__shiki_1xjoh3">    translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><mark class="__shiki_2c9pt5">--toast-swipe-movement-y</mark><span class="__shiki_1zt9fc">) + (</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-index</span><span class="__shiki_1zt9fc">) * </span><span class="__shiki_1xjoh3">-</span><span class="__shiki_1zt9fc">20%)));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Toast {
  transform: scale(calc(max(0, 1 - (var(--toast-index) * 0.1))))
    translateX(var(--toast-swipe-movement-x))
    translateY(calc(var(--toast-swipe-movement-y) + (var(--toast-index) * -20%)));
}`,title:`Swipe offset`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`data-swipe-direction`}),` attribute can be used to determine the swipe direction of the toasts to add a translation offset upon dismissal.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_2c0kud">&#x26;</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-swipe-direction</mark><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'up'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-swipe-movement-y</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3"> 150</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-swipe-direction</mark><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'down'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-swipe-movement-y</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 150</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1cd83c">  /* Note: --offset-y is defined locally in these examples and derives from</span></span>
<span class="line"><span class="__shiki_1cd83c">   --toast-offset-y, --toast-index, and swipe movement values */</span></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-swipe-direction</mark><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'left'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateX</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-swipe-movement-x</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3"> 150</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">)) </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--offset-y</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_2c0kud">  &#x26;</span><span class="__shiki_1zt9fc">[</span><mark class="__shiki_29s5v0">data-swipe-direction</mark><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'right'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateX</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--toast-swipe-movement-x</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 150</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">)) </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--offset-y</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`&[data-ending-style] {
  opacity: 0;

  &[data-swipe-direction='up'] {
    transform: translateY(calc(var(--toast-swipe-movement-y) - 150%));
  }
  &[data-swipe-direction='down'] {
    transform: translateY(calc(var(--toast-swipe-movement-y) + 150%));
  }
  /* Note: --offset-y is defined locally in these examples and derives from
   --toast-offset-y, --toast-index, and swipe movement values */
  &[data-swipe-direction='left'] {
    transform: translateX(calc(var(--toast-swipe-movement-x) - 150%)) translateY(var(--offset-y));
  }
  &[data-swipe-direction='right'] {
    transform: translateX(calc(var(--toast-swipe-movement-x) + 150%)) translateY(var(--offset-y));
  }
}`,title:`Swipe direction`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`data-limited`}),` attribute indicates that the toast exceeded the `,n(a.code,{children:`limit`}),` option.
Limited toasts remain mounted with the HTML `,n(a.code,{children:`inert`}),` attribute, so this is useful for hiding them or animating them differently.`]}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`updateKey`}),` property increments when a toast is updated or upserted.
This can be used to replay attention-grabbing styles by switching animation names or by remounting when `,n(a.code,{children:`updateKey`}),` changes.`]}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`undo-action`,children:`Undo action`}),`
`,e(a.p,{children:[`Provide `,n(a.code,{children:`actionProps`}),` when calling `,n(a.code,{children:`toastManager.add()`}),` and render `,n(a.code,{children:`Toast.Action`}),` inside the toast to let users undo an action.`]}),`
`,n(s,{preview:n(Ze,{}),title:`UndoToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function UndoToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <Form />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function Form(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function action() {
    const id = toastManager.add({
      title: 'Action performed',
      description: 'You can undo this action.',
      type: 'success',
      timeout: 10_000,
      actionProps: {
        children: 'Undo',
        onClick() {
          toastManager.close(id)
          toastManager.add({
            title: 'Action undone',
          })
        },
      },
    })
  }

  return (
    <button
      type="button"
      onClick={action}
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
    >
      Perform action
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col items-start gap-3">
              <div class="flex flex-col gap-1">
                <Toast.Title class="text-sm font-bold" />
                <Toast.Description class="text-sm" />
              </div>
              <Toast.Action class="inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400" />
            </div>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> UndoToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> Form</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> action</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Action performed'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'You can undo this action.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      type: </span><span class="__shiki_141hbl">'success'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      timeout: </span><span class="__shiki_1xjoh3">10_000</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      actionProps: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        children: </span><span class="__shiki_141hbl">'Undo'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">        onClick</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          toastManager.</span><span class="__shiki_27bdsv">close</span><span class="__shiki_1zt9fc">(id)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">            title: </span><span class="__shiki_141hbl">'Action undone'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          })</span></span>
<span class="line"><span class="__shiki_1zt9fc">        },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">action</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Perform action</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col items-start gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Action</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`promise`,children:`Promise`}),`
`,e(a.p,{children:[`An asynchronous toast can be created with three possible states: `,n(a.code,{children:`loading`}),`, `,n(a.code,{children:`success`}),`, and `,n(a.code,{children:`error`}),`.
The `,n(a.code,{children:`type`}),` string matches these states to change the styling.
Each of the states also accepts the `,n(a.code,{children:`add`}),`/`,n(a.code,{children:`update`}),` method options object for more granular control.`]}),`
`,n(s,{preview:n(nt,{}),title:`PromiseToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function PromiseToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <PromiseDemo />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function PromiseDemo(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function runPromise() {
    void toastManager.promise(
      // Simulate an API request with a promise that resolves after 2 seconds
      new Promise<string>((resolve, reject) => {
        const shouldSucceed = Math.random() > 0.3 // 70% success rate
        setTimeout(() => {
          if (shouldSucceed) {
            resolve('operation completed')
          } else {
            reject(new Error('operation failed'))
          }
        }, 2000)
      }),
      {
        loading: 'Loading data…',
        success: (data: string) => \`Success: \${data}\`,
        error: (err: Error) => \`Error: \${err.message}\`,
      },
    )
  }

  return (
    <button
      type="button"
      onClick={runPromise}
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
    >
      Run promise
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <Toast.Title class="text-sm font-bold" />
              <Toast.Description class="text-sm" />
            </div>
            <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
              Dismiss
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PromiseToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PromiseDemo</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PromiseDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> runPromise</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    void</span><span class="__shiki_1zt9fc"> toastManager.</span><span class="__shiki_27bdsv">promise</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1cd83c">      // Simulate an API request with a promise that resolves after 2 seconds</span></span>
<span class="line"><span class="__shiki_1k5ro0">      new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">reject</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> shouldSucceed</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0.3</span><span class="__shiki_1cd83c"> // 70% success rate</span></span>
<span class="line"><span class="__shiki_27bdsv">        setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (shouldSucceed) {</span></span>
<span class="line"><span class="__shiki_27bdsv">            resolve</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'operation completed'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            reject</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1k5ro0">new</span><span class="__shiki_27bdsv"> Error</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'operation failed'</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }, </span><span class="__shiki_1xjoh3">2000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        loading: </span><span class="__shiki_141hbl">'Loading data…'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">        success</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">data</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`Success: \${</span><span class="__shiki_1zt9fc">data</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">        error</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">err</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Error</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`Error: \${</span><span class="__shiki_1zt9fc">err</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">message</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">runPromise</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Run promise</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`custom`,children:`Custom`}),`
`,e(a.p,{children:[`A toast with custom data can be created by passing any typed object interface to the `,n(a.code,{children:`data`}),` option.
This enables you to pass any data (including functions) you need to the toast and access it in the toast's rendering logic.`]}),`
`,n(s,{preview:n(xt,{}),title:`CustomToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For, Show } from 'solid-js'

interface CustomToastData {
  userId: string
}

function isCustomToast(
  toast: Toast.Root.ToastObject,
): toast is Toast.Root.ToastObject<CustomToastData> {
  return (toast.data as Partial<CustomToastData> | undefined)?.userId !== undefined
}

export function CustomToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <CustomToast />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function CustomToast(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function action() {
    const data: CustomToastData = {
      userId: '123',
    }

    toastManager.add({
      title: 'Toast with custom data',
      data,
    })
  }

  return (
    <button
      type="button"
      onClick={action}
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
    >
      Create custom toast
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <Toast.Title class="text-sm font-bold">{toast.title}</Toast.Title>
              <Show
                when={isCustomToast(toast) ? toast.data : undefined}
                fallback={<Toast.Description class="text-sm" />}
              >
                {(data) => (
                  <Toast.Description class="text-sm">
                    data.userId is {data().userId}
                  </Toast.Description>
                )}
              </Show>
            </div>
            <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
              Dismiss
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> CustomToastData</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  userId</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> isCustomToast</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  toast</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Toast</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ToastObject</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_2c9pt5"> toast</span><span class="__shiki_1k5ro0"> is</span><span class="__shiki_11u7pd"> Toast</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ToastObject</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CustomToastData</span><span class="__shiki_1zt9fc">> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (toast.data </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Partial</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">CustomToastData</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">|</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1zt9fc">)?.userId </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">CustomToast</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CustomToast</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> action</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> data</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> CustomToastData</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      userId: </span><span class="__shiki_141hbl">'123'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Toast with custom data'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      data,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">action</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Create custom toast</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">isCustomToast</span><span class="__shiki_1zt9fc">(toast) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> toast.data </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">data</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    data.userId is </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">data</span><span class="__shiki_1zt9fc">().userId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`deduplicated-toast`,children:`Deduplicated toast`}),`
`,e(a.p,{children:[`When you upsert the same toast by `,n(a.code,{children:`id`}),`, the `,n(a.code,{children:`updateKey`}),` property increments so a custom renderer can replay a visual animation. This demo alternates CSS animation names from `,n(a.code,{children:`updateKey`}),`, which keeps the same toast mounted while replaying the pulse.`]}),`
`,n(s,{preview:n(Dt,{}),title:`DeduplicateToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function DeduplicateToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <style>{\`
        @keyframes toast-pulse-even { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }
        @keyframes toast-pulse-odd { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }
      \`}</style>
      <PulseToastButton />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function PulseToastButton(): JSX.Element {
  const toastManager = Toast.useToastManager()

  function createToast() {
    toastManager.add({
      id: 'save-status',
      title: 'Draft saved',
      description: 'Click again while it is visible to replay the pulse.',
    })
  }

  return (
    <button
      type="button"
      onClick={createToast}
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
    >
      Save draft
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return <For each={toastManager.toasts}>{(toast) => <PulseToastItem toast={toast} />}</For>
}

function PulseToastItem(props: { toast: Toast.Root.ToastObject }): JSX.Element {
  const pulseStyle = () => {
    // New toasts start with \`updateKey: 0\`, so the first add skips the replay pulse.
    if (!props.toast.updateKey) {
      return undefined
    }
    return {
      animation:
        props.toast.updateKey % 2 === 0
          ? 'toast-pulse-even 0.28s ease'
          : 'toast-pulse-odd 0.28s ease',
    }
  }

  return (
    <Toast.Root
      toast={props.toast}
      style={pulseStyle()}
      class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
    >
      <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <Toast.Title class="text-sm font-bold" />
          <Toast.Description class="text-sm" />
        </div>
        <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
          Dismiss
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DeduplicateToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">style</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`</span></span>
<span class="line"><span class="__shiki_141hbl">        @keyframes toast-pulse-even { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }</span></span>
<span class="line"><span class="__shiki_141hbl">        @keyframes toast-pulse-odd { 0%, 100% { scale: 1; } 50% { scale: 1.04; } }</span></span>
<span class="line"><span class="__shiki_141hbl">      \`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">style</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PulseToastButton</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PulseToastButton</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> createToast</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      id: </span><span class="__shiki_141hbl">'save-status'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Draft saved'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'Click again while it is visible to replay the pulse.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">createToast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Save draft</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">PulseToastItem</span><span class="__shiki_29s5v0"> toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PulseToastItem</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Toast</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ToastObject</span><span class="__shiki_1zt9fc"> })</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> pulseStyle</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1cd83c">    // New toasts start with \`updateKey: 0\`, so the first add skips the replay pulse.</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">props.toast.updateKey) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      animation:</span></span>
<span class="line"><span class="__shiki_1zt9fc">        props.toast.updateKey </span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1xjoh3"> 2</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_141hbl"> 'toast-pulse-even 0.28s ease'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_141hbl"> 'toast-pulse-odd 0.28s ease'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">pulseStyle</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`varying-heights`,children:`Varying heights`}),`
`,e(a.p,{children:[`Toasts with varying heights are stacked by clamping every toast's height to the frontmost toast at index 0 using the `,n(a.code,{children:`--toast-frontmost-height`}),` CSS variable, while the `,n(a.code,{children:`data-behind`}),` attribute hides the content of the toasts behind it.
Avoid sizing `,n(a.code,{children:`<Toast.Content>`}),` to the root's height (such as `,n(a.code,{children:`height: 100%`}),`), as resizing it alongside the root cancels the root's height transition.`]}),`
`,n(s,{preview:n(Nt,{}),title:`VaryingHeightsToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function VaryingHeightsToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <ToastButton />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function ToastButton(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let count = 0

  function createToast() {
    count += 1
    const description = TEXTS[Math.floor(Math.random() * TEXTS.length)]
    toastManager.add({
      title: \`Toast \${count} created\`,
      description,
    })
  }

  return (
    <button
      type="button"
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
      onClick={createToast}
    >
      Create varying height toast
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <Toast.Title class="text-sm font-bold" />
              <Toast.Description class="text-sm" />
            </div>
            <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
              Dismiss
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}

const TEXTS = [
  'Short message.',
  'A bit longer message that spans two lines.',
  'This is a longer description that intentionally takes more vertical space to demonstrate stacking with varying heights.',
  'An even longer description that should span multiple lines so we can verify the clamped collapsed height and smooth expansion animation when hovering or focusing the viewport.',
]`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> VaryingHeightsToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToastButton</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-auto right-[1rem] bottom-[1rem] z-1 mx-auto w-[calc(100vw-2rem)] sm:right-[2rem] sm:bottom-[2rem] sm:w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastButton</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> count </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> createToast</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    count </span><span class="__shiki_1k5ro0">+=</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> description</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> TEXTS</span><span class="__shiki_1zt9fc">[Math.</span><span class="__shiki_27bdsv">floor</span><span class="__shiki_1zt9fc">(Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> TEXTS</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1zt9fc">)]</span></span>
<span class="line"><span class="__shiki_1zt9fc">    toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">\`Toast \${</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">} created\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">createToast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Create varying height toast</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] absolute right-0 bottom-0 left-auto z-[calc(1000-var(--toast-index))] mr-0 h-(--height) w-full origin-bottom [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TEXTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'Short message.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'A bit longer message that spans two lines.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'This is a longer description that intentionally takes more vertical space to demonstrate stacking with varying heights.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'An even longer description that should span multiple lines so we can verify the clamped collapsed height and smooth expansion animation when hovering or focusing the viewport.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`custom-position`,children:`Custom position`}),`
`,e(a.p,{children:[`The position of the toasts is controlled by your own CSS.
To change the toasts' position, you can modify the `,n(a.code,{children:`.Viewport`}),` and `,n(a.code,{children:`.Root`}),` styles.
A more general component could accept a `,n(a.code,{children:`data-position`}),` attribute, which the CSS handles for each variation.
The following shows a top-center position:`]}),`
`,n(s,{preview:n(st,{}),title:`PositionToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Toast } from '@subf/ui/toast'
import { For } from 'solid-js'

export function PositionToastDemo(): JSX.Element {
  return (
    <Toast.Provider>
      <ToastButton />
      <Toast.Portal>
        <Toast.Viewport class="fixed top-[1rem] right-0 bottom-auto left-0 z-1 mx-auto w-[calc(100vw-2rem)] max-w-[22.5rem]">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function ToastButton(): JSX.Element {
  const toastManager = Toast.useToastManager()
  let count = 0

  function createToast() {
    count += 1
    toastManager.add({
      title: \`Toast \${count} created\`,
      description: 'This is a toast notification.',
    })
  }

  return (
    <button
      type="button"
      class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"
      onClick={createToast}
    >
      Create toast
    </button>
  )
}

function ToastList(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <For each={toastManager.toasts}>
      {(toast) => (
        <Toast.Root
          toast={toast}
          swipeDirection="up"
          class="[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)+(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))] absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto h-(--height) w-full origin-top [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:bottom-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(-150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
        >
          <Toast.Content class="flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100">
            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <Toast.Title class="text-sm font-bold" />
              <Toast.Description class="text-sm" />
            </div>
            <Toast.Close class="flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400">
              Dismiss
            </Toast.Close>
          </Toast.Content>
        </Toast.Root>
      )}
    </For>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PositionToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToastButton</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed top-[1rem] right-0 bottom-auto left-0 z-1 mx-auto w-[calc(100vw-2rem)] max-w-[22.5rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ToastList</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastButton</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> count </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> createToast</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    count </span><span class="__shiki_1k5ro0">+=</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">    toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">\`Toast \${</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">} created\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'This is a toast notification.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">createToast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Create toast</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ToastList</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          swipeDirection</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"up"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)+(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))] absolute top-0 right-0 left-0 z-[calc(1000-var(--toast-index))] mx-auto h-(--height) w-full origin-top [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] select-none after:absolute after:bottom-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:opacity-0 data-[expanded]:h-(--toast-height) data-[expanded]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))] data-[limited]:opacity-0 data-[starting-style]:[transform:translateY(-150%)] [&#x26;[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)] data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-[expanded]:data-[ending-style]:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-4 overflow-hidden p-3 transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[behind]:opacity-0 data-[expanded]:opacity-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-w-0 flex-1 flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 shrink-0 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 py-0 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Dismiss</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`anchored-toasts`,children:`Anchored toasts`}),`
`,e(a.p,{children:[`Toasts can be anchored to a specific element using `,n(a.code,{children:`<Toast.Positioner>`}),` and the `,n(a.code,{children:`positionerProps`}),` option when adding a toast. This is useful for showing contextual feedback like transient "Copied" toasts that appear near the button that triggered the action.`]}),`
`,n(s,{preview:n(pt,{}),title:`AnchoredToast.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Button } from '@subf/ui/button'
import { Toast } from '@subf/ui/toast'
import { createSignal, For, Show } from 'solid-js'

const anchoredToastManager = Toast.createToastManager()

export function AnchoredToastDemo(): JSX.Element {
  return (
    <Toast.Provider toastManager={anchoredToastManager}>
      <AnchoredToasts />
      <CopyButton />
    </Toast.Provider>
  )
}

function CopyButton(): JSX.Element {
  const [copied, setCopied] = createSignal(false)
  let buttonEl: HTMLButtonElement | undefined

  function handleCopy() {
    setCopied(true)

    anchoredToastManager.add({
      description: 'Copied',
      positionerProps: {
        anchor: buttonEl,
        sideOffset: 10,
      },
      timeout: 1500,
      onClose() {
        setCopied(false)
      },
    })
  }

  return (
    <Button
      ref={(el) => {
        buttonEl = el
      }}
      class="flex h-8 w-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      disabled={copied()}
      focusableWhenDisabled
    >
      <Show when={copied()} fallback={<ClipboardIcon />}>
        <CheckIcon />
      </Show>
    </Button>
  )
}

function AnchoredToasts(): JSX.Element {
  const toastManager = Toast.useToastManager()
  return (
    <Toast.Portal>
      <Toast.Viewport class="outline-0">
        <For each={toastManager.toasts}>
          {(toast) => (
            <Toast.Positioner toast={toast} class="z-[calc(1000-var(--toast-index))]">
              <Toast.Root
                toast={toast}
                class="w-max origin-(--transform-origin) border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"
              >
                <Toast.Content>
                  <Toast.Description />
                </Toast.Content>
              </Toast.Root>
            </Toast.Positioner>
          )}
        </For>
      </Toast.Viewport>
    </Toast.Portal>
  )
}

function ClipboardIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      class="block"
      {...props}
    >
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    </svg>
  )
}

function CheckIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toast } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toast'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> anchoredToastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">createToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AnchoredToastDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_29s5v0"> toastManager</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">anchoredToastManager</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">AnchoredToasts</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">CopyButton</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CopyButton</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">copied</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setCopied</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> buttonEl</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> HTMLButtonElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> handleCopy</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setCopied</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    anchoredToastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'Copied'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      positionerProps: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        anchor: buttonEl,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        sideOffset: </span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      timeout: </span><span class="__shiki_1xjoh3">1500</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">      onClose</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setCopied</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Button</span></span>
<span class="line"><span class="__shiki_29s5v0">      ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">el</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        buttonEl </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> el</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 w-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleCopy</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Copy to clipboard"</span></span>
<span class="line"><span class="__shiki_29s5v0">      disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">copied</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      focusableWhenDisabled</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">copied</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">ClipboardIcon</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> AnchoredToasts</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toastManager.toasts</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">toast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toast.Positioner</span><span class="__shiki_29s5v0"> toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-[calc(1000-var(--toast-index))]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Toast.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">                toast</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">toast</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-max origin-(--transform-origin) border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Toast.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Toast.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Toast.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toast.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toast.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ClipboardIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">rect</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"4"</span><span class="__shiki_29s5v0"> x</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> y</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"2"</span><span class="__shiki_29s5v0"> rx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_29s5v0"> ry</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,e(a.p,{children:[`Anchored toasts should be rendered in a separate `,n(a.code,{children:`<Toast.Provider>`}),` from stacked toasts. A global toast manager can be created for each to manage them separately throughout your app:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> anchoredToastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">createToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> stackedToastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">createToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> App</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_29s5v0"> toastManager</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">anchoredToastManager</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">AnchoredToasts</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_29s5v0"> toastManager</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">stackedToastManager</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">StackedToasts</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toast.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1cd83c">/* App content */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`const anchoredToastManager = Toast.createToastManager()
const stackedToastManager = Toast.createToastManager()

function App() {
  return (
    <>
      <Toast.Provider toastManager={anchoredToastManager}>
        <AnchoredToasts />
      </Toast.Provider>
      <Toast.Provider toastManager={stackedToastManager}>
        <StackedToasts />
      </Toast.Provider>

      {/* App content */}
    </>
  )
}`,title:`Mixing stacked and anchored toasts`}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`provider`,children:`Provider`}),`
`,n($.Provider,{}),`
`,n(a.h3,{id:`portal`,children:`Portal`}),`
`,n($.Portal,{}),`
`,n(a.h3,{id:`viewport`,children:`Viewport`}),`
`,n($.Viewport,{}),`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`content`,children:`Content`}),`
`,n($.Content,{}),`
`,n(a.h3,{id:`title`,children:`Title`}),`
`,n($.Title,{}),`
`,n(a.h3,{id:`description`,children:`Description`}),`
`,n($.Description,{}),`
`,n(a.h3,{id:`action`,children:`Action`}),`
`,n($.Action,{}),`
`,n(a.h3,{id:`close`,children:`Close`}),`
`,n($.Close,{}),`
`,n(a.h3,{id:`positioner`,children:`Positioner`}),`
`,n($.Positioner,{}),`
`,n(a.h3,{id:`arrow`,children:`Arrow`}),`
`,n($.Arrow,{}),`
`,n(a.h2,{id:`use-toast-manager`,children:`useToastManager`}),`
`,e(a.p,{children:[`Manages toasts, called inside of a `,n(a.code,{children:`<Toast.Provider>`}),`.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span></code></pre>`,lang:`tsx`,code:`const toastManager = Toast.useToastManager()`,title:`Usage`}),`
`,n($.useToastManager,{}),`
`,e(a.h3,{id:`add-method`,children:[n(a.code,{children:`add`}),` method`]}),`
`,n(a.p,{children:`Creates a toast by adding it to the toast list.`}),`
`,e(a.p,{children:[`If you pass an `,n(a.code,{children:`id`}),` that already exists, the existing toast is updated in place instead of creating a duplicate.`]}),`
`,e(a.p,{children:[`Returns a `,n(a.code,{children:`toastId`}),` that can be used to update or close the toast later.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> toastId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  description: </span><span class="__shiki_141hbl">'Hello, world!'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">})</span></span></code></pre>`,lang:`tsx`,code:`const toastId = toastManager.add({
  description: 'Hello, world!',
})`,title:`Usage`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> App</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> toastManager</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Toast.</span><span class="__shiki_27bdsv">useToastManager</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">      type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        toastManager.</span><span class="__shiki_27bdsv">add</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1zt9fc">          description: </span><span class="__shiki_141hbl">'Hello, world!'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        })</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Add toast</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`function App() {
  const toastManager = Toast.useToastManager()
  return (
    <button
      type="button"
      onClick={() => {
        toastManager.add({
          description: 'Hello, world!',
        })
      }}
    >
      Add toast
    </button>
  )
}`,title:`Example`}),`
`,e(a.p,{children:[`For high priority toasts, the `,n(a.code,{children:`title`}),` and `,n(a.code,{children:`description`}),` strings are what are used to announce the toast to screen readers.
Screen readers do not announce any extra content rendered inside `,n(a.code,{children:`<Toast.Root>`}),`, including the `,n(a.code,{children:`<Toast.Title>`}),` or `,n(a.code,{children:`<Toast.Description>`}),` components, unless they intentionally navigate to the toast viewport.`]}),`
`,e(a.h3,{id:`update-method`,children:[n(a.code,{children:`update`}),` method`]}),`
`,n(a.p,{children:`Updates the toast with new options.`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">toastManager.</span><span class="__shiki_27bdsv">update</span><span class="__shiki_1zt9fc">(toastId, {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  description: </span><span class="__shiki_141hbl">'New description'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">})</span></span></code></pre>`,lang:`tsx`,code:`toastManager.update(toastId, {
  description: 'New description',
})`,title:`Usage`}),`
`,e(a.p,{children:[`Options replace the corresponding values of the toast, including custom `,n(a.code,{children:`data`}),`, which is replaced as a whole. To derive the update from the current state of the toast, pass a function instead. It receives the current toast and returns the options to apply. Custom `,n(a.code,{children:`data`}),` is `,n(a.code,{children:`undefined`}),` when the toast has none yet:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">toastManager.</span><span class="__shiki_27bdsv">update</span><span class="__shiki_1zt9fc">(toastId, (</span><span class="__shiki_2c9pt5">prevToast</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({</span></span>
<span class="line"><span class="__shiki_1zt9fc">  data: prevToast.data </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">prevToast.data, progress: </span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">}))</span></span></code></pre>`,lang:`tsx`,code:`toastManager.update(toastId, (prevToast) => ({
  data: prevToast.data && { ...prevToast.data, progress: 100 },
}))`,title:`Deriving the update from the current toast`}),`
`,e(a.h3,{id:`close-method`,children:[n(a.code,{children:`close`}),` method`]}),`
`,n(a.p,{children:`Closes the toast, removing it from the toast list after any animations complete.`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">toastManager.</span><span class="__shiki_27bdsv">close</span><span class="__shiki_1zt9fc">(toastId)</span></span></code></pre>`,lang:`tsx`,code:`toastManager.close(toastId)`,title:`Usage`}),`
`,n(a.p,{children:`Or you can close all toasts at once by not passing an ID:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">toastManager.</span><span class="__shiki_27bdsv">close</span><span class="__shiki_1zt9fc">()</span></span></code></pre>`,lang:`tsx`,code:`toastManager.close()`,title:`Close all toasts`}),`
`,e(a.h3,{id:`promise-method`,children:[n(a.code,{children:`promise`}),` method`]}),`
`,e(a.p,{children:[`Creates an asynchronous toast with three possible states: `,n(a.code,{children:`loading`}),`, `,n(a.code,{children:`success`}),`, and `,n(a.code,{children:`error`}),`.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> promise</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> toastManager.</span><span class="__shiki_27bdsv">promise</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1k5ro0">  new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> resolve</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'world!'</span><span class="__shiki_1zt9fc">), </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1cd83c">    // Each is a shortcut for the \`description\` option</span></span>
<span class="line"><span class="__shiki_1zt9fc">    loading: </span><span class="__shiki_141hbl">'Loading…'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    success</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">data</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`Hello \${</span><span class="__shiki_1zt9fc">data</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    error</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">err</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`Error: \${</span><span class="__shiki_1zt9fc">err</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span></code></pre>`,lang:`tsx`,code:`const promise = toastManager.promise(
  new Promise((resolve) => {
    setTimeout(() => resolve('world!'), 1000)
  }),
  {
    // Each is a shortcut for the \`description\` option
    loading: 'Loading…',
    success: (data) => \`Hello \${data}\`,
    error: (err) => \`Error: \${err}\`,
  },
)`,title:`Description configuration`}),`
`,e(a.p,{children:[`The `,n(a.code,{children:`loading`}),` state accepts the `,n(a.code,{children:`add`}),` method options. The `,n(a.code,{children:`success`}),` and `,n(a.code,{children:`error`}),` states accept the `,n(a.code,{children:`update`}),` method options:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> promise</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> toastManager.</span><span class="__shiki_27bdsv">promise</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1k5ro0">  new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> resolve</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'world!'</span><span class="__shiki_1zt9fc">), </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    loading: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      id: </span><span class="__shiki_141hbl">'my-toast'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Loading…'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'The promise is loading.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    success: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Success'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'The promise resolved successfully.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    error: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      title: </span><span class="__shiki_141hbl">'Error'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      description: </span><span class="__shiki_141hbl">'The promise rejected.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      actionProps: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        children: </span><span class="__shiki_141hbl">'Contact support'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">        onClick</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1cd83c">          // Redirect to support page</span></span>
<span class="line"><span class="__shiki_1zt9fc">        },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span></code></pre>`,lang:`tsx`,code:`const promise = toastManager.promise(
  new Promise((resolve) => {
    setTimeout(() => resolve('world!'), 1000)
  }),
  {
    loading: {
      id: 'my-toast',
      title: 'Loading…',
      description: 'The promise is loading.',
    },
    success: {
      title: 'Success',
      description: 'The promise resolved successfully.',
    },
    error: {
      title: 'Error',
      description: 'The promise rejected.',
      actionProps: {
        children: 'Contact support',
        onClick() {
          // Redirect to support page
        },
      },
    },
  },
)`,title:`Method options configuration`}),`
`,e(a.p,{children:[`Providing `,n(a.code,{children:`loading.id`}),` lets you update or close the toast by that ID. Reusing an ID updates the existing toast in place instead of adding another.`]}),`
`,n(a.h2,{id:`create-toast-manager`,children:`createToastManager`}),`
`,n($.createToastManager,{})]})}function Rt(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Lt,e)})):Lt(e)}function zt(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Bt=e=>n(Rt,Object.assign({frontmatter:Ht,headings:Ut,routePath:`/components/toast`,path:`components/toast/index`},e)),Vt={info:{title:`Toast`,description:`Generates accessible toast notifications with queueing, limit handling, auto-dismiss timers that pause on hover, focus, or tab switches, swipe-to-dismiss, promise tracking, and optional anchor positioning.`,section:`Components`},metadata:{title:`Toast — @subf/ui`,description:`Generates accessible toast notifications with queueing, limit handling, auto-dismiss timers that pause on hover, focus, or tab switches, swipe-to-dismiss, promise tracking, and optional anchor positioning.`,meta:[{property:`og:title`,content:`Toast — @subf/ui`},{property:`og:description`,content:`Generates accessible toast notifications with queueing, limit handling, auto-dismiss timers that pause on hover, focus, or tab switches, swipe-to-dismiss, promise tracking, and optional anchor positioning.`},{property:`og:url`,content:`https://ui.subf.dev/components/toast`},{name:`twitter:title`,content:`Toast — @subf/ui`},{name:`twitter:description`,content:`Generates accessible toast notifications with queueing, limit handling, auto-dismiss timers that pause on hover, focus, or tab switches, swipe-to-dismiss, promise tracking, and optional anchor positioning.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/toast`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/toast`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/toast.md`}]}},Ht={title:`Toast`,description:`Generates accessible toast notifications with queueing, limit handling, auto-dismiss timers that pause on hover, focus, or tab switches, swipe-to-dismiss, promise tracking, and optional anchor positioning.`,section:`Components`,package:`@subf/ui/toast`,baseUi:`https://base-ui.com/react/components/toast`},Ut=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`General usage`,slug:`general-usage`},{depth:2,text:`Global manager`,slug:`global-manager`},{depth:2,text:`Stacking and animations`,slug:`stacking-and-animations`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Undo action`,slug:`undo-action`},{depth:3,text:`Promise`,slug:`promise`},{depth:3,text:`Custom`,slug:`custom`},{depth:3,text:`Deduplicated toast`,slug:`deduplicated-toast`},{depth:3,text:`Varying heights`,slug:`varying-heights`},{depth:3,text:`Custom position`,slug:`custom-position`},{depth:3,text:`Anchored toasts`,slug:`anchored-toasts`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Provider`,slug:`provider`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Title`,slug:`title`},{depth:3,text:`Description`,slug:`description`},{depth:3,text:`Action`,slug:`action`},{depth:3,text:`Close`,slug:`close`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:2,text:`useToastManager`,slug:`use-toast-manager`},{depth:3,text:`add method`,slug:`add-method`},{depth:3,text:`update method`,slug:`update-method`},{depth:3,text:`close method`,slug:`close-method`},{depth:3,text:`promise method`,slug:`promise-method`},{depth:2,text:`createToastManager`,slug:`create-toast-manager`}];export{Bt as default,Ht as frontmatter,Ut as headings,Vt as route};