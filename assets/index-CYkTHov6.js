import{$ as e,D as t,I as n,Ot as r,X as i,Y as a,a as o,at as s,g as c,h as l,j as u,ot as d,p as f,q as p,st as m,w as h,z as g}from"./base-CtiRzem-.js";import{i as _,n as v,r as y,t as b}from"./mdx-cVbaT4iO.js";import{t as x}from"./createTypes-BAt7aK4R.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./create-context-provider-BfYNfVM-.js";import{t as ee}from"./controllable-value-Ce51zEPh.js";import{t as w}from"./dom-C0Hnzuea.js";import{t as T}from"./outside-press-BJApAFHD.js";import{i as E,n as D,r as O}from"./overlay-stack-BPHvYrXo.js";import{t as te}from"./safe-polygon-CIoKSyCh.js";import{t as k}from"./reasons-9a1L_1WR.js";import{t as A}from"./timeout-manager-9gUtSt1O.js";import{t as ne}from"./transition-status-DPZFcWue.js";import{r as j}from"./utils-DVz5acw5.js";import{t as M}from"./events-BWBjnaDp.js";import{i as N,n as P,r as F,t as re}from"./placement-BXKOoyR9.js";import{t as ie}from"./handle-WjCjgBUa.js";function I(e,t,n){let r=!1;return S(e,t,n,{preventUnmountOnClose(){r=!0},isUnmountPrevented(){return r}})}var[ae,,L]=C(`PreviewCardRoot`);function R(){let e=L();if(!e)throw Error(`Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>.`);return e}function oe(t){let n=L(),o=j(void 0,`preview-card-root`)(),[s,c]=ee({value:()=>t.open,defaultValue:()=>t.defaultOpen??!1,onChange(e,n){t.onOpenChange?.(e,n)}}),[l,u]=e(!1),d=ne({open:s,onOpenChangeComplete(e){(e||!r(l))&&t.onOpenChangeComplete?.(e)}}),f=i(()=>d.mounted()||l()),[h,g]=e(void 0),[_,v]=e(void 0),[y,b]=e(r(()=>t.triggerId??t.defaultTriggerId??null)),[x,S]=e(void 0),[C,M]=e(void 0),[N,P]=e(void 0),[F,re]=e(void 0),[ie,R]=e(void 0),[oe,se]=e(0),[ce,le]=e(300),[ue,z]=e(void 0),[B,de]=e(`bottom`),[fe,pe]=e(`center`),V=!1,H=!1,U=!1,W=A(),G=A(),K=new Map,q=new Set,J=i(()=>t.triggerId===void 0?y():t.triggerId);function Y(e){b(e)}function me(e){let n=K.get(e);if(n)return n;let i=r(()=>t.handle)?.getTrigger(e);if(i)return{id:i.id,element:i.element,payload:i.payload,closeDelay:()=>300}}let he=i(()=>{oe();let e=J();if(e!=null){let t=me(e);if(t)return t.payload()}return ie()});function ge(){let e=r(x);e&&M(e.getBoundingClientRect())}function X(e){if(!e)return!1;let t=r(N),n=r(F);if(t&&w(t,e)||n&&w(n,e))return!0;for(let t of q)if(r(t.open)&&t.isNodeInPopupSubtree(e))return!0;return!1}function _e(){n&&(n.cancelPendingClose(),n.stopSafePolygonTracking(),n.notifyAncestorPointerEnter())}function ve(e){if(!r(s))return;let t=e.relatedTarget,i=r(x);if(i&&t&&w(i,t)||X(t)||!V||H||U)return;let a=r(ce);a>0?Ce(a,()=>{!H&&!U&&Q(!1,I(k.triggerHover,e))}):Q(!1,I(k.triggerHover,e)),n?.handleSubtreeMouseLeave(e)}let ye;function Z(){ye?.(),ye=void 0}function be(e,t){Z();let n=r(x),i=r(N)??r(F);if(!n||!i)return;let a=n.ownerDocument,o=n=>{if(!r(s)){Z();return}let i=n.target,a=r(x);if(a&&i&&w(a,i)||X(i)){Z();return}let o=r(N)??r(F);a&&o&&te(n,r(B),a,o,e)||(Z(),t>0?Ce(t,()=>{!H&&!U&&Q(!1,I(k.triggerHover,n))}):Q(!1,I(k.triggerHover,n)))};a.addEventListener(`mousemove`,o),ye=()=>{a.removeEventListener(`mousemove`,o)}}m(()=>{Z(),W.clear(),G.clear()});function xe(e,t){G.clear(),W.start(e,t)}function Se(){W.clear()}function Ce(e,t){W.clear(),G.start(e,t)}function we(){G.clear()}function Q(e,n){e?(G.clear(),Z(),u(!1)):(W.clear(),Z());let i=r(s),a=n;if(e&&i&&n.trigger){if(r(()=>t.onOpenChange?.(!0,n)),n.isCanceled)return;v(n.reason),n.reason===k.triggerHover&&(V=!0)}else c(e,n)&&(v(n.reason),e?V=n.reason===k.triggerHover:(V=!1,z(void 0),a.isUnmountPrevented?.()&&u(!0)))}function Te(e){return K.set(e.id,e),se(e=>e+1),()=>{K.get(e.id)===e&&K.delete(e.id),r(J)===e.id&&(W.clear(),r(s)&&Q(!1,I(k.none)))}}function Ee(e){return q.add(e),()=>{q.delete(e)}}a(()=>({id:J(),isOpen:s(),handle:t.handle}),({id:e,isOpen:t})=>{if(e==null)return;let n=me(e);if(!n)return;let i=r(n.element);i&&S(i);let a=r(n.payload);a!==void 0&&R(()=>a)}),a(s,e=>{e||(z(void 0),V=!1)});let $={contentElement:N,triggerElement:x};a(()=>({isOpen:s(),popup:N()}),({isOpen:e,popup:t})=>{if(e&&t)return r(()=>E($))}),a(s,e=>{if(!e)return;let t=r(N)?.ownerDocument??r(x)?.ownerDocument??document,n=e=>{if(e.key!==`Escape`||r(N)&&!O($))return;let t=I(k.escapeKey,e,r(x));g(`dismiss`),Q(!1,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()},i=T({isEnabled:()=>r(s)&&(!r(N)||O($)),isInside:e=>{if(X(e))return!0;let t=r(x);return!!(t&&w(t,e)||r(N)&&D($,e))},onPress(e){let t=I(k.outsidePress,e,r(x));g(`dismiss`),Q(!1,t)}});return t.addEventListener(`keydown`,n),t.addEventListener(`pointerdown`,i.pointerdown),t.addEventListener(`pointermove`,i.pointermove),t.addEventListener(`pointerup`,i.pointerup),t.addEventListener(`pointercancel`,i.pointercancel),()=>{t.removeEventListener(`keydown`,n),t.removeEventListener(`pointerdown`,i.pointerdown),t.removeEventListener(`pointermove`,i.pointermove),t.removeEventListener(`pointerup`,i.pointerup),t.removeEventListener(`pointercancel`,i.pointercancel),i.dispose()}});let De={unmount(){u(!1),r(s)||t.onOpenChangeComplete?.(!1)},close(){Q(!1,I(k.imperativeAction))}};a(()=>t.actionsRef,e=>{e?.(De)});function Oe(e){if(e===null){Y(null),S(void 0),z(void 0),Q(!0,I(k.imperativeAction));return}let t=me(e);if(ge(),Y(e),z(void 0),t){S(r(t.element));let e=r(t.payload);R(()=>e)}else S(void 0);Q(!0,I(k.imperativeAction,void 0,t?r(t.element):void 0))}function ke(e){R(()=>e),z(void 0),Q(!0,I(k.imperativeAction))}let Ae={rootId:o,open:s,mounted:f,transitionStatus:d.transitionStatus,transition:d,instantType:h,setInstantType:g,lastOpenChangeReason:_,openedByTriggerHover:()=>V,activeTriggerId:J,setActiveTriggerId:Y,triggerElement:x,setTriggerElement:S,previousTriggerRect:C,capturePreviousTriggerRect:ge,popupElement:N,setPopupElement:P,positionerElement:F,setPositionerElement:re,payload:he,setPayload:e=>R(()=>e),closeDelay:ce,setCloseDelay:le,inlineRectCoords:ue,setInlineRectCoords:z,side:B,setSide:de,align:fe,setAlign:pe,isPointerInPopup:()=>H,setIsPointerInPopup:e=>{H=e},isPointerInTrigger:()=>U,setIsPointerInTrigger:e=>{U=e},registerTrigger:Te,registerChild:Ee,isNodeInPopupSubtree:X,notifyAncestorPointerEnter:_e,handleSubtreeMouseLeave:ve,setOpen:Q,scheduleOpen:xe,cancelPendingOpen:Se,scheduleClose:Ce,cancelPendingClose:we,startSafePolygonTracking:be,stopSafePolygonTracking:Z};a(()=>n,e=>{if(e)return e.registerChild(Ae)});let je={context:Ae,openByTrigger:Oe,openWithPayload:ke,close:De.close},Me=r(()=>t.handle);Me&&Me.registerRootSync(je),a(()=>t.handle,e=>{if(e)return e.attachRoot(je)});let Ne=()=>{let e=t.children;return typeof e==`function`?r(()=>e({get payload(){return he()}})):e};return p(ae,{value:Ae,get children(){return Ne()}})}var[se,,ce]=C(`PreviewCardPortal`);function le(){let e=ce();if(!e)throw Error(`Base UI: <PreviewCard.Portal> is missing.`);return e}function ue(e){let n=R(),r=()=>!!e.keepMounted,i=()=>r()||n.mounted();return t(()=>t(()=>!!i())()?p(se,{value:r,get children(){return p(o,{get mount(){return e.container??void 0},get children(){return e.children}})}}):void 0)}var z=g(`<a>`);function B(o){let c=L(),h=i(()=>o.handle?o.handle.activeRoot()?.context:c);if(!o.handle&&!c)throw Error(`Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.`);let g=j(()=>o.id,`preview-card-trigger`),[_,v]=e(void 0),y,b=!1,x=i(()=>o.delay??600),S=i(()=>o.closeDelay??300),C=i(()=>{let e=h();if(!e||!e.open())return!1;let t=e.activeTriggerId();return t===null?e.triggerElement()===_()||e.triggerElement()===void 0:t===g()});a(_,e=>{if(!e)return;let t=e.ownerDocument.defaultView;if(!t)return;let n=()=>{e.ownerDocument.activeElement===e&&(b=!0)};return t.addEventListener(`blur`,n),()=>{t.removeEventListener(`blur`,n)}}),a(()=>({id:g(),handle:o.handle}),({id:e,handle:t})=>{let n={id:e,element:_,payload:()=>o.payload,closeDelay:S};if(t){let i=t.registerTrigger(n);return()=>{i();let t=r(h);t&&r(t.activeTriggerId)===e&&(t.cancelPendingOpen(),r(t.open)&&t.setOpen(!1,I(k.none)))}}let i=c;if(i)return i.registerTrigger(n)}),a(()=>({el:_(),ctx:h()}),({el:e,ctx:t})=>{e&&t&&(r(t.triggerElement)||t.setTriggerElement(e))}),m(()=>{let e=r(h);e&&r(e.activeTriggerId)===r(g)&&e.cancelPendingOpen()});function ee(){return y===`touch`}function T(e,t){let n=r(h),i=r(_);if(!n||!i)return;let a=r(g);r(n.activeTriggerId)!==a&&n.capturePreviousTriggerRect(),n.setActiveTriggerId(a),n.setTriggerElement(i),n.setPayload(r(()=>o.payload)),n.setCloseDelay(r(S)),e===k.triggerFocus?(n.setInlineRectCoords(void 0),n.setInstantType(`focus`)):n.setInstantType(void 0),n.setOpen(!0,I(e,t,i))}let E=e=>{y=e.pointerType},D=e=>{y=e.pointerType},O=e=>{if(ee())return;let t=r(h);if(!t||(t.setIsPointerInTrigger(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),r(C)))return;if(t.setInlineRectCoords({x:e.clientX,y:e.clientY}),r(t.open)||r(t.mounted)){T(k.triggerHover,e);return}let n=r(x);n<=0?T(k.triggerHover,e):t.scheduleOpen(n,()=>{r(_)?.isConnected&&T(k.triggerHover,e)})},te=e=>{let t=r(h);t&&(r(C)||t.setInlineRectCoords({x:e.clientX,y:e.clientY}))},A=e=>{y=void 0;let t=r(h);if(!t||(t.setIsPointerInTrigger(!1),t.cancelPendingOpen(),!r(C)))return;let n=e.relatedTarget;if(t.isNodeInPopupSubtree(n))return;let i=r(S),a=r(t.popupElement),o=[e.clientX,e.clientY];if(a){let e=a.getBoundingClientRect();if(e.width>0||e.height>0){t.startSafePolygonTracking(o,i);return}}i>0?t.scheduleClose(i,()=>{!r(t.isPointerInPopup)&&!r(t.isPointerInTrigger)&&t.setOpen(!1,I(k.triggerHover,e))}):t.setOpen(!1,I(k.triggerHover,e))},ne=e=>{if(b){b=!1;return}let t=r(h);if(!t||(t.cancelPendingClose(),r(C)))return;if(r(t.open)){T(k.triggerFocus,e);return}let n=r(x);n<=0?T(k.triggerFocus,e):t.scheduleOpen(n,()=>{r(_)?.isConnected&&T(k.triggerFocus,e)})},N=e=>{let t=r(h);if(!t||(t.cancelPendingOpen(),!r(C)))return;let n=e.relatedTarget,i=r(t.popupElement);if(i&&n&&w(i,n))return;let a=r(S);a>0?t.scheduleClose(a,()=>{t.setOpen(!1,I(k.triggerFocus,e))}):t.setOpen(!1,I(k.triggerFocus,e))},P=()=>({open:C()}),F=d(o,`render`,`class`,`style`,`ref`,`handle`,`payload`,`delay`,`closeDelay`,`id`,`onPointerEnter`,`onPointerDown`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onFocus`,`onBlur`),re={get open(){return C()}};return p(e=>{if(typeof o.render==`function`)return r(()=>o.render(e,re));if(typeof o.render==`string`){let t=f(()=>o.render);return p(t,e)}var t=l(z);return n(t,e,!1),u(),t},s({get id(){return g()},get"data-popup-open"(){return C()?``:void 0}},F,{ref:[o.ref,e=>v(e)],get class(){return t(()=>typeof o.class==`function`)()?o.class(P()):o.class},get style(){return t(()=>typeof o.style==`function`)()?o.style(P()):o.style},get onPointerEnter(){return M(o.onPointerEnter,E)},get onPointerDown(){return M(o.onPointerDown,D)},get onMouseEnter(){return M(o.onMouseEnter,O)},get onMouseMove(){return M(o.onMouseMove,te)},get onMouseLeave(){return M(o.onMouseLeave,A)},get onFocus(){return M(o.onFocus,ne)},get onBlur(){return M(o.onBlur,N)}}))}var[de,,fe]=C(`PreviewCardPositioner`);function pe(){let e=fe();if(!e)throw Error(`Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.`);return e}var V=g(`<div>`),H=()=>!1;function U(o){let c=R(),m=le(),[h,g]=e(void 0),[_,v]=e(void 0),[y,b]=e(void 0),x=()=>(y()?.centerOffset??0)!==0;a(h,e=>(c.setPositionerElement(e),()=>{c.setPositionerElement(void 0)}));let S=i(()=>o.side??`bottom`),C=i(()=>o.align??`center`),[ee,w]=e(void 0),[T,E]=e(void 0),D=i(()=>ee()??S()),O=i(()=>T()??C());a(()=>({s:S(),a:C()}),()=>{w(void 0),E(void 0)}),a(()=>({s:D(),a:O()}),({s:e,a:t})=>{c.setSide(e),c.setAlign(t)}),a(()=>({node:h(),mounted:c.mounted()}),({node:e,mounted:t})=>{if(!e||!t)return;let n=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${n.width}px`),e.style.setProperty(`--positioner-height`,`${n.height}px`)});let te=i(()=>{let e=o.collisionPadding;return typeof e==`number`?e:e&&typeof e==`object`?e.top??e.right??e.bottom??e.left??5:5});N({open:c.mounted,floatingElement:h,contentElement:h,arrowElement:_,arrowPadding:()=>o.arrowPadding,getReferenceElement:()=>typeof o.anchor==`function`?o.anchor()??void 0:o.anchor?o.anchor:c.triggerElement(),placement:()=>P(S(),C()),gutter:()=>o.sideOffset??0,shift:()=>o.alignOffset??0,overflowPadding:te,positionMethod:()=>o.positionMethod,collisionBoundary:()=>o.collisionBoundary,collisionAvoidance:()=>o.collisionAvoidance,disableAnchorTracking:()=>!!o.disableAnchorTracking,flip:()=>!0,slide:()=>!0,overlap:()=>!!o.sticky,hideWhenDetached:()=>!!o.hideWhenDetached,inline:c.inlineRectCoords,sameWidth:()=>!1,onArrowPositionChange:b,onPlacementChange(e){let t=re(e);w(t.side),E(t.align)},onPositionedChange(){let e=r(h);if(e){let t=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${t.width}px`),e.style.setProperty(`--positioner-height`,`${t.height}px`)}}});let k={side:D,align:O,arrowRef:e=>v(e),arrowUncentered:x,arrowStyles:i(()=>F(y()))},A=()=>{c.setIsPointerInPopup(!0),c.cancelPendingClose(),c.stopSafePolygonTracking(),c.notifyAncestorPointerEnter()},ne=e=>{c.setIsPointerInPopup(!1),c.handleSubtreeMouseLeave(e)},j=()=>({open:c.open(),side:D(),align:O(),anchorHidden:H(),instant:c.instantType()}),ie=()=>{let e=o.positionMethod??`absolute`,t=typeof o.style==`function`?o.style(j()):o.style,n=c.open()?void 0:`none`;return typeof t==`string`?`position:${e};top:0;left:0;${n?`pointer-events:${n};`:``}${t}`:{position:e,top:`0`,left:`0`,...n?{"pointer-events":n}:{},...t}},I=d(o,`render`,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`hideWhenDetached`,`disableAnchorTracking`,`class`,`style`,`ref`,`onMouseEnter`,`onMouseLeave`,`collisionAvoidance`),ae={get open(){return c.open()},get side(){return D()},get align(){return O()},get anchorHidden(){return H()},get instant(){return c.instantType()}},L=e=>{if(typeof o.render==`function`)return r(()=>o.render(e,ae));if(typeof o.render==`string`){let t=f(()=>o.render);return p(t,e)}var t=l(V);return n(t,e,!1),u(),t};return p(de,{value:k,get children(){return p(L,s({role:`presentation`,get hidden(){return m()&&!c.mounted()?!0:void 0},get"data-open"(){return c.open()?``:void 0},get"data-closed"(){return c.open()?void 0:``},get"data-side"(){return D()},get"data-align"(){return O()},get"data-anchor-hidden"(){return H()?``:void 0},get"data-instant"(){return c.instantType()}},I,{ref:[o.ref,e=>g(e)],get class(){return t(()=>typeof o.class==`function`)()?o.class(j()):o.class},get style(){return ie()},get onMouseEnter(){return M(o.onMouseEnter,A)},get onMouseLeave(){return M(o.onMouseLeave,ne)}}))}})}var W=g(`<div>`);function G(i){let o=R(),c=pe(),m=le(),[h,g]=e(void 0);a(h,e=>{if(o.setPopupElement(e),!e)return;let t=o.transition.registerElement(e);return()=>{t(),o.setPopupElement(void 0)}});let _=()=>({open:o.open(),side:c.side(),align:c.align(),instant:o.instantType(),transitionStatus:o.transitionStatus()}),v=d(i,`render`,`class`,`style`,`ref`),y={get open(){return o.open()},get side(){return c.side()},get align(){return c.align()},get instant(){return o.instantType()},get transitionStatus(){return o.transitionStatus()}};return p(e=>{if(typeof i.render==`function`)return r(()=>i.render(e,y));if(typeof i.render==`string`){let t=f(()=>i.render);return p(t,e)}var t=l(W);return n(t,e,!1),u(),t},s({tabindex:-1,get hidden(){return m()&&!o.mounted()?!0:void 0}},()=>o.transition.dataAttrs,{get"data-side"(){return c.side()},get"data-align"(){return c.align()},get"data-instant"(){return o.instantType()}},v,{ref:[i.ref,e=>g(e)],get class(){return t(()=>typeof i.class==`function`)()?i.class(_()):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style(_()):i.style}}))}var K=g(`<div>`);function q(e){let i=R(),a=pe(),o=()=>({open:i.open(),side:a.side(),align:a.align(),uncentered:a.arrowUncentered()}),c=()=>{let t=a.arrowStyles(),n=typeof e.style==`function`?e.style(o()):e.style;return typeof n==`string`?`${Object.entries(t).map(([e,t])=>`${e}:${t}`).join(`;`)};${n}`:{...t,...n}},m=d(e,`render`,`class`,`style`,`ref`),h={get open(){return i.open()},get side(){return a.side()},get align(){return a.align()},get uncentered(){return a.arrowUncentered()}};return p(t=>{if(typeof e.render==`function`)return r(()=>e.render(t,h));if(typeof e.render==`string`){let n=f(()=>e.render);return p(n,t)}var i=l(K);return n(i,t,!1),u(),i},s({"aria-hidden":`true`,get"data-open"(){return i.open()?``:void 0},get"data-closed"(){return i.open()?void 0:``},get"data-side"(){return a.side()},get"data-align"(){return a.align()},get"data-uncentered"(){return a.arrowUncentered()?``:void 0}},m,{ref:[e.ref,a.arrowRef],get class(){return t(()=>typeof e.class==`function`)()?e.class(o()):e.class},get style(){return c()}}))}var J=class extends ie{};function Y(){return new J}var me=g(`<p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.`),he=g(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`);function ge(){return p(oe,{get children(){return[(()=>{var e=l(me),t=e.firstChild.nextSibling,[n,r]=c(t.nextSibling);return h(e,p(B,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),n,r),e})(),p(ue,{get children(){return p(U,{sideOffset:8,get children(){return p(G,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(q,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),l(he)]}})}})}})]}})}var X=g(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),_e=g(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),ve=Y();function ye(){var e=l(_e),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=c(n.nextSibling),a=t.nextSibling,[o,s]=c(a.nextSibling);return h(t,p(B,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:ve,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),h(e,p(oe,{handle:ve,get children(){return p(ue,{get children(){return p(U,{sideOffset:8,get children(){return p(G,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(q,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),l(X)]}})}})}})}}),o,s),e}var Z=x(`# Preview Card

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the preview card.
Doesn't render its own HTML element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| defaultOpen | \`boolean\` | \`false\` | Whether the preview card is initially open. To render a controlled preview card, use the \`open\` prop instead. |
| open | \`boolean\` | - | Whether the preview card is currently open. |
| onOpenChange | \`((open: boolean, eventDetails: PreviewCardRootChangeEventDetails) => void)\` | - | Event handler called when the preview card is opened or closed. |
| onOpenChangeComplete | \`((open: boolean) => void)\` | - | Event handler called after any animations complete when the preview card is opened or closed. |
| actionsRef | \`((actions: PreviewCardRootActions) => void)\` | - | A callback ref to imperative actions. - \`unmount\`: Ends the closing phase of the preview card after an externally controlled closing animation finishes. Call \`preventUnmountOnClose()\` in \`onOpenChange\` first, otherwise the preview card completes closing on its own. Whether it leaves the DOM is decided by \`keepMounted\` on the portal. - \`close\`: Closes the preview card imperatively when called. |
| handle | \`PreviewCardHandle<Payload>\` | - | A handle to associate the preview card with a trigger. If specified, allows external triggers to control the card's open state. Can be created with the \`PreviewCard.createHandle()\` method. |
| children | \`JSX.Element \\| ((props: { payload: Payload }) => JSX.Element)\` | - | The content of the preview card. This can be a regular JSX node or a render function that receives the \`payload\` of the active trigger. |
| triggerId | \`string \\| null\` | - | ID of the trigger that the preview card is associated with. This is useful in conjunction with the \`open\` prop to create a controlled preview card. There's no need to specify this prop when the preview card is uncontrolled (that is, when the \`open\` prop is not set). |
| defaultTriggerId | \`string \\| null\` | - | ID of the trigger that the preview card is associated with. This is useful in conjunction with the \`defaultOpen\` prop to create an initially open preview card. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.
Renders a \`<div>\` element.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| container | \`Element \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| children | \`JSX.Element\` | - | - |

### Trigger

A link that opens the preview card.
Renders an \`<a>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| handle | \`PreviewCardHandle<Payload>\` | - | A handle to associate the trigger with a preview card. |
| payload | \`Payload\` | - | A payload to pass to the preview card when it is opened. |
| delay | \`number\` | \`600\` | How long to wait before the preview card opens. Specified in milliseconds. |
| closeDelay | \`number\` | \`300\` | How long to wait before closing the preview card. Specified in milliseconds. |
| class | \`ClassValue \\| ((state: PreviewCardTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding preview card is open. |

### Positioner

Positions the popup against the trigger.
Renders a \`<div>\` element.

**Positioner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| anchor | \`ReferenceElement \\| (() => ReferenceElement) \\| null\` | - | An element to position the popup against. By default, the popup will be positioned against the trigger. |
| positionMethod | \`'absolute' \\| 'fixed'\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| side | \`Side\` | \`'bottom'\` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. |
| sideOffset | \`number\` | \`0\` | Distance between the anchor and the popup in pixels. |
| align | \`Align\` | \`'center'\` | How to align the popup relative to the specified side. |
| alignOffset | \`number\` | \`0\` | Additional offset along the alignment axis in pixels. |
| collisionBoundary | \`PreviewCardCollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the popup is confined to. |
| collisionPadding | \`number \\| { top?: number; right?: number; bottom?: number; left?: number }\` | \`5\` | Additional space to maintain from the edge of the collision boundary. |
| arrowPadding | \`number\` | \`5\` | Minimum distance to maintain between the arrow and the edges of the popup. |
| sticky | \`boolean\` | \`false\` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| hideWhenDetached | \`boolean\` | \`false\` | Determines whether the popup should be hidden when the anchor is scrolled out of view. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the popup tracking any layout shift of its positioning anchor. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| class | \`ClassValue \\| ((state: PreviewCardPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPositionerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |

**Positioner CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --available-width | number | The available width between the trigger and the edge of the viewport. |
| --available-height | number | The available height between the trigger and the edge of the viewport. |
| --anchor-width | number | The anchor's width. |
| --anchor-height | number | The anchor's height. |
| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |
| --positioner-width | number | The width of the preview card's positioner. It is important to set \`width\` to this value when using CSS to animate size changes. |
| --positioner-height | number | The height of the preview card's positioner. It is important to set \`height\` to this value when using CSS to animate size changes. |

### Popup

A container for the preview card contents.
Renders a \`<div>\` element.

**Popup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: PreviewCardPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPopupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-starting-style | - | Present when the preview card begins animating in. |
| data-ending-style | - | Present when the preview card is animating out. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |

### Arrow

Displays an element positioned against the preview card anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: PreviewCardArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the preview card arrow is uncentered. |

### Backdrop

A presentational overlay displayed beneath the popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: PreviewCardBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardBackdropState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-starting-style | - | Present when the preview card begins animating in. |
| data-ending-style | - | Present when the preview card is animating out. |

### Viewport

A viewport for displaying content transitions.
This component is only required if one popup can be opened by multiple triggers, its content
changes based on the trigger, and switching between them is animated.
Renders a \`<div>\` element.

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | The content to render inside the transition container. |
| class | \`ClassValue \\| ((state: PreviewCardViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardViewportState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Viewport Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-current | - | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |
| data-previous | - | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |
| data-activation-direction | \`\${'left' | 'right' | '' | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. |
| data-transitioning | - | Indicates that the viewport is currently transitioning between old and new content. |
| data-instant | 'dismiss' | 'focus' | Present if animations should be instant. |

**Viewport CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --popup-width | - | The width of the parent popup. This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |
| --popup-height | - | The height of the parent popup. This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |

### createHandle

Creates a new handle to connect a \`PreviewCard.Root\` with detached \`PreviewCard.Trigger\` components.

### Handle

Controls a PreviewCard imperatively and associates detached \`PreviewCard.Trigger\` components with
a \`PreviewCard.Root\`. Create one with \`PreviewCard.createHandle()\` and pass it to the \`handle\`
prop of the root and of any triggers rendered outside of it.

The imperative methods take effect only while a root using this handle is mounted; calls made
before a root attaches (or after it unmounts) are ignored.
`,[`Root`,`Portal`,`Trigger`,`Positioner`,`Popup`,`Arrow`,`Backdrop`,`Viewport`,`createHandle`,`Handle`]);function be(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||Se(`Demo`,!0),n||Se(`CodeBlock`,!0),y(b,{children:[v(r,{preview:v(ge,{}),title:`BasicPreviewCard.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicPreviewCardDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base text-neutral-950 text-balance dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        The principles of good</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Typography"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          typography</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        remain in the digital age.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">                width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"224"</span></span>
<span class="line"><span class="__shiki_29s5v0">                height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"150"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">                src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&#x26;w=448&#x26;h=300"</span></span>
<span class="line"><span class="__shiki_29s5v0">                alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Station Hofplein signage in Rotterdam, Netherlands"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Typography&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the art and science of arranging type to make written</span></span>
<span class="line"><span class="__shiki_1zt9fc">                language clear, visually appealing, and effective in communication.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PreviewCard } from '@subf/ui/preview-card'

export function BasicPreviewCardDemo(): JSX.Element {
  return (
    <PreviewCard.Root>
      <p class="text-base text-neutral-950 text-balance dark:text-white">
        The principles of good{' '}
        <PreviewCard.Trigger
          class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
          href="https://en.wikipedia.org/wiki/Typography"
        >
          typography
        </PreviewCard.Trigger>{' '}
        remain in the digital age.
      </p>

      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={8}>
          <PreviewCard.Popup class="relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <PreviewCard.Arrow class="relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950" />
            <div class="flex w-min flex-col gap-2 p-2">
              <img
                width="224"
                height="150"
                class="block max-w-none"
                src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&w=448&h=300"
                alt="Station Hofplein signage in Rotterdam, Netherlands"
              />
              <p class="text-sm">
                <strong>Typography</strong> is the art and science of arranging type to make written
                language clear, visually appealing, and effective in communication.
              </p>
            </div>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  )
}`,lang:`tsx`,title:`BasicPreviewCard.tsx`})}),`
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Protect screen reader users' current context`}),`: Exposing each preview to screen readers would force users through its contents before they could continue through the page, repeatedly disrupting their current context. Keep the link as the only accessible interface and include all previewed information at its destination.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Keep popup content supplementary`}),`: Avoid placing unique or essential information in the popup unless it is also available on the linked page. For the reason above, preview card content is not touch, keyboard or screen reader navigable. It acts as a visual `,v(t.a,{href:`https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement`,children:`progressive enhancement`}),` for sighted mouse and keyboard users only.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,v(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Viewport</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { PreviewCard } from '@subf/ui/preview-card'

export default () => (
  <PreviewCard.Root>
    <PreviewCard.Trigger />
    <PreviewCard.Portal>
      <PreviewCard.Backdrop />
      <PreviewCard.Positioner>
        <PreviewCard.Popup>
          <PreviewCard.Arrow />
          <PreviewCard.Viewport />
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  </PreviewCard.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,y(t.p,{children:[`A preview card can be controlled by a trigger located either inside or outside the `,v(t.code,{children:`<PreviewCard.Root>`}),` component.
For simple, one-off interactions, place the `,v(t.code,{children:`<PreviewCard.Trigger>`}),` inside `,v(t.code,{children:`<PreviewCard.Root>`}),`, as shown in the example at the top of this page.`]}),`
`,y(t.p,{children:[`However, if defining the preview card's content next to its trigger is not practical, you can use a detached trigger.
This involves placing the `,v(t.code,{children:`<PreviewCard.Trigger>`}),` outside of `,v(t.code,{children:`<PreviewCard.Root>`}),` and linking them with a `,v(t.code,{children:`handle`}),` created by the `,v(t.code,{children:`PreviewCard.createHandle()`}),` function.`]}),`
`,y(t.p,{children:[`The imperative methods on the handle, such as `,v(t.code,{children:`open()`}),` and `,v(t.code,{children:`close()`}),`, require a `,v(t.code,{children:`<PreviewCard.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Link</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoPreviewCard = PreviewCard.createHandle()

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Link
</PreviewCard.Trigger>

