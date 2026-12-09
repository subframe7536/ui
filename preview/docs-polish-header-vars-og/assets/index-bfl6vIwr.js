import{a as e,o as t,s as n,t as r}from"./mdx-components-duuR6MlT.js";import{$ as i,D as a,M as o,Mt as s,Q as c,X as l,c as u,d,dt as f,g as p,h as m,j as h,lt as g,rt as _,ut as v,w as y,z as b}from"./base-BMJkEQde.js";import{t as x}from"./createTypes-CjbxK549.js";import{t as S}from"./create-context-provider-BJhskM-r.js";import{n as C,t as w}from"./dismissal-DVN-y8t7.js";import{n as T}from"./dom-DifoZGze.js";import{t as E}from"./hover-D_cYBMd8.js";import{n as D,r as ee}from"./overlay-stack-DQrA224u.js";import{t as te}from"./root-state-CryauwaJ.js";import{t as O}from"./reasons-9a1L_1WR.js";import{s as ne,t as k}from"./render-D7THVPnd.js";import{a as A,i as j,n as M,o as N,r as P,s as F,t as I}from"./positioner-B3t4z2Y3.js";import{t as L}from"./events-CiJ5DbGu.js";import{n as R}from"./element-ref-BZVtGTLA.js";import{t as re}from"./handle-CxiQzIgp.js";var[ie,z]=S(`PreviewCardRoot`),ae=()=>z(!0);function B(e){let t=ae(),n=ne(void 0,`preview-card-root`)(),[r,a]=_(void 0),[o,u]=_(void 0),[d,p]=_(void 0),[m,h]=_(void 0),[g,v]=_(300),[y,b]=_(void 0),[x,S]=_(`bottom`),[k,A]=_(`center`),j=!1,M=!1,N=!1,P=E(),F=new Set;function I(){let e=s(W);e&&u(e.getBoundingClientRect())}let L=te({open:()=>e.open,defaultOpen:()=>e.defaultOpen,triggerId:()=>e.triggerId,defaultTriggerId:()=>e.defaultTriggerId,handle:()=>e.handle,actionsRef:()=>e.actionsRef,resetTriggerOnOpenWithPayload:!1,notifyOnTriggerSwitchWhileOpen:!0,untrackChildren:!0,onOpenChange:(t,n)=>e.onOpenChange?.(t,n),onOpenChangeComplete:t=>e.onOpenChangeComplete?.(t),onBeforeImperativeOpen(){I(),b(void 0)},onOpenWillCommit(e){e?P.cancelClose():(P.cancelOpen(),P.stopSafePolygon())},onOpenCommitted(e,t){e?j=t.reason===O.triggerHover:(j=!1,b(void 0))},onTriggerUnmount(e,t,n){t===e.id&&(P.cancelOpen(),n&&L.setOpen(!1,w(O.none)))}}),{open:R,mounted:re,transitionStatus:z,transition:B,lastOpenChangeReason:V,activeTriggerId:H,setActiveTriggerId:U,triggerElement:W,setTriggerElement:G,payload:oe,setPayload:se,triggersVersion:ce,findTrigger:K,registerTrigger:le,setOpen:q}=L,ue=i(()=>{ce(),e.handle?.triggersVersion();let t=H();if(t!=null){let e=K(t);if(e)return e.payload()}return oe()});function J(e){if(!e)return!1;let t=s(d),n=s(m);if(t&&T(t,e)||n&&T(n,e))return!0;for(let t of F)if(s(t.open)&&t.isNodeInPopupSubtree(e))return!0;return!1}function de(){t&&(t.cancelPendingClose(),t.stopSafePolygonTracking(),t.notifyAncestorPointerEnter())}function fe(e){if(!s(R))return;let n=e.relatedTarget,r=s(W);if(r&&n&&T(r,n)||J(n)||!j||M||N)return;let i=s(g);P.scheduleClose(i,()=>{(i<=0||!M&&!N)&&q(!1,w(O.triggerHover,e))}),t?.handleSubtreeMouseLeave(e)}function pe(e,t){P.startSafePolygon({origin:e,isActive:()=>s(R),getAnchor:()=>s(W),getFloating:()=>s(d)??s(m),getSide:()=>s(x),isInsideTarget:(e,t)=>!!(e&&T(t,e)||J(e)),onExitSafeArea(e){P.scheduleClose(t,()=>{(t<=0||!M&&!N)&&q(!1,w(O.triggerHover,e))})}})}function me(e){return F.add(e),()=>{F.delete(e)}}c(R,e=>{e||(P.clearAll(),b(void 0),j=!1)});let Y={contentElement:d,triggerElement:W};C({open:R,layerEntry:Y,registerLayer:()=>!!d(),outsidePressCapture:!1,isOutsidePressEnabled:()=>s(R)&&(!s(d)||ee(Y)),isInside:e=>{if(J(e))return!0;let t=s(W);return!!(t&&T(t,e)||s(d)&&D(Y,e))},createDetails:(e,t)=>w(e,t,s(W)),onDismiss(e,t,n){a(`dismiss`),q(!1,n)}});let X={rootId:n,open:R,mounted:re,transitionStatus:z,transition:B,instantType:r,setInstantType:a,lastOpenChangeReason:V,openedByTriggerHover:()=>j,activeTriggerId:H,setActiveTriggerId:U,triggerElement:W,setTriggerElement:G,previousTriggerRect:o,capturePreviousTriggerRect:I,popupElement:d,setPopupElement:p,positionerElement:m,setPositionerElement:h,payload:ue,setPayload:se,closeDelay:g,setCloseDelay:v,inlineRectCoords:y,setInlineRectCoords:b,side:x,setSide:S,align:k,setAlign:A,isPointerInPopup:()=>M,setIsPointerInPopup:e=>{M=e},isPointerInTrigger:()=>N,setIsPointerInTrigger:e=>{N=e},registerTrigger:le,registerChild:me,isNodeInPopupSubtree:J,notifyAncestorPointerEnter:de,handleSubtreeMouseLeave:fe,setOpen:q,scheduleOpen:P.scheduleOpen,cancelPendingOpen:P.cancelOpen,scheduleClose:P.scheduleClose,cancelPendingClose:P.cancelClose,startSafePolygonTracking:pe,stopSafePolygonTracking:P.stopSafePolygon};return t&&f(t.registerChild(X)),L.registerHandle(X),l(ie,{value:X,get children(){return L.renderChildren(e.children,ue)}})}function V(e){let t=z();return l(M,{owner:`PreviewCard`,get mounted(){return t.mounted},portalProps:e})}function H(e){let t=ae(),n=i(()=>e.handle?e.handle.activeRoot()?.context:t);if(!e.handle&&!t)throw Error(`Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.`);let r=ne(()=>e.id,`preview-card-trigger`),[a,o]=_(void 0),u,d=!1,p=i(()=>e.delay??600),m=i(()=>e.closeDelay??300),h=i(()=>{let e=n();if(!e||!e.open())return!1;let t=e.activeTriggerId();return t===null?e.triggerElement()===a()||e.triggerElement()===void 0:t===r()});c(a,e=>{if(!e)return;let t=e.ownerDocument.defaultView;if(!t)return;let n=()=>{e.ownerDocument.activeElement===e&&(d=!0)};return t.addEventListener(`blur`,n),()=>{t.removeEventListener(`blur`,n)}}),c(()=>({id:r(),handle:e.handle}),({id:r,handle:i})=>{let o={id:r,element:a,payload:()=>e.payload,closeDelay:m};if(i){let e=i.registerTrigger(o);return()=>{e();let t=s(n);t&&s(t.activeTriggerId)===r&&(t.cancelPendingOpen(),s(t.open)&&t.setOpen(!1,w(O.none)))}}let c=t;if(c)return c.registerTrigger(o)}),c(()=>({el:a(),ctx:n()}),({el:e,ctx:t})=>{e&&t&&(s(t.triggerElement)||t.setTriggerElement(e))}),f(()=>{let e=s(n);e&&s(e.activeTriggerId)===s(r)&&e.cancelPendingOpen()});function y(){return u===`touch`}function b(t,i){let o=s(n),c=s(a);if(!o||!c)return;let l=s(r);s(o.activeTriggerId)!==l&&o.capturePreviousTriggerRect(),o.setActiveTriggerId(l),o.setTriggerElement(c),o.setPayload(s(()=>e.payload)),o.setCloseDelay(s(m)),t===O.triggerFocus?(o.setInlineRectCoords(void 0),o.setInstantType(`focus`)):o.setInstantType(void 0),o.setOpen(!0,w(t,i,c))}let x=e=>{u=e.pointerType},S=e=>{u=e.pointerType},C=e=>{if(y())return;let t=s(n);if(!t||(t.setIsPointerInTrigger(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),s(h)))return;if(t.setInlineRectCoords({x:e.clientX,y:e.clientY}),s(t.open)||s(t.mounted)){b(O.triggerHover,e);return}let r=s(p);r<=0?b(O.triggerHover,e):t.scheduleOpen(r,()=>{s(a)?.isConnected&&b(O.triggerHover,e)})},E=e=>{let t=s(n);t&&(s(h)||t.setInlineRectCoords({x:e.clientX,y:e.clientY}))},D=e=>{u=void 0;let t=s(n);if(!t||(t.setIsPointerInTrigger(!1),t.cancelPendingOpen(),!s(h)))return;let r=e.relatedTarget;if(t.isNodeInPopupSubtree(r))return;let i=s(m),a=s(t.popupElement),o=[e.clientX,e.clientY];if(a){let e=a.getBoundingClientRect();if(e.width>0||e.height>0){t.startSafePolygonTracking(o,i);return}}i>0?t.scheduleClose(i,()=>{!s(t.isPointerInPopup)&&!s(t.isPointerInTrigger)&&t.setOpen(!1,w(O.triggerHover,e))}):t.setOpen(!1,w(O.triggerHover,e))},ee=e=>{if(d){d=!1;return}let t=s(n);if(!t||(t.cancelPendingClose(),s(h)))return;if(s(t.open)){b(O.triggerFocus,e);return}let r=s(p);r<=0?b(O.triggerFocus,e):t.scheduleOpen(r,()=>{s(a)?.isConnected&&b(O.triggerFocus,e)})},te=e=>{let t=s(n);if(!t||(t.cancelPendingOpen(),!s(h)))return;let r=e.relatedTarget,i=s(t.popupElement);if(i&&r&&T(i,r))return;let a=s(m);a>0?t.scheduleClose(a,()=>{t.setOpen(!1,w(O.triggerFocus,e))}):t.setOpen(!1,w(O.triggerFocus,e))},A=v(e,`ref`,`handle`,`payload`,`delay`,`closeDelay`,`id`,`onPointerEnter`,`onPointerDown`,`onMouseEnter`,`onMouseMove`,`onMouseLeave`,`onFocus`,`onBlur`);return l(k,g({defaultTag:`a`,state:{get open(){return h()}},get id(){return r()},get"data-popup-open"(){return h()}},A,{ref:[e.ref,e=>o(e)],get onPointerEnter(){return L(e.onPointerEnter,x)},get onPointerDown(){return L(e.onPointerDown,S)},get onMouseEnter(){return L(e.onMouseEnter,C)},get onMouseMove(){return L(e.onMouseMove,E)},get onMouseLeave(){return L(e.onMouseLeave,D)},get onFocus(){return L(e.onFocus,ee)},get onBlur(){return L(e.onBlur,te)}}))}function U(e){let t=z(),n=N(`PreviewCard`),[r,i]=_(void 0),a=R(t.setPositionerElement),o=j({mounted:t.mounted,floatingElement:r,anchor:()=>e.anchor,fallbackReferenceElement:t.triggerElement,side:()=>e.side,defaultSide:`bottom`,align:()=>e.align,sideOffset:()=>e.sideOffset,alignOffset:()=>e.alignOffset,collisionPadding:()=>e.collisionPadding,arrowPadding:()=>e.arrowPadding,positionMethod:()=>e.positionMethod,collisionBoundary:()=>e.collisionBoundary,collisionAvoidance:()=>e.collisionAvoidance,disableAnchorTracking:()=>e.disableAnchorTracking,sticky:()=>e.sticky,hideWhenDetached:()=>e.hideWhenDetached,inline:t.inlineRectCoords,syncPositionerSizeVars:!0,onPlacementChange(e,n){t.setSide(e),t.setAlign(n)}}),s=()=>{t.setIsPointerInPopup(!0),t.cancelPendingClose(),t.stopSafePolygonTracking(),t.notifyAncestorPointerEnter()},c=e=>{t.setIsPointerInPopup(!1),t.handleSubtreeMouseLeave(e)},u=()=>{let n=e.positionMethod??`absolute`,r=t.open()?void 0:`none`;return{position:n,top:`0`,left:`0`,...r?{"pointer-events":r}:{}}},d=v(e,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`hideWhenDetached`,`disableAnchorTracking`,`ref`,`onMouseEnter`,`onMouseLeave`,`collisionAvoidance`),f={get open(){return t.open()},get side(){return o.side()},get align(){return o.align()},get anchorHidden(){return o.anchorHidden()},get instant(){return t.instantType()}};return l(A,{owner:`PreviewCard`,get value(){return o.positionerContextValue},get children(){return l(k,g({defaultTag:`div`,state:f,role:`presentation`,get hidden(){return n.keepMounted()&&!t.mounted()?!0:void 0},get"data-open"(){return t.open()},get"data-closed"(){return!t.open()},get"data-side"(){return o.side()},get"data-align"(){return o.align()},get"data-anchor-hidden"(){return o.anchorHidden()},get"data-instant"(){return t.instantType()}},d,{ref:[e.ref,a,e=>i(e)],get baseStyle(){return u()},get onMouseEnter(){return L(e.onMouseEnter,s)},get onMouseLeave(){return L(e.onMouseLeave,c)}}))}})}function W(e){let t=z(),n=F(`PreviewCard`),r=N(`PreviewCard`),i=t.transition.createElementRef(),a=R(t.setPopupElement),o=v(e,`ref`);return l(k,g({defaultTag:`div`,state:{get open(){return t.open()},get side(){return n.side()},get align(){return n.align()},get instant(){return t.instantType()},get transitionStatus(){return t.transitionStatus()}},tabindex:-1,get hidden(){return r.keepMounted()&&!t.mounted()?!0:void 0}},()=>t.transition.dataAttrs,{get"data-side"(){return n.side()},get"data-align"(){return n.align()},get"data-instant"(){return t.instantType()}},o,{ref:[e.ref,i,a]}))}function G(e){let t=z(),n=F(`PreviewCard`);return l(I,{owner:`PreviewCard`,get open(){return t.open},state:{get open(){return t.open()},get side(){return n.side()},get align(){return n.align()},get uncentered(){return n.arrowUncentered()}},arrowProps:e})}var oe=b(`<div data-current>`);function se(e){let t=z();F(`PreviewCard`);let[n,r]=_(void 0),i=s(t.activeTriggerId);c(()=>({id:t.activeTriggerId(),el:t.triggerElement(),isOpen:t.open()}),({id:e,el:n,isOpen:a})=>{if(!a)r(void 0),i=null;else{if(i!==null&&e!==null&&e!==i&&n){let e=P(s(t.previousTriggerRect),n.getBoundingClientRect());r(e)}i=e}});let a=v(e,`ref`,`children`);return l(k,g({defaultTag:`div`,state:{get activationDirection(){return n()},get transitioning(){return!1},get instant(){return t.instantType()}},get"data-activation-direction"(){return n()},get"data-instant"(){return t.instantType()}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?u(n,t):e.ref=t},get children(){var t=m(oe);return y(t,o(()=>e.children)),t}}))}var ce=class extends re{};function K(){return new ce}var le=b(`<p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.`),q=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`);function ue(){return l(B,{get children(){return[(()=>{var e=m(le),t=e.firstChild.nextSibling,[n,r]=p(t.nextSibling);return y(e,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),n,r),e})(),l(V,{get children(){return l(U,{sideOffset:8,get children(){return l(W,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(G,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),m(q)]}})}})}})]}})}var J=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),de=b(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),fe=K();function pe(){var e=m(de),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=p(n.nextSibling),a=t.nextSibling,[o,s]=p(a.nextSibling);return y(t,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:fe,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),y(e,l(B,{handle:fe,get children(){return l(V,{get children(){return l(U,{sideOffset:8,get children(){return l(W,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(G,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),m(J)]}})}})}})}}),o,s),e}var me=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type to make written language clear, visually appealing, and effective in communication.`),Y=b(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">The principles of good <!$><!/> remain in the digital age.</p><!$><!/>`),X=K();function he(){var e=m(Y),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=p(n.nextSibling),a=t.nextSibling,[o,s]=p(a.nextSibling);return y(t,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:X,href:`https://en.wikipedia.org/wiki/Typography`,children:`typography`}),r,i),y(e,l(B,{handle:X,get children(){return l(V,{get children(){return l(U,{sideOffset:8,get children(){return l(W,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(G,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),m(me)]}})}})}})}}),o,s),e}var ge=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),_e=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=249 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),ve=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=250 height=290 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),ye=b(`<div><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><!$><!/>`),Z=K(),be={typography:()=>m(ge),design:()=>m(_e),art:()=>m(ve)};function xe(){var e=m(ye),t=e.firstChild,n=t.firstChild.nextSibling,[r,i]=p(n.nextSibling),a=r.nextSibling.nextSibling,[o,s]=p(a.nextSibling),c=o.nextSibling.nextSibling,[u,d]=p(c.nextSibling),f=t.nextSibling,[h,g]=p(f.nextSibling);return y(t,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Z,href:`https://en.wikipedia.org/wiki/Typography`,get payload(){return be.typography},children:`typography`}),r,i),y(t,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Z,href:`https://en.wikipedia.org/wiki/Design`,get payload(){return be.design},children:`design`}),o,s),y(t,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Z,href:`https://en.wikipedia.org/wiki/Art`,get payload(){return be.art},children:`art`}),u,d),y(e,l(B,{handle:Z,children:e=>l(V,{get children(){return l(U,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]`,get children(){return l(W,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[width,height,opacity,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(G,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),l(se,{class:`relative overflow-clip w-full h-full [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-[30%] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-[30%] data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-[30%] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-[30%] data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0`,get children(){return e.payload?.()}})]}})}})}})}),h,g),e}var Se=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=224 height=150 class="block max-w-none"src="https://images.unsplash.com/photo-1619615391095-dfa29e1672ef?q=80&amp;w=448&amp;h=300"alt="Station Hofplein signage in Rotterdam, Netherlands"><p class=text-sm><strong>Typography</strong> is the art and science of arranging type.`),Ce=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=241 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Braun_ABW30_%28schwarz%29.jpg/250px-Braun_ABW30_%28schwarz%29.jpg alt="Braun ABW30"><p class=text-sm>A <strong>design</strong> is the concept or proposal for an object, process, or system.`),we=b(`<div class="flex w-min flex-col gap-2 p-2"><img width=206 height=240 class="block max-w-none"src=https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/MonaLisa_sfumato.jpeg/250px-MonaLisa_sfumato.jpeg alt="Mona Lisa"><p class=text-sm><strong>Art</strong> is a diverse range of cultural activity centered around works utilizing creative or imaginative talents, which are expected to evoke a worthwhile experience, generally through an expression of emotional power, conceptual ideas, technical proficiency, or beauty.`),Te=b(`<div><div class="flex flex-wrap items-baseline justify-center gap-2"><p class="text-base text-neutral-950 text-balance dark:text-white">Discover <!$><!/>, <!$><!/>, or <!$><!/>.</p><button type=button class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 font-[inherit] text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 disabled:border-neutral-500 disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">Open programmatically</button></div><!$><!/>`),Q=K(),Ee={typography:()=>m(Se),design:()=>m(Ce),art:()=>m(we)};function De(){let[e,t]=_(!1),[n,r]=_(null),i=(e,n)=>{t(e),r(n.trigger?.id??null)};var o=m(Te),s=o.firstChild,c=s.firstChild,u=c.firstChild.nextSibling,[d,f]=p(u.nextSibling),g=d.nextSibling.nextSibling,[v,b]=p(g.nextSibling),x=v.nextSibling.nextSibling,[S,C]=p(x.nextSibling),w=c.nextSibling,T=s.nextSibling,[E,D]=p(T.nextSibling);return y(c,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Typography`,id:`trigger-1`,get payload(){return Ee.typography},children:`typography`}),d,f),y(c,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Industrial_design`,id:`trigger-2`,get payload(){return Ee.design},children:`design`}),v,b),y(c,l(H,{class:`text-neutral-950 underline decoration-neutral-950/60 decoration-1 underline-offset-2 outline-0 hover:decoration-neutral-950 data-[popup-open]:decoration-neutral-950 focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-white dark:decoration-white/60 dark:hover:decoration-white dark:data-[popup-open]:decoration-white dark:focus-visible:outline-white`,handle:Q,href:`https://en.wikipedia.org/wiki/Art`,id:`trigger-3`,get payload(){return Ee.art},children:`art`}),S,C),w._$$click=()=>{r(`trigger-2`),t(!0)},y(o,l(B,{handle:Q,get open(){return e()},onOpenChange:i,get triggerId(){return n()},children:e=>l(V,{get children(){return l(U,{sideOffset:8,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]`,get children(){return l(W,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[transform,opacity] duration-100 ease-out data-[ending-style]:[transform:scale(0.98)] data-[ending-style]:opacity-0 data-[starting-style]:[transform:scale(0.98)] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(G,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:border before:border-neutral-950 before:bg-white before:content-[''] before:[transform:translate(-50%,50%)_rotate(45deg)] dark:before:border-white dark:before:bg-neutral-950`}),a(()=>e.payload?.())]}})}})}})}),E,D),h(),o}d([`click`]);var $=x(`# Preview Card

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
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPortalState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, PreviewCardTriggerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding preview card is open. |

### Positioner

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
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPositionerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |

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
| render | \`ComponentRenderProp<HTMLProps, PreviewCardPopupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-starting-style | - | Present when the preview card begins animating in. |
| data-ending-style | - | Present when the preview card is animating out. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |

### Arrow

Displays an element positioned against the preview card anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: PreviewCardArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardArrowState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the preview card arrow is uncentered. |

### Backdrop

A presentational overlay displayed beneath the popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: PreviewCardBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardBackdropState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the preview card is open. |
| data-closed | - | Present when the preview card is closed. |
| data-starting-style | - | Present when the preview card begins animating in. |
| data-ending-style | - | Present when the preview card is animating out. |

### Viewport

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | The content to render inside the transition container. |
| class | \`ClassValue \\| ((state: PreviewCardViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: PreviewCardViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, PreviewCardViewportState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Viewport Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-current | - | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |
| data-previous | - | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |
| data-activation-direction | \`\${'left' \\| 'right' \\| '' | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. |
| data-transitioning | - | Indicates that the viewport is currently transitioning between old and new content. |
| data-instant | 'dismiss' \\| 'focus' | Present if animations should be instant. |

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
`,[`Root`,`Portal`,`Trigger`,`Positioner`,`Popup`,`Arrow`,`Backdrop`,`Viewport`,`createHandle`,`Handle`]);function Oe(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ae(`Demo`,!0),o||Ae(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(ue,{}),title:`BasicPreviewCard.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Protect screen reader users' current context`}),`: Exposing each preview to screen readers would force users through its contents before they could continue through the page, repeatedly disrupting their current context. Keep the link as the only accessible interface and include all previewed information at its destination.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Keep popup content supplementary`}),`: Avoid placing unique or essential information in the popup unless it is also available on the linked page. For the reason above, preview card content is not touch, keyboard or screen reader navigable. It acts as a visual `,t(a.a,{href:`https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement`,children:`progressive enhancement`}),` for sighted mouse and keyboard users only.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { PreviewCard } from '@subf/ui/preview-card'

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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,n(a.p,{children:[`A preview card can be controlled by a trigger located either inside or outside the `,t(a.code,{children:`<PreviewCard.Root>`}),` component.
For simple, one-off interactions, place the `,t(a.code,{children:`<PreviewCard.Trigger>`}),` inside `,t(a.code,{children:`<PreviewCard.Root>`}),`, as shown in the example at the top of this page.`]}),`
`,n(a.p,{children:[`However, if defining the preview card's content next to its trigger is not practical, you can use a detached trigger.
This involves placing the `,t(a.code,{children:`<PreviewCard.Trigger>`}),` outside of `,t(a.code,{children:`<PreviewCard.Root>`}),` and linking them with a `,t(a.code,{children:`handle`}),` created by the `,t(a.code,{children:`PreviewCard.createHandle()`}),` function.`]}),`
`,n(a.p,{children:[`The imperative methods on the handle, such as `,t(a.code,{children:`open()`}),` and `,t(a.code,{children:`close()`}),`, require a `,t(a.code,{children:`<PreviewCard.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Link</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoPreviewCard</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const demoPreviewCard = PreviewCard.createHandle()

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Link
</PreviewCard.Trigger>

