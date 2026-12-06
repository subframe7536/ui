import{$ as e,D as t,M as n,Ot as r,X as i,Y as a,a as o,at as s,c,d as l,g as u,h as d,j as f,ot as p,q as m,st as h,w as g,z as _}from"./base-DkqqqTY3.js";import{i as v,n as y,r as b,t as x}from"./mdx-CNRsa41O.js";import{t as S}from"./createTypes-CDp_WRWC.js";import{t as C}from"./event-details-bAch4_7V.js";import{t as w}from"./create-context-provider-dViKbuMc.js";import{t as T}from"./controllable-value-CEVK3T42.js";import{t as E}from"./dom-C6hbTMul.js";import{t as ee}from"./outside-press-DODOo7Vx.js";import{i as te,n as ne,r as D}from"./overlay-stack-BsoMgyi8.js";import{t as re}from"./safe-polygon-CIoKSyCh.js";import{t as O}from"./reasons-9a1L_1WR.js";import{t as ie}from"./timeout-manager--tQO-Oak.js";import{t as ae}from"./transition-status-WneMpzbx.js";import{r as oe,t as k}from"./utils-C5qus9F2.js";import{t as A}from"./render-BqcrkZcY.js";import{t as j}from"./events-oAW4gp05.js";import{i as se,n as ce,r as M,t as le}from"./placement-CzOw0ydH.js";import{t as ue}from"./handle-D32S0O0a.js";function N(e,t,n){let r=!1;return C(e,t,n,{preventUnmountOnClose(){r=!0},isUnmountPrevented(){return r}})}var[de,,fe]=w(`PreviewCardRoot`);function P(){let e=fe();if(!e)throw Error(`Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>.`);return e}function F(t){let n=fe(),o=oe(void 0,`preview-card-root`)(),[s,c]=T({value:()=>t.open,defaultValue:()=>t.defaultOpen??!1,onChange(e,n){t.onOpenChange?.(e,n)}}),[l,u]=e(!1),d=ae({open:s,onOpenChangeComplete(e){(e||!r(l))&&t.onOpenChangeComplete?.(e)}}),f=i(()=>d.mounted()||l()),[p,g]=e(void 0),[_,v]=e(void 0),[y,b]=e(r(()=>t.triggerId??t.defaultTriggerId??null)),[x,S]=e(void 0),[C,w]=e(void 0),[k,A]=e(void 0),[j,se]=e(void 0),[ce,M]=e(void 0),[le,ue]=e(0),[P,F]=e(300),[pe,I]=e(void 0),[me,L]=e(`bottom`),[R,he]=e(`center`),z=!1,B=!1,V=!1,H=ie(),U=ie(),W=new Map,ge=new Set,G=i(()=>t.triggerId===void 0?y():t.triggerId);function _e(e){b(e)}function ve(e){let n=W.get(e);if(n)return n;let i=r(()=>t.handle)?.getTrigger(e);if(i)return{id:i.id,element:i.element,payload:i.payload,closeDelay:()=>300}}let K=i(()=>{le();let e=G();if(e!=null){let t=ve(e);if(t)return t.payload()}return ce()});function ye(){let e=r(x);e&&w(e.getBoundingClientRect())}function q(e){if(!e)return!1;let t=r(k),n=r(j);if(t&&E(t,e)||n&&E(n,e))return!0;for(let t of ge)if(r(t.open)&&t.isNodeInPopupSubtree(e))return!0;return!1}function be(){n&&(n.cancelPendingClose(),n.stopSafePolygonTracking(),n.notifyAncestorPointerEnter())}function xe(e){if(!r(s))return;let t=e.relatedTarget,i=r(x);if(i&&t&&E(i,t)||q(t)||!z||B||V)return;let a=r(P);a>0?Y(a,()=>{!B&&!V&&X(!1,N(O.triggerHover,e))}):X(!1,N(O.triggerHover,e)),n?.handleSubtreeMouseLeave(e)}let Se;function J(){Se?.(),Se=void 0}function Ce(e,t){J();let n=r(x),i=r(k)??r(j);if(!n||!i)return;let a=n.ownerDocument,o=n=>{if(!r(s)){J();return}let i=n.target,a=r(x);if(a&&i&&E(a,i)||q(i)){J();return}let o=r(k)??r(j);a&&o&&re(n,r(me),a,o,e)||(J(),t>0?Y(t,()=>{!B&&!V&&X(!1,N(O.triggerHover,n))}):X(!1,N(O.triggerHover,n)))};a.addEventListener(`mousemove`,o),Se=()=>{a.removeEventListener(`mousemove`,o)}}h(()=>{J(),H.clear(),U.clear()});function we(e,t){U.clear(),H.start(e,t)}function Te(){H.clear()}function Y(e,t){H.clear(),U.start(e,t)}function Ee(){U.clear()}function X(e,n){e?(U.clear(),J(),u(!1)):(H.clear(),J());let i=r(s),a=n;if(e&&i&&n.trigger){if(r(()=>t.onOpenChange?.(!0,n)),n.isCanceled)return;v(n.reason),n.reason===O.triggerHover&&(z=!0)}else c(e,n)&&(v(n.reason),e?z=n.reason===O.triggerHover:(z=!1,I(void 0),a.isUnmountPrevented?.()&&u(!0)))}function De(e){return W.set(e.id,e),ue(e=>e+1),()=>{W.get(e.id)===e&&W.delete(e.id),r(G)===e.id&&(H.clear(),r(s)&&X(!1,N(O.none)))}}function Oe(e){return ge.add(e),()=>{ge.delete(e)}}a(()=>({id:G(),isOpen:s(),handle:t.handle}),({id:e,isOpen:t})=>{if(e==null)return;let n=ve(e);if(!n)return;let i=r(n.element);i&&S(i);let a=r(n.payload);a!==void 0&&M(()=>a)}),a(s,e=>{e||(J(),H.clear(),U.clear(),I(void 0),z=!1)});let Z={contentElement:k,triggerElement:x};a(()=>({isOpen:s(),popup:k()}),({isOpen:e,popup:t})=>{if(e&&t)return r(()=>te(Z))}),a(s,e=>{if(!e)return;let t=r(k)?.ownerDocument??r(x)?.ownerDocument??document,n=e=>{if(e.key!==`Escape`||r(k)&&!D(Z))return;let t=N(O.escapeKey,e,r(x));g(`dismiss`),X(!1,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()},i=ee({isEnabled:()=>r(s)&&(!r(k)||D(Z)),isInside:e=>{if(q(e))return!0;let t=r(x);return!!(t&&E(t,e)||r(k)&&ne(Z,e))},onPress(e){let t=N(O.outsidePress,e,r(x));g(`dismiss`),X(!1,t)}});return t.addEventListener(`keydown`,n),t.addEventListener(`pointerdown`,i.pointerdown),t.addEventListener(`pointermove`,i.pointermove),t.addEventListener(`pointerup`,i.pointerup),t.addEventListener(`pointercancel`,i.pointercancel),()=>{t.removeEventListener(`keydown`,n),t.removeEventListener(`pointerdown`,i.pointerdown),t.removeEventListener(`pointermove`,i.pointermove),t.removeEventListener(`pointerup`,i.pointerup),t.removeEventListener(`pointercancel`,i.pointercancel),i.dispose()}});let Q={unmount(){u(!1),r(s)||t.onOpenChangeComplete?.(!1)},close(){X(!1,N(O.imperativeAction))}};a(()=>t.actionsRef,e=>{e?.(Q)});function ke(e){if(e===null){_e(null),S(void 0),I(void 0),X(!0,N(O.imperativeAction));return}let t=ve(e);if(ye(),_e(e),I(void 0),t){S(r(t.element));let e=r(t.payload);M(()=>e)}else S(void 0);X(!0,N(O.imperativeAction,void 0,t?r(t.element):void 0))}function Ae(e){M(()=>e),I(void 0),X(!0,N(O.imperativeAction))}let je={rootId:o,open:s,mounted:f,transitionStatus:d.transitionStatus,transition:d,instantType:p,setInstantType:g,lastOpenChangeReason:_,openedByTriggerHover:()=>z,activeTriggerId:G,setActiveTriggerId:_e,triggerElement:x,setTriggerElement:S,previousTriggerRect:C,capturePreviousTriggerRect:ye,popupElement:k,setPopupElement:A,positionerElement:j,setPositionerElement:se,payload:K,setPayload:e=>M(()=>e),closeDelay:P,setCloseDelay:F,inlineRectCoords:pe,setInlineRectCoords:I,side:me,setSide:L,align:R,setAlign:he,isPointerInPopup:()=>B,setIsPointerInPopup:e=>{B=e},isPointerInTrigger:()=>V,setIsPointerInTrigger:e=>{V=e},registerTrigger:De,registerChild:Oe,isNodeInPopupSubtree:q,notifyAncestorPointerEnter:be,handleSubtreeMouseLeave:xe,setOpen:X,scheduleOpen:we,cancelPendingOpen:Te,scheduleClose:Y,cancelPendingClose:Ee,startSafePolygonTracking:Ce,stopSafePolygonTracking:J};a(()=>n,e=>{if(e)return e.registerChild(je)});let Me={context:je,openByTrigger:ke,openWithPayload:Ae,close:Q.close},Ne=r(()=>t.handle);Ne&&Ne.registerRootSync(Me),a(()=>t.handle,e=>{if(e)return e.attachRoot(Me)});let Pe=()=>{let e=t.children;return typeof e==`function`?r(()=>e({get payload(){return K()}})):e};return m(de,{value:je,get children(){return Pe()}})}var[pe,,I]=w(`PreviewCardPortal`);function me(){let e=I();if(!e)throw Error(`Base UI: <PreviewCard.Portal> is missing.`);return e}function L(e){let n=P(),r=()=>!!e.keepMounted,i=()=>r()||n.mounted(),a=p(e,`container`,`keepMounted`,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!i())()?m(pe,{value:r,get children(){return m(o,{get mount(){return e.container??void 0},get children(){return m(A,s({defaultTag:`div`,get render(){return e.render}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?c(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(k):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(k):e.style}}))}})}}):void 0)}function R(n){let o=fe(),c=i(()=>n.handle?n.handle.activeRoot()?.context:o);if(!n.handle&&!o)throw Error(`Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.`);let l=oe(()=>n.id,`preview-card-trigger`),[u,d]=e(void 0),f,g=!1,_=i(()=>n.delay??600),v=i(()=>n.closeDelay??300),y=i(()=>{let e=c();if(!e||!e.open())return!1;let t=e.activeTriggerId();return t===null?e.triggerElement()===u()||e.triggerElement()===void 0:t===l()});a(u,e=>{if(!e)return;let t=e.ownerDocument.defaultView;if(!t)return;let n=()=>{e.ownerDocument.activeElement===e&&(g=!0)};return t.addEventListener(`blur`,n),()=>{t.removeEventListener(`blur`,n)}}),a(()=>({id:l(),handle:n.handle}),({id:e,handle:t})=>{let i={id:e,element:u,payload:()=>n.payload,closeDelay:v};if(t){let n=t.registerTrigger(i);return()=>{n();let t=r(c);t&&r(t.activeTriggerId)===e&&(t.cancelPendingOpen(),r(t.open)&&t.setOpen(!1,N(O.none)))}}let a=o;if(a)return a.registerTrigger(i)}),a(()=>({el:u(),ctx:c()}),({el:e,ctx:t})=>{e&&t&&(r(t.triggerElement)||t.setTriggerElement(e))}),h(()=>{let e=r(c);e&&r(e.activeTriggerId)===r(l)&&e.cancelPendingOpen()});function b(){return f===`touch`}function x(e,t){let i=r(c),a=r(u);if(!i||!a)return;let o=r(l);r(i.activeTriggerId)!==o&&i.capturePreviousTriggerRect(),i.setActiveTriggerId(o),i.setTriggerElement(a),i.setPayload(r(()=>n.payload)),i.setCloseDelay(r(v)),e===O.triggerFocus?(i.setInlineRectCoords(void 0),i.setInstantType(`focus`)):i.setInstantType(void 0),i.setOpen(!0,N(e,t,a))}let S=e=>{f=e.pointerType},C=e=>{f=e.pointerType},w=e=>{if(b())return;let t=r(c);if(!t||(t.setIsPointerInTrigger(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),r(y)))return;if(t.setInlineRectCoords({x:e.clientX,y:e.clientY}),r(t.open)||r(t.mounted)){x(O.triggerHover,e);return}let n=r(_);n<=0?x(O.triggerHover,e):t.scheduleOpen(n,()=>{r(u)?.isConnected&&x(O.triggerHover,e)})},T=e=>{let t=r(c);t&&(r(y)||t.setInlineRectCoords({x:e.clientX,y:e.clientY}))},ee=e=>{f=void 0;let t=r(c);if(!t||(t.setIsPointerInTrigger(!1),t.cancelPendingOpen(),!r(y)))return;let n=e.relatedTarget;if(t.isNodeInPopupSubtree(n))return;let i=r(v),a=r(t.popupElement),o=[e.clientX,e.clientY];if(a){let e=a.getBoundingClientRect();if(e.width>0||e.height>0){t.startSafePolygonTracking(o,i);return}}i>0?t.scheduleClose(i,()=>{!r(t.isPointerInPopup)&&!r(t.isPointerInTrigger)&&t.setOpen(!1,N(O.triggerHover,e))}):t.setOpen(!1,N(O.triggerHover,e))},te=e=>{if(g){g=!1;return}let t=r(c);if(!t||(t.cancelPendingClose(),r(y)))return;if(r(t.open)){x(O.triggerFocus,e);return}let n=r(_);n<=0?x(O.triggerFocus,e):t.scheduleOpen(n,()=>{r(u)?.isConnected&&x(O.triggerFocus,e)})},ne=e=>{let t=r(c);if(!t||(t.cancelPendingOpen(),!r(y)))return;let n=e.relatedTarget,i=r(t.popupElement);if(i&&n&&E(i,n))return;let a=r(v);a>0?t.scheduleClose(a,()=>{t.setOpen(!1,N(O.triggerFocus,e))}):t.setOpen(!1,N(O.triggerFocus,e))},D=()=>({open:y()}),re=p(n,`render`,`class`,`style`,`ref`,`handle`,`payload`,`delay`,`closeDelay`,`id`,`onPointerEnter`,`onPointerDown`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onFocus`,`onBlur`);return m(A,s({defaultTag:`a`,get render(){return n.render},state:{get open(){return y()}},get id(){return l()},get"data-popup-open"(){return y()?``:void 0}},re,{ref:[n.ref,e=>d(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(D()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(D()):n.style},get onPointerEnter(){return j(n.onPointerEnter,S)},get onPointerDown(){return j(n.onPointerDown,C)},get onMouseEnter(){return j(n.onMouseEnter,w)},get onMouseMove(){return j(n.onMouseMove,T)},get onMouseLeave(){return j(n.onMouseLeave,ee)},get onFocus(){return j(n.onFocus,te)},get onBlur(){return j(n.onBlur,ne)}}))}var[he,,z]=w(`PreviewCardPositioner`);function B(){let e=z();if(!e)throw Error(`Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.`);return e}var V=()=>!1;function H(n){let o=P(),c=me(),[l,u]=e(void 0),[d,f]=e(void 0),[h,g]=e(void 0),_=()=>(h()?.centerOffset??0)!==0;a(l,e=>(o.setPositionerElement(e),()=>{o.setPositionerElement(void 0)}));let v=i(()=>n.side??`bottom`),y=i(()=>n.align??`center`),[b,x]=e(void 0),[S,C]=e(void 0),w=i(()=>b()??v()),T=i(()=>S()??y());a(()=>({s:v(),a:y()}),()=>{x(void 0),C(void 0)}),a(()=>({s:w(),a:T()}),({s:e,a:t})=>{o.setSide(e),o.setAlign(t)}),a(()=>({node:l(),mounted:o.mounted()}),({node:e,mounted:t})=>{if(!e||!t)return;let n=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${n.width}px`),e.style.setProperty(`--positioner-height`,`${n.height}px`)});let E=i(()=>{let e=n.collisionPadding;return typeof e==`number`?e:e&&typeof e==`object`?e.top??e.right??e.bottom??e.left??5:5});se({open:o.mounted,floatingElement:l,contentElement:l,arrowElement:d,arrowPadding:()=>n.arrowPadding,getReferenceElement:()=>typeof n.anchor==`function`?n.anchor()??void 0:n.anchor?n.anchor:o.triggerElement(),placement:()=>ce(v(),y()),gutter:()=>n.sideOffset??0,shift:()=>n.alignOffset??0,overflowPadding:E,positionMethod:()=>n.positionMethod,collisionBoundary:()=>n.collisionBoundary,collisionAvoidance:()=>n.collisionAvoidance,disableAnchorTracking:()=>!!n.disableAnchorTracking,flip:()=>!0,slide:()=>!0,overlap:()=>!!n.sticky,hideWhenDetached:()=>!!n.hideWhenDetached,inline:o.inlineRectCoords,sameWidth:()=>!1,onArrowPositionChange:g,onPlacementChange(e){let t=le(e);x(t.side),C(t.align)},onPositionedChange(){let e=r(l);if(e){let t=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${t.width}px`),e.style.setProperty(`--positioner-height`,`${t.height}px`)}}});let ee={side:w,align:T,arrowRef:e=>f(e),arrowUncentered:_,arrowStyles:i(()=>M(h()))},te=()=>{o.setIsPointerInPopup(!0),o.cancelPendingClose(),o.stopSafePolygonTracking(),o.notifyAncestorPointerEnter()},ne=e=>{o.setIsPointerInPopup(!1),o.handleSubtreeMouseLeave(e)},D=()=>({open:o.open(),side:w(),align:T(),anchorHidden:V(),instant:o.instantType()}),re=()=>{let e=n.positionMethod??`absolute`,t=typeof n.style==`function`?n.style(D()):n.style,r=o.open()?void 0:`none`;return typeof t==`string`?`position:${e};top:0;left:0;${r?`pointer-events:${r};`:``}${t}`:{position:e,top:`0`,left:`0`,...r?{"pointer-events":r}:{},...t}},O=p(n,`render`,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`hideWhenDetached`,`disableAnchorTracking`,`class`,`style`,`ref`,`onMouseEnter`,`onMouseLeave`,`collisionAvoidance`),ie={get open(){return o.open()},get side(){return w()},get align(){return T()},get anchorHidden(){return V()},get instant(){return o.instantType()}};return m(he,{value:ee,get children(){return m(A,s({defaultTag:`div`,get render(){return n.render},state:ie,role:`presentation`,get hidden(){return c()&&!o.mounted()?!0:void 0},get"data-open"(){return o.open()?``:void 0},get"data-closed"(){return o.open()?void 0:``},get"data-side"(){return w()},get"data-align"(){return T()},get"data-anchor-hidden"(){return V()?``:void 0},get"data-instant"(){return o.instantType()}},O,{ref:[n.ref,e=>u(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(D()):n.class},get style(){return re()},get onMouseEnter(){return j(n.onMouseEnter,te)},get onMouseLeave(){return j(n.onMouseLeave,ne)}}))}})}function U(n){let r=P(),i=B(),o=me(),[c,l]=e(void 0);a(c,e=>{if(r.setPopupElement(e),!e)return;let t=r.transition.registerElement(e);return()=>{t(),r.setPopupElement(void 0)}});let u=()=>({open:r.open(),side:i.side(),align:i.align(),instant:r.instantType(),transitionStatus:r.transitionStatus()}),d=p(n,`render`,`class`,`style`,`ref`);return m(A,s({defaultTag:`div`,get render(){return n.render},state:{get open(){return r.open()},get side(){return i.side()},get align(){return i.align()},get instant(){return r.instantType()},get transitionStatus(){return r.transitionStatus()}},tabindex:-1,get hidden(){return o()&&!r.mounted()?!0:void 0}},()=>r.transition.dataAttrs,{get"data-side"(){return i.side()},get"data-align"(){return i.align()},get"data-instant"(){return r.instantType()}},d,{ref:[n.ref,e=>l(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(u()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(u()):n.style}}))}function W(e){let n=P(),r=B(),i=()=>({open:n.open(),side:r.side(),align:r.align(),uncentered:r.arrowUncentered()}),a=()=>{let t=r.arrowStyles(),n=typeof e.style==`function`?e.style(i()):e.style;return typeof n==`string`?`${Object.entries(t).map(([e,t])=>`${e}:${t}`).join(`;`)};${n}`:{...t,...n}},o=p(e,`render`,`class`,`style`,`ref`);return m(A,s({defaultTag:`div`,get render(){return e.render},state:{get open(){return n.open()},get side(){return r.side()},get align(){return r.align()},get uncentered(){return r.arrowUncentered()}},"aria-hidden":`true`,get"data-open"(){return n.open()?``:void 0},get"data-closed"(){return n.open()?void 0:``},get"data-side"(){return r.side()},get"data-align"(){return r.align()},get"data-uncentered"(){return r.arrowUncentered()?``:void 0}},o,{ref:[e.ref,r.arrowRef],get class(){return t(()=>typeof e.class==`function`)()?e.class(i()):e.class},get style(){return a()}}))}var ge=_(`<div data-current>`);function G(e,t){if(!e||!t)return;let n=e.left+e.width/2,r=e.top+e.height/2,i=t.left+t.width/2,a=t.top+t.height/2,o=i-n,s=a-r,c=[];return o>0?c.push(`right`):o<0&&c.push(`left`),s>0?c.push(`down`):s<0&&c.push(`up`),c.length>0?c.join(` `):void 0}function _e(i){let o=P();B();let[l,u]=e(void 0),[f,h]=e(!1),_=r(o.activeTriggerId);a(()=>({id:o.activeTriggerId(),el:o.triggerElement(),isOpen:o.open()}),({id:e,el:t,isOpen:n})=>{if(!n)u(void 0),h(!1),_=null;else{if(_!==null&&e!==null&&e!==_&&t){let e=G(r(o.previousTriggerRect),t.getBoundingClientRect());u(e),h(!1)}_=e}});let v=()=>({activationDirection:l(),transitioning:f(),instant:o.instantType()}),y=p(i,`render`,`class`,`style`,`ref`,`children`);return m(A,s({defaultTag:`div`,get render(){return i.render},state:{get activationDirection(){return l()},get transitioning(){return f()},get instant(){return o.instantType()}},get"data-activation-direction"(){return l()},get"data-transitioning"(){return f()?``:void 0},get"data-instant"(){return o.instantType()}},y,{ref(e){var t=i.ref;typeof t==`function`||Array.isArray(t)?c(t,e):i.ref=e},get class(){return t(()=>typeof i.class==`function`)()?i.class(v()):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style(v()):i.style},get children(){var e=d(ge);return g(e,n(()=>i.children)),e}}))}var ve=class extends ue{};function K(){return new ve}var ye=_(`<p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.`),q=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`);function be(){return m(F,{get children(){return[(()=>{var e=d(ye),t=e.firstChild.nextSibling,[n,r]=u(t.nextSibling);return g(e,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),n,r),e})(),m(L,{get children(){return m(H,{sideOffset:8,get children(){return m(U,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(W,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),d(q)]}})}})}})]}})}var xe=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),Se=_(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),J=K();function Ce(){var e=d(Se),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=u(n.nextSibling),a=t.nextSibling,[o,s]=u(a.nextSibling);return g(t,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:J,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),g(e,m(F,{handle:J,get children(){return m(L,{get children(){return m(H,{sideOffset:8,get children(){return m(U,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(W,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),d(xe)]}})}})}})}}),o,s),e}var we=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),Te=_(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),Y=K();function Ee(){var e=d(Te),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=u(n.nextSibling),a=t.nextSibling,[o,s]=u(a.nextSibling);return g(t,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Y,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),g(e,m(F,{handle:Y,get children(){return m(L,{get children(){return m(H,{sideOffset:8,get children(){return m(U,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(W,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),d(we)]}})}})}})}}),o,s),e}var X=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),De=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=249 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),Oe=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=290 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),Z=_(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><!$><!/>`),Q=K(),ke={typography:()=>d(X),design:()=>d(De),art:()=>d(Oe)};function Ae(){var e=d(Z),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=u(n.nextSibling),a=r.nextSibling.nextSibling,[o,s]=u(a.nextSibling),c=o.nextSibling.nextSibling,[l,f]=u(c.nextSibling),p=t.nextSibling,[h,_]=u(p.nextSibling);return g(t,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Typography`,get payload(){return ke.typography},children:`typography`}),r,i),g(t,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Design`,get payload(){return ke.design},children:`design`}),o,s),g(t,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Art`,get payload(){return ke.art},children:`art`}),l,f),g(e,m(F,{handle:Q,children:e=>m(L,{get children(){return m(H,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]`,get children(){return m(U,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[width,height,opacity,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(W,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),m(_e,{class:`relative overflow-clip w-full h-full [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-[30%] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-[30%] data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-[30%] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-[30%] data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0`,get children(){return e.payload?.()}})]}})}})}})}),h,_),e}var je=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),Me=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=241 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),Ne=_(`<div class="flex w-min flex-col gap-2 p-2"><img width=206 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),Pe=_(`<div><div class="flex flex-wrap items-baseline justify-center gap-2"><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><button type=button class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 font-[inherit] text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 disabled:border-neutral-500 disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">Open programmatically</button></div><!$><!/>`),Fe=K(),Ie={typography:()=>d(je),design:()=>d(Me),art:()=>d(Ne)};function Le(){let[n,r]=e(!1),[i,a]=e(null),o=(e,t)=>{r(e),a(t.trigger?.id??null)};var s=d(Pe),c=s.firstChild,l=c.firstChild,p=l.firstChild.nextSibling,[h,_]=u(p.nextSibling),v=h.nextSibling.nextSibling,[y,b]=u(v.nextSibling),x=y.nextSibling.nextSibling,[S,C]=u(x.nextSibling),w=l.nextSibling,T=c.nextSibling,[E,ee]=u(T.nextSibling);return g(l,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Typography`,id:`trigger-1`,get payload(){return Ie.typography},children:`typography`}),h,_),g(l,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Industrial_design`,id:`trigger-2`,get payload(){return Ie.design},children:`design`}),y,b),g(l,m(R,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Art`,id:`trigger-3`,get payload(){return Ie.art},children:`art`}),S,C),w._$$click=()=>{a(`trigger-2`),r(!0)},g(s,m(F,{handle:Fe,get open(){return n()},onOpenChange:o,get triggerId(){return i()},children:e=>m(L,{get children(){return m(H,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]`,get children(){return m(U,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(W,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),t(()=>e.payload?.())]}})}})}})}),E,ee),f(),s}l([`click`]);var $=S(`# Preview Card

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
| class | \`ClassValue \\| ((state: PreviewCardPortalState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardPortalState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPortalState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
`,[`Root`,`Portal`,`Trigger`,`Positioner`,`Popup`,`Arrow`,`Backdrop`,`Viewport`,`createHandle`,`Handle`]);function Re(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},v(),e.components),{CodeBlock:n,Demo:r}=t;return r||Be(`Demo`,!0),n||Be(`CodeBlock`,!0),b(x,{children:[y(r,{preview:y(be,{}),title:`BasicPreviewCard.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,y(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,b(t.ul,{children:[`
`,b(t.li,{children:[y(t.strong,{children:`Protect screen reader users' current context`}),`: Exposing each preview to screen readers would force users through its contents before they could continue through the page, repeatedly disrupting their current context. Keep the link as the only accessible interface and include all previewed information at its destination.`]}),`
`,b(t.li,{children:[y(t.strong,{children:`Keep popup content supplementary`}),`: Avoid placing unique or essential information in the popup unless it is also available on the linked page. For the reason above, preview card content is not touch, keyboard or screen reader navigable. It acts as a visual `,y(t.a,{href:`https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement`,children:`progressive enhancement`}),` for sighted mouse and keyboard users only.`]}),`
`]}),`
`,y(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
`,y(t.h2,{id:`examples`,children:`Examples`}),`
`,y(t.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,b(t.p,{children:[`A preview card can be controlled by a trigger located either inside or outside the `,y(t.code,{children:`<PreviewCard.Root>`}),` component.
For simple, one-off interactions, place the `,y(t.code,{children:`<PreviewCard.Trigger>`}),` inside `,y(t.code,{children:`<PreviewCard.Root>`}),`, as shown in the example at the top of this page.`]}),`
`,b(t.p,{children:[`However, if defining the preview card's content next to its trigger is not practical, you can use a detached trigger.
This involves placing the `,y(t.code,{children:`<PreviewCard.Trigger>`}),` outside of `,y(t.code,{children:`<PreviewCard.Root>`}),` and linking them with a `,y(t.code,{children:`handle`}),` created by the `,y(t.code,{children:`PreviewCard.createHandle()`}),` function.`]}),`
`,b(t.p,{children:[`The imperative methods on the handle, such as `,y(t.code,{children:`open()`}),` and `,y(t.code,{children:`close()`}),`, require a `,y(t.code,{children:`<PreviewCard.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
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
`,y(r,{preview:y(Ee,{}),title:`PreviewCardDetachedTriggersSimple.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PreviewCardDetachedTriggersSimpleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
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

export function PreviewCardDetachedTriggersSimpleDemo() {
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
}`,lang:`tsx`,title:`PreviewCardDetachedTriggersSimple.tsx`})}),`
`,y(t.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,b(t.p,{children:[`A single preview card can be opened by multiple trigger elements.
You can achieve this by using the same `,y(t.code,{children:`handle`}),` for several detached triggers, or by placing multiple `,y(t.code,{children:`<PreviewCard.Trigger>`}),` components inside a single `,y(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 1&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 2&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<PreviewCard.Root>
  <PreviewCard.Trigger href="#">Trigger 1</PreviewCard.Trigger>
  <PreviewCard.Trigger href="#">Trigger 2</PreviewCard.Trigger>
  ...
</PreviewCard.Root>`,lang:`tsx`,title:`Multiple triggers within the Root part`}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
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
`,b(t.p,{children:[`The preview card can render different content depending on which trigger opened it.
This is achieved by passing a `,y(t.code,{children:`payload`}),` to the `,y(t.code,{children:`<PreviewCard.Trigger>`}),` and using the function-as-a-child pattern in `,y(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,b(t.p,{children:[`The payload can be strongly typed by providing a type argument to the `,y(t.code,{children:`createHandle()`}),` function:`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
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
`,y(r,{preview:y(Ce,{}),title:`PreviewCardDetachedTriggers.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
`,y(t.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,b(t.p,{children:[`You can control the preview card's open state externally using the `,y(t.code,{children:`open`}),` and `,y(t.code,{children:`onOpenChange`}),` props on `,y(t.code,{children:`<PreviewCard.Root>`}),`.
This allows you to manage the preview card's visibility based on your application's state.
When using multiple triggers, you have to manage which trigger is active with the `,y(t.code,{children:`triggerId`}),` prop on `,y(t.code,{children:`<PreviewCard.Root>`}),` and the `,y(t.code,{children:`id`}),` prop on each `,y(t.code,{children:`<PreviewCard.Trigger>`}),`.`]}),`
`,b(t.p,{children:[`Note that there is no separate `,y(t.code,{children:`onTriggerIdChange`}),` prop.
Instead, the `,y(t.code,{children:`onOpenChange`}),` callback receives an additional argument, `,y(t.code,{children:`eventDetails`}),`, which contains the trigger element that initiated the state change.`]}),`
`,y(r,{preview:y(Le,{}),title:`PreviewCardDetachedTriggersControlled.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> cardContents</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">  typography</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"224"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"150"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&#x26;w=448&#x26;h=300"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Station Hofplein signage in Rotterdam, Netherlands"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Typography&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the art and science of arranging type.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_27bdsv">  design</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"241"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"240"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Braun ABW30"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        A &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>design&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the concept or proposal for an object, process, or system.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_27bdsv">  art</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"206"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"240"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Mona Lisa"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Art&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is a diverse range of cultural activity centered around works utilizing</span></span>
<span class="line"><span class="__shiki_1zt9fc">        creative or imaginative talents, which are expected to evoke a worthwhile experience,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        generally through an expression of emotional power, conceptual ideas, technical proficiency,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        or beauty.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PreviewCardDetachedTriggersControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">triggerId</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setTriggerId</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleOpenChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">isOpen</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> PreviewCard</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setOpen</span><span class="__shiki_1zt9fc">(isOpen)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTriggerId</span><span class="__shiki_1zt9fc">(eventDetails.trigger?.id </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-baseline justify-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base text-neutral-950 text-balance dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Discover</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Typography"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">            payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.typography</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            typography</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          ,</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Industrial_design"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-2"</span></span>
<span class="line"><span class="__shiki_29s5v0">            payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.design</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            design</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          , or</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">            handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Art"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"trigger-3"</span></span>
<span class="line"><span class="__shiki_29s5v0">            payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.art</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            art</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          .</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 font-[inherit] text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 disabled:border-neutral-500 disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setTriggerId</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'trigger-2'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">            setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Open programmatically</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleOpenChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        triggerId</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">triggerId</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">ctx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">              sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">ctx.</span><span class="__shiki_27bdsv">payload</span><span class="__shiki_1zt9fc">?.()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PreviewCard } from '@subf/ui/preview-card'
import { createSignal } from 'solid-js'

const demoPreviewCard = PreviewCard.createHandle<() => JSX.Element>()

const cardContents = {
  typography: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="224"
        height="150"
        class="block max-w-none"
        src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&w=448&h=300"
        alt="Station Hofplein signage in Rotterdam, Netherlands"
      />
      <p class="text-sm">
        <strong>Typography</strong> is the art and science of arranging type.
      </p>
    </div>
  ),
  design: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="241"
        height="240"
        class="block max-w-none"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg"
        alt="Braun ABW30"
      />
      <p class="text-sm">
        A <strong>design</strong> is the concept or proposal for an object, process, or system.
      </p>
    </div>
  ),
  art: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="206"
        height="240"
        class="block max-w-none"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg"
        alt="Mona Lisa"
      />
      <p class="text-sm">
        <strong>Art</strong> is a diverse range of cultural activity centered around works utilizing
        creative or imaginative talents, which are expected to evoke a worthwhile experience,
        generally through an expression of emotional power, conceptual ideas, technical proficiency,
        or beauty.
      </p>
    </div>
  ),
}

export function PreviewCardDetachedTriggersControlledDemo() {
  const [open, setOpen] = createSignal(false)
  const [triggerId, setTriggerId] = createSignal<string | null>(null)

  const handleOpenChange = (isOpen: boolean, eventDetails: PreviewCard.Root.ChangeEventDetails) => {
    setOpen(isOpen)
    setTriggerId(eventDetails.trigger?.id ?? null)
  }

  return (
    <div>
      <div class="flex flex-wrap items-baseline justify-center gap-2">
        <p class="text-base text-neutral-950 text-balance dark:text-white">
          Discover{' '}
          <PreviewCard.Trigger
            class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
            handle={demoPreviewCard}
            href="https://en.wikipedia.org/wiki/Typography"
            id="trigger-1"
            payload={cardContents.typography}
          >
            typography
          </PreviewCard.Trigger>
          ,{' '}
          <PreviewCard.Trigger
            class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
            handle={demoPreviewCard}
            href="https://en.wikipedia.org/wiki/Industrial_design"
            id="trigger-2"
            payload={cardContents.design}
          >
            design
          </PreviewCard.Trigger>
          , or{' '}
          <PreviewCard.Trigger
            class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
            handle={demoPreviewCard}
            href="https://en.wikipedia.org/wiki/Art"
            id="trigger-3"
            payload={cardContents.art}
          >
            art
          </PreviewCard.Trigger>
          .
        </p>
        <button
          type="button"
          class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 font-[inherit] text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 disabled:border-neutral-500 disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
          onClick={() => {
            setTriggerId('trigger-2')
            setOpen(true)
          }}
        >
          Open programmatically
        </button>
      </div>

      <PreviewCard.Root
        handle={demoPreviewCard}
        open={open()}
        onOpenChange={handleOpenChange}
        triggerId={triggerId()}
      >
        {(ctx) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner
              sideOffset={8}
              class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]"
            >
              <PreviewCard.Popup class="relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
                <PreviewCard.Arrow class="relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950" />
                {ctx.payload?.()}
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </div>
  )
}`,lang:`tsx`,title:`PreviewCardDetachedTriggersControlled.tsx`})}),`
`,y(t.h3,{id:`animating-the-preview-card`,children:`Animating the Preview Card`}),`
`,y(t.p,{children:`You can animate a preview card as it moves between different trigger elements.
This includes animating its position, size, and content.`}),`
`,y(t.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,b(t.p,{children:[`To animate the preview card's position, apply CSS transitions to the `,y(t.code,{children:`left`}),`, `,y(t.code,{children:`right`}),`, `,y(t.code,{children:`top`}),`, and `,y(t.code,{children:`bottom`}),` properties of the `,y(t.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,y(t.code,{children:`width`}),` and `,y(t.code,{children:`height`}),` of the `,y(t.strong,{children:`Popup`}),` part.`]}),`
`,y(t.h4,{id:`content`,children:`Content`}),`
`,y(t.p,{children:`The preview card also supports content transitions.
This is useful when different triggers display different content within the same preview card.`}),`
`,b(t.p,{children:[`To enable content animations, wrap the content in the `,y(t.code,{children:`<PreviewCard.Viewport>`}),` part.
This part provides features to create direction-aware animations.
It renders a `,y(t.code,{children:`div`}),` with a `,y(t.code,{children:`data-activation-direction`}),` attribute that indicates the new trigger's position relative to the previous one. The value is a space-separated set of up to two tokens (one per axis) — `,y(t.code,{children:`left`}),` or `,y(t.code,{children:`right`}),` for the horizontal axis and `,y(t.code,{children:`up`}),` or `,y(t.code,{children:`down`}),` for the vertical axis (for example, `,y(t.code,{children:`right down`}),`). Match a single token with the `,y(t.code,{children:`~=`}),` attribute selector, such as `,y(t.code,{children:`[data-activation-direction~='right']`}),`.`]}),`
`,b(t.p,{children:[`Inside the `,y(t.code,{children:`<PreviewCard.Viewport>`}),`, the content is further wrapped in `,y(t.code,{children:`div`}),`s with data attributes to help with styling:`]}),`
`,b(t.ul,{children:[`
`,b(t.li,{children:[y(t.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,b(t.li,{children:[y(t.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,y(t.p,{children:`You can use these attributes to style the enter and exit animations.`}),`
`,y(r,{preview:y(Ae,{}),title:`PreviewCardDetachedTriggersFull.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> cardContents</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">  typography</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"224"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"150"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&#x26;w=448&#x26;h=300"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Station Hofplein signage in Rotterdam, Netherlands"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Typography&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the art and science of arranging type.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_27bdsv">  design</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"250"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"249"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Braun ABW30"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        A &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>design&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is the concept or proposal for an object, process, or system.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_27bdsv">  art</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-min flex-col gap-2 p-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">img</span></span>
<span class="line"><span class="__shiki_29s5v0">        width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"250"</span></span>
<span class="line"><span class="__shiki_29s5v0">        height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"290"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block max-w-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">        src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg"</span></span>
<span class="line"><span class="__shiki_29s5v0">        alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Mona Lisa"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">>Art&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> is a diverse range of cultural activity centered around works utilizing</span></span>
<span class="line"><span class="__shiki_1zt9fc">        creative or imaginative talents, which are expected to evoke a worthwhile experience,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        generally through an expression of emotional power, conceptual ideas, technical proficiency,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        or beauty.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ),</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PreviewCardDetachedTriggersFullDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base text-neutral-950 text-balance dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Discover</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Typography"</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.typography</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          typography</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        ,</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Design"</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.design</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          design</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        , or</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://en.wikipedia.org/wiki/Art"</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">cardContents.art</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          art</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        .</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">ctx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">              sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[width,height,opacity,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative overflow-clip w-full h-full [&#x26;_[data-previous]]:w-[var(--popup-width)] [&#x26;_[data-previous]]:translate-x-0 [&#x26;_[data-previous]]:opacity-100 [&#x26;_[data-previous]]:transition-[translate,opacity] [&#x26;_[data-previous]]:duration-[350ms,175ms] [&#x26;_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] [&#x26;_[data-current]]:w-[var(--popup-width)] [&#x26;_[data-current]]:translate-x-0 [&#x26;_[data-current]]:opacity-100 [&#x26;_[data-current]]:transition-[translate,opacity] [&#x26;_[data-current]]:duration-[350ms,175ms] [&#x26;_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:-translate-x-[30%] data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:translate-x-[30%] data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:translate-x-[30%] data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:-translate-x-[30%] data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">ctx.</span><span class="__shiki_27bdsv">payload</span><span class="__shiki_1zt9fc">?.()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { PreviewCard } from '@subf/ui/preview-card'

const demoPreviewCard = PreviewCard.createHandle<() => JSX.Element>()

const cardContents = {
  typography: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="224"
        height="150"
        class="block max-w-none"
        src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&w=448&h=300"
        alt="Station Hofplein signage in Rotterdam, Netherlands"
      />
      <p class="text-sm">
        <strong>Typography</strong> is the art and science of arranging type.
      </p>
    </div>
  ),
  design: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="250"
        height="249"
        class="block max-w-none"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg"
        alt="Braun ABW30"
      />
      <p class="text-sm">
        A <strong>design</strong> is the concept or proposal for an object, process, or system.
      </p>
    </div>
  ),
  art: () => (
    <div class="flex w-min flex-col gap-2 p-2">
      <img
        width="250"
        height="290"
        class="block max-w-none"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg"
        alt="Mona Lisa"
      />
      <p class="text-sm">
        <strong>Art</strong> is a diverse range of cultural activity centered around works utilizing
        creative or imaginative talents, which are expected to evoke a worthwhile experience,
        generally through an expression of emotional power, conceptual ideas, technical proficiency,
        or beauty.
      </p>
    </div>
  ),
}

export function PreviewCardDetachedTriggersFullDemo() {
  return (
    <div>
      <p class="text-base text-neutral-950 text-balance dark:text-white">
        Discover{' '}
        <PreviewCard.Trigger
          class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
          handle={demoPreviewCard}
          href="https://en.wikipedia.org/wiki/Typography"
          payload={cardContents.typography}
        >
          typography
        </PreviewCard.Trigger>
        ,{' '}
        <PreviewCard.Trigger
          class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
          handle={demoPreviewCard}
          href="https://en.wikipedia.org/wiki/Design"
          payload={cardContents.design}
        >
          design
        </PreviewCard.Trigger>
        , or{' '}
        <PreviewCard.Trigger
          class="text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white"
          handle={demoPreviewCard}
          href="https://en.wikipedia.org/wiki/Art"
          payload={cardContents.art}
        >
          art
        </PreviewCard.Trigger>
        .
      </p>

      <PreviewCard.Root handle={demoPreviewCard}>
        {(ctx) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner
              sideOffset={8}
              class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <PreviewCard.Popup class="relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[width,height,opacity,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
                <PreviewCard.Arrow class="relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950" />

                <PreviewCard.Viewport class="relative overflow-clip w-full h-full [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-[30%] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-[30%] data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-[30%] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-[30%] data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0">
                  {ctx.payload?.()}
                </PreviewCard.Viewport>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </div>
  )
}`,lang:`tsx`,title:`PreviewCardDetachedTriggersFull.tsx`})}),`
`,y(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,y(t.h3,{id:`root`,children:`Root`}),`
`,y($.Root,{}),`
`,y(t.h3,{id:`trigger`,children:`Trigger`}),`
`,y($.Trigger,{}),`
`,y(t.h3,{id:`portal`,children:`Portal`}),`
`,y($.Portal,{}),`
`,y(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,y($.Backdrop,{}),`
`,y(t.h3,{id:`positioner`,children:`Positioner`}),`
`,y($.Positioner,{}),`
`,y(t.h3,{id:`popup`,children:`Popup`}),`
`,y($.Popup,{}),`
`,y(t.h3,{id:`viewport`,children:`Viewport`}),`
`,y($.Viewport,{}),`
`,y(t.h3,{id:`arrow`,children:`Arrow`}),`
`,y($.Arrow,{}),`
`,y(t.h2,{id:`create-handle`,children:`createHandle`}),`
`,y($.createHandle,{}),`
`,y(t.h3,{id:`handle`,children:`Handle`}),`
`,y($.Handle,{})]})}function ze(e={}){let{wrapper:t}=Object.assign({},v(),e.components);return t?y(t,Object.assign({},e,{children:y(Re,e)})):Re(e)}function Be(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ve=e=>{let t=v();return m(t.DocPage,{routePath:`/components/preview-card`,title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,packagePath:`@subf/ui/preview-card`,baseUiHref:`https://base-ui.com/react/components/preview-card`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Animating the Preview Card`,slug:`animating-the-preview-card`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}],get children(){return m(ze,e)}})},He={},Ue={title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,package:`@subf/ui/preview-card`,baseUi:`https://base-ui.com/react/components/preview-card`};export{Ve as default,Ue as frontmatter,He as route};