<PreviewCard.Root handle={demoPreviewCard}>
  ...
</PreviewCard.Root>`,lang:`tsx`,title:`Detached triggers`}),`
`,v(t.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,y(t.p,{children:[`A single preview card can be opened by multiple trigger elements.
You can achieve this by using the same `,v(t.code,{children:`handle`}),` for several detached triggers, or by placing multiple `,v(t.code,{children:`<PreviewCard.Trigger>`}),` components inside a single `,v(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 1&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 2&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<PreviewCard.Root>
  <PreviewCard.Trigger href="#">Trigger 1</PreviewCard.Trigger>
  <PreviewCard.Trigger href="#">Trigger 2</PreviewCard.Trigger>
  ...
</PreviewCard.Root>`,lang:`tsx`,title:`Multiple triggers within the Root part`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 2</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoPreviewCard = PreviewCard.createHandle()

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Trigger 1
</PreviewCard.Trigger>

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Trigger 2
</PreviewCard.Trigger>

<PreviewCard.Root handle={demoPreviewCard}>
  ...
</PreviewCard.Root>`,lang:`tsx`,title:`Multiple detached triggers`}),`
`,y(t.p,{children:[`The preview card can render different content depending on which trigger opened it.
This is achieved by passing a `,v(t.code,{children:`payload`}),` to the `,v(t.code,{children:`<PreviewCard.Trigger>`}),` and using the function-as-a-child pattern in `,v(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,y(t.p,{children:[`The payload can be strongly typed by providing a type argument to the `,v(t.code,{children:`createHandle()`}),` function:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ title: </span><span class="__shiki_141hbl">'Trigger 1'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ title: </span><span class="__shiki_141hbl">'Trigger 2'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 2</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">payload </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Preview card opened by </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload.title</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoPreviewCard = PreviewCard.createHandle<{ title: string }>()