<PreviewCard.Root handle={demoPreviewCard}>
  ...
</PreviewCard.Root>`,title:`Detached triggers`}),`
`,t(s,{preview:t(he,{}),title:`PreviewCardDetachedTriggersSimple.tsx`,code:`import { PreviewCard } from '@subf/ui/preview-card'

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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,n(a.p,{children:[`A single preview card can be opened by multiple trigger elements.
You can achieve this by using the same `,t(a.code,{children:`handle`}),` for several detached triggers, or by placing multiple `,t(a.code,{children:`<PreviewCard.Trigger>`}),` components inside a single `,t(a.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 1&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span><span class="__shiki_1zt9fc">>Trigger 2&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<PreviewCard.Root>
  <PreviewCard.Trigger href="#">Trigger 1</PreviewCard.Trigger>
  <PreviewCard.Trigger href="#">Trigger 2</PreviewCard.Trigger>
  ...
</PreviewCard.Root>`,title:`Multiple triggers within the Root part`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const demoPreviewCard = PreviewCard.createHandle()

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Trigger 1
</PreviewCard.Trigger>

<PreviewCard.Trigger handle={demoPreviewCard} href="#">
  Trigger 2
</PreviewCard.Trigger>

<PreviewCard.Root handle={demoPreviewCard}>
  ...
</PreviewCard.Root>`,title:`Multiple detached triggers`}),`
`,n(a.p,{children:[`The preview card can render different content depending on which trigger opened it.
This is achieved by passing a `,t(a.code,{children:`payload`}),` to the `,t(a.code,{children:`<PreviewCard.Trigger>`}),` and using the function-as-a-child pattern in `,t(a.code,{children:`<PreviewCard.Root>`}),`.`]}),`
`,n(a.p,{children:[`The payload can be strongly typed by providing a type argument to the `,t(a.code,{children:`createHandle()`}),` function:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoPreviewCard</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> PreviewCard.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">PreviewCard.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const demoPreviewCard = PreviewCard.createHandle<{ title: string }>()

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
</PreviewCard.Root>`,title:`Detached triggers with payload`}),`
`,t(s,{preview:t(pe,{}),title:`PreviewCardDetachedTriggers.tsx`,code:`import { PreviewCard } from '@subf/ui/preview-card'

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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { PreviewCard } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/preview-card'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,n(a.p,{children:[`You can control the preview card's open state externally using the `,t(a.code,{children:`open`}),` and `,t(a.code,{children:`onOpenChange`}),` props on `,t(a.code,{children:`<PreviewCard.Root>`}),`.
This allows you to manage the preview card's visibility based on your application's state.
When using multiple triggers, you have to manage which trigger is active with the `,t(a.code,{children:`triggerId`}),` prop on `,t(a.code,{children:`<PreviewCard.Root>`}),` and the `,t(a.code,{children:`id`}),` prop on each `,t(a.code,{children:`<PreviewCard.Trigger>`}),`.`]}),`
`,n(a.p,{children:[`Note that there is no separate `,t(a.code,{children:`onTriggerIdChange`}),` prop.
Instead, the `,t(a.code,{children:`onOpenChange`}),` callback receives an additional argument, `,t(a.code,{children:`eventDetails`}),`, which contains the trigger element that initiated the state change.`]}),`
`,t(s,{preview:t(De,{}),title:`PreviewCardDetachedTriggersControlled.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`animating-the-preview-card`,children:`Animating the Preview Card`}),`
`,t(a.p,{children:`You can animate a preview card as it moves between different trigger elements.
This includes animating its position, size, and content.`}),`
`,t(a.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,n(a.p,{children:[`To animate the preview card's position, apply CSS transitions to the `,t(a.code,{children:`left`}),`, `,t(a.code,{children:`right`}),`, `,t(a.code,{children:`top`}),`, and `,t(a.code,{children:`bottom`}),` properties of the `,t(a.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,t(a.code,{children:`width`}),` and `,t(a.code,{children:`height`}),` of the `,t(a.strong,{children:`Popup`}),` part.`]}),`
`,t(a.h4,{id:`content`,children:`Content`}),`
`,t(a.p,{children:`The preview card also supports content transitions.
This is useful when different triggers display different content within the same preview card.`}),`
`,n(a.p,{children:[`To enable content animations, wrap the content in the `,t(a.code,{children:`<PreviewCard.Viewport>`}),` part.
This part provides features to create direction-aware animations.
It renders a `,t(a.code,{children:`div`}),` with a `,t(a.code,{children:`data-activation-direction`}),` attribute that indicates the new trigger's position relative to the previous one. The value is a space-separated set of up to two tokens (one per axis) — `,t(a.code,{children:`left`}),` or `,t(a.code,{children:`right`}),` for the horizontal axis and `,t(a.code,{children:`up`}),` or `,t(a.code,{children:`down`}),` for the vertical axis (for example, `,t(a.code,{children:`right down`}),`). Match a single token with the `,t(a.code,{children:`~=`}),` attribute selector, such as `,t(a.code,{children:`[data-activation-direction~='right']`}),`.`]}),`
`,n(a.p,{children:[`Inside the `,t(a.code,{children:`<PreviewCard.Viewport>`}),`, the content is further wrapped in `,t(a.code,{children:`div`}),`s with data attributes to help with styling:`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,n(a.li,{children:[t(a.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,t(a.p,{children:`You can use these attributes to style the enter and exit animations.`}),`
`,t(s,{preview:t(xe,{}),title:`PreviewCardDetachedTriggersFull.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t($.Trigger,{}),`
`,t(a.h3,{id:`portal`,children:`Portal`}),`
`,t($.Portal,{}),`
`,t(a.h3,{id:`backdrop`,children:`Backdrop`}),`
`,t($.Backdrop,{}),`
`,t(a.h3,{id:`positioner`,children:`Positioner`}),`
`,t($.Positioner,{}),`
`,t(a.h3,{id:`popup`,children:`Popup`}),`
`,t($.Popup,{}),`
`,t(a.h3,{id:`viewport`,children:`Viewport`}),`
`,t($.Viewport,{}),`
`,t(a.h3,{id:`arrow`,children:`Arrow`}),`
`,t($.Arrow,{}),`
`,t(a.h2,{id:`create-handle`,children:`createHandle`}),`
`,t($.createHandle,{}),`
`,t(a.h3,{id:`handle`,children:`Handle`}),`
`,t($.Handle,{})]})}function ke(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Oe,e)})):Oe(e)}function Ae(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var je=e=>t(ke,Object.assign({frontmatter:Ne,headings:Pe,routePath:`/components/preview-card`,path:`components/preview-card/index`},e)),Me={info:{title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`},metadata:{title:`Preview Card — @subf/ui`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,meta:[{property:`og:title`,content:`Preview Card — @subf/ui`},{property:`og:description`,content:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`},{property:`og:url`,content:`https://ui.subf.dev/components/preview-card`},{name:`twitter:title`,content:`Preview Card — @subf/ui`},{name:`twitter:description`,content:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/preview-card`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/preview-card`},{rel:`alternate`,href:`/preview/docs-polish-header-vars-og/components/preview-card.md`}]}},Ne={title:`Preview Card`,description:`A popup that appears when a link is hovered or focused, showing a preview for sighted users with safe-polygon corridors, inline positioning, detached triggers, and viewport transitions.`,section:`Components`,package:`@subf/ui/preview-card`,baseUi:`https://base-ui.com/react/components/preview-card`},Pe=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Animating the Preview Card`,slug:`animating-the-preview-card`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}];export{je as default,Ne as frontmatter,Pe as headings,Me as route};