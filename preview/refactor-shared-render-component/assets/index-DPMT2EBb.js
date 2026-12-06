import{$ as e,D as t,I as n,M as r,Ot as i,X as a,Y as o,a as s,at as c,c as l,d as u,g as d,h as f,j as p,ot as m,p as h,q as g,st as _,w as v,z as y}from"./base-DkqqqTY3.js";import{i as b,n as x,r as S,t as C}from"./mdx-CNRsa41O.js";import{t as w}from"./createTypes-CDp_WRWC.js";import{t as T}from"./event-details-bAch4_7V.js";import{t as E}from"./create-context-provider-dViKbuMc.js";import{t as D}from"./controllable-value-CEVK3T42.js";import{t as O}from"./dom-C6hbTMul.js";import{t as k}from"./outside-press-DODOo7Vx.js";import{i as ee,n as te,r as ne}from"./overlay-stack-BsoMgyi8.js";import{t as re}from"./safe-polygon-CIoKSyCh.js";import{t as A}from"./reasons-9a1L_1WR.js";import{t as j}from"./timeout-manager--tQO-Oak.js";import{t as ie}from"./transition-status-WneMpzbx.js";import{r as ae,t as M}from"./utils-C5qus9F2.js";import{t as N}from"./events-oAW4gp05.js";import{i as oe,n as P,r as se,t as ce}from"./placement-CzOw0ydH.js";import{t as le}from"./handle-D32S0O0a.js";function F(e,t,n){let r=!1;return T(e,t,n,{preventUnmountOnClose(){r=!0},isUnmountPrevented(){return r}})}var[ue,,de]=E(`PreviewCardRoot`);function I(){let e=de();if(!e)throw Error(`Base UI: PreviewCardRootContext is missing. PreviewCard parts must be placed within <PreviewCard.Root>.`);return e}function L(t){let n=de(),r=ae(void 0,`preview-card-root`)(),[s,c]=D({value:()=>t.open,defaultValue:()=>t.defaultOpen??!1,onChange(e,n){t.onOpenChange?.(e,n)}}),[l,u]=e(!1),d=ie({open:s,onOpenChangeComplete(e){(e||!i(l))&&t.onOpenChangeComplete?.(e)}}),f=a(()=>d.mounted()||l()),[p,m]=e(void 0),[h,v]=e(void 0),[y,b]=e(i(()=>t.triggerId??t.defaultTriggerId??null)),[x,S]=e(void 0),[C,w]=e(void 0),[T,E]=e(void 0),[M,N]=e(void 0),[oe,P]=e(void 0),[se,ce]=e(0),[le,I]=e(300),[L,R]=e(void 0),[fe,pe]=e(`bottom`),[me,z]=e(`center`),B=!1,V=!1,H=!1,U=j(),W=j(),G=new Map,K=new Set,q=a(()=>t.triggerId===void 0?y():t.triggerId);function he(e){b(e)}function J(e){let n=G.get(e);if(n)return n;let r=i(()=>t.handle)?.getTrigger(e);if(r)return{id:r.id,element:r.element,payload:r.payload,closeDelay:()=>300}}let ge=a(()=>{se();let e=q();if(e!=null){let t=J(e);if(t)return t.payload()}return oe()});function Y(){let e=i(x);e&&w(e.getBoundingClientRect())}function X(e){if(!e)return!1;let t=i(T),n=i(M);if(t&&O(t,e)||n&&O(n,e))return!0;for(let t of K)if(i(t.open)&&t.isNodeInPopupSubtree(e))return!0;return!1}function _e(){n&&(n.cancelPendingClose(),n.stopSafePolygonTracking(),n.notifyAncestorPointerEnter())}function ve(e){if(!i(s))return;let t=e.relatedTarget,r=i(x);if(r&&t&&O(r,t)||X(t)||!B||V||H)return;let a=i(le);a>0?Ce(a,()=>{!V&&!H&&Q(!1,F(A.triggerHover,e))}):Q(!1,F(A.triggerHover,e)),n?.handleSubtreeMouseLeave(e)}let ye;function Z(){ye?.(),ye=void 0}function be(e,t){Z();let n=i(x),r=i(T)??i(M);if(!n||!r)return;let a=n.ownerDocument,o=n=>{if(!i(s)){Z();return}let r=n.target,a=i(x);if(a&&r&&O(a,r)||X(r)){Z();return}let o=i(T)??i(M);a&&o&&re(n,i(fe),a,o,e)||(Z(),t>0?Ce(t,()=>{!V&&!H&&Q(!1,F(A.triggerHover,n))}):Q(!1,F(A.triggerHover,n)))};a.addEventListener(`mousemove`,o),ye=()=>{a.removeEventListener(`mousemove`,o)}}_(()=>{Z(),U.clear(),W.clear()});function xe(e,t){W.clear(),U.start(e,t)}function Se(){U.clear()}function Ce(e,t){U.clear(),W.start(e,t)}function we(){W.clear()}function Q(e,n){e?(W.clear(),Z(),u(!1)):(U.clear(),Z());let r=i(s),a=n;if(e&&r&&n.trigger){if(i(()=>t.onOpenChange?.(!0,n)),n.isCanceled)return;v(n.reason),n.reason===A.triggerHover&&(B=!0)}else c(e,n)&&(v(n.reason),e?B=n.reason===A.triggerHover:(B=!1,R(void 0),a.isUnmountPrevented?.()&&u(!0)))}function Te(e){return G.set(e.id,e),ce(e=>e+1),()=>{G.get(e.id)===e&&G.delete(e.id),i(q)===e.id&&(U.clear(),i(s)&&Q(!1,F(A.none)))}}function Ee(e){return K.add(e),()=>{K.delete(e)}}o(()=>({id:q(),isOpen:s(),handle:t.handle}),({id:e,isOpen:t})=>{if(e==null)return;let n=J(e);if(!n)return;let r=i(n.element);r&&S(r);let a=i(n.payload);a!==void 0&&P(()=>a)}),o(s,e=>{e||(Z(),U.clear(),W.clear(),R(void 0),B=!1)});let De={contentElement:T,triggerElement:x};o(()=>({isOpen:s(),popup:T()}),({isOpen:e,popup:t})=>{if(e&&t)return i(()=>ee(De))}),o(s,e=>{if(!e)return;let t=i(T)?.ownerDocument??i(x)?.ownerDocument??document,n=e=>{if(e.key!==`Escape`||i(T)&&!ne(De))return;let t=F(A.escapeKey,e,i(x));m(`dismiss`),Q(!1,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()},r=k({isEnabled:()=>i(s)&&(!i(T)||ne(De)),isInside:e=>{if(X(e))return!0;let t=i(x);return!!(t&&O(t,e)||i(T)&&te(De,e))},onPress(e){let t=F(A.outsidePress,e,i(x));m(`dismiss`),Q(!1,t)}});return t.addEventListener(`keydown`,n),t.addEventListener(`pointerdown`,r.pointerdown),t.addEventListener(`pointermove`,r.pointermove),t.addEventListener(`pointerup`,r.pointerup),t.addEventListener(`pointercancel`,r.pointercancel),()=>{t.removeEventListener(`keydown`,n),t.removeEventListener(`pointerdown`,r.pointerdown),t.removeEventListener(`pointermove`,r.pointermove),t.removeEventListener(`pointerup`,r.pointerup),t.removeEventListener(`pointercancel`,r.pointercancel),r.dispose()}});let Oe={unmount(){u(!1),i(s)||t.onOpenChangeComplete?.(!1)},close(){Q(!1,F(A.imperativeAction))}};o(()=>t.actionsRef,e=>{e?.(Oe)});function ke(e){if(e===null){he(null),S(void 0),R(void 0),Q(!0,F(A.imperativeAction));return}let t=J(e);if(Y(),he(e),R(void 0),t){S(i(t.element));let e=i(t.payload);P(()=>e)}else S(void 0);Q(!0,F(A.imperativeAction,void 0,t?i(t.element):void 0))}function Ae(e){P(()=>e),R(void 0),Q(!0,F(A.imperativeAction))}let je={rootId:r,open:s,mounted:f,transitionStatus:d.transitionStatus,transition:d,instantType:p,setInstantType:m,lastOpenChangeReason:h,openedByTriggerHover:()=>B,activeTriggerId:q,setActiveTriggerId:he,triggerElement:x,setTriggerElement:S,previousTriggerRect:C,capturePreviousTriggerRect:Y,popupElement:T,setPopupElement:E,positionerElement:M,setPositionerElement:N,payload:ge,setPayload:e=>P(()=>e),closeDelay:le,setCloseDelay:I,inlineRectCoords:L,setInlineRectCoords:R,side:fe,setSide:pe,align:me,setAlign:z,isPointerInPopup:()=>V,setIsPointerInPopup:e=>{V=e},isPointerInTrigger:()=>H,setIsPointerInTrigger:e=>{H=e},registerTrigger:Te,registerChild:Ee,isNodeInPopupSubtree:X,notifyAncestorPointerEnter:_e,handleSubtreeMouseLeave:ve,setOpen:Q,scheduleOpen:xe,cancelPendingOpen:Se,scheduleClose:Ce,cancelPendingClose:we,startSafePolygonTracking:be,stopSafePolygonTracking:Z};o(()=>n,e=>{if(e)return e.registerChild(je)});let Me={context:je,openByTrigger:ke,openWithPayload:Ae,close:Oe.close},Ne=i(()=>t.handle);Ne&&Ne.registerRootSync(Me),o(()=>t.handle,e=>{if(e)return e.attachRoot(Me)});let Pe=()=>{let e=t.children;return typeof e==`function`?i(()=>e({get payload(){return ge()}})):e};return g(ue,{value:je,get children(){return Pe()}})}var[R,,fe]=E(`PreviewCardPortal`);function pe(){let e=fe();if(!e)throw Error(`Base UI: <PreviewCard.Portal> is missing.`);return e}var me=y(`<div>`);function z(e){let r=I(),a=()=>!!e.keepMounted,o=()=>a()||r.mounted(),u=m(e,`container`,`keepMounted`,`render`,`class`,`style`,`ref`),d=t=>{if(typeof e.render==`function`)return i(()=>e.render(t,M));if(typeof e.render==`string`){let n=h(()=>e.render);return g(n,t)}var r=f(me);return n(r,t,!1),p(),r};return t(()=>t(()=>!!o())()?g(R,{value:a,get children(){return g(s,{get mount(){return e.container??void 0},get children(){return g(d,c(u,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?l(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(M):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(M):e.style}}))}})}}):void 0)}var B=y(`<a>`);function V(r){let s=de(),l=a(()=>r.handle?r.handle.activeRoot()?.context:s);if(!r.handle&&!s)throw Error(`Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.`);let u=ae(()=>r.id,`preview-card-trigger`),[d,v]=e(void 0),y,b=!1,x=a(()=>r.delay??600),S=a(()=>r.closeDelay??300),C=a(()=>{let e=l();if(!e||!e.open())return!1;let t=e.activeTriggerId();return t===null?e.triggerElement()===d()||e.triggerElement()===void 0:t===u()});o(d,e=>{if(!e)return;let t=e.ownerDocument.defaultView;if(!t)return;let n=()=>{e.ownerDocument.activeElement===e&&(b=!0)};return t.addEventListener(`blur`,n),()=>{t.removeEventListener(`blur`,n)}}),o(()=>({id:u(),handle:r.handle}),({id:e,handle:t})=>{let n={id:e,element:d,payload:()=>r.payload,closeDelay:S};if(t){let r=t.registerTrigger(n);return()=>{r();let t=i(l);t&&i(t.activeTriggerId)===e&&(t.cancelPendingOpen(),i(t.open)&&t.setOpen(!1,F(A.none)))}}let a=s;if(a)return a.registerTrigger(n)}),o(()=>({el:d(),ctx:l()}),({el:e,ctx:t})=>{e&&t&&(i(t.triggerElement)||t.setTriggerElement(e))}),_(()=>{let e=i(l);e&&i(e.activeTriggerId)===i(u)&&e.cancelPendingOpen()});function w(){return y===`touch`}function T(e,t){let n=i(l),a=i(d);if(!n||!a)return;let o=i(u);i(n.activeTriggerId)!==o&&n.capturePreviousTriggerRect(),n.setActiveTriggerId(o),n.setTriggerElement(a),n.setPayload(i(()=>r.payload)),n.setCloseDelay(i(S)),e===A.triggerFocus?(n.setInlineRectCoords(void 0),n.setInstantType(`focus`)):n.setInstantType(void 0),n.setOpen(!0,F(e,t,a))}let E=e=>{y=e.pointerType},D=e=>{y=e.pointerType},k=e=>{if(w())return;let t=i(l);if(!t||(t.setIsPointerInTrigger(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),i(C)))return;if(t.setInlineRectCoords({x:e.clientX,y:e.clientY}),i(t.open)||i(t.mounted)){T(A.triggerHover,e);return}let n=i(x);n<=0?T(A.triggerHover,e):t.scheduleOpen(n,()=>{i(d)?.isConnected&&T(A.triggerHover,e)})},ee=e=>{let t=i(l);t&&(i(C)||t.setInlineRectCoords({x:e.clientX,y:e.clientY}))},te=e=>{y=void 0;let t=i(l);if(!t||(t.setIsPointerInTrigger(!1),t.cancelPendingOpen(),!i(C)))return;let n=e.relatedTarget;if(t.isNodeInPopupSubtree(n))return;let r=i(S),a=i(t.popupElement),o=[e.clientX,e.clientY];if(a){let e=a.getBoundingClientRect();if(e.width>0||e.height>0){t.startSafePolygonTracking(o,r);return}}r>0?t.scheduleClose(r,()=>{!i(t.isPointerInPopup)&&!i(t.isPointerInTrigger)&&t.setOpen(!1,F(A.triggerHover,e))}):t.setOpen(!1,F(A.triggerHover,e))},ne=e=>{if(b){b=!1;return}let t=i(l);if(!t||(t.cancelPendingClose(),i(C)))return;if(i(t.open)){T(A.triggerFocus,e);return}let n=i(x);n<=0?T(A.triggerFocus,e):t.scheduleOpen(n,()=>{i(d)?.isConnected&&T(A.triggerFocus,e)})},re=e=>{let t=i(l);if(!t||(t.cancelPendingOpen(),!i(C)))return;let n=e.relatedTarget,r=i(t.popupElement);if(r&&n&&O(r,n))return;let a=i(S);a>0?t.scheduleClose(a,()=>{t.setOpen(!1,F(A.triggerFocus,e))}):t.setOpen(!1,F(A.triggerFocus,e))},j=()=>({open:C()}),ie=m(r,`render`,`class`,`style`,`ref`,`handle`,`payload`,`delay`,`closeDelay`,`id`,`onPointerEnter`,`onPointerDown`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onFocus`,`onBlur`),M={get open(){return C()}};return g(e=>{if(typeof r.render==`function`)return i(()=>r.render(e,M));if(typeof r.render==`string`){let t=h(()=>r.render);return g(t,e)}var t=f(B);return n(t,e,!1),p(),t},c({get id(){return u()},get"data-popup-open"(){return C()?``:void 0}},ie,{ref:[r.ref,e=>v(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(j()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(j()):r.style},get onPointerEnter(){return N(r.onPointerEnter,E)},get onPointerDown(){return N(r.onPointerDown,D)},get onMouseEnter(){return N(r.onMouseEnter,k)},get onMouseMove(){return N(r.onMouseMove,ee)},get onMouseLeave(){return N(r.onMouseLeave,te)},get onFocus(){return N(r.onFocus,ne)},get onBlur(){return N(r.onBlur,re)}}))}var[H,,U]=E(`PreviewCardPositioner`);function W(){let e=U();if(!e)throw Error(`Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.`);return e}var G=y(`<div>`),K=()=>!1;function q(r){let s=I(),l=pe(),[u,d]=e(void 0),[_,v]=e(void 0),[y,b]=e(void 0),x=()=>(y()?.centerOffset??0)!==0;o(u,e=>(s.setPositionerElement(e),()=>{s.setPositionerElement(void 0)}));let S=a(()=>r.side??`bottom`),C=a(()=>r.align??`center`),[w,T]=e(void 0),[E,D]=e(void 0),O=a(()=>w()??S()),k=a(()=>E()??C());o(()=>({s:S(),a:C()}),()=>{T(void 0),D(void 0)}),o(()=>({s:O(),a:k()}),({s:e,a:t})=>{s.setSide(e),s.setAlign(t)}),o(()=>({node:u(),mounted:s.mounted()}),({node:e,mounted:t})=>{if(!e||!t)return;let n=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${n.width}px`),e.style.setProperty(`--positioner-height`,`${n.height}px`)});let ee=a(()=>{let e=r.collisionPadding;return typeof e==`number`?e:e&&typeof e==`object`?e.top??e.right??e.bottom??e.left??5:5});oe({open:s.mounted,floatingElement:u,contentElement:u,arrowElement:_,arrowPadding:()=>r.arrowPadding,getReferenceElement:()=>typeof r.anchor==`function`?r.anchor()??void 0:r.anchor?r.anchor:s.triggerElement(),placement:()=>P(S(),C()),gutter:()=>r.sideOffset??0,shift:()=>r.alignOffset??0,overflowPadding:ee,positionMethod:()=>r.positionMethod,collisionBoundary:()=>r.collisionBoundary,collisionAvoidance:()=>r.collisionAvoidance,disableAnchorTracking:()=>!!r.disableAnchorTracking,flip:()=>!0,slide:()=>!0,overlap:()=>!!r.sticky,hideWhenDetached:()=>!!r.hideWhenDetached,inline:s.inlineRectCoords,sameWidth:()=>!1,onArrowPositionChange:b,onPlacementChange(e){let t=ce(e);T(t.side),D(t.align)},onPositionedChange(){let e=i(u);if(e){let t=e.getBoundingClientRect();e.style.setProperty(`--positioner-width`,`${t.width}px`),e.style.setProperty(`--positioner-height`,`${t.height}px`)}}});let te={side:O,align:k,arrowRef:e=>v(e),arrowUncentered:x,arrowStyles:a(()=>se(y()))},ne=()=>{s.setIsPointerInPopup(!0),s.cancelPendingClose(),s.stopSafePolygonTracking(),s.notifyAncestorPointerEnter()},re=e=>{s.setIsPointerInPopup(!1),s.handleSubtreeMouseLeave(e)},A=()=>({open:s.open(),side:O(),align:k(),anchorHidden:K(),instant:s.instantType()}),j=()=>{let e=r.positionMethod??`absolute`,t=typeof r.style==`function`?r.style(A()):r.style,n=s.open()?void 0:`none`;return typeof t==`string`?`position:${e};top:0;left:0;${n?`pointer-events:${n};`:``}${t}`:{position:e,top:`0`,left:`0`,...n?{"pointer-events":n}:{},...t}},ie=m(r,`render`,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`hideWhenDetached`,`disableAnchorTracking`,`class`,`style`,`ref`,`onMouseEnter`,`onMouseLeave`,`collisionAvoidance`),ae={get open(){return s.open()},get side(){return O()},get align(){return k()},get anchorHidden(){return K()},get instant(){return s.instantType()}},M=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,ae));if(typeof r.render==`string`){let t=h(()=>r.render);return g(t,e)}var t=f(G);return n(t,e,!1),p(),t};return g(H,{value:te,get children(){return g(M,c({role:`presentation`,get hidden(){return l()&&!s.mounted()?!0:void 0},get"data-open"(){return s.open()?``:void 0},get"data-closed"(){return s.open()?void 0:``},get"data-side"(){return O()},get"data-align"(){return k()},get"data-anchor-hidden"(){return K()?``:void 0},get"data-instant"(){return s.instantType()}},ie,{ref:[r.ref,e=>d(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(A()):r.class},get style(){return j()},get onMouseEnter(){return N(r.onMouseEnter,ne)},get onMouseLeave(){return N(r.onMouseLeave,re)}}))}})}var he=y(`<div>`);function J(r){let a=I(),s=W(),l=pe(),[u,d]=e(void 0);o(u,e=>{if(a.setPopupElement(e),!e)return;let t=a.transition.registerElement(e);return()=>{t(),a.setPopupElement(void 0)}});let _=()=>({open:a.open(),side:s.side(),align:s.align(),instant:a.instantType(),transitionStatus:a.transitionStatus()}),v=m(r,`render`,`class`,`style`,`ref`),y={get open(){return a.open()},get side(){return s.side()},get align(){return s.align()},get instant(){return a.instantType()},get transitionStatus(){return a.transitionStatus()}};return g(e=>{if(typeof r.render==`function`)return i(()=>r.render(e,y));if(typeof r.render==`string`){let t=h(()=>r.render);return g(t,e)}var t=f(he);return n(t,e,!1),p(),t},c({tabindex:-1,get hidden(){return l()&&!a.mounted()?!0:void 0}},()=>a.transition.dataAttrs,{get"data-side"(){return s.side()},get"data-align"(){return s.align()},get"data-instant"(){return a.instantType()}},v,{ref:[r.ref,e=>d(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(_()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(_()):r.style}}))}var ge=y(`<div>`);function Y(e){let r=I(),a=W(),o=()=>({open:r.open(),side:a.side(),align:a.align(),uncentered:a.arrowUncentered()}),s=()=>{let t=a.arrowStyles(),n=typeof e.style==`function`?e.style(o()):e.style;return typeof n==`string`?`${Object.entries(t).map(([e,t])=>`${e}:${t}`).join(`;`)};${n}`:{...t,...n}},l=m(e,`render`,`class`,`style`,`ref`),u={get open(){return r.open()},get side(){return a.side()},get align(){return a.align()},get uncentered(){return a.arrowUncentered()}};return g(t=>{if(typeof e.render==`function`)return i(()=>e.render(t,u));if(typeof e.render==`string`){let n=h(()=>e.render);return g(n,t)}var r=f(ge);return n(r,t,!1),p(),r},c({"aria-hidden":`true`,get"data-open"(){return r.open()?``:void 0},get"data-closed"(){return r.open()?void 0:``},get"data-side"(){return a.side()},get"data-align"(){return a.align()},get"data-uncentered"(){return a.arrowUncentered()?``:void 0}},l,{ref:[e.ref,a.arrowRef],get class(){return t(()=>typeof e.class==`function`)()?e.class(o()):e.class},get style(){return s()}}))}var X=y(`<div>`),_e=y(`<div data-current>`);function ve(e,t){if(!e||!t)return;let n=e.left+e.width/2,r=e.top+e.height/2,i=t.left+t.width/2,a=t.top+t.height/2,o=i-n,s=a-r,c=[];return o>0?c.push(`right`):o<0&&c.push(`left`),s>0?c.push(`down`):s<0&&c.push(`up`),c.length>0?c.join(` `):void 0}function ye(a){let s=I();W();let[u,d]=e(void 0),[_,y]=e(!1),b=i(s.activeTriggerId);o(()=>({id:s.activeTriggerId(),el:s.triggerElement(),isOpen:s.open()}),({id:e,el:t,isOpen:n})=>{if(!n)d(void 0),y(!1),b=null;else{if(b!==null&&e!==null&&e!==b&&t){let e=ve(i(s.previousTriggerRect),t.getBoundingClientRect());d(e),y(!1)}b=e}});let x=()=>({activationDirection:u(),transitioning:_(),instant:s.instantType()}),S=m(a,`render`,`class`,`style`,`ref`,`children`),C={get activationDirection(){return u()},get transitioning(){return _()},get instant(){return s.instantType()}};return g(e=>{if(typeof a.render==`function`)return i(()=>a.render(e,C));if(typeof a.render==`string`){let t=h(()=>a.render);return g(t,e)}var t=f(X);return n(t,e,!1),p(),t},c({get"data-activation-direction"(){return u()},get"data-transitioning"(){return _()?``:void 0},get"data-instant"(){return s.instantType()}},S,{ref(e){var t=a.ref;typeof t==`function`||Array.isArray(t)?l(t,e):a.ref=e},get class(){return t(()=>typeof a.class==`function`)()?a.class(x()):a.class},get style(){return t(()=>typeof a.style==`function`)()?a.style(x()):a.style},get children(){var e=f(_e);return v(e,r(()=>a.children)),e}}))}var Z=class extends le{};function be(){return new Z}var xe=y(`<p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.`),Se=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`);function Ce(){return g(L,{get children(){return[(()=>{var e=f(xe),t=e.firstChild.nextSibling,[n,r]=d(t.nextSibling);return v(e,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),n,r),e})(),g(z,{get children(){return g(q,{sideOffset:8,get children(){return g(J,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[g(Y,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),f(Se)]}})}})}})]}})}var we=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),Q=y(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),Te=be();function Ee(){var e=f(Q),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=d(n.nextSibling),a=t.nextSibling,[o,s]=d(a.nextSibling);return v(t,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Te,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),v(e,g(L,{handle:Te,get children(){return g(z,{get children(){return g(q,{sideOffset:8,get children(){return g(J,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[g(Y,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),f(we)]}})}})}})}}),o,s),e}var De=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),Oe=y(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),ke=be();function Ae(){var e=f(Oe),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=d(n.nextSibling),a=t.nextSibling,[o,s]=d(a.nextSibling);return v(t,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:ke,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),v(e,g(L,{handle:ke,get children(){return g(z,{get children(){return g(q,{sideOffset:8,get children(){return g(J,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[g(Y,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),f(De)]}})}})}})}}),o,s),e}var je=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),Me=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=249 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),Ne=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=290 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),Pe=y(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><!$><!/>`),Fe=be(),Ie={typography:()=>f(je),design:()=>f(Me),art:()=>f(Ne)};function Le(){var e=f(Pe),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=d(n.nextSibling),a=r.nextSibling.nextSibling,[o,s]=d(a.nextSibling),c=o.nextSibling.nextSibling,[l,u]=d(c.nextSibling),p=t.nextSibling,[m,h]=d(p.nextSibling);return v(t,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Typography`,get payload(){return Ie.typography},children:`typography`}),r,i),v(t,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Design`,get payload(){return Ie.design},children:`design`}),o,s),v(t,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Fe,href:`https://en.wikipedia.org/wiki/Art`,get payload(){return Ie.art},children:`art`}),l,u),v(e,g(L,{handle:Fe,children:e=>g(z,{get children(){return g(q,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]`,get children(){return g(J,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[width,height,opacity,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[g(Y,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),g(ye,{class:`relative overflow-clip w-full h-full [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-[30%] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-[30%] data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-[30%] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-[30%] data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0`,get children(){return e.payload?.()}})]}})}})}})}),m,h),e}var Re=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),ze=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=241 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),Be=y(`<div class="flex w-min flex-col gap-2 p-2"><img width=206 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),Ve=y(`<div><div class="flex flex-wrap items-baseline justify-center gap-2"><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><button type=button class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 font-[inherit] text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 disabled:border-neutral-500 disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">Open programmatically</button></div><!$><!/>`),He=be(),Ue={typography:()=>f(Re),design:()=>f(ze),art:()=>f(Be)};function We(){let[n,r]=e(!1),[i,a]=e(null),o=(e,t)=>{r(e),a(t.trigger?.id??null)};var s=f(Ve),c=s.firstChild,l=c.firstChild,u=l.firstChild.nextSibling,[m,h]=d(u.nextSibling),_=m.nextSibling.nextSibling,[y,b]=d(_.nextSibling),x=y.nextSibling.nextSibling,[S,C]=d(x.nextSibling),w=l.nextSibling,T=c.nextSibling,[E,D]=d(T.nextSibling);return v(l,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:He,href:`https://en.wikipedia.org/wiki/Typography`,id:`trigger-1`,get payload(){return Ue.typography},children:`typography`}),m,h),v(l,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:He,href:`https://en.wikipedia.org/wiki/Industrial_design`,id:`trigger-2`,get payload(){return Ue.design},children:`design`}),y,b),v(l,g(V,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:He,href:`https://en.wikipedia.org/wiki/Art`,id:`trigger-3`,get payload(){return Ue.art},children:`art`}),S,C),w._$$click=()=>{a(`trigger-2`),r(!0)},v(s,g(L,{handle:He,get open(){return n()},onOpenChange:o,get triggerId(){return i()},children:e=>g(z,{get children(){return g(q,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]`,get children(){return g(J,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[g(Y,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),t(()=>e.payload?.())]}})}})}})}),E,D),p(),s}u([`click`]);var $=w(`# Preview Card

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
`,[`Root`,`Portal`,`Trigger`,`Positioner`,`Popup`,`Arrow`,`Backdrop`,`Viewport`,`createHandle`,`Handle`]);function Ge(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},b(),e.components),{CodeBlock:n,Demo:r}=t;return r||qe(`Demo`,!0),n||qe(`CodeBlock`,!0),S(C,{children:[x(r,{preview:x(Ce,{}),title:`BasicPreviewCard.tsx`,children:x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,x(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,S(t.ul,{children:[`
`,S(t.li,{children:[x(t.strong,{children:`Protect screen reader users' current context`}),`: Exposing each preview to screen readers would force users through its contents before they could continue through the page, repeatedly disrupting their current context. Keep the link as the only accessible interface and include all previewed information at its destination.`]}),`
`,S(t.li,{children:[x(t.strong,{children:`Keep popup content supplementary`}),`: Avoid placing unique or essential information in the popup unless it is also available on the linked page. For the reason above, preview card content is not touch, keyboard or screen reader navigable. It acts as a visual `,x(t.a,{href:`https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement`,children:`progressive enhancement`}),` for sighted mouse and keyboard users only.`]}),`
`]}),`
`,x(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,x(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
`,x(t.h2,{id:`examples`,children:`Examples`}),`
`,x(t.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,S(t.p,{children:[`A preview card can be controlled by a trigger located either inside or outside the `,x(t.code,{children:`<PreviewCard.Root>`}),` component.
For simple, one-off interactions, place the `,x(t.code,{children:`<PreviewCard.Trigger>`}),` inside `,x(t.code,{children:`<PreviewCard.Root>`}),`, as shown in the example at the top of this page.`]}),`
`,S(t.p,{children:[`However, if defining the preview card's content next to its trigger is not practical, you can use a detached trigger.
This involves placing the `,x(t.code,{children:`<PreviewCard.Trigger>`}),` outside of `,x(t.code,{children:`<PreviewCard.Root>`}),` and linking them with a `,x(t.code,{children:`handle`}),` created by the `,x(t.code,{children:`PreviewCard.createHandle()`}),` function.`]}),`
`,S(t.p,{children:[`The imperative methods on the handle, such as `,x(t.code,{children:`open()`}),` and `,x(t.code,{children:`close()`}),`, require a `,x(t.code,{children:`<PreviewCard.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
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
`,x(r,{preview:x(Ae,{}),title:`PreviewCardDetachedTriggersSimple.tsx`,children:x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
`,x(t.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,S(t.p,{children:[`A single preview card can be opened by multiple trigger elements.
You can achieve this by using the same `,x(t.code,{children:`handle`}),` for several detached triggers, or by placing multiple `,x(t.code,{children:`<PreviewCard.Trigger>`}),` components inside a single `,x(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 1&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 2&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<PreviewCard.Root>
  <PreviewCard.Trigger href="#">Trigger 1</PreviewCard.Trigger>
  <PreviewCard.Trigger href="#">Trigger 2</PreviewCard.Trigger>
  ...
</PreviewCard.Root>`,lang:`tsx`,title:`Multiple triggers within the Root part`}),`
`,x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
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
`,S(t.p,{children:[`The preview card can render different content depending on which trigger opened it.
This is achieved by passing a `,x(t.code,{children:`payload`}),` to the `,x(t.code,{children:`<PreviewCard.Trigger>`}),` and using the function-as-a-child pattern in `,x(t.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,S(t.p,{children:[`The payload can be strongly typed by providing a type argument to the `,x(t.code,{children:`createHandle()`}),` function:`]}),`
`,x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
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
`,x(r,{preview:x(Ee,{}),title:`PreviewCardDetachedTriggers.tsx`,children:x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
`,x(t.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,S(t.p,{children:[`You can control the preview card's open state externally using the `,x(t.code,{children:`open`}),` and `,x(t.code,{children:`onOpenChange`}),` props on `,x(t.code,{children:`<PreviewCard.Root>`}),`.
This allows you to manage the preview card's visibility based on your application's state.
When using multiple triggers, you have to manage which trigger is active with the `,x(t.code,{children:`triggerId`}),` prop on `,x(t.code,{children:`<PreviewCard.Root>`}),` and the `,x(t.code,{children:`id`}),` prop on each `,x(t.code,{children:`<PreviewCard.Trigger>`}),`.`]}),`
`,S(t.p,{children:[`Note that there is no separate `,x(t.code,{children:`onTriggerIdChange`}),` prop.
Instead, the `,x(t.code,{children:`onOpenChange`}),` callback receives an additional argument, `,x(t.code,{children:`eventDetails`}),`, which contains the trigger element that initiated the state change.`]}),`
`,x(r,{preview:x(We,{}),title:`PreviewCardDetachedTriggersControlled.tsx`,children:x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,x(t.h3,{id:`animating-the-preview-card`,children:`Animating the Preview Card`}),`
`,x(t.p,{children:`You can animate a preview card as it moves between different trigger elements.
This includes animating its position, size, and content.`}),`
`,x(t.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,S(t.p,{children:[`To animate the preview card's position, apply CSS transitions to the `,x(t.code,{children:`left`}),`, `,x(t.code,{children:`right`}),`, `,x(t.code,{children:`top`}),`, and `,x(t.code,{children:`bottom`}),` properties of the `,x(t.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,x(t.code,{children:`width`}),` and `,x(t.code,{children:`height`}),` of the `,x(t.strong,{children:`Popup`}),` part.`]}),`
`,x(t.h4,{id:`content`,children:`Content`}),`
`,x(t.p,{children:`The preview card also supports content transitions.
This is useful when different triggers display different content within the same preview card.`}),`
`,S(t.p,{children:[`To enable content animations, wrap the content in the `,x(t.code,{children:`<PreviewCard.Viewport>`}),` part.
This part provides features to create direction-aware animations.
It renders a `,x(t.code,{children:`div`}),` with a `,x(t.code,{children:`data-activation-direction`}),` attribute that indicates the new trigger's position relative to the previous one. The value is a space-separated set of up to two tokens (one per axis) — `,x(t.code,{children:`left`}),` or `,x(t.code,{children:`right`}),` for the horizontal axis and `,x(t.code,{children:`up`}),` or `,x(t.code,{children:`down`}),` for the vertical axis (for example, `,x(t.code,{children:`right down`}),`). Match a single token with the `,x(t.code,{children:`~=`}),` attribute selector, such as `,x(t.code,{children:`[data-activation-direction~='right']`}),`.`]}),`
`,S(t.p,{children:[`Inside the `,x(t.code,{children:`<PreviewCard.Viewport>`}),`, the content is further wrapped in `,x(t.code,{children:`div`}),`s with data attributes to help with styling:`]}),`
`,S(t.ul,{children:[`
`,S(t.li,{children:[x(t.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,S(t.li,{children:[x(t.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,x(t.p,{children:`You can use these attributes to style the enter and exit animations.`}),`
`,x(r,{preview:x(Le,{}),title:`PreviewCardDetachedTriggersFull.tsx`,children:x(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,x(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,x(t.h3,{id:`root`,children:`Root`}),`
`,x($.Root,{}),`
`,x(t.h3,{id:`trigger`,children:`Trigger`}),`
`,x($.Trigger,{}),`
`,x(t.h3,{id:`portal`,children:`Portal`}),`
`,x($.Portal,{}),`
`,x(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,x($.Backdrop,{}),`
`,x(t.h3,{id:`positioner`,children:`Positioner`}),`
`,x($.Positioner,{}),`
`,x(t.h3,{id:`popup`,children:`Popup`}),`
`,x($.Popup,{}),`
`,x(t.h3,{id:`viewport`,children:`Viewport`}),`
`,x($.Viewport,{}),`
`,x(t.h3,{id:`arrow`,children:`Arrow`}),`
`,x($.Arrow,{}),`
`,x(t.h2,{id:`create-handle`,children:`createHandle`}),`
`,x($.createHandle,{}),`
`,x(t.h3,{id:`handle`,children:`Handle`}),`
`,x($.Handle,{})]})}function Ke(e={}){let{wrapper:t}=Object.assign({},b(),e.components);return t?x(t,Object.assign({},e,{children:x(Ge,e)})):Ge(e)}function qe(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Je=e=>{let t=b();return g(t.DocPage,{routePath:`/components/preview-card`,title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,packagePath:`@subf/ui/preview-card`,baseUiHref:`https://base-ui.com/react/components/preview-card`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Animating the Preview Card`,slug:`animating-the-preview-card`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}],get children(){return g(Ke,e)}})},Ye={},Xe={title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,package:`@subf/ui/preview-card`,baseUi:`https://base-ui.com/react/components/preview-card`};export{Je as default,Xe as frontmatter,Ye as route};