<PreviewCard.Trigger handle={demoPreviewCard} payload={{ title: 'Trigger 1' }} href="#">
  Trigger 1
</PreviewCard.Trigger>

<PreviewCard.Trigger handle={demoPreviewCard} payload={{ title: 'Trigger 2' }} href="#">
  Trigger 2
</PreviewCard.Trigger>

<PreviewCard.Root handle={demoPreviewCard}>
  {({ payload }) => (
    <PreviewCard.Portal>
      <PreviewCard.Positioner sideOffset={8}>
        <PreviewCard.Popup>
          {payload !== undefined && (
            <span>
              Preview card opened by {payload.title}
            </span>
          )}
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  )}
</PreviewCard.Root>`,lang:`tsx`,title:`Detached triggers with payload`}),`
`,v(r,{preview:v(ye,{}),title:`PreviewCardDetachedTriggers.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PreviewCardDetachedTriggersDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base text-neutral-950 text-balance dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        The principles of good</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Typography"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          typography</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        remain in the digital age.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">                  width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"224"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"150"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&#x26;w=448&#x26;h=300"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Station Hofplein signage in Rotterdam, Netherlands"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Typography&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the art and science of arranging type to make</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  written language clear, visually appealing, and effective in communication.</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { PreviewCard } from '@subf/ui/preview-card'

