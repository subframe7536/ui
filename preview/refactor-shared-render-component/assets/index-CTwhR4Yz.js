import{$ as e,D as t,I as n,M as r,Ot as i,X as a,Y as o,a as s,at as c,c as l,d as u,g as d,h as f,j as p,ot as m,q as h,st as g,w as _,z as v}from"./base-DkqqqTY3.js";import{i as y,n as b,r as x,t as S}from"./mdx-CNRsa41O.js";import{t as C}from"./createTypes-CDp_WRWC.js";import{t as w}from"./create-context-provider-dViKbuMc.js";import{t as T}from"./event-details-bAch4_7V.js";import{t as E}from"./controllable-value-CEVK3T42.js";import{t as D}from"./dom-C6hbTMul.js";import{i as O,r as ee}from"./overlay-stack-BsoMgyi8.js";import{t as te}from"./safe-polygon-CIoKSyCh.js";import{t as k}from"./reasons-9a1L_1WR.js";import{t as A}from"./timeout-manager--tQO-Oak.js";import{t as ne}from"./transition-status-WneMpzbx.js";import{i as re,n as j,t as M}from"./render-BDiJwJeb.js";import{t as N}from"./events-BC-Fc-Eq.js";import{i as ie,n as ae,r as oe,t as se}from"./placement-CzOw0ydH.js";import{t as P}from"./handle-D32S0O0a.js";var[ce,,le]=w(`TooltipProvider`);function F(e,t,n){let r=!1;return T(e,t,n,{preventUnmountOnClose(){r=!0},isUnmountPrevented(){return r}})}var[ue,,de]=w(`TooltipRoot`);function I(){let e=de();if(!e)throw Error(`Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>.`);return e}function L(t){let n=le(),r=re(void 0,`tooltip-root`)(),s=a(()=>t.disabled??!1),c=a(()=>t.disableHoverablePopup??!1),l=a(()=>t.trackCursorAxis??`none`),[u,d]=E({value:()=>t.open,defaultValue:()=>t.defaultOpen??!1,onChange(e,n){t.onOpenChange?.(e,n)}}),[f,p]=e(!1),m=ne({open:u,onOpenChangeComplete(e){(e||!i(f))&&t.onOpenChangeComplete?.(e)}}),_=a(()=>m.mounted()||f()),[v,y]=e(void 0),[b,x]=e(void 0),[S,C]=e(i(()=>t.triggerId??t.defaultTriggerId??null)),[w,T]=e(void 0),[j,M]=e(void 0),[N,ie]=e(void 0),[ae,oe]=e(void 0),[se,P]=e(void 0),[ce,de]=e(0),[I,L]=e(!0),[fe,R]=e(void 0),[pe,me]=e(void 0),[he,z]=e(`top`),[ge,_e]=e(`center`),[B,ve]=e(!1),[V,H]=e(!1),U=A(),W=A(),G=new Map,[ye,be]=e(0),K=a(()=>t.triggerId===void 0?S():t.triggerId);function q(e){C(e)}function xe(e){let n=G.get(e);if(n)return n;let r=i(()=>t.handle)?.getTrigger(e);if(r)return{id:r.id,element:r.element,payload:r.payload,closeOnClick:()=>!0,closeDelay:()=>0}}function Se(){let e=i(w);e&&M(e.getBoundingClientRect())}let J;function Y(){J?.(),J=void 0}function Ce(e,t){Y();let n=i(w),r=i(N)??i(ae);if(!n||!r)return;let a=n.ownerDocument,o=n=>{if(!i(u)){Y();return}let r=n.target,a=i(w),o=i(N);if(a&&r&&D(a,r)||o&&r&&D(o,r)){Y();return}let s=o??i(ae);a&&s&&te(n,i(he),a,s,e)||(Y(),t>0?X(t,()=>{!i(B)&&!i(V)&&Z(!1,F(k.triggerHover,n))}):Z(!1,F(k.triggerHover,n)))};a.addEventListener(`mousemove`,o),J=()=>{a.removeEventListener(`mousemove`,o)}}g(()=>{Y(),U.clear(),W.clear()});function we(e,t){W.clear(),U.start(e,t)}function Te(){U.clear()}function X(e,t){U.clear(),W.start(e,t)}function Ee(){W.clear()}function Z(e,n){if(e&&i(s))return;e?(W.clear(),Y(),p(!1)):(U.clear(),Y());let r=i(u),a=n;if(e&&r&&n.trigger){if(i(()=>t.onOpenChange?.(!0,n)),n.isCanceled)return;x(n.reason)}else d(e,n)&&(x(n.reason),!e&&a.isUnmountPrevented?.()&&p(!0))}function De(e){return G.set(e.id,e),be(e=>e+1),()=>{G.get(e.id)===e&&(G.delete(e.id),be(e=>e+1)),i(K)===e.id&&(U.clear(),i(u)&&Z(!1,F(k.none)))}}o(()=>({isOpen:u(),isDisabled:s()}),({isOpen:e,isDisabled:t})=>{e&&t&&Z(!1,F(k.disabled))}),n&&g(n.registerTooltip(r,()=>{i(u)&&(y(`delay`),Z(!1,F(k.none)))}));let Oe=i(u);o(u,e=>{e||(Y(),U.clear(),W.clear()),n&&(e&&!Oe?n.notifyOpen(r):!e&&Oe&&n.notifyClose(r)),Oe=e});let Q=null;o(()=>({status:m.transitionStatus(),inInstantPhase:n?.isInstantPhase()??!1,reason:b()}),({status:e,inInstantPhase:t,reason:n})=>{if(e===`ending`&&n===k.none||e!==`ending`&&t){let e=i(v);e!==`delay`&&(Q=e),y(`delay`)}else Q!==null&&(y(Q),Q=null)});let ke=i(K);o(()=>({id:K(),isOpen:u(),handle:t.handle,_version:ye()}),({id:e,isOpen:t})=>{let n=ke;if(ke=e,e==null){t&&n!==null&&P(void 0);return}let r=xe(e);if(!r)return;let a=i(r.element);a&&T(a);let o=i(r.payload);o!==void 0&&P(()=>o)});let Ae={contentElement:N,triggerElement:w};o(()=>({isOpen:u(),popup:N()}),({isOpen:e,popup:t})=>{if(e&&t)return i(()=>O(Ae))}),o(()=>({isOpen:u(),isDisabled:s()}),({isOpen:e,isDisabled:t})=>{if(!e||t)return;let n=i(N)?.ownerDocument??i(w)?.ownerDocument??document,r=e=>{if(e.key!==`Escape`||i(N)&&!ee(Ae))return;let t=F(k.escapeKey,e);y(`dismiss`),Z(!1,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()};return n.addEventListener(`keydown`,r),()=>{n.removeEventListener(`keydown`,r)}});let je={unmount(){p(!1),i(u)||t.onOpenChangeComplete?.(!1)},close(){Z(!1,F(k.imperativeAction))}};o(()=>t.actionsRef,e=>{e?.(je)});function Me(e){if(e===null){q(null),T(void 0),Z(!0,F(k.imperativeAction));return}let t=xe(e);if(Se(),q(e),t){T(i(t.element));let e=i(t.payload);P(()=>e)}else T(void 0);Z(!0,F(k.imperativeAction,void 0,t?i(t.element):void 0))}function Ne(e){P(()=>e),Z(!0,F(k.imperativeAction))}let Pe={rootId:r,open:u,mounted:_,transitionStatus:m.transitionStatus,transition:m,disabled:s,disableHoverablePopup:c,trackCursorAxis:l,instantType:v,setInstantType:y,lastOpenChangeReason:b,activeTriggerId:K,setActiveTriggerId:q,triggerElement:w,setTriggerElement:T,previousTriggerRect:j,capturePreviousTriggerRect:Se,popupElement:N,setPopupElement:ie,positionerElement:ae,setPositionerElement:oe,payload:se,setPayload:e=>P(()=>e),closeDelay:ce,setCloseDelay:de,closeOnClick:I,setCloseOnClick:L,cursorCoords:fe,setCursorCoords:R,pointerOrigin:pe,setPointerOrigin:me,side:he,setSide:z,align:ge,setAlign:_e,isPointerInPopup:B,setIsPointerInPopup:ve,isPointerInTrigger:V,setIsPointerInTrigger:H,registerTrigger:De,setOpen:Z,scheduleOpen:we,cancelPendingOpen:Te,scheduleClose:X,cancelPendingClose:Ee,startSafePolygonTracking:Ce,stopSafePolygonTracking:Y},Fe={context:Pe,openByTrigger:Me,openWithPayload:Ne,close:je.close},Ie=i(()=>t.handle);Ie&&Ie.registerRootSync(Fe),o(()=>t.handle,e=>{if(e)return e.attachRoot(Fe)});let Le=()=>{let e=t.children;return typeof e==`function`?e({get payload(){return se()}}):e};return h(ue,{value:Pe,get children(){return Le()}})}var fe=`data-base-ui-tooltip-trigger`;function R(n){let r=de(),s=le(),l=a(()=>n.handle?n.handle.activeRoot()?.context:r);if(!n.handle&&!r)throw Error(`Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle.`);let u=re(()=>n.id,`tooltip-trigger`),[d,f]=e(void 0),p,_=a(()=>!!n.disabled||!!l()?.disabled()),v=a(()=>n.closeOnClick??!0),y=a(()=>n.closeDelay===void 0?s?.closeDelay()===void 0?0:s.closeDelay():n.closeDelay),b=a(()=>{let e=l();if(!e||!e.open())return!1;let t=e.activeTriggerId();return t===null?e.triggerElement()===d()||!n.handle&&e.triggerElement()===void 0:t===u()});o(()=>({id:u(),handle:n.handle,ctx:n.handle?void 0:l()}),({id:e,handle:t,ctx:r})=>{let a={id:e,element:d,payload:()=>n.payload,closeOnClick:v,closeDelay:y};if(t){let n=t.registerTrigger(a);return()=>{n();let t=i(l);t&&i(t.activeTriggerId)===e&&(t.cancelPendingOpen(),i(t.open)&&t.setOpen(!1,F(k.none)))}}if(r)return r.registerTrigger(a)}),o(()=>({el:d(),ctx:l()}),({el:e,ctx:t})=>{e&&t&&(i(t.triggerElement)||t.setTriggerElement(e))}),g(()=>{let e=i(l);e&&i(e.activeTriggerId)===i(u)&&e.cancelPendingOpen()});function x(){if(s&&i(s.activeId)!==null)return 0;if(n.delay!==void 0)return n.delay;let e=s?.delay();return e===void 0?600:e}function S(){return p===`touch`}function C(e,t){let r=i(l),a=i(d);if(!r||!a||i(_))return;let o=i(u);i(r.activeTriggerId)!==o&&r.capturePreviousTriggerRect(),r.setActiveTriggerId(o),r.setTriggerElement(a),r.setPayload(i(()=>n.payload)),r.setCloseDelay(i(y)),r.setCloseOnClick(i(v)),e===k.triggerFocus?r.setInstantType(`focus`):s&&i(s.activeId)!==null?r.setInstantType(`delay`):r.setInstantType(void 0),r.setOpen(!0,F(e,t,a))}let w=e=>{p=e.pointerType},T=e=>{p=e.pointerType;let t=i(l);t&&(t.setCloseOnClick(i(v)),i(v)&&(t.cancelPendingOpen(),i(b)&&t.setOpen(!1,F(k.triggerPress,e,i(d)))))},E=e=>{let t=i(l);t&&i(v)&&(t.cancelPendingOpen(),i(b)&&t.setOpen(!1,F(k.triggerPress,e,i(d))))},O=e=>{if(i(_)||S())return;let t=i(l);if(!t||(t.setIsPointerInTrigger(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),i(t.trackCursorAxis)!==`none`&&t.setCursorCoords({x:e.clientX,y:e.clientY}),i(b)))return;if(i(t.open)){C(k.triggerHover,e);return}let n=x();n<=0?C(k.triggerHover,e):t.scheduleOpen(n,()=>{!i(_)&&i(d)?.isConnected&&C(k.triggerHover,e)})},ee=e=>{let t=i(l);t&&!i(_)&&i(t.trackCursorAxis)!==`none`&&t.setCursorCoords({x:e.clientX,y:e.clientY})},te=e=>{p=void 0;let t=i(l);if(!t||(t.setIsPointerInTrigger(!1),t.cancelPendingOpen(),!i(b)))return;let n=i(t.popupElement),r=e.relatedTarget,a=!i(t.disableHoverablePopup)&&i(t.trackCursorAxis)!==`both`;if(a&&n&&r&&D(n,r))return;let o=i(y),s=[e.clientX,e.clientY];if(a&&n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0){t.startSafePolygonTracking(s,o);return}}o>0?t.scheduleClose(o,()=>{!i(t.isPointerInPopup)&&!i(t.isPointerInTrigger)&&t.setOpen(!1,F(k.triggerHover,e))}):t.setOpen(!1,F(k.triggerHover,e))},A=e=>{if(i(_))return;let t=i(l);t&&(t.cancelPendingClose(),C(k.triggerFocus,e))},ne=e=>{let t=i(l);if(!t||!i(b))return;let n=i(t.popupElement),r=e.relatedTarget;n&&r&&D(n,r)||t.setOpen(!1,F(k.triggerFocus,e))},j=()=>({open:b()}),ie=m(n,`render`,`class`,`style`,`ref`,`handle`,`payload`,`delay`,`closeOnClick`,`closeDelay`,`disabled`,`id`,`onPointerEnter`,`onPointerDown`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onClick`,`onFocus`,`onBlur`);return h(M,c({defaultTag:`button`,get render(){return n.render},state:{get open(){return b()}},get type(){return n.render===void 0?`button`:void 0},get id(){return u()},get"data-popup-open"(){return b()?``:void 0},get"data-trigger-disabled"(){return _()?``:void 0}},()=>({[fe]:_()?void 0:``}),ie,{ref:[n.ref,e=>f(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(j()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(j()):n.style},get onPointerEnter(){return N(n.onPointerEnter,w)},get onPointerDown(){return N(n.onPointerDown,T)},get onMouseEnter(){return N(n.onMouseEnter,O)},get onMouseMove(){return N(n.onMouseMove,ee)},get onMouseLeave(){return N(n.onMouseLeave,te)},get onClick(){return N(n.onClick,E)},get onFocus(){return N(n.onFocus,A)},get onBlur(){return N(n.onBlur,ne)}}))}var[pe,,me]=w(`TooltipPortal`);function he(){let e=me();if(!e)throw Error(`Base UI: <Tooltip.Portal> is missing.`);return e}function z(e){let n=I(),r=()=>!!e.keepMounted,i=()=>r()||n.mounted(),a=m(e,`container`,`keepMounted`,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!i())()?h(pe,{value:r,get children(){return h(s,{get mount(){return e.container??void 0},get children(){return h(M,c({defaultTag:`div`,get render(){return e.render}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?l(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(j):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(j):e.style}}))}})}}):void 0)}var[ge,,_e]=w(`TooltipPositioner`);function B(){let e=_e();if(!e)throw Error(`Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.`);return e}var ve=()=>!1;function V(n){let r=I(),s=he(),[l,u]=e(void 0),[d,f]=e(void 0),[p,g]=e(void 0),_=()=>(p()?.centerOffset??0)!==0;o(l,e=>(r.setPositionerElement(e),()=>{r.setPositionerElement(void 0)}));let v=a(()=>n.side??`top`),y=a(()=>n.align??`center`),[b,x]=e(void 0),[S,C]=e(void 0),w=a(()=>b()??v()),T=a(()=>S()??y());o(()=>({s:v(),a:y()}),()=>{x(void 0),C(void 0)}),o(()=>({s:w(),a:T()}),({s:e,a:t})=>{r.setSide(e),r.setAlign(t)}),ie({open:r.mounted,floatingElement:l,contentElement:l,arrowElement:d,arrowPadding:()=>n.arrowPadding,getReferenceElement:()=>{let e=typeof n.anchor==`function`?n.anchor():n.anchor??r.triggerElement(),t=r.trackCursorAxis(),i=r.cursorCoords();if(t!==`none`&&i&&e){let n=e.getBoundingClientRect(),r=t===`x`||t===`both`?i.x:n.x,a=t===`y`||t===`both`?i.y:n.y,o=t===`x`||t===`both`?0:n.width,s=t===`y`||t===`both`?0:n.height;return{getBoundingClientRect:()=>new DOMRect(r,a,o,s),contextElement:e instanceof Element?e:void 0}}return e},placement:()=>ae(v(),y()),gutter:()=>n.sideOffset??0,shift:()=>n.alignOffset??0,overflowPadding:()=>n.collisionPadding??5,positionMethod:()=>n.positionMethod,collisionBoundary:()=>n.collisionBoundary,collisionAvoidance:()=>n.collisionAvoidance,disableAnchorTracking:()=>!!n.disableAnchorTracking,flip:()=>!0,slide:()=>!0,overlap:()=>!!n.sticky,hideWhenDetached:()=>!!n.hideWhenDetached,sameWidth:()=>!1,onArrowPositionChange:g,onPlacementChange(e){let t=se(e);x(t.side),C(t.align)},onPositionedChange(){let e=i(l);if(e){let t=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${t.width}px`),e.style.setProperty(`--positioner-height`,`${t.height}px`)}}});let E=a(()=>r.trackCursorAxis()===`none`?r.instantType():`tracking-cursor`),D={side:w,align:T,arrowRef:e=>f(e),arrowUncentered:_,arrowStyles:a(()=>oe(p()))},O=()=>({open:r.open(),side:w(),align:T(),anchorHidden:ve(),instant:E()}),ee=a(()=>!r.open()||r.trackCursorAxis()===`both`||r.disableHoverablePopup()),te=()=>{let e=n.positionMethod??`absolute`,t=typeof n.style==`function`?n.style(O()):n.style,r=ee()?`none`:void 0;return typeof t==`string`?`position:${e};top:0;left:0;${r?`pointer-events:${r};`:``}${t}`:{position:e,top:`0`,left:`0`,...r?{"pointer-events":r}:{},...t}},k=m(n,`render`,`side`,`align`,`sideOffset`,`alignOffset`,`collisionPadding`,`collisionBoundary`,`sticky`,`arrowPadding`,`hideWhenDetached`,`anchor`,`class`,`style`,`ref`,`positionMethod`,`disableAnchorTracking`,`collisionAvoidance`),A={get open(){return r.open()},get side(){return w()},get align(){return T()},get anchorHidden(){return ve()},get instant(){return E()}};return h(ge,{value:D,get children(){return h(M,c({defaultTag:`div`,get render(){return n.render},state:A,role:`presentation`,get hidden(){return s()&&!r.mounted()?!0:void 0},get"data-open"(){return r.open()?``:void 0},get"data-closed"(){return r.open()?void 0:``},get"data-side"(){return w()},get"data-align"(){return T()},get"data-anchor-hidden"(){return ve()?``:void 0},get"data-instant"(){return E()}},k,{ref:[n.ref,e=>u(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(O()):n.class},get style(){return te()}}))}})}function H(n){let r=I(),a=B(),s=he(),[l,u]=e(void 0);o(l,e=>{if(r.setPopupElement(e),!e)return;let t=r.transition.registerElement(e);return()=>{t(),r.setPopupElement(void 0)}});let d=()=>{i(r.disabled)||i(r.disableHoverablePopup)||(r.setIsPointerInPopup(!0),r.cancelPendingClose(),r.stopSafePolygonTracking())},f=e=>{if(r.setIsPointerInPopup(!1),i(r.disabled)||i(r.disableHoverablePopup))return;let t=i(r.triggerElement),n=e.relatedTarget;if(t&&n&&D(t,n))return;let a=i(r.closeDelay);a>0?r.scheduleClose(a,()=>{!i(r.isPointerInPopup)&&!i(r.isPointerInTrigger)&&r.setOpen(!1,F(k.triggerHover,e))}):r.setOpen(!1,F(k.triggerHover,e))},p=()=>({open:r.open(),side:a.side(),align:a.align(),instant:r.instantType(),transitionStatus:r.transitionStatus()}),g=m(n,`render`,`class`,`style`,`ref`,`onMouseEnter`,`onMouseLeave`);return h(M,c({defaultTag:`div`,get render(){return n.render},state:{get open(){return r.open()},get side(){return a.side()},get align(){return a.align()},get instant(){return r.instantType()},get transitionStatus(){return r.transitionStatus()}},tabindex:-1,get hidden(){return s()&&!r.mounted()?!0:void 0}},()=>r.transition.dataAttrs,{get"data-side"(){return a.side()},get"data-align"(){return a.align()},get"data-instant"(){return r.instantType()}},g,{ref:[n.ref,e=>u(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(p()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(p()):n.style},get onMouseEnter(){return N(n.onMouseEnter,d)},get onMouseLeave(){return N(n.onMouseLeave,f)}}))}function U(e){let n=I(),r=B(),i=()=>({open:n.open(),side:r.side(),align:r.align(),uncentered:r.arrowUncentered(),instant:n.instantType()}),a=()=>{let t=r.arrowStyles(),n=typeof e.style==`function`?e.style(i()):e.style;return typeof n==`string`?`${Object.entries(t).map(([e,t])=>`${e}:${t}`).join(`;`)};${n}`:{...t,...n}},o=m(e,`render`,`class`,`style`,`ref`);return h(M,c({defaultTag:`div`,get render(){return e.render},state:{get open(){return n.open()},get side(){return r.side()},get align(){return r.align()},get uncentered(){return r.arrowUncentered()},get instant(){return n.instantType()}},"aria-hidden":`true`,get"data-open"(){return n.open()?``:void 0},get"data-closed"(){return n.open()?void 0:``},get"data-side"(){return r.side()},get"data-align"(){return r.align()},get"data-uncentered"(){return r.arrowUncentered()?``:void 0},get"data-instant"(){return n.instantType()}},o,{ref:[e.ref,r.arrowRef],get class(){return t(()=>typeof e.class==`function`)()?e.class(i()):e.class},get style(){return a()}}))}function W(t){let[n,r]=e(null),[a,o]=e(!1),s=A(),c=new Map;return g(()=>{s.clear(),c.clear()}),h(ce,{value:{delay:()=>t.delay,closeDelay:()=>t.closeDelay,timeout:()=>t.timeout??400,activeId:n,isInstantPhase:a,registerTooltip(e,t){return c.set(e,t),()=>{c.get(e)===t&&c.delete(e)}},notifyOpen(e){s.clear();let t=i(n);t!==null&&t!==e&&(o(!0),c.get(t)?.()),r(e)},notifyClose(e){if(i(n)!==e)return;let a=t.timeout??400;a<=0?(r(null),o(!1)):s.start(a,()=>{r(null),o(!1)})}},get children(){return t.children}})}var G=v(`<div data-current>`);function ye(e,t){if(!e||!t)return;let n=e.left+e.width/2,r=e.top+e.height/2,i=t.left+t.width/2,a=t.top+t.height/2,o=i-n,s=a-r,c=[];return o>0?c.push(`right`):o<0&&c.push(`left`),s>0?c.push(`down`):s<0&&c.push(`up`),c.length>0?c.join(` `):void 0}function be(n){let a=I();B();let[s,u]=e(void 0),[d,p]=e(!1),g=i(a.activeTriggerId);o(()=>({id:a.activeTriggerId(),el:a.triggerElement(),isOpen:a.open()}),({id:e,el:t,isOpen:n})=>{if(!n)u(void 0),p(!1),g=null;else{if(g!==null&&e!==null&&e!==g&&t){let e=ye(i(a.previousTriggerRect),t.getBoundingClientRect());u(e),p(!1)}g=e}});let v=()=>({activationDirection:s(),transitioning:d(),instant:a.instantType()}),y=m(n,`render`,`class`,`style`,`ref`,`children`);return h(M,c({defaultTag:`div`,get render(){return n.render},state:{get activationDirection(){return s()},get transitioning(){return d()},get instant(){return a.instantType()}},get"data-activation-direction"(){return s()},get"data-transitioning"(){return d()?``:void 0},get"data-instant"(){return a.instantType()}},y,{ref(e){var t=n.ref;typeof t==`function`||Array.isArray(t)?l(t,e):n.ref=e},get class(){return t(()=>typeof n.class==`function`)()?n.class(v()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(v()):n.style},get children(){var e=f(G);return _(e,r(()=>n.children)),e}}))}var K=class extends P{};function q(){return new K}var xe=v(`<div class="flex border border-neutral-950 bg-white dark:border-white dark:bg-neutral-950"><!$><!/><!$><!/><!$><!/>`),Se=v(`<svg><path d="M3.73353 2.13333C3.4386 2.13333 3.2002 2.37226 3.2002 2.66666C3.2002 2.96106 3.4386 3.2 3.73353 3.2H4.26686V12.8H3.73353C3.4386 12.8 3.2002 13.0389 3.2002 13.3333C3.2002 13.6277 3.4386 13.8667 3.73353 13.8667H9.86686C11.7783 13.8667 13.3335 12.3115 13.3335 10.4C13.3335 8.9968 12.4945 7.78881 11.2929 7.24375C11.8897 6.70615 12.2669 5.93066 12.2669 5.06666C12.2669 3.44906 10.9506 2.13333 9.33353 2.13333H3.73353ZM6.93353 3.2H8.26686C9.29619 3.2 10.1335 4.03733 10.1335 5.06666C10.1335 6.096 9.29619 6.93333 8.26686 6.93333H6.93353V3.2ZM6.93353 8H7.73353H8.26686C9.59006 8 10.6669 9.0768 10.6669 10.4C10.6669 11.7232 9.59006 12.8 8.26686 12.8H6.93353V8Z">`),J=v(`<svg><path d="M8.52599 2.12186C8.48583 2.12267 8.44578 2.1265 8.4062 2.13332H6.93328C6.86261 2.13232 6.79244 2.14538 6.72686 2.17173C6.66127 2.19808 6.60158 2.23721 6.55125 2.28683C6.50092 2.33646 6.46096 2.39559 6.43368 2.46079C6.4064 2.526 6.39235 2.59597 6.39235 2.66665C6.39235 2.73733 6.4064 2.80731 6.43368 2.87251C6.46096 2.93772 6.50092 2.99685 6.55125 3.04647C6.60158 3.0961 6.66127 3.13522 6.72686 3.16157C6.79244 3.18793 6.86261 3.20099 6.93328 3.19999H7.70099L6.69057 12.8H5.86661C5.79594 12.799 5.72577 12.812 5.66019 12.8384C5.59461 12.8648 5.53492 12.9039 5.48459 12.9535C5.43425 13.0031 5.39429 13.0623 5.36701 13.1275C5.33973 13.1927 5.32568 13.2626 5.32568 13.3333C5.32568 13.404 5.33973 13.474 5.36701 13.5392C5.39429 13.6044 5.43425 13.6635 5.48459 13.7131C5.53492 13.7628 5.59461 13.8019 5.66019 13.8282C5.72577 13.8546 5.79594 13.8677 5.86661 13.8667H9.06661C9.13729 13.8677 9.20745 13.8546 9.27304 13.8282C9.33862 13.8019 9.39831 13.7628 9.44864 13.7131C9.49897 13.6635 9.53894 13.6044 9.56622 13.5392C9.5935 13.474 9.60754 13.404 9.60754 13.3333C9.60754 13.2626 9.5935 13.1927 9.56622 13.1275C9.53894 13.0623 9.49897 13.0031 9.44864 12.9535C9.39831 12.9039 9.33862 12.8648 9.27304 12.8384C9.20745 12.812 9.13729 12.799 9.06661 12.8H8.2989L9.30932 3.19999H10.1333C10.204 3.20099 10.2741 3.18793 10.3397 3.16157C10.4053 3.13522 10.465 3.0961 10.5153 3.04647C10.5656 2.99685 10.6056 2.93772 10.6329 2.87251C10.6602 2.80731 10.6742 2.73733 10.6742 2.66665C10.6742 2.59597 10.6602 2.526 10.6329 2.46079C10.6056 2.39559 10.5656 2.33646 10.5153 2.28683C10.465 2.23721 10.4053 2.19808 10.3397 2.17173C10.2741 2.14538 10.204 2.13232 10.1333 2.13332H8.66349C8.61807 2.12555 8.57207 2.12171 8.52599 2.12186Z">`),Y=v(`<svg><path d="M3.73331 2.13332C3.66264 2.13232 3.59247 2.14538 3.52689 2.17173C3.46131 2.19809 3.40161 2.23721 3.35128 2.28684C3.30095 2.33646 3.26099 2.39559 3.23371 2.4608C3.20643 2.526 3.19238 2.59598 3.19238 2.66666C3.19238 2.73734 3.20643 2.80731 3.23371 2.87252C3.26099 2.93772 3.30095 2.99685 3.35128 3.04648C3.40161 3.0961 3.46131 3.13523 3.52689 3.16158C3.59247 3.18793 3.66264 3.20099 3.73331 3.19999V7.99999C3.73331 10.224 5.55144 12.2667 7.99998 12.2667C10.4485 12.2667 12.2666 10.224 12.2666 7.99999V3.19999C12.3373 3.20099 12.4075 3.18793 12.4731 3.16158C12.5386 3.13523 12.5983 3.0961 12.6487 3.04648C12.699 2.99685 12.739 2.93772 12.7662 2.87252C12.7935 2.80731 12.8076 2.73734 12.8076 2.66666C12.8076 2.59598 12.7935 2.526 12.7662 2.4608C12.739 2.39559 12.699 2.33646 12.6487 2.28684C12.5983 2.23721 12.5386 2.19809 12.4731 2.17173C12.4075 2.14538 12.3373 2.13232 12.2666 2.13332H10.1333C10.0626 2.13232 9.99247 2.14538 9.92689 2.17173C9.8613 2.19809 9.80161 2.23721 9.75128 2.28684C9.70095 2.33646 9.66099 2.39559 9.63371 2.4608C9.60643 2.526 9.59238 2.59598 9.59238 2.66666C9.59238 2.73734 9.60643 2.80731 9.63371 2.87252C9.66099 2.93772 9.70095 2.99685 9.75128 3.04648C9.80161 3.0961 9.8613 3.13523 9.92689 3.16158C9.99247 3.18793 10.0626 3.20099 10.1333 3.19999V8.97187C10.1333 10.0855 9.32179 11.0818 8.21352 11.1896C6.94152 11.3138 5.86665 10.3136 5.86665 9.06666V3.19999C5.93732 3.20099 6.00748 3.18793 6.07307 3.16158C6.13865 3.13523 6.19834 3.0961 6.24867 3.04648C6.299 2.99685 6.33897 2.93772 6.36625 2.87252C6.39353 2.80731 6.40757 2.73734 6.40757 2.66666C6.40757 2.59598 6.39353 2.526 6.36625 2.4608C6.33897 2.39559 6.299 2.33646 6.24867 2.28684C6.19834 2.23721 6.13865 2.19809 6.07307 2.17173C6.00748 2.14538 5.93732 2.13232 5.86665 2.13332H3.73331ZM3.73331 13.3333C3.66264 13.3323 3.59247 13.3454 3.52689 13.3717C3.46131 13.3981 3.40161 13.4372 3.35128 13.4868C3.30095 13.5365 3.26099 13.5956 3.23371 13.6608C3.20643 13.726 3.19238 13.796 3.19238 13.8667C3.19238 13.9373 3.20643 14.0073 3.23371 14.0725C3.26099 14.1377 3.30095 14.1969 3.35128 14.2465C3.40161 14.2961 3.46131 14.3352 3.52689 14.3616C3.59247 14.3879 3.66264 14.401 3.73331 14.4H12.2666C12.3373 14.401 12.4075 14.3879 12.4731 14.3616C12.5386 14.3352 12.5983 14.2961 12.6487 14.2465C12.699 14.1969 12.739 14.1377 12.7662 14.0725C12.7935 14.0073 12.8076 13.9373 12.8076 13.8667C12.8076 13.796 12.7935 13.726 12.7662 13.6608C12.739 13.5956 12.699 13.5365 12.6487 13.4868C12.5983 13.4372 12.5386 13.3981 12.4731 13.3717C12.4075 13.3454 12.3373 13.3323 12.2666 13.3333H3.73331Z">`);function Ce(){return h(W,{get children(){var e=f(xe),t=e.firstChild,[n,r]=d(t.nextSibling),i=n.nextSibling,[a,o]=d(i.nextSibling),s=a.nextSibling,[c,l]=d(s.nextSibling);return _(e,h(L,{get children(){return[h(R,{class:we,"aria-label":`Bold`,get children(){return h(Ee,{"aria-hidden":`true`})}}),h(z,{get children(){return h(V,{sideOffset:11,get children(){return h(H,{class:Te,get children(){return[h(U,{class:X}),`Bold`]}})}})}})]}}),n,r),_(e,h(L,{get children(){return[h(R,{class:we,"aria-label":`Italic`,get children(){return h(Z,{"aria-hidden":`true`})}}),h(z,{get children(){return h(V,{sideOffset:11,get children(){return h(H,{class:Te,get children(){return[h(U,{class:X}),`Italic`]}})}})}})]}}),a,o),_(e,h(L,{get children(){return[h(R,{class:we,"aria-label":`Underline`,get children(){return h(De,{"aria-hidden":`true`})}}),h(z,{get children(){return h(V,{sideOffset:11,get children(){return h(H,{class:Te,get children(){return[h(U,{class:X}),`Underline`]}})}})}})]}}),c,l),e}})}var we=`flex size-8 items-center justify-center border-0 bg-transparent text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700`,Te=`relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,X=`relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]`;function Ee(e){var t=f(Se);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),p(),t}function Z(e){var t=f(J);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),p(),t}function De(e){var t=f(Y);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),p(),t}var Oe=v(`<svg><path stroke-linecap=square d="M2.5 4h11"></path><path stroke-linecap=round d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"></path><path stroke-linecap=square d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4">`),Q=q();function ke(){return h(W,{get children(){return[h(R,{class:Ae,handle:Q,"aria-label":`Delete`,get children(){return h(Ne,{"aria-hidden":`true`})}}),h(L,{handle:Q,get children(){return h(z,{get children(){return h(V,{sideOffset:11,get children(){return h(H,{class:je,get children(){return[h(U,{class:Me}),`Delete`]}})}})}})}})]}})}var Ae=`flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700`,je=`relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,Me=`relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]`;function Ne(e){var t=f(Oe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linejoin":`round`,class:`block`},e],!0),p(),t}var Pe=v(`<svg><path stroke-linecap=square d="M2.5 4h11"></path><path stroke-linecap=round d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"></path><path stroke-linecap=square d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4">`),Fe=q();function Ie(){return h(W,{get children(){return[h(R,{class:Le,handle:Fe,"aria-label":`Delete`,get children(){return h(Be,{"aria-hidden":`true`})}}),h(L,{handle:Fe,get children(){return h(z,{get children(){return h(V,{sideOffset:11,get children(){return h(H,{class:Re,get children(){return[h(U,{class:ze}),`Delete`]}})}})}})}})]}})}var Le=`flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700`,Re=`relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,ze=`relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]`;function Be(e){var t=f(Pe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}var Ve=v(`<div class=flex><!$><!/><!$><!/><!$><!/>`),He=v(`<svg><path stroke-linecap=round d="M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11"></path><path d="M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z">`),Ue=v(`<svg><circle cx=8 cy=8.5 r=6></circle><path stroke-linecap=square stroke-linejoin=round d="M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5">`),We=v(`<svg><path stroke-linecap=square d="M2.5 4h11"></path><path stroke-linecap=round d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"></path><path stroke-linecap=square d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4">`),Ge=q();function Ke(){return h(W,{get children(){return[(()=>{var e=f(Ve),t=e.firstChild,[n,r]=d(t.nextSibling),i=n.nextSibling,[a,o]=d(i.nextSibling),s=a.nextSibling,[c,l]=d(s.nextSibling);return _(e,h(R,{class:qe,handle:Ge,payload:`Listen to audio preview`,"aria-label":`Listen to audio preview`,get children(){return h(Ye,{"aria-hidden":`true`})}}),n,r),_(e,h(R,{class:`${qe} border-l-0`,handle:Ge,payload:`Set a timer`,"aria-label":`Set a timer`,get children(){return h(Xe,{"aria-hidden":`true`})}}),a,o),_(e,h(R,{class:`${qe} border-l-0`,handle:Ge,payload:`Delete: This action cannot be undone`,"aria-label":`Delete: This action cannot be undone`,get children(){return h(Ze,{"aria-hidden":`true`})}}),c,l),e})(),h(L,{handle:Ge,children:e=>h(z,{get children(){return h(V,{sideOffset:11,class:`
                h-[var(--positioner-height)] w-[var(--positioner-width)]
                max-w-[var(--available-width)]
                transition-[top,left,right,bottom,transform]
                duration-[0.35s]
                ease-[cubic-bezier(0.22,1,0.36,1)]
                data-[instant]:transition-none`,get children(){return h(H,{class:`
                  relative
                  h-[var(--popup-height,auto)] w-[var(--popup-width,auto)]
                  max-w-[500px]
                  border border-neutral-950 dark:border-white
                  bg-white dark:bg-neutral-950
                  text-sm text-neutral-950 dark:text-white
                  origin-[var(--transform-origin)]
                  shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:shadow-none
                  transition-[width,height,opacity,transform]
                  duration-[0.35s]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.9)]
                  data-[instant]:transition-none
                  data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.9)]`,get children(){return[h(U,{class:Je}),h(be,{class:`
                    [--viewport-inline-padding:0.5rem]
                    relative
                    h-full w-full
                    overflow-clip
                    px-[var(--viewport-inline-padding)] py-1
                    [&_[data-previous]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]
                    [&_[data-previous]]:translate-x-0
                    [&_[data-previous]]:opacity-100
                    [&_[data-previous]]:transition-[translate,opacity]
                    [&_[data-previous]]:duration-[350ms,175ms]
                    [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)]
                    [&_[data-current]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]
                    [&_[data-current]]:translate-x-0
                    [&_[data-current]]:opacity-100
                    [&_[data-current]]:transition-[translate,opacity]
                    [&_[data-current]]:duration-[350ms,175ms]
                    [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)]
                    data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-1/2
                    data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0
                    data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-1/2
                    data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0
                    [[data-instant]_&_[data-previous]]:transition-none
                    [[data-instant]_&_[data-current]]:transition-none
                    data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-1/2
                    data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0
                    data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-1/2
                    data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0`,get children(){return e.payload}})]}})}})}})})]}})}var qe=`flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700`,Je=`relative block w-3 h-1.5 overflow-clip transition-[left] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]`;function Ye(e){var t=f(He);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}function Xe(e){var t=f(Ue);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}function Ze(e){var t=f(We);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}var Qe=v(`<div class="flex gap-2 flex-wrap justify-center"><div class=flex><!$><!/><!$><!/><!$><!/></div><button type=button class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700">Open programmatically`),$e=v(`<svg><path stroke-linecap=round d="M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11"></path><path d="M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z">`),et=v(`<svg><circle cx=8 cy=8.5 r=6></circle><path stroke-linecap=square stroke-linejoin=round d="M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5">`),tt=v(`<svg><path stroke-linecap=square d="M2.5 4h11"></path><path stroke-linecap=round d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"></path><path stroke-linecap=square d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4">`),nt=q();function rt(){let[t,n]=e(!1),[r,i]=e(null),a=(e,t)=>{n(e),i(t.trigger?.id??null)};return h(W,{get children(){return[(()=>{var e=f(Qe),t=e.firstChild,r=t.firstChild,[a,o]=d(r.nextSibling),s=a.nextSibling,[c,l]=d(s.nextSibling),u=c.nextSibling,[m,g]=d(u.nextSibling),v=t.nextSibling;return _(t,h(R,{class:it,handle:nt,id:`trigger-1`,"aria-label":`Controlled tooltip`,get children(){return h(st,{"aria-hidden":`true`})}}),a,o),_(t,h(R,{class:`${it} border-l-0`,handle:nt,id:`trigger-2`,"aria-label":`Controlled tooltip`,get children(){return h(ct,{"aria-hidden":`true`})}}),c,l),_(t,h(R,{class:`${it} border-l-0`,handle:nt,id:`trigger-3`,"aria-label":`Controlled tooltip`,get children(){return h(lt,{"aria-hidden":`true`})}}),m,g),v._$$click=()=>{i(`trigger-2`),n(!0)},p(),e})(),h(L,{handle:nt,get open(){return t()},onOpenChange:a,get triggerId(){return r()},get children(){return h(z,{get children(){return h(V,{class:`
              h-[var(--positioner-height)]
              w-[var(--positioner-width)]
              max-w-[var(--available-width)]
            `,sideOffset:11,get children(){return h(H,{class:at,get children(){return[h(U,{class:ot}),`Controlled tooltip`]}})}})}})}})]}})}var it=`flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700`,at=`relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,ot=`relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]`;function st(e){var t=f($e);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}function ct(e){var t=f(et);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}function lt(e){var t=f(tt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),p(),t}u([`click`]);var $=C("# Tooltip\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the tooltip.\nDoesn't render its own HTML element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| defaultOpen | `boolean` | `false` | Whether the tooltip is initially open. To render a controlled tooltip, use the `open` prop instead. |\n| open | `boolean` | - | Whether the tooltip is currently open. |\n| onOpenChange | `((open: boolean, eventDetails: TooltipRootChangeEventDetails) => void)` | - | Event handler called when the tooltip is opened or closed. |\n| onOpenChangeComplete | `((open: boolean) => void)` | - | Event handler called after any animations complete when the tooltip is opened or closed. |\n| disableHoverablePopup | `boolean` | `false` | Whether the tooltip contents can be hovered without closing the tooltip. |\n| trackCursorAxis | `'none' \\| 'x' \\| 'y' \\| 'both'` | `'none'` | Determines which axis the tooltip should track the cursor on. |\n| actionsRef | `((actions: TooltipRootActions) => void)` | - | A callback ref to imperative actions. - `unmount`: Ends the closing phase of the tooltip after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the tooltip completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the tooltip imperatively when called. |\n| disabled | `boolean` | `false` | Whether the tooltip is disabled. |\n| handle | `TooltipHandle<Payload>` | - | A handle to associate the tooltip with a trigger. If specified, allows external triggers to control the tooltip's open state. Can be created with the `Tooltip.createHandle()` method. |\n| children | `JSX.Element \\| ((props: { payload: Payload }) => JSX.Element)` | - | The content of the tooltip. This can be a regular JSX node or a render function that receives the `payload` of the active trigger. |\n| triggerId | `string \\| null` | - | ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `open` prop to create a controlled tooltip. There's no need to specify this prop when the tooltip is uncontrolled (that is, when the `open` prop is not set). |\n| defaultTriggerId | `string \\| null` | - | ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open tooltip. |\n\n### Trigger\n\nAn element to attach the tooltip to.\nRenders a `<button>` element.\n\n**Trigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| handle | `TooltipHandle<Payload>` | - | A handle to associate the trigger with a tooltip. |\n| payload | `Payload` | - | A payload to pass to the tooltip when it is opened. |\n| delay | `number` | `600` | How long to wait before opening the tooltip on hover. Specified in milliseconds. |\n| closeOnClick | `boolean` | `true` | Whether the tooltip should close when this trigger is clicked. |\n| closeDelay | `number` | `0` | How long to wait before closing the tooltip. Specified in milliseconds. |\n| disabled | `boolean` | `false` | If `true`, the tooltip will not open when interacting with this trigger. Note that this doesn't apply the `disabled` attribute to the trigger element. If you want to disable the trigger element itself, you can pass the `disabled` prop to the trigger element via the `render` prop. |\n| class | `ClassValue \\| ((state: TooltipTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipTriggerState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Trigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-popup-open | - | Present when the corresponding tooltip is open. |\n| data-trigger-disabled | - | Present when the trigger is disabled, either by the `disabled` prop or by a parent `<Tooltip.Root>` component. |\n\n### Portal\n\nA portal element that moves the popup to a different part of the DOM.\nBy default, the portal element is appended to `<body>`.\nRenders a `<div>` element.\n\n**Portal Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| keepMounted | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |\n| container | `Element \\| ShadowRoot \\| null` | - | A parent element to render the portal element into. |\n| class | `ClassValue \\| ((state: TooltipPortalState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipPortalState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipPortalState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Positioner\n\nPositions the tooltip against the trigger.\nRenders a `<div>` element.\n\n**Positioner Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| side | `Side` | `'top'` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. |\n| align | `Align` | `'center'` | How to align the popup relative to the specified side. |\n| sideOffset | `number` | `0` | Distance between the anchor and the popup in pixels. |\n| alignOffset | `number` | `0` | Additional offset along the alignment axis in pixels. |\n| collisionPadding | `number` | `5` | Additional space to maintain from the edge of the collision boundary. |\n| collisionBoundary | `'clipping-ancestors' \\| Element \\| Array<Element>` | `'clipping-ancestors'` | An element or a rectangle that delimits the area that the popup is confined to. |\n| sticky | `boolean` | `false` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |\n| arrowPadding | `number` | `5` | Minimum distance to maintain between the arrow and the edges of the popup. |\n| hideWhenDetached | `boolean` | `false` | Determines whether the popup should be hidden when the anchor is scrolled out of view. |\n| anchor | `ReferenceElement \\| (() => ReferenceElement)` | - | An element to position the popup against. |\n| positionMethod | `PositionMethod` | `'absolute'` | Determines which CSS `position` property to use. |\n| disableAnchorTracking | `boolean` | `false` | Whether to disable the popup tracking any layout shift of its positioning anchor. |\n| collisionAvoidance | `CollisionAvoidance` | - | Determines how to handle collisions when positioning the popup. |\n| class | `ClassValue \\| ((state: TooltipPositionerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipPositionerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipPositionerState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Positioner Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the tooltip is open. |\n| data-closed | - | Present when the tooltip is closed. |\n| data-anchor-hidden | - | Present when the anchor is hidden. |\n| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |\n| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |\n\n**Positioner CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --available-width | number | The available width between the trigger and the edge of the viewport. |\n| --available-height | number | The available height between the trigger and the edge of the viewport. |\n| --anchor-width | number | The anchor's width. |\n| --anchor-height | number | The anchor's height. |\n| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |\n| --positioner-width | number | The width of the tooltip's positioner. It is important to set `width` to this value when using CSS to animate size changes. |\n| --positioner-height | number | The height of the tooltip's positioner. It is important to set `height` to this value when using CSS to animate size changes. |\n\n### Popup\n\nA container for the tooltip contents.\nRenders a `<div>` element.\n\n**Popup Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TooltipPopupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipPopupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipPopupState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Popup Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the tooltip is open. |\n| data-closed | - | Present when the tooltip is closed. |\n| data-starting-style | - | Present when the tooltip begins animating in. |\n| data-ending-style | - | Present when the tooltip is animating out. |\n| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |\n| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |\n| data-instant | 'delay' | 'dismiss' | 'focus' | Present if animations should be instant. |\n\n### Arrow\n\nDisplays an element positioned against the tooltip anchor.\nRenders a `<div>` element.\n\n**Arrow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: TooltipArrowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipArrowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipArrowState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Arrow Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the tooltip is open. |\n| data-closed | - | Present when the tooltip is closed. |\n| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |\n| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |\n| data-uncentered | - | Present when the tooltip arrow is uncentered. |\n| data-instant | 'delay' | 'dismiss' | 'focus' | Present if animations should be instant. |\n\n### Provider\n\nProvides a shared delay for multiple tooltips. The grouping logic ensures that\nonce a tooltip becomes visible, the adjacent tooltips will be shown instantly.\n\n**Provider Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children | `JSX.Element` | - | - |\n| delay | `number` | - | How long to wait before opening the tooltip on hover. Specified in milliseconds. |\n| closeDelay | `number` | - | How long to wait before closing a tooltip. Specified in milliseconds. |\n| timeout | `number` | `400` | Another tooltip will open instantly if the previous tooltip is closed within this timeout. Specified in milliseconds. |\n\n### Viewport\n\nA viewport for displaying content transitions.\nThis component is only required if one popup can be opened by multiple triggers, its content\nchanges based on the trigger, and switching between them is animated.\nRenders a `<div>` element.\n\n**Viewport Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children | `JSX.Element` | - | The content to render inside the transition container. |\n| class | `ClassValue \\| ((state: TooltipViewportState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: TooltipViewportState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, TooltipViewportState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Viewport Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |\n| data-previous | - | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |\n| data-activation-direction | `${'left' | 'right' | '' | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. |\n| data-transitioning | - | Indicates that the viewport is currently transitioning between old and new content. |\n| data-instant | 'delay' | 'dismiss' | 'focus' | Present if animations should be instant. |\n\n**Viewport CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --popup-width | - | The width of the parent popup. This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |\n| --popup-height | - | The height of the parent popup. This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |\n\n### createHandle\n\nCreates a new handle to connect a `Tooltip.Root` with detached `Tooltip.Trigger` components.\n\n### Handle\n\nControls a Tooltip imperatively and associates detached `Tooltip.Trigger` components with a\n`Tooltip.Root`. Create one with `Tooltip.createHandle()` and pass it to the `handle` prop of the\nroot and of any triggers rendered outside of it.\n\nThe imperative methods take effect only while a root using this handle is mounted; calls made\nbefore a root attaches (or after it unmounts) are ignored.\n",[`Root`,`Trigger`,`Portal`,`Positioner`,`Popup`,`Arrow`,`Provider`,`Viewport`,`createHandle`,`Handle`]);function ut(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},y(),e.components),{CodeBlock:n,Demo:r}=t;return r||ft(`Demo`,!0),n||ft(`CodeBlock`,!0),x(S,{children:[b(r,{preview:b(Ce,{}),title:`BasicTooltip.tsx`,children:b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicTooltipDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex border border-neutral-950 bg-white dark:border-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Bold"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">BoldIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Bold</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Italic"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ItalicIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Italic</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Underline"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">UnderlineIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Underline</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center border-0 bg-transparent text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> arrowClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> BoldIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.73353 2.13333C3.4386 2.13333 3.2002 2.37226 3.2002 2.66666C3.2002 2.96106 3.4386 3.2 3.73353 3.2H4.26686V12.8H3.73353C3.4386 12.8 3.2002 13.0389 3.2002 13.3333C3.2002 13.6277 3.4386 13.8667 3.73353 13.8667H9.86686C11.7783 13.8667 13.3335 12.3115 13.3335 10.4C13.3335 8.9968 12.4945 7.78881 11.2929 7.24375C11.8897 6.70615 12.2669 5.93066 12.2669 5.06666C12.2669 3.44906 10.9506 2.13333 9.33353 2.13333H3.73353ZM6.93353 3.2H8.26686C9.29619 3.2 10.1335 4.03733 10.1335 5.06666C10.1335 6.096 9.29619 6.93333 8.26686 6.93333H6.93353V3.2ZM6.93353 8H7.73353H8.26686C9.59006 8 10.6669 9.0768 10.6669 10.4C10.6669 11.7232 9.59006 12.8 8.26686 12.8H6.93353V8Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ItalicIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M8.52599 2.12186C8.48583 2.12267 8.44578 2.1265 8.4062 2.13332H6.93328C6.86261 2.13232 6.79244 2.14538 6.72686 2.17173C6.66127 2.19808 6.60158 2.23721 6.55125 2.28683C6.50092 2.33646 6.46096 2.39559 6.43368 2.46079C6.4064 2.526 6.39235 2.59597 6.39235 2.66665C6.39235 2.73733 6.4064 2.80731 6.43368 2.87251C6.46096 2.93772 6.50092 2.99685 6.55125 3.04647C6.60158 3.0961 6.66127 3.13522 6.72686 3.16157C6.79244 3.18793 6.86261 3.20099 6.93328 3.19999H7.70099L6.69057 12.8H5.86661C5.79594 12.799 5.72577 12.812 5.66019 12.8384C5.59461 12.8648 5.53492 12.9039 5.48459 12.9535C5.43425 13.0031 5.39429 13.0623 5.36701 13.1275C5.33973 13.1927 5.32568 13.2626 5.32568 13.3333C5.32568 13.404 5.33973 13.474 5.36701 13.5392C5.39429 13.6044 5.43425 13.6635 5.48459 13.7131C5.53492 13.7628 5.59461 13.8019 5.66019 13.8282C5.72577 13.8546 5.79594 13.8677 5.86661 13.8667H9.06661C9.13729 13.8677 9.20745 13.8546 9.27304 13.8282C9.33862 13.8019 9.39831 13.7628 9.44864 13.7131C9.49897 13.6635 9.53894 13.6044 9.56622 13.5392C9.5935 13.474 9.60754 13.404 9.60754 13.3333C9.60754 13.2626 9.5935 13.1927 9.56622 13.1275C9.53894 13.0623 9.49897 13.0031 9.44864 12.9535C9.39831 12.9039 9.33862 12.8648 9.27304 12.8384C9.20745 12.812 9.13729 12.799 9.06661 12.8H8.2989L9.30932 3.19999H10.1333C10.204 3.20099 10.2741 3.18793 10.3397 3.16157C10.4053 3.13522 10.465 3.0961 10.5153 3.04647C10.5656 2.99685 10.6056 2.93772 10.6329 2.87251C10.6602 2.80731 10.6742 2.73733 10.6742 2.66665C10.6742 2.59597 10.6602 2.526 10.6329 2.46079C10.6056 2.39559 10.5656 2.33646 10.5153 2.28683C10.465 2.23721 10.4053 2.19808 10.3397 2.17173C10.2741 2.14538 10.204 2.13232 10.1333 2.13332H8.66349C8.61807 2.12555 8.57207 2.12171 8.52599 2.12186Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> UnderlineIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.73331 2.13332C3.66264 2.13232 3.59247 2.14538 3.52689 2.17173C3.46131 2.19809 3.40161 2.23721 3.35128 2.28684C3.30095 2.33646 3.26099 2.39559 3.23371 2.4608C3.20643 2.526 3.19238 2.59598 3.19238 2.66666C3.19238 2.73734 3.20643 2.80731 3.23371 2.87252C3.26099 2.93772 3.30095 2.99685 3.35128 3.04648C3.40161 3.0961 3.46131 3.13523 3.52689 3.16158C3.59247 3.18793 3.66264 3.20099 3.73331 3.19999V7.99999C3.73331 10.224 5.55144 12.2667 7.99998 12.2667C10.4485 12.2667 12.2666 10.224 12.2666 7.99999V3.19999C12.3373 3.20099 12.4075 3.18793 12.4731 3.16158C12.5386 3.13523 12.5983 3.0961 12.6487 3.04648C12.699 2.99685 12.739 2.93772 12.7662 2.87252C12.7935 2.80731 12.8076 2.73734 12.8076 2.66666C12.8076 2.59598 12.7935 2.526 12.7662 2.4608C12.739 2.39559 12.699 2.33646 12.6487 2.28684C12.5983 2.23721 12.5386 2.19809 12.4731 2.17173C12.4075 2.14538 12.3373 2.13232 12.2666 2.13332H10.1333C10.0626 2.13232 9.99247 2.14538 9.92689 2.17173C9.8613 2.19809 9.80161 2.23721 9.75128 2.28684C9.70095 2.33646 9.66099 2.39559 9.63371 2.4608C9.60643 2.526 9.59238 2.59598 9.59238 2.66666C9.59238 2.73734 9.60643 2.80731 9.63371 2.87252C9.66099 2.93772 9.70095 2.99685 9.75128 3.04648C9.80161 3.0961 9.8613 3.13523 9.92689 3.16158C9.99247 3.18793 10.0626 3.20099 10.1333 3.19999V8.97187C10.1333 10.0855 9.32179 11.0818 8.21352 11.1896C6.94152 11.3138 5.86665 10.3136 5.86665 9.06666V3.19999C5.93732 3.20099 6.00748 3.18793 6.07307 3.16158C6.13865 3.13523 6.19834 3.0961 6.24867 3.04648C6.299 2.99685 6.33897 2.93772 6.36625 2.87252C6.39353 2.80731 6.40757 2.73734 6.40757 2.66666C6.40757 2.59598 6.39353 2.526 6.36625 2.4608C6.33897 2.39559 6.299 2.33646 6.24867 2.28684C6.19834 2.23721 6.13865 2.19809 6.07307 2.17173C6.00748 2.14538 5.93732 2.13232 5.86665 2.13332H3.73331ZM3.73331 13.3333C3.66264 13.3323 3.59247 13.3454 3.52689 13.3717C3.46131 13.3981 3.40161 13.4372 3.35128 13.4868C3.30095 13.5365 3.26099 13.5956 3.23371 13.6608C3.20643 13.726 3.19238 13.796 3.19238 13.8667C3.19238 13.9373 3.20643 14.0073 3.23371 14.0725C3.26099 14.1377 3.30095 14.1969 3.35128 14.2465C3.40161 14.2961 3.46131 14.3352 3.52689 14.3616C3.59247 14.3879 3.66264 14.401 3.73331 14.4H12.2666C12.3373 14.401 12.4075 14.3879 12.4731 14.3616C12.5386 14.3352 12.5983 14.2961 12.6487 14.2465C12.699 14.1969 12.739 14.1377 12.7662 14.0725C12.7935 14.0073 12.8076 13.9373 12.8076 13.8667C12.8076 13.796 12.7935 13.726 12.7662 13.6608C12.739 13.5956 12.699 13.5365 12.6487 13.4868C12.5983 13.4372 12.5386 13.3981 12.4731 13.3717C12.4075 13.3454 12.3373 13.3323 12.2666 13.3333H3.73331Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'

export function BasicTooltipDemo(): JSX.Element {
  return (
    <Tooltip.Provider>
      <div class="flex border border-neutral-950 bg-white dark:border-white dark:bg-neutral-950">
        <Tooltip.Root>
          <Tooltip.Trigger class={triggerClass} aria-label="Bold">
            <BoldIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup class={popupClass}>
                <Tooltip.Arrow class={arrowClass} />
                Bold
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger class={triggerClass} aria-label="Italic">
            <ItalicIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup class={popupClass}>
                <Tooltip.Arrow class={arrowClass} />
                Italic
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger class={triggerClass} aria-label="Underline">
            <UnderlineIcon aria-hidden="true" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={11}>
              <Tooltip.Popup class={popupClass}>
                <Tooltip.Arrow class={arrowClass} />
                Underline
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  )
}

const triggerClass =
  'flex size-8 items-center justify-center border-0 bg-transparent text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const popupClass =
  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const arrowClass =
  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"

function BoldIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M3.73353 2.13333C3.4386 2.13333 3.2002 2.37226 3.2002 2.66666C3.2002 2.96106 3.4386 3.2 3.73353 3.2H4.26686V12.8H3.73353C3.4386 12.8 3.2002 13.0389 3.2002 13.3333C3.2002 13.6277 3.4386 13.8667 3.73353 13.8667H9.86686C11.7783 13.8667 13.3335 12.3115 13.3335 10.4C13.3335 8.9968 12.4945 7.78881 11.2929 7.24375C11.8897 6.70615 12.2669 5.93066 12.2669 5.06666C12.2669 3.44906 10.9506 2.13333 9.33353 2.13333H3.73353ZM6.93353 3.2H8.26686C9.29619 3.2 10.1335 4.03733 10.1335 5.06666C10.1335 6.096 9.29619 6.93333 8.26686 6.93333H6.93353V3.2ZM6.93353 8H7.73353H8.26686C9.59006 8 10.6669 9.0768 10.6669 10.4C10.6669 11.7232 9.59006 12.8 8.26686 12.8H6.93353V8Z" />
    </svg>
  )
}

function ItalicIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M8.52599 2.12186C8.48583 2.12267 8.44578 2.1265 8.4062 2.13332H6.93328C6.86261 2.13232 6.79244 2.14538 6.72686 2.17173C6.66127 2.19808 6.60158 2.23721 6.55125 2.28683C6.50092 2.33646 6.46096 2.39559 6.43368 2.46079C6.4064 2.526 6.39235 2.59597 6.39235 2.66665C6.39235 2.73733 6.4064 2.80731 6.43368 2.87251C6.46096 2.93772 6.50092 2.99685 6.55125 3.04647C6.60158 3.0961 6.66127 3.13522 6.72686 3.16157C6.79244 3.18793 6.86261 3.20099 6.93328 3.19999H7.70099L6.69057 12.8H5.86661C5.79594 12.799 5.72577 12.812 5.66019 12.8384C5.59461 12.8648 5.53492 12.9039 5.48459 12.9535C5.43425 13.0031 5.39429 13.0623 5.36701 13.1275C5.33973 13.1927 5.32568 13.2626 5.32568 13.3333C5.32568 13.404 5.33973 13.474 5.36701 13.5392C5.39429 13.6044 5.43425 13.6635 5.48459 13.7131C5.53492 13.7628 5.59461 13.8019 5.66019 13.8282C5.72577 13.8546 5.79594 13.8677 5.86661 13.8667H9.06661C9.13729 13.8677 9.20745 13.8546 9.27304 13.8282C9.33862 13.8019 9.39831 13.7628 9.44864 13.7131C9.49897 13.6635 9.53894 13.6044 9.56622 13.5392C9.5935 13.474 9.60754 13.404 9.60754 13.3333C9.60754 13.2626 9.5935 13.1927 9.56622 13.1275C9.53894 13.0623 9.49897 13.0031 9.44864 12.9535C9.39831 12.9039 9.33862 12.8648 9.27304 12.8384C9.20745 12.812 9.13729 12.799 9.06661 12.8H8.2989L9.30932 3.19999H10.1333C10.204 3.20099 10.2741 3.18793 10.3397 3.16157C10.4053 3.13522 10.465 3.0961 10.5153 3.04647C10.5656 2.99685 10.6056 2.93772 10.6329 2.87251C10.6602 2.80731 10.6742 2.73733 10.6742 2.66665C10.6742 2.59597 10.6602 2.526 10.6329 2.46079C10.6056 2.39559 10.5656 2.33646 10.5153 2.28683C10.465 2.23721 10.4053 2.19808 10.3397 2.17173C10.2741 2.14538 10.204 2.13232 10.1333 2.13332H8.66349C8.61807 2.12555 8.57207 2.12171 8.52599 2.12186Z" />
    </svg>
  )
}

function UnderlineIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M3.73331 2.13332C3.66264 2.13232 3.59247 2.14538 3.52689 2.17173C3.46131 2.19809 3.40161 2.23721 3.35128 2.28684C3.30095 2.33646 3.26099 2.39559 3.23371 2.4608C3.20643 2.526 3.19238 2.59598 3.19238 2.66666C3.19238 2.73734 3.20643 2.80731 3.23371 2.87252C3.26099 2.93772 3.30095 2.99685 3.35128 3.04648C3.40161 3.0961 3.46131 3.13523 3.52689 3.16158C3.59247 3.18793 3.66264 3.20099 3.73331 3.19999V7.99999C3.73331 10.224 5.55144 12.2667 7.99998 12.2667C10.4485 12.2667 12.2666 10.224 12.2666 7.99999V3.19999C12.3373 3.20099 12.4075 3.18793 12.4731 3.16158C12.5386 3.13523 12.5983 3.0961 12.6487 3.04648C12.699 2.99685 12.739 2.93772 12.7662 2.87252C12.7935 2.80731 12.8076 2.73734 12.8076 2.66666C12.8076 2.59598 12.7935 2.526 12.7662 2.4608C12.739 2.39559 12.699 2.33646 12.6487 2.28684C12.5983 2.23721 12.5386 2.19809 12.4731 2.17173C12.4075 2.14538 12.3373 2.13232 12.2666 2.13332H10.1333C10.0626 2.13232 9.99247 2.14538 9.92689 2.17173C9.8613 2.19809 9.80161 2.23721 9.75128 2.28684C9.70095 2.33646 9.66099 2.39559 9.63371 2.4608C9.60643 2.526 9.59238 2.59598 9.59238 2.66666C9.59238 2.73734 9.60643 2.80731 9.63371 2.87252C9.66099 2.93772 9.70095 2.99685 9.75128 3.04648C9.80161 3.0961 9.8613 3.13523 9.92689 3.16158C9.99247 3.18793 10.0626 3.20099 10.1333 3.19999V8.97187C10.1333 10.0855 9.32179 11.0818 8.21352 11.1896C6.94152 11.3138 5.86665 10.3136 5.86665 9.06666V3.19999C5.93732 3.20099 6.00748 3.18793 6.07307 3.16158C6.13865 3.13523 6.19834 3.0961 6.24867 3.04648C6.299 2.99685 6.33897 2.93772 6.36625 2.87252C6.39353 2.80731 6.40757 2.73734 6.40757 2.66666C6.40757 2.59598 6.39353 2.526 6.36625 2.4608C6.33897 2.39559 6.299 2.33646 6.24867 2.28684C6.19834 2.23721 6.13865 2.19809 6.07307 2.17173C6.00748 2.14538 5.93732 2.13232 5.86665 2.13332H3.73331ZM3.73331 13.3333C3.66264 13.3323 3.59247 13.3454 3.52689 13.3717C3.46131 13.3981 3.40161 13.4372 3.35128 13.4868C3.30095 13.5365 3.26099 13.5956 3.23371 13.6608C3.20643 13.726 3.19238 13.796 3.19238 13.8667C3.19238 13.9373 3.20643 14.0073 3.23371 14.0725C3.26099 14.1377 3.30095 14.1969 3.35128 14.2465C3.40161 14.2961 3.46131 14.3352 3.52689 14.3616C3.59247 14.3879 3.66264 14.401 3.73331 14.4H12.2666C12.3373 14.401 12.4075 14.3879 12.4731 14.3616C12.5386 14.3352 12.5983 14.2961 12.6487 14.2465C12.699 14.1969 12.739 14.1377 12.7662 14.0725C12.7935 14.0073 12.8076 13.9373 12.8076 13.8667C12.8076 13.796 12.7935 13.726 12.7662 13.6608C12.739 13.5956 12.699 13.5365 12.6487 13.4868C12.5983 13.4372 12.5386 13.3981 12.4731 13.3717C12.4075 13.3454 12.3373 13.3323 12.2666 13.3333H3.73331Z" />
    </svg>
  )
}`,lang:`tsx`,title:`BasicTooltip.tsx`})}),`
`,b(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,x(t.ul,{children:[`
`,x(t.li,{children:[b(t.strong,{children:`Prefer using tooltips as visual labels only`}),`: Tooltips should act as supplementary visual labels for sighted mouse and keyboard users. Tooltips alone are not accessible to touch or screen reader users. See `,b(t.a,{href:`#alternatives-to-tooltips`,children:`Alternatives to tooltips`}),` for more details.`]}),`
`,x(t.li,{children:[b(t.strong,{children:`Provide an accessible name for the trigger`}),`: Tooltips are visual-only elements and are not a replacement for labeling the trigger. The tooltip's trigger must have an `,b(t.code,{children:`aria-label`}),` attribute that closely matches the tooltip's content to ensure consistency for screen reader users.`]}),`
`]}),`
`,b(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,b(t.p,{children:`Import the component namespace and assemble its parts:`}),`
`,b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Viewport</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Tooltip } from '@subf/ui/tooltip'

export default () => (
  <Tooltip.Provider>
    <Tooltip.Root>
      <Tooltip.Trigger />
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>
            <Tooltip.Arrow />
            <Tooltip.Viewport />
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  </Tooltip.Provider>
)`,lang:`tsx`,title:`Anatomy`}),`
`,b(t.h2,{id:`alternatives-to-tooltips`,children:`Alternatives to tooltips`}),`
`,b(t.p,{children:`Tooltips should be supplementary popups that provide non-essential clarity in high-density UIs. A user should not miss critical information if they never see a tooltip.`}),`
`,b(t.p,{children:`Tooltips don't work well with touch input. Unlike mouse pointers with hover capability, there's no easily discoverable way to reveal a tooltip before tapping its trigger on a touch device.`}),`
`,b(t.p,{children:`iOS doesn't provide a system-standard, touch-friendly tooltip affordance, while Android may show a tooltip on long press. However, on the web, long press is often used to trigger contextual menus in the browser, which can lead to potential conflicts. For this reason, tooltips are disabled on touch devices.`}),`
`,b(t.h3,{id:`infotips`,children:`Infotips`}),`
`,x(t.p,{children:[`Popups that open when hovering an info icon should use `,b(t.a,{href:`/components/popover`,children:`Popover`}),` with the `,b(t.code,{children:`openOnHover`}),` prop on the trigger instead of a tooltip. This way, touch users and screen reader users can access the content.`]}),`
`,x(t.p,{children:[`To know when to reach for a popover instead of a tooltip, consider the `,b(t.strong,{children:`purpose`}),` of the trigger element:
If the trigger's purpose is to open the popup itself, it's a popover. If the trigger's purpose is unrelated to opening the popup, it's a tooltip.`]}),`
`,b(t.h3,{id:`description-text`,children:`Description text`}),`
`,x(t.p,{children:[`Tooltips are designed for sighted users and are not a reliable way to deliver important information to touch users or assistive technologies. If the description is important to understanding the element, don't hide it behind a tooltip — use inline text or `,b(t.a,{href:`/components/popover`,children:`Popover`}),` if space is limited, so the information is accessible to everyone.`]}),`
`,b(t.p,{children:`Since tooltips serve sighted mouse and keyboard users, iconography should clearly communicate the purpose of icon-only triggers, especially on mobile where the text label may not be visible.`}),`
`,b(t.p,{children:`If the description is not critical, a tooltip can still be used to provide extra clarity for sighted mouse or keyboard users.`}),`
`,b(t.h3,{id:`contextual-feedback-messages`,children:`Contextual feedback messages`}),`
`,x(t.p,{children:[`Use the Toast component's `,b(t.a,{href:`/components/toast#anchored-toasts`,children:`anchoring ability`}),` for more ergonomic DX, to ensure the message is announced to screen readers, and to support complex content.`]}),`
`,b(t.h2,{id:`examples`,children:`Examples`}),`
`,b(t.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,x(t.p,{children:[`A tooltip can be controlled by a trigger located either inside or outside the `,b(t.code,{children:`<Tooltip.Root>`}),` component.
For simple, one-off interactions, place the `,b(t.code,{children:`<Tooltip.Trigger>`}),` inside `,b(t.code,{children:`<Tooltip.Root>`}),`, as shown in the example at the top of this page.`]}),`
`,x(t.p,{children:[`However, if defining the tooltip's content next to its trigger is not practical, you can use a detached trigger.
This involves placing the `,b(t.code,{children:`<Tooltip.Trigger>`}),` outside of `,b(t.code,{children:`<Tooltip.Root>`}),` and linking them with a `,b(t.code,{children:`handle`}),` created by the `,b(t.code,{children:`Tooltip.createHandle()`}),` function.`]}),`
`,x(t.p,{children:[`The imperative methods on the handle, such as `,b(t.code,{children:`open()`}),` and `,b(t.code,{children:`close()`}),`, require a `,b(t.code,{children:`<Tooltip.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> <mark data-hl-part="start" data-hl="">handle</mark></span><mark data-hl-part="end" data-hl=""><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></mark><span class="__shiki_1zt9fc">>Button&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> <mark data-hl-part="start" data-hl="">handle</mark></span><mark data-hl-part="end" data-hl=""><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></mark><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoTooltip = Tooltip.createHandle()

<Tooltip.Trigger handle={demoTooltip}>Button</Tooltip.Trigger>

<Tooltip.Root handle={demoTooltip}>
  {/* ... */}
</Tooltip.Root>`,lang:`tsx`,title:`Detached triggers`}),`
`,b(r,{preview:b(Ie,{}),title:`TooltipDetachedTriggersSimple.tsx`,children:b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TooltipDetachedTriggersSimpleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Delete"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">TrashIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Delete</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> arrowClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> TrashIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.5 4h11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'

const demoTooltip = Tooltip.createHandle()

export function TooltipDetachedTriggersSimpleDemo() {
  return (
    <Tooltip.Provider>
      <Tooltip.Trigger class={triggerClass} handle={demoTooltip} aria-label="Delete">
        <TrashIcon aria-hidden="true" />
      </Tooltip.Trigger>

      <Tooltip.Root handle={demoTooltip}>
        <Tooltip.Portal>
          <Tooltip.Positioner sideOffset={11}>
            <Tooltip.Popup class={popupClass}>
              <Tooltip.Arrow class={arrowClass} />
              Delete
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

const triggerClass =
  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const popupClass =
  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const arrowClass =
  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"

function TrashIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path stroke-linecap="square" d="M2.5 4h11" />
      <path stroke-linecap="round" d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1" />
      <path
        stroke-linecap="square"
        d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"
      />
    </svg>
  )
}`,lang:`tsx`,title:`TooltipDetachedTriggersSimple.tsx`})}),`
`,b(r,{preview:b(ke,{}),title:`TooltipDetachedTriggers.tsx`,children:b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TooltipDetachedTriggersDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Delete"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">TrashIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Delete</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> arrowClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> TrashIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.5 4h11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'

const demoTooltip = Tooltip.createHandle()

export function TooltipDetachedTriggersDemo() {
  return (
    <Tooltip.Provider>
      <Tooltip.Trigger class={triggerClass} handle={demoTooltip} aria-label="Delete">
        <TrashIcon aria-hidden="true" />
      </Tooltip.Trigger>

      <Tooltip.Root handle={demoTooltip}>
        <Tooltip.Portal>
          <Tooltip.Positioner sideOffset={11}>
            <Tooltip.Popup class={popupClass}>
              <Tooltip.Arrow class={arrowClass} />
              Delete
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

const triggerClass =
  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const popupClass =
  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const arrowClass =
  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"

function TrashIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path stroke-linecap="square" d="M2.5 4h11" />
      <path stroke-linecap="round" d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1" />
      <path
        stroke-linecap="square"
        d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"
      />
    </svg>
  )
}`,lang:`tsx`,title:`TooltipDetachedTriggers.tsx`})}),`
`,b(t.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,x(t.p,{children:[`A single tooltip can be opened by multiple trigger elements.
You can achieve this by using the same `,b(t.code,{children:`handle`}),` for several detached triggers, or by placing multiple `,b(t.code,{children:`<Tooltip.Trigger>`}),` components inside a single `,b(t.code,{children:`<Tooltip.Root>`}),`.`]}),`
`,b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">>Trigger 1&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">>Trigger 2&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Tooltip.Root>
  <Tooltip.Trigger>Trigger 1</Tooltip.Trigger>
  <Tooltip.Trigger>Trigger 2</Tooltip.Trigger>
  {/* ... */}
</Tooltip.Root>`,lang:`tsx`,title:`Multiple triggers within the Root part`}),`
`,b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 2</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoTooltip = Tooltip.createHandle()

<Tooltip.Trigger handle={demoTooltip}>
  Trigger 1
</Tooltip.Trigger>

<Tooltip.Trigger handle={demoTooltip}>
  Trigger 2
</Tooltip.Trigger>

<Tooltip.Root handle={demoTooltip}>
  {/* ... */}
</Tooltip.Root>`,lang:`tsx`,title:`Multiple detached triggers`}),`
`,x(t.p,{children:[`The tooltip can render different content depending on which trigger opened it.
This is achieved by passing a `,b(t.code,{children:`payload`}),` to the `,b(t.code,{children:`<Tooltip.Trigger>`}),` and using the function-as-a-child pattern in `,b(t.code,{children:`<Tooltip.Root>`}),`.`]}),`
`,x(t.p,{children:[`The payload can be strongly typed by providing a type argument to the `,b(t.code,{children:`createHandle()`}),` function:`]}),`
`,b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">text</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> <mark data-hl="">payload</mark></span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ text: </span><span class="__shiki_141hbl">'Trigger 1'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> <mark data-hl="">payload</mark></span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ text: </span><span class="__shiki_141hbl">'Trigger 2'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Trigger 2</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">({ </span><mark class="__shiki_2c9pt5">payload</mark><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Popup</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">styles.Arrow</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ArrowSvg</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">payload </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Tooltip opened by </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload.text</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoTooltip = Tooltip.createHandle<{ text: string }>()

<Tooltip.Trigger handle={demoTooltip} payload={{ text: 'Trigger 1' }}>
  Trigger 1
</Tooltip.Trigger>

<Tooltip.Trigger handle={demoTooltip} payload={{ text: 'Trigger 2' }}>
  Trigger 2
</Tooltip.Trigger>

<Tooltip.Root handle={demoTooltip}>
  {({ payload }) => (
    <Tooltip.Portal>
      <Tooltip.Positioner sideOffset={8}>
        <Tooltip.Popup class={styles.Popup}>
          <Tooltip.Arrow class={styles.Arrow}>
            <ArrowSvg />
          </Tooltip.Arrow>
          {payload !== undefined && (
            <span>
              Tooltip opened by {payload.text}
            </span>
          )}
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  )}
</Tooltip.Root>`,lang:`tsx`,title:`Detached triggers with payload`}),`
`,b(t.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,x(t.p,{children:[`You can control the tooltip's open state externally using the `,b(t.code,{children:`open`}),` and `,b(t.code,{children:`onOpenChange`}),` props on `,b(t.code,{children:`<Tooltip.Root>`}),`.
This allows you to manage the tooltip's visibility based on your application's state.
When using multiple triggers, you have to manage which trigger is active with the `,b(t.code,{children:`triggerId`}),` prop on `,b(t.code,{children:`<Tooltip.Root>`}),` and the `,b(t.code,{children:`id`}),` prop on each `,b(t.code,{children:`<Tooltip.Trigger>`}),`.`]}),`
`,x(t.p,{children:[`Note that there is no separate `,b(t.code,{children:`onTriggerIdChange`}),` prop.
Instead, the `,b(t.code,{children:`onOpenChange`}),` callback receives an additional argument, `,b(t.code,{children:`eventDetails`}),`, which contains the trigger element that initiated the state change.`]}),`
`,b(r,{preview:b(rt,{}),title:`TooltipDetachedTriggersControlled.tsx`,children:b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TooltipDetachedTriggersControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">triggerId</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setTriggerId</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleOpenChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">isOpen</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tooltip</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setOpen</span><span class="__shiki_1zt9fc">(isOpen)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTriggerId</span><span class="__shiki_1zt9fc">(eventDetails.trigger?.id </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-2 flex-wrap justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">iconButtonClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Controlled tooltip"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">HeadphonesIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">iconButtonClass</span><span class="__shiki_141hbl">} border-l-0\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-2"</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Controlled tooltip"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">StopwatchIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">iconButtonClass</span><span class="__shiki_141hbl">} border-l-0\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-3"</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Controlled tooltip"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">TrashIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">buttonClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setTriggerId</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'trigger-2'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">            setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Open programmatically</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleOpenChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        triggerId</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">triggerId</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"</span></span>
<span class="line"><span class="__shiki_141hbl">              h-[var(--positioner-height)]</span></span>
<span class="line"><span class="__shiki_141hbl">              w-[var(--positioner-width)]</span></span>
<span class="line"><span class="__shiki_141hbl">              max-w-[var(--available-width)]</span></span>
<span class="line"><span class="__shiki_141hbl">            "</span></span>
<span class="line"><span class="__shiki_29s5v0">            sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Controlled tooltip</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> iconButtonClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> buttonClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> arrowClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> HeadphonesIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StopwatchIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8.5"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> TrashIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.5 4h11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'
import { createSignal } from 'solid-js'

const demoTooltip = Tooltip.createHandle()

export function TooltipDetachedTriggersControlledDemo() {
  const [open, setOpen] = createSignal(false)
  const [triggerId, setTriggerId] = createSignal<string | null>(null)

  const handleOpenChange = (isOpen: boolean, eventDetails: Tooltip.Root.ChangeEventDetails) => {
    setOpen(isOpen)
    setTriggerId(eventDetails.trigger?.id ?? null)
  }

  return (
    <Tooltip.Provider>
      <div class="flex gap-2 flex-wrap justify-center">
        <div class="flex">
          <Tooltip.Trigger
            class={iconButtonClass}
            handle={demoTooltip}
            id="trigger-1"
            aria-label="Controlled tooltip"
          >
            <HeadphonesIcon aria-hidden="true" />
          </Tooltip.Trigger>

          <Tooltip.Trigger
            class={\`\${iconButtonClass} border-l-0\`}
            handle={demoTooltip}
            id="trigger-2"
            aria-label="Controlled tooltip"
          >
            <StopwatchIcon aria-hidden="true" />
          </Tooltip.Trigger>

          <Tooltip.Trigger
            class={\`\${iconButtonClass} border-l-0\`}
            handle={demoTooltip}
            id="trigger-3"
            aria-label="Controlled tooltip"
          >
            <TrashIcon aria-hidden="true" />
          </Tooltip.Trigger>
        </div>

        <button
          type="button"
          class={buttonClass}
          onClick={() => {
            setTriggerId('trigger-2')
            setOpen(true)
          }}
        >
          Open programmatically
        </button>
      </div>

      <Tooltip.Root
        handle={demoTooltip}
        open={open()}
        onOpenChange={handleOpenChange}
        triggerId={triggerId()}
      >
        <Tooltip.Portal>
          <Tooltip.Positioner
            class="
              h-[var(--positioner-height)]
              w-[var(--positioner-width)]
              max-w-[var(--available-width)]
            "
            sideOffset={11}
          >
            <Tooltip.Popup class={popupClass}>
              <Tooltip.Arrow class={arrowClass} />
              Controlled tooltip
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

const iconButtonClass =
  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const buttonClass =
  'flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const popupClass =
  'relative flex flex-col border border-neutral-950 bg-white px-2 py-1 text-sm text-neutral-950 origin-[var(--transform-origin)] shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.98)] data-[instant]:transition-none data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const arrowClass =
  "relative block w-3 h-1.5 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"

function HeadphonesIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path stroke-linecap="round" d="M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11" />
      <path d="M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z" />
    </svg>
  )
}

function StopwatchIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <circle cx="8" cy="8.5" r="6" />
      <path
        stroke-linecap="square"
        stroke-linejoin="round"
        d="M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5"
      />
    </svg>
  )
}

function TrashIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path stroke-linecap="square" d="M2.5 4h11" />
      <path stroke-linecap="round" d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1" />
      <path
        stroke-linecap="square"
        d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"
      />
    </svg>
  )
}`,lang:`tsx`,title:`TooltipDetachedTriggersControlled.tsx`})}),`
`,b(t.h3,{id:`animating-the-tooltip`,children:`Animating the Tooltip`}),`
`,b(t.p,{children:`You can animate a tooltip as it moves between different trigger elements.
This includes animating its position, size, and content.`}),`
`,b(t.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,x(t.p,{children:[`To animate the tooltip's position, apply CSS transitions to the `,b(t.code,{children:`left`}),`, `,b(t.code,{children:`right`}),`, `,b(t.code,{children:`top`}),`, and `,b(t.code,{children:`bottom`}),` properties of the `,b(t.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,b(t.code,{children:`width`}),` and `,b(t.code,{children:`height`}),` of the `,b(t.strong,{children:`Popup`}),` part.`]}),`
`,b(t.h4,{id:`content`,children:`Content`}),`
`,b(t.p,{children:`The tooltip also supports content transitions.
This is useful when different triggers display different content within the same tooltip.`}),`
`,x(t.p,{children:[`To enable content animations, wrap the content in the `,b(t.code,{children:`<Tooltip.Viewport>`}),` part.
This part provides features to create direction-aware animations.
It renders a `,b(t.code,{children:`div`}),` with a `,b(t.code,{children:`data-activation-direction`}),` attribute that indicates the new trigger's position relative to the previous one. The value is a space-separated set of up to two tokens (one per axis) — `,b(t.code,{children:`left`}),` or `,b(t.code,{children:`right`}),` for the horizontal axis and `,b(t.code,{children:`up`}),` or `,b(t.code,{children:`down`}),` for the vertical axis (for example, `,b(t.code,{children:`right down`}),`). Match a single token with the `,b(t.code,{children:`~=`}),` attribute selector, such as `,b(t.code,{children:`[data-activation-direction~='right']`}),`.`]}),`
`,x(t.p,{children:[`Inside the `,b(t.code,{children:`<Tooltip.Viewport>`}),`, the content is further wrapped in `,b(t.code,{children:`div`}),`s with data attributes to help with styling:`]}),`
`,x(t.ul,{children:[`
`,x(t.li,{children:[b(t.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,x(t.li,{children:[b(t.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,b(t.p,{children:`You can use these attributes to style the enter and exit animations.`}),`
`,b(r,{preview:b(Ke,{}),title:`TooltipDetachedTriggersFull.tsx`,children:b(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoTooltip</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Tooltip.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TooltipDetachedTriggersFullDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Listen to audio preview"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Listen to audio preview"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">HeadphonesIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_141hbl">} border-l-0\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Set a timer"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Set a timer"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">StopwatchIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_141hbl">} border-l-0\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Delete: This action cannot be undone"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Delete: This action cannot be undone"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">TrashIcon</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoTooltip</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">ctx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">              sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">11</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"</span></span>
<span class="line"><span class="__shiki_141hbl">                h-[var(--positioner-height)] w-[var(--positioner-width)]</span></span>
<span class="line"><span class="__shiki_141hbl">                max-w-[var(--available-width)]</span></span>
<span class="line"><span class="__shiki_141hbl">                transition-[top,left,right,bottom,transform]</span></span>
<span class="line"><span class="__shiki_141hbl">                duration-[0.35s]</span></span>
<span class="line"><span class="__shiki_141hbl">                ease-[cubic-bezier(0.22,1,0.36,1)]</span></span>
<span class="line"><span class="__shiki_141hbl">                data-[instant]:transition-none"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"</span></span>
<span class="line"><span class="__shiki_141hbl">                  relative</span></span>
<span class="line"><span class="__shiki_141hbl">                  h-[var(--popup-height,auto)] w-[var(--popup-width,auto)]</span></span>
<span class="line"><span class="__shiki_141hbl">                  max-w-[500px]</span></span>
<span class="line"><span class="__shiki_141hbl">                  border border-neutral-950 dark:border-white</span></span>
<span class="line"><span class="__shiki_141hbl">                  bg-white dark:bg-neutral-950</span></span>
<span class="line"><span class="__shiki_141hbl">                  text-sm text-neutral-950 dark:text-white</span></span>
<span class="line"><span class="__shiki_141hbl">                  origin-[var(--transform-origin)]</span></span>
<span class="line"><span class="__shiki_141hbl">                  shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:shadow-none</span></span>
<span class="line"><span class="__shiki_141hbl">                  transition-[width,height,opacity,transform]</span></span>
<span class="line"><span class="__shiki_141hbl">                  duration-[0.35s]</span></span>
<span class="line"><span class="__shiki_141hbl">                  ease-[cubic-bezier(0.22,1,0.36,1)]</span></span>
<span class="line"><span class="__shiki_141hbl">                  data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.9)]</span></span>
<span class="line"><span class="__shiki_141hbl">                  data-[instant]:transition-none</span></span>
<span class="line"><span class="__shiki_141hbl">                  data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.9)]"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">arrowClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Viewport</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"</span></span>
<span class="line"><span class="__shiki_141hbl">                    [--viewport-inline-padding:0.5rem]</span></span>
<span class="line"><span class="__shiki_141hbl">                    relative</span></span>
<span class="line"><span class="__shiki_141hbl">                    h-full w-full</span></span>
<span class="line"><span class="__shiki_141hbl">                    overflow-clip</span></span>
<span class="line"><span class="__shiki_141hbl">                    px-[var(--viewport-inline-padding)] py-1</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:translate-x-0</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:opacity-100</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:transition-[translate,opacity]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:duration-[350ms,175ms]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:translate-x-0</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:opacity-100</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:transition-[translate,opacity]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:duration-[350ms,175ms]</span></span>
<span class="line"><span class="__shiki_141hbl">                    [&#x26;_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)]</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:-translate-x-1/2</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:opacity-0</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:translate-x-1/2</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:opacity-0</span></span>
<span class="line"><span class="__shiki_141hbl">                    [[data-instant]_&#x26;_[data-previous]]:transition-none</span></span>
<span class="line"><span class="__shiki_141hbl">                    [[data-instant]_&#x26;_[data-current]]:transition-none</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:translate-x-1/2</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:opacity-0</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:-translate-x-1/2</span></span>
<span class="line"><span class="__shiki_141hbl">                    data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:opacity-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">ctx.payload</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Provider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> arrowClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "relative block w-3 h-1.5 overflow-clip transition-[left] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> HeadphonesIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StopwatchIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8.5"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> TrashIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M2.5 4h11"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span></span>
<span class="line"><span class="__shiki_29s5v0">        stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">        d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'

const demoTooltip = Tooltip.createHandle<JSX.Element>()

export function TooltipDetachedTriggersFullDemo() {
  return (
    <Tooltip.Provider>
      <div class="flex">
        <Tooltip.Trigger
          class={triggerClass}
          handle={demoTooltip}
          payload="Listen to audio preview"
          aria-label="Listen to audio preview"
        >
          <HeadphonesIcon aria-hidden="true" />
        </Tooltip.Trigger>

        <Tooltip.Trigger
          class={\`\${triggerClass} border-l-0\`}
          handle={demoTooltip}
          payload="Set a timer"
          aria-label="Set a timer"
        >
          <StopwatchIcon aria-hidden="true" />
        </Tooltip.Trigger>

        <Tooltip.Trigger
          class={\`\${triggerClass} border-l-0\`}
          handle={demoTooltip}
          payload="Delete: This action cannot be undone"
          aria-label="Delete: This action cannot be undone"
        >
          <TrashIcon aria-hidden="true" />
        </Tooltip.Trigger>
      </div>

      <Tooltip.Root handle={demoTooltip}>
        {(ctx) => (
          <Tooltip.Portal>
            <Tooltip.Positioner
              sideOffset={11}
              class="
                h-[var(--positioner-height)] w-[var(--positioner-width)]
                max-w-[var(--available-width)]
                transition-[top,left,right,bottom,transform]
                duration-[0.35s]
                ease-[cubic-bezier(0.22,1,0.36,1)]
                data-[instant]:transition-none"
            >
              <Tooltip.Popup
                class="
                  relative
                  h-[var(--popup-height,auto)] w-[var(--popup-width,auto)]
                  max-w-[500px]
                  border border-neutral-950 dark:border-white
                  bg-white dark:bg-neutral-950
                  text-sm text-neutral-950 dark:text-white
                  origin-[var(--transform-origin)]
                  shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:shadow-none
                  transition-[width,height,opacity,transform]
                  duration-[0.35s]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.9)]
                  data-[instant]:transition-none
                  data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.9)]"
              >
                <Tooltip.Arrow class={arrowClass} />

                <Tooltip.Viewport
                  class="
                    [--viewport-inline-padding:0.5rem]
                    relative
                    h-full w-full
                    overflow-clip
                    px-[var(--viewport-inline-padding)] py-1
                    [&_[data-previous]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]
                    [&_[data-previous]]:translate-x-0
                    [&_[data-previous]]:opacity-100
                    [&_[data-previous]]:transition-[translate,opacity]
                    [&_[data-previous]]:duration-[350ms,175ms]
                    [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)]
                    [&_[data-current]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))]
                    [&_[data-current]]:translate-x-0
                    [&_[data-current]]:opacity-100
                    [&_[data-current]]:transition-[translate,opacity]
                    [&_[data-current]]:duration-[350ms,175ms]
                    [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)]
                    data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-1/2
                    data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0
                    data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-1/2
                    data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0
                    [[data-instant]_&_[data-previous]]:transition-none
                    [[data-instant]_&_[data-current]]:transition-none
                    data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-1/2
                    data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0
                    data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-1/2
                    data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0"
                >
                  {ctx.payload}
                </Tooltip.Viewport>
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        )}
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

const triggerClass =
  'flex size-8 items-center justify-center border border-neutral-950 bg-white text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none data-[popup-open]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white focus-visible:relative hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:data-[popup-open]:bg-neutral-800 dark:hover:bg-neutral-800 dark:active:bg-neutral-700'
const arrowClass =
  "relative block w-3 h-1.5 overflow-clip transition-[left] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:content-[''] before:absolute before:bottom-0 before:left-1/2 before:w-[calc(6px*sqrt(2))] before:h-[calc(6px*sqrt(2))] before:bg-white dark:before:bg-neutral-950 before:border before:border-neutral-950 dark:before:border-white before:[transform:translate(-50%,50%)_rotate(45deg)]"

function HeadphonesIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path stroke-linecap="round" d="M1.5 11V7.5c0-2.5 2.5-6 6.5-6s6.5 3.5 6.5 6V11" />
      <path d="M12 7.5c1.3807 0 2.5 1.11929 2.5 2.5v2c0 1.3807-1.1193 2.5-2.5 2.5h-1.5v-7zm-8 0h1.5v7H4c-1.38071 0-2.5-1.1193-2.5-2.5v-2c0-1.38071 1.11929-2.5 2.5-2.5Z" />
    </svg>
  )
}

function StopwatchIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <circle cx="8" cy="8.5" r="6" />
      <path
        stroke-linecap="square"
        stroke-linejoin="round"
        d="M8 9.5v-5m0-2v-2m-2 0h4M12 4l1.5-1.5"
      />
    </svg>
  )
}

function TrashIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path stroke-linecap="square" d="M2.5 4h11" />
      <path stroke-linecap="round" d="M6.5 4V3c0-.82843.67157-1.5 1.5-1.5s1.5.67157 1.5 1.5v1" />
      <path
        stroke-linecap="square"
        d="m3.5 4 .87069 9.1422c.07332.7699.7199 1.3578 1.49324 1.3578h4.27217c.7733 0 1.4199-.5879 1.4932-1.3578L12.5 4"
      />
    </svg>
  )
}`,lang:`tsx`,title:`TooltipDetachedTriggersFull.tsx`})}),`
`,b(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,b(t.h3,{id:`provider`,children:`Provider`}),`
`,b($.Provider,{}),`
`,b(t.h3,{id:`root`,children:`Root`}),`
`,b($.Root,{}),`
`,b(t.h3,{id:`trigger`,children:`Trigger`}),`
`,b($.Trigger,{}),`
`,b(t.h3,{id:`portal`,children:`Portal`}),`
`,b($.Portal,{}),`
`,b(t.h3,{id:`positioner`,children:`Positioner`}),`
`,b($.Positioner,{}),`
`,b(t.h3,{id:`popup`,children:`Popup`}),`
`,b($.Popup,{}),`
`,b(t.h3,{id:`arrow`,children:`Arrow`}),`
`,b($.Arrow,{}),`
`,b(t.h3,{id:`viewport`,children:`Viewport`}),`
`,b($.Viewport,{}),`
`,b(t.h2,{id:`create-handle`,children:`createHandle`}),`
`,b($.createHandle,{}),`
`,b(t.h3,{id:`handle`,children:`Handle`}),`
`,b($.Handle,{})]})}function dt(e={}){let{wrapper:t}=Object.assign({},y(),e.components);return t?b(t,Object.assign({},e,{children:b(ut,e)})):ut(e)}function ft(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var pt=e=>{let t=y();return h(t.DocPage,{routePath:`/components/tooltip`,title:`Tooltip`,description:`A popup that appears when an element is hovered or focused, showing a hint for sighted users.`,section:`Components`,packagePath:`@subf/ui/tooltip`,baseUiHref:`https://base-ui.com/react/components/tooltip`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Alternatives to tooltips`,slug:`alternatives-to-tooltips`},{depth:3,text:`Infotips`,slug:`infotips`},{depth:3,text:`Description text`,slug:`description-text`},{depth:3,text:`Contextual feedback messages`,slug:`contextual-feedback-messages`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Animating the Tooltip`,slug:`animating-the-tooltip`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Provider`,slug:`provider`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}],get children(){return h(dt,e)}})},mt={},ht={title:`Tooltip`,description:`A popup that appears when an element is hovered or focused, showing a hint for sighted users.`,section:`Components`,package:`@subf/ui/tooltip`,baseUi:`https://base-ui.com/react/components/tooltip`};export{pt as default,ht as frontmatter,mt as route};