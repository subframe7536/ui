import{a as e,o as t,s as n,t as r}from"./mdx-components-duuR6MlT.js";import{$ as i,D as a,I as o,L as s,M as c,Mt as l,N as u,O as d,Q as f,U as p,X as m,Xt as h,a as ee,c as g,dt as _,g as v,h as y,j as b,k as x,lt as S,m as te,q as C,rt as w,ut as T,w as E,z as D}from"./base-BMJkEQde.js";import{t as ne}from"./createTypes-CjbxK549.js";import{t as O}from"./create-context-provider-BJhskM-r.js";import{t as k}from"./controllable-value-ugNxFSk1.js";import{t as A}from"./event-details-bAch4_7V.js";import{f as j,m as M,n as N,o as re,r as ie,u as ae}from"./dom-DifoZGze.js";import{t as oe}from"./hover-D_cYBMd8.js";import{i as se,n as P,r as ce}from"./overlay-stack-DQrA224u.js";import{t as F}from"./reasons-9a1L_1WR.js";import{i as le,s as I,t as L}from"./render-D7THVPnd.js";import{t as ue}from"./transition-status-CIjwDRJ7.js";import{t as R}from"./composite-B4jxuybj.js";import{n as de}from"./direction-context-Dhc9WQyG.js";import{t as z}from"./events-CiJ5DbGu.js";import{a as B}from"./focus-D9xa81RY.js";import{t as fe}from"./button-behavior-DyeY-BSl.js";import{t as pe}from"./timeout-manager-CKQgrVld.js";import{a as me,i as he,n as ge,o as _e,s as V,t as ve}from"./positioner-B3t4z2Y3.js";import{n as H}from"./element-ref-BZVtGTLA.js";import{t as U}from"./event-listener-DF01zb1S.js";import{n as ye}from"./dismissal-DVN-y8t7.js";var be=`--positioner-width`,xe=`--positioner-height`,Se=`data-base-ui-navigation-menu-trigger`,W=`--popup-width`,Ce=`--popup-height`;function G(e,t,n){e.style.setProperty(W,`${t}px`),e.style.setProperty(Ce,`${n}px`)}function we(e,t,n){e.style.setProperty(be,`${t}px`),e.style.setProperty(xe,`${n}px`)}function Te(e,t,n,r){G(e,n,r),we(t,n,r)}var[Ee,De]=O(`NavigationMenuRoot`);function K(e){return De(e)}var Oe=()=>K(!0),ke=new Set([F.triggerHover,F.outsidePress,F.focusOut]);function Ae(e){let t=Oe(),n=()=>t!=null,r=()=>e.delay??50,a=()=>e.closeDelay??50,o=()=>e.orientation??`horizontal`,[s,c]=k({value:()=>e.value,defaultValue:()=>e.defaultValue===void 0?null:e.defaultValue,onChange(t,n){e.onValueChange?.(t,n)}}),u=()=>s()!==void 0&&s()!==null,[d,p]=w(),[h,ee]=w(),[g,v]=w(),[y,b]=w(),[x,te]=w(),[C,E]=w(null),[D,ne]=w(null),[O,M]=w(),re=()=>{let e=D();return e!==null&&e.v===s()},ae=e=>{ne(e?{v:l(s)}:null)},P,ce=()=>P?P():`bottom`,le=e=>{P=e},I=new Set,[R,de]=w(0),z=(e,t)=>{let n={getValue:e,element:t};return I.add(n),de(e=>e+1),()=>{I.delete(n),de(e=>e+1)}},B=i(()=>{R();let e=s();if(e!=null){for(let t of I)if(t.getValue()===e)return t.element}}),fe=new Set,[pe,me]=w(0),he=(e,t)=>{let n={getValue:e,element:t};return fe.add(n),me(e=>e+1),()=>{fe.delete(n),me(e=>e+1)}},ge=i(()=>{pe();let e=s();if(e==null)return null;for(let t of fe)if(t.getValue()===e)return t.element;return null}),_e,V=null,ve;f(B,e=>{e&&(V=e)}),f(g,e=>{e&&(ve=e)});let H=null,U=null,ye=null,Se=null,W,Ce=e=>(W=e,()=>{W===e&&(W=void 0)}),G=i(e=>{let t=u();return e===void 0?0:t?e+1:e}),[we,De]=w(-1),[K,Ae]=w(-1),je=()=>!u()&&we()===G(),Me=()=>!u()&&K()===G(),Ne=ue({open:u,element:x}),q=()=>Me()&&!u()?!1:!u()&&je()?!0:Ne.mounted(),Pe=()=>!u()&&je()&&!Me()?`ending`:Ne.transitionStatus(),Fe={mounted:q,transitionStatus:Pe,dataAttrs:{get"data-open"(){return u()},get"data-closed"(){return!u()},get"data-starting-style"(){return Pe()===`starting`},get"data-ending-style"(){return Pe()===`ending`}},createElementRef:Ne.createElementRef},J=()=>{let t=l(d),n=l(g)??ve,r=t?.ownerDocument??n?.ownerDocument??document,i=ie(r);if(!(_e&&ke.has(_e))&&j(V)&&n!=null&&(i===(n.ownerDocument??r).body||i!=null&&N(n,i))){try{V.focus({preventScroll:!0})}catch{V.focus()}V=void 0}e.onOpenChangeComplete?.(!1),E(null),_e=void 0,ve=void 0},Ie=l(q);f(q,e=>{Ie&&!e&&J(),Ie=e}),f(()=>({isOpen:u(),popup:g(),positioner:h()}),({isOpen:e,popup:t,positioner:n})=>{if(e||!t||!n)return;let r=Number.parseFloat(n.style.getPropertyValue(be)),i=Number.parseFloat(n.style.getPropertyValue(xe));r>0&&i>0&&Te(t,n,r,i)});let Le={contentElement:()=>l(()=>g()??y()),triggerElement:()=>l(()=>B()??d())};f(u,e=>{if(e)return se(Le)});let Re=new Set,ze=e=>(Re.add(e),()=>{Re.delete(e)}),Be=e=>{if(!e)return!1;for(let t of Re)if(t.contains(e))return!0;return!1},Y=()=>{for(let e of Re)if(e.isOpen())return!0;return!1};if(t){let e=t.registerChildRoot({contains(e){let t=l(d),n=l(g),r=l(y);return!!(t&&N(t,e)||n&&N(n,e)||r&&N(r,e)||Be(e))},isOpen:()=>l(u)});_(e)}let X=oe(),Ve=()=>{X.restoreOutsidePointerEvents()},Z=(e,t,n,r=`bottom`,i)=>{X.blockOutsidePointerEvents({scopeElement:e,triggerElement:t,floatingElement:n,safeSide:r,originPointer:i})};f(u,e=>{e||X.clearAll()});let He=(e,r)=>{e??(_e=r.reason);let i=!1,a=Object.assign(r,{preventUnmountOnClose(){i=!0}}),o=l(s);e!==o&&(o!=null&&e!=null&&W?.(),!c(e,a)&&a.isCanceled)||(e==null?(o!=null&&De(i?l(G):-1),E(null)):M(r.reason),n()&&e==null&&r.reason===F.linkPress&&t&&t.setValue(null,r))},Ue=()=>{X.cancelOpen()},We=()=>{X.cancelClose(),t?.onChildHoverEnter()},Q=(e,n,r,i)=>{t?.onChildHoverEnter(),X.scheduleOpen(n,()=>{He(e,A(F.triggerHover,r,i))})},Ge=(e,n,r)=>{X.scheduleClose(e,()=>{Y()||(He(null,A(F.triggerHover,n,r)),t?.onChildHoverLeave(n))})},Ke=()=>{X.cancelClose(),t?.onChildHoverEnter()},qe=e=>{if(!l(u))return;let t=e.relatedTarget,n=l(d),r=l(g);t&&(n&&N(n,t)||r&&N(r,t)||Be(t))||Ge(l(a),e)},Je={unmount:()=>{l(u)||(De(-1),Ae(l(G)))},close:()=>He(null,A(F.imperativeAction))};f(()=>e.actionsRef,e=>{e?.(Je)});let Ye={open:u,value:s,setValue:He,mounted:q,transitionStatus:Pe,transition:Fe,rootElement:d,setRootElement:p,positionerElement:h,setPositionerElement:ee,popupElement:g,setPopupElement:v,viewportElement:y,setViewportElement:b,viewportTargetElement:x,setViewportTargetElement:te,activeTriggerElement:B,registerTrigger:z,prevTriggerElement:()=>V,setPrevTriggerElement:e=>{V=e},currentContentElement:ge,registerContent:he,activationDirection:()=>u()?C():null,setActivationDirection:E,nested:n,delay:r,closeDelay:a,orientation:o,viewportInert:re,setViewportInert:ae,side:ce,setSideGetter:le,openReason:O,setOpenReason:M,getBeforeInsideElement:()=>H,setBeforeInsideElement:e=>{H=e},getAfterInsideElement:()=>U,setAfterInsideElement:e=>{U=e},getBeforeOutsideElement:()=>ye,setBeforeOutsideElement:e=>{ye=e},getAfterOutsideElement:()=>Se,setAfterOutsideElement:e=>{Se=e},registerBeforeValueSwitch:Ce,layerEntry:Le,scheduleHoverOpen:Q,cancelHoverOpen:Ue,scheduleHoverClose:Ge,cancelHoverClose:We,blockOutsidePointerEvents:Z,restoreOutsidePointerEvents:Ve,registerChildRoot:ze,descendantContains:Be,hasOpenChild:Y,onChildHoverEnter:Ke,onChildHoverLeave:qe},Xe={get open(){return u()},get nested(){return n()}},Ze=T(e,`defaultValue`,`value`,`onValueChange`,`actionsRef`,`delay`,`closeDelay`,`orientation`,`onOpenChangeComplete`,`ref`);return m(Ee,{value:Ye,get children(){return m(L,S({get defaultTag(){return n()?`div`:`nav`},state:Xe},Ze,{ref:[e.ref,e=>p(e)]}))}})}var[je,Me]=O(`NavigationMenuComposite`),Ne=()=>Me(!0);function q(e){let t=K(),n=de(),r=R({orientation:t.orientation,direction:n,loop:()=>!1,manageFocus:()=>!0}),i=e=>{if(t.nested())return;e.defaultPrevented||r.handleKeyDown(e);let n=l(t.orientation);(n===`horizontal`&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)||n===`vertical`&&(e.key===`ArrowUp`||e.key===`ArrowDown`))&&e.stopPropagation()},o={get open(){return t.open()}},s=T(e,`ref`,`onKeyDown`),c=()=>m(L,S({defaultTag:`ul`,state:o},s,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?g(n,t):e.ref=t},get onKeyDown(){return z(e.onKeyDown,i)}}));return a(()=>a(()=>!t.nested())()?m(je,{value:r,get children(){return c()}}):c())}var[Pe,Fe]=O(`NavigationMenuItem`);function J(e){let t=I(void 0,`nav-item`),n=()=>e.value===void 0?t():e.value,r=T(e,`value`,`ref`);return m(Pe,{value:{value:n},get children(){return m(L,S({defaultTag:`li`},r,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?g(n,t):e.ref=t}}))}})}var Ie=`data-base-ui-focus-guard`;function Le(e,t){let n=B(e),r=n.length;if(r===0)return;let i=ie(e.ownerDocument),a=i?n.indexOf(i):-1;return n[a===-1?t===1?0:r-1:a+t]}function Re(e){return e?Le(e.ownerDocument.body,1)??e:null}function ze(e){return e?Le(e.ownerDocument.body,-1)??e:null}function Be(e,t,n){if(!e)return null;let r=B(e.ownerDocument.body).filter(e=>!n||!N(n,e)),i=r.indexOf(e);if(i!==-1)return r[(i+t+r.length)%r.length]??null;if(t===1)return r.find(t=>(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)!==0)??r[0]??null;for(let t=r.length-1;t>=0;--t){let n=r[t];if(n&&(e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING)!==0)return n}return r.at(-1)??null}function Y(e,t){let n=t??e.currentTarget,r=e.relatedTarget;return!n||!M(r)||!N(n,r)}function X(e){let t=B(e);for(let e of t)e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)}function Ve(e){let t=re(e).filter(e=>j(e)&&e.matches(`[data-tabindex]`));for(let e of t){let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute(`tabindex`,t):e.removeAttribute(`tabindex`)}}function Z(e){let t=K(),n=Fe(),r=de(),o=()=>!!e.keepMounted,s=()=>t.mounted()&&t.value()===n.value(),[c,l]=w(),[u,d]=w(!1),p=ue({open:s}),h=p.createElementRef(),g=()=>p.mounted()&&t.mounted(),_=()=>t.viewportTargetElement()??t.viewportElement(),v=i(e=>!!(e||o()&&_())),y=R({orientation:()=>`both`,direction:r,loop:()=>!1,manageFocus:()=>!0}),b={get open(){return s()},get transitionStatus(){return p.transitionStatus()},get activationDirection(){return t.activationDirection()}},x=e=>{let t=e.target;ae(t)&&t.hasAttribute(`data-base-ui-focus-guard`)||d(!0)},te=e=>{let t=e.currentTarget,n=e.relatedTarget;M(n)&&N(t,n)||d(!1)},E=e=>{e.defaultPrevented||y.handleKeyDown(e)},D=()=>{if(!s()&&g())return{position:`absolute`,top:`0`,left:`0`}},ne=T(e,`keepMounted`,`ref`,`onFocus`,`onBlur`,`onKeyDown`),O=n=>m(je,{value:y,get children(){return m(L,S({defaultTag:`div`,state:b,get hidden(){return n()?!0:void 0},get inert(){return!s()&&g()&&!u()?!0:void 0},get"data-open"(){return s()},get"data-closed"(){return!s()},get"data-starting-style"(){return p.transitionStatus()===`starting`},get"data-ending-style"(){return p.transitionStatus()===`ending`},get"data-activation-direction"(){return t.activationDirection()??void 0}},ne,{ref:[e.ref,h,e=>l(e)],get baseStyle(){return D()},get onFocus(){return z(e.onFocus,x)},get onBlur(){return z(e.onBlur,te)},get onKeyDown(){return z(e.onKeyDown,E)}}))}}),k=()=>o()&&!_()&&!v(),A=()=>!!_()&&(g()||o());return f(()=>k()||A()?c():void 0,e=>{if(e)return t.registerContent(n.value,e)}),[m(C,{get when(){return k()},get children(){return O(()=>!0)}}),a(()=>a(()=>!!A())()?m(ee,{get mount(){return _()},get children(){return O(()=>o()&&!g())}}):void 0)]}function He(){let e=K();return function(t){let n=l(e.positionerElement),r=l(e.popupElement),i=l(e.rootElement),a=t.currentTarget,o=M(t.relatedTarget)?t.relatedTarget:null;!n||!r||a&&N(r,a)||o&&N(r,o)||i&&o&&N(i,o)||e.descendantContains(o)||e.setValue(null,A(F.focusOut,t))}}var Ue=D(`<span>`);function We(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.left+r.width/2-(n.left+n.width/2),a=r.top+r.height/2-(n.top+n.height/2);return Math.abs(i)>=Math.abs(a)?i>=0?`right`:`left`:a>=0?`bottom`:`top`}function Q(e){let t=K(),n=Fe(),r=Ne(),i=de(),c=He(),p=()=>!!e.disabled,ee=()=>e.nativeButton??!0,g=()=>t.open()&&t.value()===n.value(),v=()=>(t.positionerElement()!==void 0||!t.open())&&!p(),C=()=>t.positionerElement()??t.viewportElement(),E=()=>(C()!==void 0||!t.open())&&!p(),[D,ne]=w(),O=``,k=!0,j=pe(),re={element:D,disabled:p};f(D,e=>{if(!e)return;let i=t.registerTrigger(n.value,e),a=r?.registerItem(re);return()=>{i(),a?.()}}),f(t.open,e=>{e||(j.clear(),O=``)}),_(()=>{j.clear(),l(g)&&t.restoreOutsidePointerEvents()});let ie=e=>l(t.nested)&&l(t.positionerElement)?null:e.closest(`ul`),oe=(e,n)=>l(t.positionerElement)?l(t.side):l(t.nested)?We(e,n):l(t.orientation)===`vertical`?l(i)===`rtl`?`left`:`right`:`bottom`,se,P=(e,n)=>{if(O===`touch`)return;let r=l(C);if(!r||l(t.nested)&&l(t.positionerElement))return;let i=ie(e)??e.ownerDocument.body;t.blockOutsidePointerEvents(i,e,r,oe(e,r),n??se)},ce=(e=500)=>{k=!0,j.start(e,()=>{k=!1})},I=e=>{let r=e.currentTarget,i=t.prevTriggerElement(),a=l(D),o=i?.getBoundingClientRect();if(l(t.mounted)&&o&&a){let e=a.getBoundingClientRect(),n=l(t.orientation);n===`horizontal`&&e.left!==o.left?t.setActivationDirection(e.left>o.left?`right`:`left`):n===`vertical`&&e.top!==o.top&&t.setActivationDirection(e.top>o.top?`down`:`up`)}let s=l(t.value),c=s!=null,u=l(n.value);if(e.type!==`click`&&c&&t.setOpenReason(F.triggerHover),O===`touch`&&e.type!==`click`)return;c&&e.type!==`keydown`&&t.setValue(u,A(e.type===`mouseenter`?F.triggerHover:F.triggerPress,e,r));let d=l(C);if(e.type===`mouseenter`&&O!==`touch`&&(!l(t.nested)||!l(t.positionerElement))&&d){let e=()=>{P(r,se)};c&&s!==u?queueMicrotask(e):e()}},ue=e=>{l(p)||I(e)},R=fe({disabled:p,nativeButton:ee,focusableWhenDisabled:()=>!0,tabIndex:()=>(e.tabindex===!1?void 0:e.tabindex)??0,type:()=>e.type}),B=e=>{O=e.pointerType},me=e=>{O=e.pointerType,t.restoreOutsidePointerEvents()},he=e=>{if(l(p)||!l(E)||O===`touch`)return;let r=e.currentTarget;se=e.clientX!==0||e.clientY!==0?[e.clientX,e.clientY]:void 0,t.cancelHoverClose();let i=l(t.open),a=l(n.value);if(i){l(t.value)!==a&&ce(),ue(e);return}let o=l(t.mounted)&&l(t.positionerElement)?0:l(t.delay);t.scheduleHoverOpen(a,o,e,r),o<=0?(ce(),P(r,se)):ce(o+500)};f(()=>({active:g(),reason:t.openReason(),el:D(),floating:C()}),({active:e,reason:t,el:n,floating:r})=>{e&&t===F.triggerHover&&n&&r&&P(n)});let ge=e=>{if(t.cancelHoverOpen(),!l(t.open)){t.restoreOutsidePointerEvents();return}if(!l(g)||!l(v))return;let n=e.relatedTarget,r=l(t.popupElement),i=l(t.positionerElement),a=l(t.viewportElement);M(n)&&(r&&N(r,n)||i&&N(i,n)||a&&N(a,n)||t.descendantContains(n)||ae(n)&&n.closest(`[data-base-ui-navigation-menu-trigger]`))||l(t.openReason)===F.triggerHover&&t.scheduleHoverClose(l(t.closeDelay),e,e.currentTarget)},_e=e=>{R.handleClick(e,e=>{let r=e.currentTarget,i=l(n.value);if(t.cancelHoverOpen(),t.cancelHoverClose(),l(g)){if(!l(v)||l(t.openReason)===F.triggerHover&&k)return;t.setValue(null,A(F.triggerPress,e,r)),O=``}else k=!1,j.clear(),l(t.open)||t.setValue(i,A(F.triggerPress,e,r)),ue(e)})},V=()=>{if(r&&!l(p)){let e=l(r.items).indexOf(re);e>-1&&r.setActiveIndex(e)}l(g)&&t.setViewportInert(!1)},ve=e=>{if(R.handleKeyDown(e),l(p)||l(t.nested))return;let r=l(t.orientation),a=l(i)===`rtl`?`ArrowLeft`:`ArrowRight`,o=r===`horizontal`&&e.key===`ArrowDown`,s=r===`vertical`&&e.key===a;(o||s)&&(k=!1,t.setValue(l(n.value),A(F.listNavigation,e,e.currentTarget)),ue(e),e.preventDefault(),e.stopPropagation())},H=e=>{R.handleKeyUp(e)},U={get open(){return g()},get disabled(){return p()}},ye=T(e,`disabled`,`nativeButton`,`type`,`tabindex`,`ref`,`onClick`,`onMouseEnter`,`onMouseLeave`,`onPointerEnter`,`onPointerDown`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return[m(L,S({defaultTag:`button`,state:U,get type(){return R.type()},get disabled(){return R.disabled()},get role(){return R.role()},get tabindex(){return R.tabIndex()},get"aria-disabled"(){return R.ariaDisabled()},get"aria-expanded"(){return g()?`true`:`false`},get"aria-controls"(){return a(()=>!!g())()?t.popupElement()?.id:void 0},get"data-popup-open"(){return g()},get"data-pressed"(){return g()},get"data-disabled"(){return R.dataDisabled()}},{[Se]:``},ye,{ref:[e.ref,e=>ne(e)],get onClick(){return z(e.onClick,_e)},get onMouseEnter(){return z(e.onMouseEnter,he)},get onMouseLeave(){return z(e.onMouseLeave,ge)},get onPointerEnter(){return z(e.onPointerEnter,B)},get onPointerDown(){return z(e.onPointerDown,me)},get onFocus(){return z(e.onFocus,V)},get onBlur(){return z(e.onBlur,c)},get onKeyDown(){return z(e.onKeyDown,ve)},get onKeyUp(){return z(e.onKeyUp,H)}})),a(()=>a(()=>!!g())()?[(()=>{var e=y(Ue);return o(e,[{tabindex:0,"aria-hidden":`true`},{[Ie]:``},{style:le,onFocus:e=>{let n=l(C);n&&Y(e,n)?t.getBeforeInsideElement()?.focus():ze(l(D))?.focus()}}],!1),x(()=>e=>{t.setBeforeOutsideElement(e)},e),b(),e})(),(()=>{var e=y(Ue);return te(()=>({e:t.viewportElement()?.id,t:d(le)}),({e:t,t:n},r)=>{t!==r?.e&&u(e,`aria-owns`,t),s(e,n,r?.t)}),e})(),(()=>{var e=y(Ue);return o(e,[{tabindex:0,"aria-hidden":`true`},{[Ie]:``},{style:le,onFocus:e=>{let n=l(C);if(n&&Y(e,n))t.setViewportInert(!1),h(),(t.getAfterInsideElement()??l(D))?.focus();else{let r=Re(l(D));l(t.nested)&&!l(t.positionerElement)&&n&&r&&N(n,r)&&(r=Be(t.getAfterInsideElement(),1)),r?.focus();let i=l(t.rootElement);l(t.nested)&&!l(t.positionerElement)||r&&i&&N(i,r)||t.setValue(null,A(F.focusOut,e))}}}],!1),x(()=>e=>{t.setAfterOutsideElement(e)},e),b(),e})()]:void 0)]}function Ge(e){let t=K();return m(ge,{owner:`NavigationMenu`,get mounted(){return t.mounted},portalProps:e})}var Ke={side:`flip`,align:`shift`,fallbackAxisSide:`start`},qe={side:`flip`,align:`shift`,fallbackAxisSide:`none`};function Je(e){let t=K();_e(`NavigationMenu`);let[n,r]=w(!1),i=()=>t.mounted()&&n(),a=he({mounted:t.mounted,floatingElement:t.positionerElement,contentElement:t.popupElement,anchor:()=>e.anchor,fallbackReferenceElement:t.activeTriggerElement,side:()=>e.side,defaultSide:`bottom`,align:()=>e.align,sideOffset:()=>e.sideOffset,alignOffset:()=>e.alignOffset,collisionPadding:()=>e.collisionPadding,arrowPadding:()=>e.arrowPadding,positionMethod:()=>e.positionMethod,collisionBoundary:()=>e.collisionBoundary,collisionAvoidance:()=>e.collisionAvoidance??(t.nested()?Ke:qe),disableAnchorTracking:()=>e.disableAnchorTracking,sticky:()=>e.sticky,useOffsetPosition:()=>!0,onPositionedChange(e){e?r(!0):l(t.mounted)||r(!1)}});t.setSideGetter(()=>l(a.side));let o=pe(),s=pe(),[c,u]=w(l(t.open)),d=l(t.open);_(()=>{o.clear(),s.clear(),t.setSideGetter(void 0)});let p=H(t.setPositionerElement);f(t.positionerElement,e=>{if(!e)return;let t=t=>{Y(t)&&(t.type===`focusin`?Ve:X)(e)},n=U(e,`focusin`,t,!0),r=U(e,`focusout`,t,!0);return()=>{n(),r()}}),f(()=>({isOpen:t.open(),node:t.positionerElement()}),({isOpen:e,node:t})=>{if(!e)return;d&&o.start(0,()=>{d=!1,s.isStarted()||u(!1)});let n=t?.ownerDocument.defaultView??window;return U(n,`resize`,()=>{u(!0),s.start(100,()=>{u(!1)})})});let h={get open(){return t.open()},get side(){return a.side()},get align(){return a.align()},get anchorHidden(){return a.anchorHidden()},get instant(){return c()}},ee=()=>({position:e.positionMethod??`absolute`,...!i()||t.transitionStatus()===`starting`?{transition:`none`}:void 0}),g=()=>{t.cancelHoverClose(),t.restoreOutsidePointerEvents()},v=e=>{if(!l(t.open))return;let n=e.relatedTarget,r=l(t.rootElement),i=l(t.positionerElement),a=l(t.popupElement);M(n)&&(i&&N(i,n)||a&&N(a,n)||r&&N(r,n)||t.descendantContains(n))||l(t.openReason)===F.triggerHover&&t.scheduleHoverClose(l(t.closeDelay),e)},y=T(e,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`disableAnchorTracking`,`ref`,`collisionAvoidance`,`onMouseEnter`,`onMouseLeave`);return m(me,{owner:`NavigationMenu`,get value(){return a.positionerContextValue},get children(){return m(L,S({defaultTag:`div`,state:h,role:`presentation`,get hidden(){return!t.mounted()||void 0},get inert(){return!t.open()||void 0},get"data-open"(){return t.open()},get"data-closed"(){return!t.open()},get"data-side"(){return a.side()},get"data-align"(){return a.align()},get"data-anchor-hidden"(){return a.anchorHidden()},get"data-instant"(){return c()}},y,{ref:[e.ref,p],get baseStyle(){return ee()},get onMouseEnter(){return z(e.onMouseEnter,g)},get onMouseLeave(){return z(e.onMouseLeave,v)}}))}})}var Ye=D(`<span>`),Xe=D(`<div>`);function Ze(e){let t=K(),n=!!V(`NavigationMenu`,!0),r=I(()=>e.id,`nav-viewport`),i=H(t.setViewportElement),s=H(t.setViewportTargetElement),u=()=>t.positionerElement()??t.viewportElement(),d=()=>n||t.open();_(()=>{t.setBeforeInsideElement(null),t.setAfterInsideElement(null)});let f=e=>[a(()=>a(()=>!!d())()?(()=>{var e=y(Ye);return o(e,[{tabindex:0,"aria-hidden":`true`},{[Ie]:``},{style:le,onFocus:e=>{let n=l(u);n&&Y(e,n)?Re(n)?.focus():t.getBeforeOutsideElement()?.focus()}}],!1),x(()=>e=>{t.setBeforeInsideElement(e)},e),b(),e})():void 0),e,a(()=>a(()=>!!d())()?(()=>{var e=y(Ye);return o(e,[{tabindex:0,"aria-hidden":`true`},{[Ie]:``},{style:le,onFocus:e=>{let n=l(u);n&&Y(e,n)?ze(n)?.focus():t.getAfterOutsideElement()?.focus()}}],!1),x(()=>e=>{t.setAfterInsideElement(e)},e),b(),e})():void 0)],p=e=>{let n=e.relatedTarget,r=e.currentTarget,i=l(t.activeTriggerElement);M(n)&&!N(r,n)&&n!==i&&t.setViewportInert(!0)},h=()=>{n||(t.cancelHoverClose(),t.restoreOutsidePointerEvents())},ee=e=>{if(n||!l(t.open))return;let r=e.relatedTarget,i=l(t.rootElement),a=l(t.viewportElement);M(r)&&(a&&N(a,r)||i&&N(i,r)||t.descendantContains(r))||l(t.openReason)===F.triggerHover&&t.scheduleHoverClose(l(t.closeDelay),e)},g=T(e,`id`,`ref`,`children`,`onBlur`,`onMouseEnter`,`onMouseLeave`),v=m(L,S({defaultTag:`div`,get id(){return r()},get inert(){return!n&&t.viewportInert()?!0:void 0}},g,{ref:[e.ref,i],get onBlur(){return z(e.onBlur,p)},get onMouseEnter(){return z(e.onMouseEnter,h)},get onMouseLeave(){return z(e.onMouseLeave,ee)},get children(){return n?e.children:f((()=>{var t=y(Xe);return x(()=>s,t),E(t,c(()=>e.children)),t})())}}));return m(C,{when:n,fallback:v,get children(){return f(v)}})}function Qe(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n=Number.parseFloat(t.width)||0,r=Number.parseFloat(t.height)||0,i=j(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r;return(Math.round(n)!==a||Math.round(r)!==o)&&(n=a,r=o),{width:n,height:r}}var $e={width:0,height:0};function et(e){e.style.setProperty(W,`auto`),e.style.setProperty(Ce,`auto`)}function tt(e,t){return e.style.removeProperty(W),e.style.removeProperty(Ce),t.style.removeProperty(be),t.style.removeProperty(xe),Qe(e)}function nt(){let e;return{request(t){e!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(e),typeof requestAnimationFrame==`function`?e=requestAnimationFrame(()=>{e=void 0,t()}):t()},cancel(){e!==void 0&&typeof cancelAnimationFrame==`function`&&(cancelAnimationFrame(e),e=void 0)}}}function rt(e,t,n){let r=()=>{n?.aborted||t()};if(typeof e.getAnimations!=`function`){r();return}let i=()=>{if(n?.aborted)return;let t=e.getAnimations().filter(e=>{let t=e.effect?.getComputedTiming();return!t||Number.isFinite(t.duration)});t.length===0?r():Promise.allSettled(t.map(e=>e.finished)).then(()=>{r()})};if(typeof requestAnimationFrame==`function`){let e=requestAnimationFrame(i);n?.addEventListener(`abort`,()=>{cancelAnimationFrame(e)},{once:!0})}else queueMicrotask(i)}function it(e){let t=K(),n=V(`NavigationMenu`),r=de(),i=I(()=>e.id,`nav-popup`),a=nt(),o=nt(),s=nt(),c=$e,u=null,d=null,p=()=>{d?.abort(),d=null},h=e=>{p();let t=new AbortController;d=t,rt(e,()=>{d===t&&(d=null),et(e)},t.signal)},ee=(e,n,r,i)=>{p();let{width:a,height:o}=tt(e,n),u=a||c.width,d=o||c.height,f=r,m=i;(m===0||f===0)&&(f=u,m=d),G(e,f,m),we(n,u,d),s.request(()=>{l(t.open)&&(G(e,u,d),h(e))})},g=(e,n,r,i)=>{s.cancel(),a.cancel(),p(),r!==0&&i!==0&&(Te(e,n,r,i),a.request(()=>{a.request(()=>{let{width:a,height:o}=tt(e,n),c=a||r,u=o||i;Te(e,n,r,i),s.request(()=>{l(t.open)&&(Te(e,n,c,u),h(e))})})}))},v=(e,t)=>{s.cancel(),p();let{width:n,height:r}=tt(e,t);n!==0&&r!==0&&(c={width:n,height:r},et(e),we(t,n,r))},y=t.registerBeforeValueSwitch(()=>{let e=l(t.popupElement),n=l(t.positionerElement);if(!e||!n)return;let{width:r,height:i}=Qe(e);u=r>0&&i>0?{width:r,height:i}:c});_(()=>{y(),a.cancel(),o.cancel(),s.cancel(),p()});let b=H(t.setPopupElement);f(t.open,e=>{e||(a.cancel(),s.cancel(),p(),u=null)}),f(t.mounted,e=>{e||(c=$e,u=null)});let x=t.transition.createElementRef();f(t.popupElement,e=>{if(!e)return;let t;return typeof ResizeObserver==`function`&&(t=new ResizeObserver(()=>{c={width:e.offsetWidth,height:e.offsetHeight}}),t.observe(e)),()=>{t?.disconnect()}}),f(()=>({isOpen:t.open(),popup:t.popupElement(),positioner:t.positionerElement()}),({isOpen:e,popup:t,positioner:n})=>{if(!e||!t||!n)return;let r=n.ownerDocument.defaultView??window,i=U(r,`resize`,()=>{o.request(()=>v(t,n))});return()=>{o.cancel(),i()}}),f(()=>({isOpen:t.open(),popup:t.popupElement(),positioner:t.positionerElement(),contentEl:t.currentContentElement(),status:t.transitionStatus()}),({isOpen:e,popup:t,positioner:n,contentEl:r,status:i})=>{if(!e||!t||!n||!r||typeof MutationObserver!=`function`)return;let a=new MutationObserver(()=>{if(i===`starting`||t.hasAttribute(`data-starting-style`)){v(t,n);return}let e=t.style.getPropertyValue(W),r=t.style.getPropertyValue(Ce);e!==``&&e!==`auto`&&r!==``&&r!==`auto`?g(t,n,t.offsetWidth||c.width,t.offsetHeight||c.height):ee(t,n,c.width,c.height)});return a.observe(r,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`hidden`]}),()=>{a.disconnect()}}),f(()=>({isOpen:t.open(),value:t.value(),popup:t.popupElement(),positioner:t.positionerElement(),status:t.transitionStatus(),contentEl:t.currentContentElement()}),({isOpen:e,popup:t,positioner:n})=>{if(!e||!t||!n)return;let r=u??Qe(t);u=null,ee(t,n,r.width,r.height)}),ye({open:t.open,enabled:()=>!!t.popupElement(),layerEntry:t.layerEntry,isOutsidePressEnabled:()=>ce(t.layerEntry),isInside:e=>{if(P(t.layerEntry,e))return!0;let n=l(t.activeTriggerElement);return!!(n&&N(n,e)||t.descendantContains(e)||ae(e)&&e.closest(`[data-base-ui-navigation-menu-trigger]`))},createDetails:(e,n)=>A(e,n,l(t.activeTriggerElement)),onDismiss(e,n,r){t.setValue(null,r)}});let te={get open(){return t.open()},get transitionStatus(){return t.transitionStatus()},get side(){return n.side()},get align(){return n.align()},get anchorHidden(){return n.anchorHidden()}},C=()=>{let e=n.side(),i=e===`left`||e===(r()===`rtl`?`inline-end`:`inline-start`),a=e===`top`||i?{position:`absolute`,[e===`top`?`bottom`:`top`]:`0`,[i?`right`:`left`]:`0`}:{},o=t.transitionStatus()===`starting`?{transition:`none`}:void 0;return{...a,...o}},w=T(e,`id`,`ref`);return m(L,S({defaultTag:`nav`,state:te,get id(){return i()},tabindex:-1},()=>t.transition.dataAttrs,{get"data-side"(){return n.side()},get"data-align"(){return n.align()},get"data-anchor-hidden"(){return n.anchorHidden()}},w,{ref:[e.ref,x,b],get baseStyle(){return C()}}))}function at(e){let t=K(),n=V(`NavigationMenu`);return m(ve,{owner:`NavigationMenu`,get open(){return t.open},get disableStartingTransition(){return t.transitionStatus()===`starting`},state:{get open(){return t.open()},get side(){return n.side()},get align(){return n.align()},get uncentered(){return n.arrowUncentered()}},arrowProps:e})}function ot(e){let t=K(),n=Ne(),[r,i]=w(),a=()=>!!e.active,o=()=>!!e.closeOnClick,s={element:r};f(r,e=>{if(e&&n)return n.registerItem(s)});let c={get active(){return a()}},u=e=>{l(o)&&t.setValue(null,A(F.linkPress,e,e.currentTarget))},d=()=>{if(!n)return;let e=l(n.items).indexOf(s);e>-1&&n.setActiveIndex(e)},p=He(),h=T(e,`active`,`closeOnClick`,`ref`,`onClick`,`onFocus`,`onBlur`);return m(L,S({defaultTag:`a`,state:c,get"aria-current"(){return a()?`page`:void 0},get"data-active"(){return a()}},h,{ref:[e.ref,e=>i(e)],get onClick(){return z(e.onClick,u)},get onFocus(){return z(e.onFocus,d)},get onBlur(){return z(e.onBlur,p)}}))}function st(e){let t=Fe(),n=K(),r=()=>n.open()&&n.value()===t.value(),i={get open(){return r()}},a=T(e,`ref`,`children`);return m(L,S({defaultTag:`span`,state:i,"aria-hidden":`true`,get"data-popup-open"(){return r()}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?g(n,t):e.ref=t},get children(){return e.children??`▼`}}))}var ct=D(`<ul class="m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1">`),lt=D(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),ut=D(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),dt=D(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),ft=D(`<li>`),pt=D(`<svg><path d="M12 6H4l4 4.5z">`);function mt(){return m(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[m(q,{class:`relative flex gap-px`,get children(){return[m(J,{get children(){return[m(Q,{class:_t,get children(){return[`Overview`,m(st,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m(gt,{})}})]}}),m(Z,{class:vt,get children(){var e=y(ct);return E(e,m(p,{each:bt,children:e=>(()=>{var t=y(ft);return E(t,m(ht,{get href(){return e.href},class:yt,get children(){return[(()=>{var t=y(ut);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(dt);return E(t,c(()=>e.description)),t})()]}})),t})()})),e}})]}}),m(J,{get children(){return[m(Q,{class:_t,get children(){return[`Handbook`,m(st,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m(gt,{})}})]}}),m(Z,{class:vt,get children(){var e=y(lt);return E(e,m(p,{each:xt,children:e=>(()=>{var t=y(ft);return E(t,m(ht,{get href(){return e.href},class:yt,get children(){return[(()=>{var t=y(ut);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(dt);return E(t,c(()=>e.description)),t})()]}})),t})()})),e}})]}}),m(J,{get children(){return m(ht,{class:_t,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),m(Ge,{get children(){return m(Je,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return m(it,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(at,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),m(Ze,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function ht(e){return m(ot,e)}function gt(e){var t=y(pt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),b(),t}var _t=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,vt=`h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,yt=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,bt=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`},{href:`#about`,title:`About`,description:`Learn more about Base\xA0UI and our mission.`}],xt=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],St=D(`<span class="m-0 mb-1 block text-sm leading-4 font-normal">Handbook`),Ct=D(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">How to use Base\xA0UI effectively.`),wt=D(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),Tt=D(`<ul class="m-0 grid list-none grid-cols-2 p-0 min-[640px]:grid-cols-[12rem_12rem]"><!$><!/><li>`),Et=D(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),Dt=D(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),Ot=D(`<li>`),kt=D(`<svg><path d="M12 6H4l4 4.5z">`),At=D(`<svg><path d="M6 12V4l4.5 4z">`);function jt(){return m(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[m(q,{class:`relative flex gap-px`,get children(){return m(J,{get children(){return[m(Q,{class:Ft,get children(){return[`Overview`,m(st,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m(Nt,{})}})]}}),m(Z,{class:It,get children(){var e=y(Tt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling;return E(e,m(p,{each:Rt,children:e=>(()=>{var t=y(Ot);return E(t,m(Mt,{get href(){return e.href},class:Lt,get children(){return[(()=>{var t=y(Et);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(Dt);return E(t,c(()=>e.description)),t})()]}})),t})()}),n,r),E(i,m(Ae,{orientation:`vertical`,get children(){return[m(q,{get children(){return m(J,{get children(){return[m(Q,{class:Lt,get children(){return[y(St),y(Ct),m(st,{class:`absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center justify-center transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m(Pt,{})}})]}}),m(Z,{class:It,get children(){var e=y(wt);return E(e,m(p,{each:zt,children:e=>(()=>{var t=y(Ot);return E(t,m(Mt,{get href(){return e.href},class:Lt,get children(){return[(()=>{var t=y(Et);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(Dt);return E(t,c(()=>e.description)),t})()]}})),t})()})),e}})]}})}}),m(Ge,{get children(){return m(Je,{sideOffset:8,alignOffset:-8,align:`end`,side:`right`,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return m(it,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return m(Ze,{class:`relative h-full w-full overflow-hidden`})}})}})}})]}})),e}})]}})}}),m(Ge,{get children(){return m(Je,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return m(it,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(at,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),m(Ze,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function Mt(e){return m(ot,e)}function Nt(e){var t=y(kt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),b(),t}function Pt(e){var t=y(At);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),b(),t}var Ft=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,It=`h-full w-[calc(100vw_-_40px)] p-2 min-[500px]:w-max min-[500px]:min-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,Lt=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,Rt=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`}],zt=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],Bt=D(`<div class="grid grid-cols-1 overflow-hidden overflow-clip min-[700px]:grid-cols-[13rem_minmax(0,1fr)]"><!$><!/><!$><!/>`),Vt=D(`<div class="flex flex-col gap-4 p-4 text-neutral-950 dark:text-white"><div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400"></p></div><ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),Ht=D(`<span class="text-sm leading-4 font-normal text-neutral-950 dark:text-white">`),Ut=D(`<span class="text-sm text-neutral-500 dark:text-neutral-400">`),Wt=D(`<div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400">`),Gt=D(`<ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),Kt=D(`<h5 class="m-0 text-sm leading-4 font-normal">`),qt=D(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),Jt=D(`<li>`),Yt=D(`<svg><path d="M12 6H4l4 4.5z">`);function Xt(e){let[t,n]=w(!0);return f(()=>e,e=>{if(typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(e);n(t.matches);let r=()=>n(t.matches);return t.addEventListener(`change`,r),()=>t.removeEventListener(`change`,r)}),t}function Zt(){let e=Xt(`(min-width: 700px)`);return m(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[m(q,{class:`relative flex gap-px`,get children(){return[m(J,{get children(){return[m(Q,{class:en,get children(){return[`Product`,m(st,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m($t,{})}})]}}),m(Z,{class:nn,get children(){return m(Ae,{class:`overflow-hidden overflow-clip text-neutral-950 dark:text-white`,get orientation(){return e()?`vertical`:`horizontal`},defaultValue:`developers`,get children(){var e=y(Bt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return E(e,m(q,{class:`m-0 flex list-none flex-row gap-1 overflow-x-auto p-2 min-[700px]:h-[var(--popup-height)] min-[700px]:flex-col min-[700px]:gap-px min-[700px]:overflow-x-visible min-[700px]:overflow-y-clip min-[700px]:border-r min-[700px]:border-r-neutral-950 min-[700px]:transition-[height] min-[700px]:duration-[var(--duration)] min-[700px]:ease-[var(--easing)] dark:min-[700px]:border-r-white`,get children(){return m(p,{each:cn,children:e=>m(J,{get value(){return e.value},get children(){return[m(Q,{class:an,get children(){return[(()=>{var t=y(Ht);return E(t,c(()=>e.label)),t})(),(()=>{var t=y(Ut);return E(t,c(()=>e.hint)),t})()]}}),m(Z,{class:on,get children(){return[(()=>{var t=y(Wt),n=t.firstChild,r=n.nextSibling;return E(n,c(()=>e.title)),E(r,c(()=>e.description)),t})(),(()=>{var t=y(Gt);return E(t,m(p,{get each(){return e.links},children:e=>(()=>{var t=y(Jt);return E(t,m(Qt,{class:sn,get href(){return e.href},get children(){return[(()=>{var t=y(Kt);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(qt);return E(t,c(()=>e.description)),t})()]}})),t})()})),t})()]}})]}})})}}),n,r),E(e,m(Ze,{class:`relative min-h-[16.5rem] overflow-hidden border-t border-neutral-950 min-[700px]:border-t-0 dark:border-white`}),a,o),e}})}})]}}),m(J,{get children(){return[m(Q,{class:en,get children(){return[`Learn`,m(st,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return m($t,{})}})]}}),m(Z,{class:rn,get children(){var e=y(Vt),t=e.firstChild,n=t.firstChild,r=n.nextSibling,i=t.nextSibling;return E(n,c(()=>ln.title)),E(r,c(()=>ln.description)),E(i,m(p,{each:un,children:e=>(()=>{var t=y(Jt);return E(t,m(Qt,{class:sn,get href(){return e.href},get children(){return[(()=>{var t=y(Kt);return E(t,c(()=>e.title)),t})(),(()=>{var t=y(qt);return E(t,c(()=>e.description)),t})()]}})),t})()})),e}})]}}),m(J,{get children(){return m(Qt,{class:en,href:`#releases`,children:`Releases`})}}),m(J,{get children(){return m(Qt,{class:en,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),m(Ge,{get children(){return m(Je,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return m(it,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[ending-style]:transition-[opacity,scale] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(at,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),m(Ze,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function Qt(e){return m(ot,e)}function $t(e){var t=y(Yt);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),b(),t}var en=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,tn=`h-full w-[calc(100vw_-_40px)] transition-[opacity,translate] duration-[calc(var(--duration)*0.5),var(--duration)] ease-[ease,cubic-bezier(0.4,0,0.2,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[calc(var(--duration)*0.5)] data-[ending-style]:ease-[ease] data-[starting-style]:data-[activation-direction=left]:translate-x-[-2rem] data-[starting-style]:data-[activation-direction=right]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=left]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=right]:translate-x-[-2rem]`,nn=`${tn} p-0 min-[700px]:[width:min(675px,calc(100vw-40px))]`,rn=`${tn} p-0 min-[700px]:[width:min(500px,calc(100vw-40px))]`,an=`m-0 flex w-full min-w-[10rem] flex-col items-start gap-1 border-0 bg-transparent p-2 text-left text-inherit hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,on=`flex h-full translate-x-0 flex-col gap-4 p-4 min-[700px]:blur-0 transition-[opacity,translate,filter] duration-[var(--duration)] ease-[var(--easing)] min-[700px]:duration-[calc(var(--duration)*1.35)] min-[700px]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:opacity-0 data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%] min-[700px]:data-[starting-style]:data-[activation-direction=up]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=down]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=up]:translate-y-[-72px] min-[700px]:data-[starting-style]:data-[activation-direction=down]:translate-y-[72px] min-[700px]:data-[starting-style]:blur-[2px] min-[700px]:data-[ending-style]:data-[activation-direction=up]:translate-y-[72px] min-[700px]:data-[ending-style]:data-[activation-direction=down]:translate-y-[-72px] min-[700px]:data-[ending-style]:blur-[2px]`,sn=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,cn=[{value:`developers`,label:`Developers`,hint:`Go from idea to UI faster.`,title:`Build product UI without giving up control`,description:`Start with accessible parts and shape them to your app instead of working around a preset design system.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Install Base UI and get your first interactive primitive on screen fast.`},{href:`#composition`,title:`Composition`,description:`Wrap and combine parts to match your product structure without hacks.`}]},{value:`systems`,label:`Design Systems`,hint:`Keep patterns aligned across teams.`,title:`Turn shared standards into working components`,description:`Connect tokens, states, and accessibility rules once, then give every product team the same solid starting point.`,links:[{href:`#styling`,title:`Styling`,description:`Map tokens and component states to your own CSS or utility setup.`},{href:`#accessibility`,title:`Accessibility`,description:`Review keyboard support and semantic defaults before anything ships.`},{href:`#tooltip`,title:`Tooltip`,description:`Set one clear pattern for lightweight help, hints, and field guidance.`},{href:`#popover`,title:`Popover`,description:`Handle richer anchored panels like menus, inspectors, and onboarding.`}]},{value:`managers`,label:`Engineering Leads`,hint:`Roll out shared UI without drag.`,title:`Give squads clear defaults and room to move`,description:`Use the docs to align on quality bars, upgrades, and extension points while still leaving teams space to customize.`,links:[{href:`#releases`,title:`Releases`,description:`Track version changes and migration notes before upgrades surprise teams.`},{href:`#typescript`,title:`TypeScript`,description:`See how the primitives type custom wrappers and shared abstractions.`},{href:`#forms`,title:`Forms`,description:`Standardize validation and field patterns teams reach for constantly.`}]},{value:`startups`,label:`Startups`,hint:`Ship polished basics while things change.`,title:`Get sturdy UI foundations in place early`,description:`Cover the hard interaction details now so your team can spend more time on the product ideas that actually differentiate you.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Get the package installed and your first component working in minutes.`},{href:`#menu`,title:`Menu`,description:`Add action menus with keyboard support and focus handling already done.`},{href:`#dialog`,title:`Dialog`,description:`Launch settings or upgrade flows without rebuilding focus management.`}]}],ln={title:`Where teams usually start`,description:`These are the docs people reach for first when they are turning a prototype into shared UI.`},un=[{href:`#accessibility`,title:`Accessibility handbook`,description:`Take a practical pass over focus order, semantics, and keyboard support.`},{href:`#composition`,title:`Composition handbook`,description:`Learn when to wrap parts, share behavior, and expose flexible APIs.`},{href:`#styling`,title:`Styling handbook`,description:`Apply tokens and state styles without fighting the underlying markup.`}],$=ne(`# Navigation Menu

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the navigation menu.
Renders a \`<nav>\` element at the root, or \`<div>\` element when nested.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| actionsRef | \`((actions: NavigationMenuRootActions) => void)\` | - | A ref to imperative actions. - \`unmount\`: Ends the closing phase of the navigation menu popup after an externally controlled closing animation finishes. Call \`preventUnmountOnClose()\` in \`onValueChange\` first, otherwise the navigation menu popup completes closing on its own. Whether it leaves the DOM is decided by \`keepMounted\` on the portal. - \`close\`: Closes the navigation menu imperatively when called. |
| onOpenChangeComplete | \`((open: boolean) => void)\` | - | Event handler called after any animations complete when the navigation menu is closed. |
| value | \`Value \\| null\` | \`null\` | The controlled value of the navigation menu item that should be currently open. When non-nullish, the menu will be open. When nullish, the menu will be closed. To render an uncontrolled navigation menu, use the \`defaultValue\` prop instead. |
| defaultValue | \`Value \\| null\` | \`null\` | The uncontrolled value of the item that should be initially selected. To render a controlled navigation menu, use the \`value\` prop instead. |
| onValueChange | \`((value: Value \\| null, eventDetails: NavigationMenuRootChangeEventDetails) => void)\` | - | Callback fired when the value changes. |
| delay | \`number\` | \`50\` | How long to wait before opening the navigation popup. Specified in milliseconds. |
| closeDelay | \`number\` | \`50\` | How long to wait before closing the navigation popup. Specified in milliseconds. |
| orientation | \`'horizontal' \\| 'vertical'\` | \`'horizontal'\` | The orientation of the navigation menu. |
| class | \`ClassValue \\| ((state: NavigationMenuRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### List

Contains a list of navigation menu items.
Renders a \`<ul>\` element.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuListState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Item

An individual navigation menu item.
Renders a \`<li>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`any\` | - | A unique value that identifies this navigation menu item. If no value is provided, a unique ID will be generated automatically. Use when controlling the navigation menu programmatically. |
| class | \`ClassValue \\| ((state: NavigationMenuItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Content

A container for the content of the navigation menu item that is moved into the popup
when the item is active.
Renders a \`<div>\` element.

**Content Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the content mounted in the DOM while the popup is closed. Ensures the content is present during server-side rendering for web crawlers. |
| class | \`ClassValue \\| ((state: NavigationMenuContentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuContentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuContentState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Content Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the content begins animating in. |
| data-ending-style | - | Present when the content is animating out. |
| data-activation-direction | 'left' \\| 'right' \\| 'up' \\| 'down' | Which direction another trigger was activated from. |

### Trigger

Opens the navigation menu popup when hovered or clicked, revealing the
associated content.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: NavigationMenuTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuTriggerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding navigation menu is open. |
| data-pressed | - | Present when the trigger is pressed. |
| data-disabled | - | Present when the trigger is disabled. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.
Renders a \`<div>\` element.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| container | \`Element \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| class | \`ClassValue \\| ((state: NavigationMenuPortalState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuPortalState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPortalState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Positioner

**Positioner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| anchor | \`ReferenceElement \\| (() => ReferenceElement) \\| null\` | - | An element to position the popup against. By default, the popup will be positioned against the active trigger. |
| positionMethod | \`'absolute' \\| 'fixed'\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| side | \`Side\` | \`'bottom'\` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. |
| sideOffset | \`number\` | \`0\` | Distance between the anchor and the popup in pixels. |
| align | \`Align\` | \`'center'\` | How to align the popup relative to the specified side. |
| alignOffset | \`number\` | \`0\` | Additional offset along the alignment axis in pixels. |
| collisionBoundary | \`NavigationMenuCollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the popup is confined to. |
| collisionPadding | \`number \\| { top?: number; right?: number; bottom?: number; left?: number }\` | \`5\` | Additional space to maintain from the edge of the collision boundary. |
| arrowPadding | \`number\` | \`5\` | Minimum distance to maintain between the arrow and the edges of the popup. |
| sticky | \`boolean\` | \`false\` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the popup tracking any layout shift of its positioning anchor. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| class | \`ClassValue \\| ((state: NavigationMenuPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPositionerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to the specified side. |
| data-instant | - | Present if animations should be instant. |

**Positioner CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --available-width | number | The available width between the trigger and the edge of the viewport. |
| --available-height | number | The available height between the trigger and the edge of the viewport. |
| --anchor-width | number | The anchor's width. |
| --anchor-height | number | The anchor's height. |
| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |
| --positioner-width | number | The fixed width of the positioner element. |
| --positioner-height | number | The fixed height of the positioner element. |

### Viewport

The clipping viewport of the navigation menu's current content.
Renders a \`<div>\` element.

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuViewportState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Backdrop

A backdrop for the navigation menu popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuBackdropState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |

### Popup

A container for the navigation menu contents.
Renders a \`<nav>\` element.

**Popup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPopupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to the specified side. |

**Popup CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --popup-width | number | The fixed width of the popup element. |
| --popup-height | number | The fixed height of the popup element. |

### Arrow

Displays an element pointing toward the navigation menu's current anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuArrowState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the popup arrow is uncentered. |

### Link

A link in the navigation menu that can be used to navigate to a different page or section.
Renders an \`<a>\` element.

**Link Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| active | \`boolean\` | \`false\` | Whether the link is the currently active page. |
| closeOnClick | \`boolean\` | \`false\` | Whether to close the navigation menu when the link is clicked. |
| class | \`ClassValue \\| ((state: NavigationMenuLinkState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuLinkState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuLinkState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Link Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-active | - | Present when the link is the currently active page. |

### Icon

An icon that indicates that the trigger button opens a menu.

**Icon Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuIconState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuIconState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuIconState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Icon Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the navigation menu is open and the item is active. |
`,[`Root`,`List`,`Item`,`Content`,`Trigger`,`Portal`,`Positioner`,`Viewport`,`Backdrop`,`Popup`,`Arrow`,`Link`,`Icon`]);function dn(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||pn(`Demo`,!0),o||pn(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(mt,{}),title:`BasicNavigationMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { NavigationMenu } from '@subf/ui/navigation-menu'
import { For } from 'solid-js'

export function BasicNavigationMenuDemo(): JSX.Element {
  return (
    <NavigationMenu.Root class="min-w-max text-neutral-950 dark:text-white">
      <NavigationMenu.List class="relative flex gap-px">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger class={triggerClassName}>
            Overview
            <NavigationMenu.Icon class="transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content class={contentClassName}>
            <ul class="m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1">
              <For each={overviewLinks}>
                {(item) => (
                  <li>
                    <Link href={item.href} class={linkCardClassName}>
                      <h3 class="m-0 mb-1 text-sm leading-4 font-normal">{item.title}</h3>
                      <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                )}
              </For>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Trigger class={triggerClassName}>
            Handbook
            <NavigationMenu.Icon class="transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content class={contentClassName}>
            <ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">
              <For each={handbookLinks}>
                {(item) => (
                  <li>
                    <Link href={item.href} class={linkCardClassName}>
                      <h3 class="m-0 mb-1 text-sm leading-4 font-normal">{item.title}</h3>
                      <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                )}
              </For>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <Link class={triggerClassName} href="https://github.com/mui/base-ui">
            GitHub
          </Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={10}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          collisionAvoidance={{ side: 'none' }}
          class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"
          style={{
            '--duration': '0.35s',
            '--easing': 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <NavigationMenu.Popup class="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <NavigationMenu.Arrow class="relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950" />
            <NavigationMenu.Viewport class="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

function Link(props: NavigationMenu.Link.Props) {
  return <NavigationMenu.Link {...props} />
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

const triggerClassName =
  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'

const contentClassName =
  'h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] ' +
  'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] ' +
  'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 ' +
  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] ' +
  'data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] ' +
  'data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] ' +
  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]'

const linkCardClassName =
  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800'

const overviewLinks = [
  {
    href: '#quick-start',
    title: 'Quick Start',
    description: 'Install and assemble your first component.',
  },
  {
    href: '#accessibility',
    title: 'Accessibility',
    description: 'Learn how we build accessible components.',
  },
  {
    href: '#releases',
    title: 'Releases',
    description: 'See what’s new in the latest Base\\u00A0UI versions.',
  },
  {
    href: '#about',
    title: 'About',
    description: 'Learn more about Base\\u00A0UI and our mission.',
  },
] as const

const handbookLinks = [
  {
    href: '#styling',
    title: 'Styling',
    description:
      'Base\\u00A0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.',
  },
  {
    href: '#animation',
    title: 'Animation',
    description:
      'Base\\u00A0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.',
  },
  {
    href: '#composition',
    title: 'Composition',
    description:
      'Base\\u00A0UI components can be replaced and composed with your own existing components.',
  },
] as const`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicNavigationMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-max text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex gap-px"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Overview</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">overviewLinks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mb-1 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">item.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Handbook</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex max-w-[400px] list-none flex-col justify-center p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handbookLinks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mb-1 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">item.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://github.com/mui/base-ui"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            GitHub</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">          sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collisionPadding</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ top: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, bottom: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, left: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">, right: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collisionAvoidance</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ side: </span><span class="__shiki_141hbl">'none'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">          style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_141hbl">            '--duration'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'0.35s'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">            '--easing'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'cubic-bezier(0.22, 1, 0.36, 1)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-full w-full overflow-hidden"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> Link</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> NavigationMenu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Link</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Link</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> contentClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> linkCardClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> overviewLinks</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#quick-start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Quick Start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Install and assemble your first component.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Learn how we build accessible components.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'See what’s new in the latest Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI versions.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#about'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'About'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Learn more about Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI and our mission.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> handbookLinks</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#animation'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Animation'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be replaced and composed with your own existing components.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Link</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { NavigationMenu } from '@subf/ui/navigation-menu'

export default () => (
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item>
        <NavigationMenu.Trigger>
          <NavigationMenu.Icon />
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link />
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    </NavigationMenu.List>

    <NavigationMenu.Portal>
      <NavigationMenu.Backdrop />
      <NavigationMenu.Positioner>
        <NavigationMenu.Popup>
          <NavigationMenu.Arrow />
          <NavigationMenu.Viewport />
        </NavigationMenu.Popup>
      </NavigationMenu.Positioner>
    </NavigationMenu.Portal>
  </NavigationMenu.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`nested-submenus`,children:`Nested submenus`}),`
`,n(a.p,{children:[`Nest a `,t(a.code,{children:`<NavigationMenu.Root>`}),` inside `,t(a.code,{children:`<NavigationMenu.Content>`}),` to build multi-level navigation flyouts.`]}),`
`,t(s,{preview:t(jt,{}),title:`NavigationMenuNested.tsx`,code:`import type { JSX } from '@solidjs/web'
import { NavigationMenu } from '@subf/ui/navigation-menu'
import { For } from 'solid-js'

export function NavigationMenuNestedDemo() {
  return (
    <NavigationMenu.Root class="min-w-max text-neutral-950 dark:text-white">
      <NavigationMenu.List class="relative flex gap-px">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger class={triggerClassName}>
            Overview
            <NavigationMenu.Icon class="transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content class={contentClassName}>
            <ul class="m-0 grid list-none grid-cols-2 p-0 min-[640px]:grid-cols-[12rem_12rem]">
              <For each={overviewLinks}>
                {(item) => (
                  <li>
                    <Link href={item.href} class={linkCardClassName}>
                      <h3 class="m-0 mb-1 text-sm leading-4 font-normal">{item.title}</h3>
                      <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </Link>
                  </li>
                )}
              </For>
              <li>
                <NavigationMenu.Root orientation="vertical">
                  <NavigationMenu.List>
                    <NavigationMenu.Item>
                      <NavigationMenu.Trigger class={linkCardClassName}>
                        <span class="m-0 mb-1 block text-sm leading-4 font-normal">Handbook</span>
                        <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                          How to use Base{'\\u00A0'}UI effectively.
                        </p>
                        <NavigationMenu.Icon class="absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center justify-center transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
                          <CaretRightIcon />
                        </NavigationMenu.Icon>
                      </NavigationMenu.Trigger>
                      <NavigationMenu.Content class={contentClassName}>
                        <ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">
                          <For each={handbookLinks}>
                            {(item) => (
                              <li>
                                <Link href={item.href} class={linkCardClassName}>
                                  <h3 class="m-0 mb-1 text-sm leading-4 font-normal">
                                    {item.title}
                                  </h3>
                                  <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                                    {item.description}
                                  </p>
                                </Link>
                              </li>
                            )}
                          </For>
                        </ul>
                      </NavigationMenu.Content>
                    </NavigationMenu.Item>
                  </NavigationMenu.List>

                  <NavigationMenu.Portal>
                    <NavigationMenu.Positioner
                      sideOffset={8}
                      alignOffset={-8}
                      align="end"
                      side="right"
                      class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"
                      style={{
                        '--duration': '0.35s',
                        '--easing': 'cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <NavigationMenu.Popup class="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
                        <NavigationMenu.Viewport class="relative h-full w-full overflow-hidden" />
                      </NavigationMenu.Popup>
                    </NavigationMenu.Positioner>
                  </NavigationMenu.Portal>
                </NavigationMenu.Root>
              </li>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={10}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"
          style={{
            '--duration': '0.35s',
            '--easing': 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <NavigationMenu.Popup class="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <NavigationMenu.Arrow class="relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950" />
            <NavigationMenu.Viewport class="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

function Link(props: NavigationMenu.Link.Props) {
  return <NavigationMenu.Link {...props} />
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function CaretRightIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M6 12V4l4.5 4z" />
    </svg>
  )
}

const triggerClassName =
  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'

const contentTransitionClassName =
  'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] ' +
  'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 ' +
  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] ' +
  'data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] ' +
  'data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] ' +
  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]'

const contentClassName = \`h-full w-[calc(100vw_-_40px)] p-2 min-[500px]:w-max min-[500px]:min-w-[400px] \${contentTransitionClassName}\`

const linkCardClassName =
  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'

const overviewLinks = [
  {
    href: '#quick-start',
    title: 'Quick Start',
    description: 'Install and assemble your first component.',
  },
  {
    href: '#accessibility',
    title: 'Accessibility',
    description: 'Learn how we build accessible components.',
  },
  {
    href: '#releases',
    title: 'Releases',
    description: 'See what’s new in the latest Base\\u00A0UI versions.',
  },
] as const

const handbookLinks = [
  {
    href: '#styling',
    title: 'Styling',
    description:
      'Base\\u00A0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.',
  },
  {
    href: '#animation',
    title: 'Animation',
    description:
      'Base\\u00A0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.',
  },
  {
    href: '#composition',
    title: 'Composition',
    description:
      'Base\\u00A0UI components can be replaced and composed with your own existing components.',
  },
] as const`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NavigationMenuNestedDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-max text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex gap-px"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Overview</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 grid list-none grid-cols-2 p-0 min-[640px]:grid-cols-[12rem_12rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">overviewLinks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mb-1 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">item.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_29s5v0"> orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mb-1 block text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">>Handbook&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          How to use Base</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">UI effectively.</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center justify-center transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">CaretRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex max-w-[400px] list-none flex-col justify-center p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handbookLinks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mb-1 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                                    {</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;/</span><span class="__shiki_2c0kud">h3</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                                    {</span><span class="__shiki_1zt9fc">item.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">                      sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      alignOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"end"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      side</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_141hbl">                        '--duration'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'0.35s'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">                        '--easing'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'cubic-bezier(0.22, 1, 0.36, 1)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-full w-full overflow-hidden"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">          sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collisionPadding</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ top: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, bottom: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, left: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">, right: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">          style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_141hbl">            '--duration'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'0.35s'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">            '--easing'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'cubic-bezier(0.22, 1, 0.36, 1)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-full w-full overflow-hidden"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> Link</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> NavigationMenu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Link</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Link</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretRightIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 12V4l4.5 4z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> contentTransitionClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> contentClassName</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`h-full w-[calc(100vw_-_40px)] p-2 min-[500px]:w-max min-[500px]:min-w-[400px] \${</span><span class="__shiki_1zt9fc">contentTransitionClassName</span><span class="__shiki_141hbl">}\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> linkCardClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> overviewLinks</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#quick-start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Quick Start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Install and assemble your first component.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Learn how we build accessible components.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'See what’s new in the latest Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI versions.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> handbookLinks</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#animation'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Animation'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Base</span><span class="__shiki_fgdawr">\\u00A0</span><span class="__shiki_141hbl">UI components can be replaced and composed with your own existing components.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`nested-inline-submenus`,children:`Nested inline submenus`}),`
`,n(a.p,{children:[`For second-level navigation that stays inside the same popup panel, omit the nested `,t(a.code,{children:`<NavigationMenu.Portal>`}),` and render only `,t(a.code,{children:`List`}),` + `,t(a.code,{children:`Viewport`}),` with a `,t(a.code,{children:`defaultValue`}),`.`]}),`
`,t(s,{preview:t(Zt,{}),title:`NavigationMenuNestedInline.tsx`,code:`import type { JSX } from '@solidjs/web'
import { NavigationMenu } from '@subf/ui/navigation-menu'
import { For, createEffect, createSignal } from 'solid-js'

function useMediaQuery(query: string) {
  const [matches, setMatches] = createSignal(true)

  createEffect(
    () => query,
    (q) => {
      if (typeof window === 'undefined' || !window.matchMedia) {
        return
      }
      const mql = window.matchMedia(q)
      setMatches(mql.matches)
      const onChange = () => setMatches(mql.matches)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
  )

  return matches
}

export function NavigationMenuNestedInlineDemo() {
  const isDesktop = useMediaQuery('(min-width: 700px)')

  return (
    <NavigationMenu.Root class="min-w-max text-neutral-950 dark:text-white">
      <NavigationMenu.List class="relative flex gap-px">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger class={triggerClassName}>
            Product
            <NavigationMenu.Icon class="transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content class={productContentClassName}>
            <NavigationMenu.Root
              class="overflow-hidden overflow-clip text-neutral-950 dark:text-white"
              orientation={isDesktop() ? 'vertical' : 'horizontal'}
              defaultValue="developers"
            >
              <div class="grid grid-cols-1 overflow-hidden overflow-clip min-[700px]:grid-cols-[13rem_minmax(0,1fr)]">
                <NavigationMenu.List class="m-0 flex list-none flex-row gap-1 overflow-x-auto p-2 min-[700px]:h-[var(--popup-height)] min-[700px]:flex-col min-[700px]:gap-px min-[700px]:overflow-x-visible min-[700px]:overflow-y-clip min-[700px]:border-r min-[700px]:border-r-neutral-950 min-[700px]:transition-[height] min-[700px]:duration-[var(--duration)] min-[700px]:ease-[var(--easing)] dark:min-[700px]:border-r-white">
                  <For each={audienceMenus}>
                    {(menu) => (
                      <NavigationMenu.Item value={menu.value}>
                        <NavigationMenu.Trigger class={submenuTriggerClassName}>
                          <span class="text-sm leading-4 font-normal text-neutral-950 dark:text-white">
                            {menu.label}
                          </span>
                          <span class="text-sm text-neutral-500 dark:text-neutral-400">
                            {menu.hint}
                          </span>
                        </NavigationMenu.Trigger>
                        <NavigationMenu.Content class={submenuContentClassName}>
                          <div>
                            <h4 class="m-0 text-base leading-5 font-normal">{menu.title}</h4>
                            <p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                              {menu.description}
                            </p>
                          </div>
                          <ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">
                            <For each={menu.links}>
                              {(link) => (
                                <li>
                                  <Link class={linkCardClassName} href={link.href}>
                                    <h5 class="m-0 text-sm leading-4 font-normal">{link.title}</h5>
                                    <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                                      {link.description}
                                    </p>
                                  </Link>
                                </li>
                              )}
                            </For>
                          </ul>
                        </NavigationMenu.Content>
                      </NavigationMenu.Item>
                    )}
                  </For>
                </NavigationMenu.List>
                <NavigationMenu.Viewport class="relative min-h-[16.5rem] overflow-hidden border-t border-neutral-950 min-[700px]:border-t-0 dark:border-white" />
              </div>
            </NavigationMenu.Root>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Trigger class={triggerClassName}>
            Learn
            <NavigationMenu.Icon class="transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180">
              <CaretDownIcon />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>

          <NavigationMenu.Content class={guidesContentClassName}>
            <div class="flex flex-col gap-4 p-4 text-neutral-950 dark:text-white">
              <div>
                <h4 class="m-0 text-base leading-5 font-normal">{guidesPanel.title}</h4>
                <p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {guidesPanel.description}
                </p>
              </div>
              <ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">
                <For each={guideLinks}>
                  {(link) => (
                    <li>
                      <Link class={linkCardClassName} href={link.href}>
                        <h5 class="m-0 text-sm leading-4 font-normal">{link.title}</h5>
                        <p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">
                          {link.description}
                        </p>
                      </Link>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <Link class={triggerClassName} href="#releases">
            Releases
          </Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <Link class={triggerClassName} href="https://github.com/mui/base-ui">
            GitHub
          </Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={10}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          collisionAvoidance={{ side: 'none' }}
          class="h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"
          style={{
            '--duration': '0.35s',
            '--easing': 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <NavigationMenu.Popup class="relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[ending-style]:transition-[opacity,scale] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <NavigationMenu.Arrow class="relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950" />
            <NavigationMenu.Viewport class="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

function Link(props: NavigationMenu.Link.Props) {
  return <NavigationMenu.Link {...props} />
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

const triggerClassName =
  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'

const sharedContentClassName =
  'h-full w-[calc(100vw_-_40px)] ' +
  'transition-[opacity,translate] duration-[calc(var(--duration)*0.5),var(--duration)] ease-[ease,cubic-bezier(0.4,0,0.2,1)] ' +
  'data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[ending-style]:opacity-0 ' +
  'data-[ending-style]:duration-[calc(var(--duration)*0.5)] data-[ending-style]:ease-[ease] ' +
  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-2rem] ' +
  'data-[starting-style]:data-[activation-direction=right]:translate-x-[2rem] ' +
  'data-[ending-style]:data-[activation-direction=left]:translate-x-[2rem] ' +
  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-2rem]'

const productContentClassName = \`\${sharedContentClassName} p-0 min-[700px]:[width:min(675px,calc(100vw-40px))]\`

const guidesContentClassName = \`\${sharedContentClassName} p-0 min-[700px]:[width:min(500px,calc(100vw-40px))]\`

const submenuTriggerClassName =
  'm-0 flex w-full min-w-[10rem] flex-col items-start gap-1 border-0 bg-transparent p-2 text-left text-inherit hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'

const submenuContentClassName =
  'flex h-full translate-x-0 flex-col gap-4 p-4 min-[700px]:blur-0 transition-[opacity,translate,filter] duration-[var(--duration)] ease-[var(--easing)] min-[700px]:duration-[calc(var(--duration)*1.35)] min-[700px]:ease-[cubic-bezier(0.16,1,0.3,1)] ' +
  'data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] ' +
  'data-[ending-style]:opacity-0 data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%] ' +
  'min-[700px]:data-[starting-style]:data-[activation-direction=up]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=down]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=up]:translate-y-[-72px] min-[700px]:data-[starting-style]:data-[activation-direction=down]:translate-y-[72px] min-[700px]:data-[starting-style]:blur-[2px] ' +
  'min-[700px]:data-[ending-style]:data-[activation-direction=up]:translate-y-[72px] min-[700px]:data-[ending-style]:data-[activation-direction=down]:translate-y-[-72px] min-[700px]:data-[ending-style]:blur-[2px]'

const linkCardClassName =
  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800'

const audienceMenus = [
  {
    value: 'developers',
    label: 'Developers',
    hint: 'Go from idea to UI faster.',
    title: 'Build product UI without giving up control',
    description:
      'Start with accessible parts and shape them to your app instead of working around a preset design system.',
    links: [
      {
        href: '#quick-start',
        title: 'Quick start',
        description: 'Install Base UI and get your first interactive primitive on screen fast.',
      },
      {
        href: '#composition',
        title: 'Composition',
        description: 'Wrap and combine parts to match your product structure without hacks.',
      },
    ],
  },
  {
    value: 'systems',
    label: 'Design Systems',
    hint: 'Keep patterns aligned across teams.',
    title: 'Turn shared standards into working components',
    description:
      'Connect tokens, states, and accessibility rules once, then give every product team the same solid starting point.',
    links: [
      {
        href: '#styling',
        title: 'Styling',
        description: 'Map tokens and component states to your own CSS or utility setup.',
      },
      {
        href: '#accessibility',
        title: 'Accessibility',
        description: 'Review keyboard support and semantic defaults before anything ships.',
      },
      {
        href: '#tooltip',
        title: 'Tooltip',
        description: 'Set one clear pattern for lightweight help, hints, and field guidance.',
      },
      {
        href: '#popover',
        title: 'Popover',
        description: 'Handle richer anchored panels like menus, inspectors, and onboarding.',
      },
    ],
  },
  {
    value: 'managers',
    label: 'Engineering Leads',
    hint: 'Roll out shared UI without drag.',
    title: 'Give squads clear defaults and room to move',
    description:
      'Use the docs to align on quality bars, upgrades, and extension points while still leaving teams space to customize.',
    links: [
      {
        href: '#releases',
        title: 'Releases',
        description: 'Track version changes and migration notes before upgrades surprise teams.',
      },
      {
        href: '#typescript',
        title: 'TypeScript',
        description: 'See how the primitives type custom wrappers and shared abstractions.',
      },
      {
        href: '#forms',
        title: 'Forms',
        description: 'Standardize validation and field patterns teams reach for constantly.',
      },
    ],
  },
  {
    value: 'startups',
    label: 'Startups',
    hint: 'Ship polished basics while things change.',
    title: 'Get sturdy UI foundations in place early',
    description:
      'Cover the hard interaction details now so your team can spend more time on the product ideas that actually differentiate you.',
    links: [
      {
        href: '#quick-start',
        title: 'Quick start',
        description: 'Get the package installed and your first component working in minutes.',
      },
      {
        href: '#menu',
        title: 'Menu',
        description: 'Add action menus with keyboard support and focus handling already done.',
      },
      {
        href: '#dialog',
        title: 'Dialog',
        description: 'Launch settings or upgrade flows without rebuilding focus management.',
      },
    ],
  },
] as const

const guidesPanel = {
  title: 'Where teams usually start',
  description:
    'These are the docs people reach for first when they are turning a prototype into shared UI.',
} as const

const guideLinks = [
  {
    href: '#accessibility',
    title: 'Accessibility handbook',
    description: 'Take a practical pass over focus order, semantics, and keyboard support.',
  },
  {
    href: '#composition',
    title: 'Composition handbook',
    description: 'Learn when to wrap parts, share behavior, and expose flexible APIs.',
  },
  {
    href: '#styling',
    title: 'Styling handbook',
    description: 'Apply tokens and state styles without fighting the underlying markup.',
  },
] as const`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createEffect, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> useMediaQuery</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">query</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">matches</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setMatches</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  createEffect</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1zt9fc">    () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> query,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    (</span><span class="__shiki_2c9pt5">q</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1zt9fc"> window </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'undefined'</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">window.matchMedia) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        return</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1k5ro0">      const</span><span class="__shiki_1xjoh3"> mql</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> window.</span><span class="__shiki_27bdsv">matchMedia</span><span class="__shiki_1zt9fc">(q)</span></span>
<span class="line"><span class="__shiki_27bdsv">      setMatches</span><span class="__shiki_1zt9fc">(mql.matches)</span></span>
<span class="line"><span class="__shiki_1k5ro0">      const</span><span class="__shiki_27bdsv"> onChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setMatches</span><span class="__shiki_1zt9fc">(mql.matches)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      mql.</span><span class="__shiki_27bdsv">addEventListener</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'change'</span><span class="__shiki_1zt9fc">, onChange)</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> mql.</span><span class="__shiki_27bdsv">removeEventListener</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'change'</span><span class="__shiki_1zt9fc">, onChange)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> matches</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NavigationMenuNestedInlineDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> isDesktop</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> useMediaQuery</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'(min-width: 700px)'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-max text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex gap-px"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Product</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">productContentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"overflow-hidden overflow-clip text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">isDesktop</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'vertical'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'horizontal'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"developers"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid grid-cols-1 overflow-hidden overflow-clip min-[700px]:grid-cols-[13rem_minmax(0,1fr)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex list-none flex-row gap-1 overflow-x-auto p-2 min-[700px]:h-[var(--popup-height)] min-[700px]:flex-col min-[700px]:gap-px min-[700px]:overflow-x-visible min-[700px]:overflow-y-clip min-[700px]:border-r min-[700px]:border-r-neutral-950 min-[700px]:transition-[height] min-[700px]:duration-[var(--duration)] min-[700px]:ease-[var(--easing)] dark:min-[700px]:border-r-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">audienceMenus</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">menu</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">menu.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuTriggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm leading-4 font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                            {</span><span class="__shiki_1zt9fc">menu.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                            {</span><span class="__shiki_1zt9fc">menu.hint</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuContentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_2c0kud">h4</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-base leading-5 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">menu.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h4</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                              {</span><span class="__shiki_1zt9fc">menu.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-mx-2 m-0 flex list-none flex-col gap-0 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">menu.links</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">link</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">link.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    &#x3C;</span><span class="__shiki_2c0kud">h5</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">link.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h5</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                                      {</span><span class="__shiki_1zt9fc">link.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative min-h-[16.5rem] overflow-hidden border-t border-neutral-950 min-[700px]:border-t-0 dark:border-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Learn</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">guidesContentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-4 p-4 text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">h4</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-base leading-5 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">guidesPanel.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h4</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">guidesPanel.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-mx-2 m-0 flex list-none flex-col gap-0 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">guideLinks</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">link</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">linkCardClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">link.href</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">h5</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm leading-4 font-normal"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">link.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">h5</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">link.description</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#releases"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Releases</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://github.com/mui/base-ui"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            GitHub</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">          sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collisionPadding</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ top: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, bottom: </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">, left: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">, right: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          collisionAvoidance</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ side: </span><span class="__shiki_141hbl">'none'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">          style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_141hbl">            '--duration'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'0.35s'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">            '--easing'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'cubic-bezier(0.22, 1, 0.36, 1)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[ending-style]:transition-[opacity,scale] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-full w-full overflow-hidden"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NavigationMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> Link</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> NavigationMenu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Link</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Link</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> sharedContentClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'h-full w-[calc(100vw_-_40px)] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'transition-[opacity,translate] duration-[calc(var(--duration)*0.5),var(--duration)] ease-[ease,cubic-bezier(0.4,0,0.2,1)] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[ending-style]:opacity-0 '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:duration-[calc(var(--duration)*0.5)] data-[ending-style]:ease-[ease] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=left]:translate-x-[-2rem] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=right]:translate-x-[2rem] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=left]:translate-x-[2rem] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:data-[activation-direction=right]:translate-x-[-2rem]'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> productContentClassName</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">sharedContentClassName</span><span class="__shiki_141hbl">} p-0 min-[700px]:[width:min(675px,calc(100vw-40px))]\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> guidesContentClassName</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">sharedContentClassName</span><span class="__shiki_141hbl">} p-0 min-[700px]:[width:min(500px,calc(100vw-40px))]\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> submenuTriggerClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'm-0 flex w-full min-w-[10rem] flex-col items-start gap-1 border-0 bg-transparent p-2 text-left text-inherit hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> submenuContentClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-full translate-x-0 flex-col gap-4 p-4 min-[700px]:blur-0 transition-[opacity,translate,filter] duration-[var(--duration)] ease-[var(--easing)] min-[700px]:duration-[calc(var(--duration)*1.35)] min-[700px]:ease-[cubic-bezier(0.16,1,0.3,1)] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'data-[ending-style]:opacity-0 data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-[700px]:data-[starting-style]:data-[activation-direction=up]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=down]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=up]:translate-y-[-72px] min-[700px]:data-[starting-style]:data-[activation-direction=down]:translate-y-[72px] min-[700px]:data-[starting-style]:blur-[2px] '</span><span class="__shiki_1k5ro0"> +</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-[700px]:data-[ending-style]:data-[activation-direction=up]:translate-y-[72px] min-[700px]:data-[ending-style]:data-[activation-direction=down]:translate-y-[-72px] min-[700px]:data-[ending-style]:blur-[2px]'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> linkCardClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> audienceMenus</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'developers'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Developers'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    hint: </span><span class="__shiki_141hbl">'Go from idea to UI faster.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Build product UI without giving up control'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Start with accessible parts and shape them to your app instead of working around a preset design system.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    links: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#quick-start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Quick start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Install Base UI and get your first interactive primitive on screen fast.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Wrap and combine parts to match your product structure without hacks.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'systems'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Design Systems'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    hint: </span><span class="__shiki_141hbl">'Keep patterns aligned across teams.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Turn shared standards into working components'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Connect tokens, states, and accessibility rules once, then give every product team the same solid starting point.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    links: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Map tokens and component states to your own CSS or utility setup.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Review keyboard support and semantic defaults before anything ships.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#tooltip'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Tooltip'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Set one clear pattern for lightweight help, hints, and field guidance.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#popover'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Popover'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Handle richer anchored panels like menus, inspectors, and onboarding.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'managers'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Engineering Leads'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    hint: </span><span class="__shiki_141hbl">'Roll out shared UI without drag.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Give squads clear defaults and room to move'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Use the docs to align on quality bars, upgrades, and extension points while still leaving teams space to customize.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    links: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Releases'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Track version changes and migration notes before upgrades surprise teams.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#typescript'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'See how the primitives type custom wrappers and shared abstractions.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#forms'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Forms'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Standardize validation and field patterns teams reach for constantly.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'startups'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    label: </span><span class="__shiki_141hbl">'Startups'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    hint: </span><span class="__shiki_141hbl">'Ship polished basics while things change.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Get sturdy UI foundations in place early'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Cover the hard interaction details now so your team can spend more time on the product ideas that actually differentiate you.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    links: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#quick-start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Quick start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Get the package installed and your first component working in minutes.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#menu'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Menu'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Add action menus with keyboard support and focus handling already done.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        href: </span><span class="__shiki_141hbl">'#dialog'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        title: </span><span class="__shiki_141hbl">'Dialog'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        description: </span><span class="__shiki_141hbl">'Launch settings or upgrade flows without rebuilding focus management.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> guidesPanel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  title: </span><span class="__shiki_141hbl">'Where teams usually start'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  description:</span></span>
<span class="line"><span class="__shiki_141hbl">    'These are the docs people reach for first when they are turning a prototype into shared UI.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> guideLinks</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#accessibility'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Accessibility handbook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Take a practical pass over focus order, semantics, and keyboard support.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#composition'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Composition handbook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Learn when to wrap parts, share behavior, and expose flexible APIs.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    href: </span><span class="__shiki_141hbl">'#styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Styling handbook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    description: </span><span class="__shiki_141hbl">'Apply tokens and state styles without fighting the underlying markup.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`custom-links`,children:`Custom links`}),`
`,n(a.p,{children:[`The `,t(a.code,{children:`<NavigationMenu.Link>`}),` part renders an `,t(a.code,{children:`<a>`}),` element by default, which `,t(a.code,{children:`@solidjs/router`}),` intercepts automatically for client-side navigation. You can also wrap it with preloading or custom link logic using the `,t(a.code,{children:`render`}),` prop.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { usePreloadRoute } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/router'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> Link</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> NavigationMenu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Link</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> preload</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> usePreloadRoute</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NavigationMenu.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">      render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">linkProps</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">a</span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">linkProps</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onMouseEnter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            if</span><span class="__shiki_1zt9fc"> (props.href?.</span><span class="__shiki_27bdsv">startsWith</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'/'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_27bdsv">              preload</span><span class="__shiki_1zt9fc">(props.href)</span></span>
<span class="line"><span class="__shiki_1zt9fc">            }</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { usePreloadRoute } from '@solidjs/router'
import { NavigationMenu } from '@subf/ui/navigation-menu'

function Link(props: NavigationMenu.Link.Props) {
  const preload = usePreloadRoute()

  return (
    <NavigationMenu.Link
      render={(linkProps) => (
        <a
          {...linkProps}
          onMouseEnter={() => {
            if (props.href?.startsWith('/')) {
              preload(props.href)
            }
          }}
        />
      )}
      {...props}
    />
  )
}`,title:`Solid Router example`}),`
`,t(a.h3,{id:`large-menus`,children:`Large menus`}),`
`,t(a.p,{children:`When you have large menu content that doesn't fit in the viewport in some cases, you usually have two choices:`}),`
`,n(a.ol,{children:[`
`,t(a.li,{children:`Compress the navigation menu content`}),`
`]}),`
`,n(a.p,{children:[`You can change the layout of the navigation menu to render less content or be more compact by reducing the space it takes up.
If your content is flexible, you can use the `,t(a.code,{children:`max-height`}),` property on `,t(a.code,{children:`.Popup`}),` to limit the height of the navigation menu to let it compress itself while preventing overflow.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Content,
.Popup {
  max-height: var(--available-height);
}`,title:`Compact layout`}),`
`,n(a.ol,{start:`2`,children:[`
`,t(a.li,{children:`Make the navigation menu scrollable`}),`
`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  overflow-y</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">auto</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Content,
.Popup {
  max-height: var(--available-height);
}

.Content {
  overflow-y: auto;
}`,title:`Scrollable layout`}),`
`,n(a.p,{children:[`Native scrollbars are visible while transitioning content, so we recommend using the `,t(a.a,{href:`/components/scroll-area`,children:`Scroll Area`}),` component instead of native scrollbars to keep them hidden, which also allows the `,t(a.code,{children:`Arrow`}),` to be centered correctly.`]}),`
`,t(a.h2,{id:`closing-animations`,children:`Closing animations`}),`
`,n(a.p,{children:[`The popup stays rendered until its closing animation finishes.
See `,t(a.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.
For Navigation Menu, call `,t(a.code,{children:`eventDetails.preventUnmountOnClose()`}),` in `,t(a.code,{children:`onValueChange`}),` when the value becomes `,t(a.code,{children:`null`}),`, and call `,t(a.code,{children:`close()`}),` from the `,t(a.code,{children:`actionsRef`}),` callback instead of setting `,t(a.code,{children:`value`}),` to `,t(a.code,{children:`null`}),` directly.`]}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t($.List,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t($.Trigger,{}),`
`,t(a.h3,{id:`icon`,children:`Icon`}),`
`,t($.Icon,{}),`
`,t(a.h3,{id:`content`,children:`Content`}),`
`,t($.Content,{}),`
`,t(a.h3,{id:`link`,children:`Link`}),`
`,t($.Link,{}),`
`,t(a.h3,{id:`backdrop`,children:`Backdrop`}),`
`,t($.Backdrop,{}),`
`,t(a.h3,{id:`portal`,children:`Portal`}),`
`,t($.Portal,{}),`
`,t(a.h3,{id:`positioner`,children:`Positioner`}),`
`,t($.Positioner,{}),`
`,t(a.h3,{id:`popup`,children:`Popup`}),`
`,t($.Popup,{}),`
`,t(a.h3,{id:`viewport`,children:`Viewport`}),`
`,t($.Viewport,{}),`
`,t(a.h3,{id:`arrow`,children:`Arrow`}),`
`,t($.Arrow,{})]})}function fn(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(dn,e)})):dn(e)}function pn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var mn=e=>t(fn,Object.assign({frontmatter:gn,headings:_n,routePath:`/components/navigation-menu`,path:`components/navigation-menu/index`},e)),hn={info:{title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`},metadata:{title:`Navigation Menu — @subf/ui`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,meta:[{property:`og:title`,content:`Navigation Menu — @subf/ui`},{property:`og:description`,content:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`},{property:`og:url`,content:`https://ui.subf.dev/components/navigation-menu`},{name:`twitter:title`,content:`Navigation Menu — @subf/ui`},{name:`twitter:description`,content:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/navigation-menu`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/navigation-menu`},{rel:`alternate`,href:`/preview/docs-polish-header-vars-og/components/navigation-menu.md`}]}},gn={title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`,package:`@subf/ui/navigation-menu`,baseUi:`https://base-ui.com/react/components/navigation-menu`},_n=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Nested submenus`,slug:`nested-submenus`},{depth:3,text:`Nested inline submenus`,slug:`nested-inline-submenus`},{depth:3,text:`Custom links`,slug:`custom-links`},{depth:3,text:`Large menus`,slug:`large-menus`},{depth:2,text:`Closing animations`,slug:`closing-animations`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`}];export{mn as default,gn as frontmatter,_n as headings,hn as route};