const demoPreviewCard = PreviewCard.createHandle()

export function PreviewCardDetachedTriggersDemo() {
  return (
    <div>
      <p class="text-base text-neutral-950 text-balance dark:text-white">
        The principles of good{' '}
        <PreviewCard.Trigger
          class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
          handle={demoPreviewCard}
          href="https://en.wikipedia.org/wiki/Typography"
        >
          typography
        </PreviewCard.Trigger>{' '}
        remain in the digital age.
      </p>

      <PreviewCard.Root handle={demoPreviewCard}>
        <PreviewCard.Portal>
          <PreviewCard.Positioner sideOffset={8}>
            <PreviewCard.Popup class="relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <PreviewCard.Arrow class="relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950" />
              <div class="flex w-min flex-col gap-2 p-2">
                <img
                  width="224"
                  height="150"
                  class="block max-w-none"
                  src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&w=448&h=300"
                  alt="Station Hofplein signage in Rotterdam, Netherlands"
                />
                <p class="text-sm">
                  <strong>Typography</strong> is the art and science of arranging type to make
                  written language clear, visually appealing, and effective in communication.
                </p>
              </div>
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    </div>
  )
}`,lang:`tsx`,title:`PreviewCardDetachedTriggers.tsx`})}),`
`,v(t.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,y(t.p,{children:[`You can control the preview card's open state externally using the `,v(t.code,{children:`open`}),` and `,v(t.code,{children:`onOpenChange`}),` props on `,v(t.code,{children:`<PreviewCard.Root>`}),`.
This allows you to manage the preview card's visibility based on your application's state.
When using multiple triggers, you have to manage which trigger is active with the `,v(t.code,{children:`triggerId`}),` prop on `,v(t.code,{children:`<PreviewCard.Root>`}),` and the `,v(t.code,{children:`id`}),` prop on each `,v(t.code,{children:`<PreviewCard.Trigger>`}),`.`]}),`
`,y(t.p,{children:[`Note that there is no separate `,v(t.code,{children:`onTriggerIdChange`}),` prop.
Instead, the `,v(t.code,{children:`onOpenChange`}),` callback receives an additional argument, `,v(t.code,{children:`eventDetails`}),`, which contains the trigger element that initiated the state change.`]}),`
`,v(t.h3,{id:`animating-the-preview-card`,children:`Animating the Preview Card`}),`
`,v(t.p,{children:`You can animate a preview card as it moves between different trigger elements.
This includes animating its position, size, and content.`}),`
`,v(t.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,y(t.p,{children:[`To animate the preview card's position, apply CSS transitions to the `,v(t.code,{children:`left`}),`, `,v(t.code,{children:`right`}),`, `,v(t.code,{children:`top`}),`, and `,v(t.code,{children:`bottom`}),` properties of the `,v(t.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,v(t.code,{children:`width`}),` and `,v(t.code,{children:`height`}),` of the `,v(t.strong,{children:`Popup`}),` part.`]}),`
`,v(t.h4,{id:`content`,children:`Content`}),`
`,v(t.p,{children:`The preview card also supports content transitions.
This is useful when different triggers display different content within the same preview card.`}),`
`,y(t.p,{children:[`To enable content animations, wrap the content in the `,v(t.code,{children:`<PreviewCard.Viewport>`}),` part.
This part provides features to create direction-aware animations.
It renders a `,v(t.code,{children:`div`}),` with a `,v(t.code,{children:`data-activation-direction`}),` attribute that indicates the new trigger's position relative to the previous one. The value is a space-separated set of up to two tokens (one per axis) — `,v(t.code,{children:`left`}),` or `,v(t.code,{children:`right`}),` for the horizontal axis and `,v(t.code,{children:`up`}),` or `,v(t.code,{children:`down`}),` for the vertical axis (for example, `,v(t.code,{children:`right down`}),`). Match a single token with the `,v(t.code,{children:`~=`}),` attribute selector, such as `,v(t.code,{children:`[data-activation-direction~='right']`}),`.`]}),`
`,y(t.p,{children:[`Inside the `,v(t.code,{children:`<PreviewCard.Viewport>`}),`, the content is further wrapped in `,v(t.code,{children:`div`}),`s with data attributes to help with styling:`]}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,y(t.li,{children:[v(t.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,v(t.p,{children:`You can use these attributes to style the enter and exit animations.`}),`
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(Z.Root,{}),`
`,v(t.h3,{id:`trigger`,children:`Trigger`}),`
`,v(Z.Trigger,{}),`
`,v(t.h3,{id:`portal`,children:`Portal`}),`
`,v(Z.Portal,{}),`
`,v(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,v(Z.Backdrop,{}),`
`,v(t.h3,{id:`positioner`,children:`Positioner`}),`
`,v(Z.Positioner,{}),`
`,v(t.h3,{id:`popup`,children:`Popup`}),`
`,v(Z.Popup,{}),`
`,v(t.h3,{id:`viewport`,children:`Viewport`}),`
`,v(Z.Viewport,{}),`
`,v(t.h3,{id:`arrow`,children:`Arrow`}),`
`,v(Z.Arrow,{}),`
`,v(t.h2,{id:`create-handle`,children:`createHandle`}),`
`,v(Z.createHandle,{}),`
`,v(t.h3,{id:`handle`,children:`Handle`}),`
`,v(Z.Handle,{})]})}function xe(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(be,e)})):be(e)}function Se(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ce=e=>{let t=_();return p(t.DocPage,{routePath:`/components/preview-card`,title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,packagePath:`@subf/ui/preview-card`,baseUiHref:`https://base-ui.com/react/components/preview-card`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Animating the Preview Card`,slug:`animating-the-preview-card`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}],get children(){return p(xe,e)}})},we={},Q={title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,package:`@subf/ui/preview-card`,baseUi:`https://base-ui.com/react/components/preview-card`};export{Ce as default,Q as frontmatter,we as route};