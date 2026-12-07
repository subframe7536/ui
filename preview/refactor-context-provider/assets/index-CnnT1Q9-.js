import{$ as e,D as t,G as n,I as r,Kt as i,L as a,M as o,N as s,O as c,Ot as l,U as u,X as d,Y as f,a as p,at as m,c as h,g,h as _,j as v,k as y,m as b,ot as x,q as S,st as C,w,z as T}from"./base-DTMbU4QW.js";import{i as ee,n as E,r as D,t as O}from"./mdx-Dlf7ULn4.js";import{t as te}from"./createTypes-DBBhQFxw.js";import{t as k}from"./create-context-provider-C-mJPX7M.js";import{t as A}from"./controllable-value-CRY6oiDo.js";import{t as j}from"./event-details-bAch4_7V.js";import{d as M,l as ne,n as N,o as re,p as P,r as ie}from"./dom-wUIm21jS.js";import{a as ae,c as oe,i as se,n as ce,o as le,s as F,t as I}from"./positioner-D_OEy5t6.js";import{i as ue,n as de,r as fe}from"./overlay-stack-CbCqOSnf.js";import{t as L}from"./reasons-9a1L_1WR.js";import{o as R,r as pe,t as z}from"./render-BMa4gS_O.js";import{t as me}from"./transition-status-DnR4bGy3.js";import{t as he}from"./composite-B8Bg8iDE.js";import{n as ge}from"./direction-context-D08lXWsi.js";import{t as B}from"./events-KPEGuGez.js";import{a as V}from"./focus-u96ZndmY.js";import{n as H,t as _e}from"./button-behavior-B7VzTS-w.js";import{t as ve}from"./timeout-manager-Raaqp8qp.js";import{t as ye}from"./event-listener-DF01zb1S.js";import{n as be}from"./dismissal-Bu-fmDdz.js";var xe=`--positioner-width`,Se=`--positioner-height`,Ce=`data-base-ui-navigation-menu-trigger`,U=`--popup-width`,we=`--popup-height`;function W(e,t,n){e.style.setProperty(U,`${t}px`),e.style.setProperty(we,`${n}px`)}function Te(e,t,n){e.style.setProperty(xe,`${t}px`),e.style.setProperty(Se,`${n}px`)}function Ee(e,t,n,r){W(e,n,r),Te(t,n,r)}var[De,,Oe]=k(`NavigationMenuRoot`);function G(e){let t=Oe();if(t===void 0&&!e)throw Error(`Base UI: NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>.`);return t}var ke=new Set([L.triggerHover,L.outsidePress,L.focusOut]);function Ae(t){let n=Oe(),r=()=>n!=null,i=()=>t.delay??50,a=()=>t.closeDelay??50,o=()=>t.orientation??`horizontal`,[s,c]=A({value:()=>t.value,defaultValue:()=>t.defaultValue===void 0?null:t.defaultValue,onChange(e,n){t.onValueChange?.(e,n)}}),u=()=>s()!==void 0&&s()!==null,[p,h]=e(),[g,_]=e(),[v,y]=e(),[b,w]=e(),[T,ee]=e(),[E,D]=e(null),[O,te]=e(null),[k,ne]=e(),re=()=>{let e=O();return e!==null&&e.v===s()},P=e=>{te(e?{v:l(s)}:null)},ae,se=()=>ae?ae():`bottom`,ce=e=>{ae=e},le=new Set,[F,I]=e(0),de=(e,t)=>{let n={getValue:e,element:t};return le.add(n),I(e=>e+1),()=>{le.delete(n),I(e=>e+1)}},fe=d(()=>{F();let e=s();if(e!=null){for(let t of le)if(t.getValue()===e)return t.element}}),R=new Set,[pe,he]=e(0),ge=(e,t)=>{let n={getValue:e,element:t};return R.add(n),he(e=>e+1),()=>{R.delete(n),he(e=>e+1)}},B=d(()=>{pe();let e=s();if(e==null)return null;for(let t of R)if(t.getValue()===e)return t.element;return null}),V,H=null,_e;f(fe,e=>{e&&(H=e)}),f(v,e=>{e&&(_e=e)});let ve={current:null},ye={current:null},be={current:null},Ce={current:null},U,we=e=>(U=e,()=>{U===e&&(U=void 0)}),W=d(e=>{let t=u();return e===void 0?0:t?e+1:e}),[Te,G]=e(-1),[Ae,je]=e(-1),Me=()=>!u()&&Te()===W(),Ne=()=>!u()&&Ae()===W(),K=me({open:u}),Pe=()=>Ne()&&!u()?!1:!u()&&Me()?!0:K.mounted(),q=()=>!u()&&Me()&&!Ne()?`ending`:K.transitionStatus(),J={mounted:Pe,transitionStatus:q,dataAttrs:{get"data-open"(){return u()?``:void 0},get"data-closed"(){return u()?void 0:``},get"data-starting-style"(){return q()===`starting`?``:void 0},get"data-ending-style"(){return q()===`ending`?``:void 0}},registerElement:K.registerElement},Fe=()=>{let e=l(p),n=l(v)??_e,r=e?.ownerDocument??n?.ownerDocument??document,i=ie(r);if(!(V&&ke.has(V))&&M(H)&&n!=null&&(i===(n.ownerDocument??r).body||i!=null&&N(n,i))){try{H.focus({preventScroll:!0})}catch{H.focus()}H=void 0}t.onOpenChangeComplete?.(!1),D(null),V=void 0,_e=void 0},Ie=l(Pe);f(Pe,e=>{Ie&&!e&&Fe(),Ie=e}),f(()=>({isOpen:u(),popup:v(),positioner:g()}),({isOpen:e,popup:t,positioner:n})=>{if(e||!t||!n)return;let r=Number.parseFloat(n.style.getPropertyValue(xe)),i=Number.parseFloat(n.style.getPropertyValue(Se));r>0&&i>0&&Ee(t,n,r,i)}),f(T,e=>{if(e)return K.registerElement(e)});let Le={contentElement:()=>l(()=>v()??b()),triggerElement:()=>l(()=>fe()??p())};f(u,e=>{if(e)return ue(Le)});let Re=new Set,ze=e=>(Re.add(e),()=>{Re.delete(e)}),Y=e=>{if(!e)return!1;for(let t of Re)if(t.contains(e))return!0;return!1},Be=()=>{for(let e of Re)if(e.isOpen())return!0;return!1};if(n){let e=n.registerChildRoot({contains(e){let t=l(p),n=l(v),r=l(b);return!!(t&&N(t,e)||n&&N(n,e)||r&&N(r,e)||Y(e))},isOpen:()=>l(u)});C(e)}let X=oe(),Z=()=>{X.restoreOutsidePointerEvents()},Ve=(e,t,n,r=`bottom`,i)=>{X.blockOutsidePointerEvents({scopeElement:e,triggerElement:t,floatingElement:n,safeSide:r,originPointer:i})};f(u,e=>{e||X.clearAll()});let He=(e,t)=>{e??(V=t.reason);let i=!1,a=Object.assign(t,{preventUnmountOnClose(){i=!0}}),o=l(s);e!==o&&(o!=null&&e!=null&&U?.(),!c(e,a)&&a.isCanceled)||(e==null?(o!=null&&G(i?l(W):-1),D(null)):ne(t.reason),r()&&e==null&&t.reason===L.linkPress&&n&&n.setValue(null,t))},Ue=()=>{X.cancelOpen()},Q=()=>{X.cancelClose(),n?.onChildHoverEnter()},We=(e,t,r,i)=>{n?.onChildHoverEnter(),X.scheduleOpen(t,()=>{He(e,j(L.triggerHover,r,i))})},Ge=(e,t,r)=>{X.scheduleClose(e,()=>{Be()||(He(null,j(L.triggerHover,t,r)),n?.onChildHoverLeave(t))})},Ke=()=>{X.cancelClose(),n?.onChildHoverEnter()},qe=e=>{if(!l(u))return;let t=e.relatedTarget,n=l(p),r=l(v);t&&(n&&N(n,t)||r&&N(r,t)||Y(t))||Ge(l(a),e)},Je={unmount:()=>{l(u)||(G(-1),je(l(W)))},close:()=>He(null,j(L.imperativeAction))};f(()=>t.actionsRef,e=>{if(e)return typeof e==`function`?e(Je):e.current=Je,()=>{typeof e!=`function`&&(e.current=null)}});let Ye={open:u,value:s,setValue:He,mounted:Pe,transitionStatus:q,transition:J,rootElement:p,setRootElement:h,positionerElement:g,setPositionerElement:_,popupElement:v,setPopupElement:y,viewportElement:b,setViewportElement:w,viewportTargetElement:T,setViewportTargetElement:ee,activeTriggerElement:fe,registerTrigger:de,prevTriggerElement:()=>H,setPrevTriggerElement:e=>{H=e},currentContentElement:B,registerContent:ge,activationDirection:()=>u()?E():null,setActivationDirection:D,nested:r,delay:i,closeDelay:a,orientation:o,viewportInert:re,setViewportInert:P,side:se,setSideGetter:ce,openReason:k,setOpenReason:ne,beforeInsideRef:ve,afterInsideRef:ye,beforeOutsideRef:be,afterOutsideRef:Ce,registerBeforeValueSwitch:we,layerEntry:Le,scheduleHoverOpen:We,cancelHoverOpen:Ue,scheduleHoverClose:Ge,cancelHoverClose:Q,blockOutsidePointerEvents:Ve,restoreOutsidePointerEvents:Z,registerChildRoot:ze,descendantContains:Y,hasOpenChild:Be,onChildHoverEnter:Ke,onChildHoverLeave:qe},Xe={get open(){return u()},get nested(){return r()}},Ze=x(t,`defaultValue`,`value`,`onValueChange`,`actionsRef`,`delay`,`closeDelay`,`orientation`,`onOpenChangeComplete`,`ref`);return S(De,{value:Ye,get children(){return S(z,m({get defaultTag(){return r()?`div`:`nav`},state:Xe},Ze,{ref:[t.ref,e=>h(e)]}))}})}var[je,Me,Ne]=k(`NavigationMenuComposite`);function K(e){let n=G(),r=ge(),i=he({orientation:n.orientation,direction:r,loop:()=>!1,manageFocus:()=>!0}),a=e=>{if(n.nested())return;e.defaultPrevented||i.handleKeyDown(e);let t=l(n.orientation);(t===`horizontal`&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)||t===`vertical`&&(e.key===`ArrowUp`||e.key===`ArrowDown`))&&e.stopPropagation()},o={get open(){return n.open()}},s=x(e,`ref`,`onKeyDown`),c=()=>S(z,m({defaultTag:`ul`,state:o},s,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get onKeyDown(){return B(e.onKeyDown,a)}}));return t(()=>t(()=>!n.nested())()?S(je,{value:i,get children(){return c()}}):c())}var[Pe,q]=k(`NavigationMenuItem`,{missingMessage:`Base UI: NavigationMenuItem parts must be used within a <NavigationMenu.Item>.`});function J(e){let t=R(void 0,`nav-item`),n=()=>e.value===void 0?t():e.value,r=x(e,`value`,`ref`);return S(Pe,{value:{value:n},get children(){return S(z,m({defaultTag:`li`},r,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t}}))}})}var Fe=`data-base-ui-focus-guard`;function Ie(e,t){let n=V(e),r=n.length;if(r===0)return;let i=ie(e.ownerDocument),a=i?n.indexOf(i):-1;return n[a===-1?t===1?0:r-1:a+t]}function Le(e){return e?Ie(e.ownerDocument.body,1)??e:null}function Re(e){return e?Ie(e.ownerDocument.body,-1)??e:null}function ze(e,t,n){if(!e)return null;let r=V(e.ownerDocument.body).filter(e=>!n||!N(n,e)),i=r.indexOf(e);if(i!==-1)return r[(i+t+r.length)%r.length]??null;if(t===1)return r.find(t=>(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)!==0)??r[0]??null;for(let t=r.length-1;t>=0;--t){let n=r[t];if(n&&(e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING)!==0)return n}return r.at(-1)??null}function Y(e,t){let n=t??e.currentTarget,r=e.relatedTarget;return!n||!P(r)||!N(n,r)}function Be(e){let t=V(e);for(let e of t)e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)}function X(e){let t=re(e).filter(e=>M(e)&&e.matches(`[data-tabindex]`));for(let e of t){let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute(`tabindex`,t):e.removeAttribute(`tabindex`)}}function Z(r){let i=G(),a=q(),o=ge(),s=()=>!!r.keepMounted,c=()=>i.mounted()&&i.value()===a.value(),[l,u]=e(),[h,g]=e(!1),_=me({open:c}),v=()=>_.mounted()&&i.mounted(),y=()=>i.viewportTargetElement()??i.viewportElement(),b=d(e=>!!(e||s()&&y())),C=he({orientation:()=>`both`,direction:o,loop:()=>!1,manageFocus:()=>!0}),w={get open(){return c()},get transitionStatus(){return _.transitionStatus()},get activationDirection(){return i.activationDirection()}},T=e=>{let t=e.target;ne(t)&&t.hasAttribute(`data-base-ui-focus-guard`)||g(!0)},ee=e=>{let t=e.currentTarget,n=e.relatedTarget;P(n)&&N(t,n)||g(!1)},E=e=>{e.defaultPrevented||C.handleKeyDown(e)},D=()=>{if(!c()&&v())return{position:`absolute`,top:`0`,left:`0`}},O=x(r,`keepMounted`,`ref`,`onFocus`,`onBlur`,`onKeyDown`),te=e=>S(je,{value:C,get children(){return S(z,m({defaultTag:`div`,state:w,hidden:e?!0:void 0,get inert(){return!c()&&v()&&!h()?!0:void 0},get"data-open"(){return c()?``:void 0},get"data-closed"(){return c()?void 0:``},get"data-starting-style"(){return _.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return _.transitionStatus()===`ending`?``:void 0},get"data-activation-direction"(){return i.activationDirection()??void 0}},O,{ref:[r.ref,e=>u(e)],get baseStyle(){return D()},get onFocus(){return B(r.onFocus,T)},get onBlur(){return B(r.onBlur,ee)},get onKeyDown(){return B(r.onKeyDown,E)}}))}}),k=()=>s()&&!y()&&!b(),A=()=>!!y()&&(v()||s());return f(()=>k()||A()?l():void 0,e=>{if(!e)return;let t=_.registerElement(e),n=i.registerContent(a.value,e);return()=>{t(),n()}}),[S(n,{get when(){return k()},get children(){return te(!0)}}),t(()=>t(()=>!!A())()?S(p,{get mount(){return y()},get children(){return te(s()&&!v())}}):void 0)]}function Ve(){let e=G();return function(t){let n=l(e.positionerElement),r=l(e.popupElement),i=l(e.rootElement),a=t.currentTarget,o=P(t.relatedTarget)?t.relatedTarget:null;!n||!r||a&&N(r,a)||o&&N(r,o)||i&&o&&N(i,o)||e.descendantContains(o)||e.setValue(null,j(L.focusOut,t))}}var He=T(`<span>`);function Ue(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.left+r.width/2-(n.left+n.width/2),a=r.top+r.height/2-(n.top+n.height/2);return Math.abs(i)>=Math.abs(a)?i>=0?`right`:`left`:a>=0?`bottom`:`top`}function Q(n){let o=G(),u=q(),d=Ne(),p=ge(),h=Ve(),g=()=>!!n.disabled,w=()=>H(n.nativeButton,n.render),T=()=>o.open()&&o.value()===u.value(),ee=()=>(o.positionerElement()!==void 0||!o.open())&&!g(),E=()=>o.positionerElement()??o.viewportElement(),D=()=>(E()!==void 0||!o.open())&&!g(),[O,te]=e(),k=``,A=!0,M=ve(),re={element:O,disabled:g};f(O,e=>{if(!e)return;let t=o.registerTrigger(u.value,e),n=d?.registerItem(re);return()=>{t(),n?.()}}),f(o.open,e=>{e||(M.clear(),k=``)}),C(()=>{M.clear(),l(T)&&o.restoreOutsidePointerEvents()});let ie=e=>l(o.nested)&&l(o.positionerElement)?null:e.closest(`ul`),ae=(e,t)=>l(o.positionerElement)?l(o.side):l(o.nested)?Ue(e,t):l(o.orientation)===`vertical`?l(p)===`rtl`?`left`:`right`:`bottom`,oe,se=(e,t)=>{if(k===`touch`)return;let n=l(E);if(!n||l(o.nested)&&l(o.positionerElement))return;let r=ie(e)??e.ownerDocument.body;o.blockOutsidePointerEvents(r,e,n,ae(e,n),t??oe)},ce=(e=500)=>{A=!0,M.start(e,()=>{A=!1})},le=e=>{let t=e.currentTarget,n=o.prevTriggerElement(),r=l(O),i=n?.getBoundingClientRect();if(l(o.mounted)&&i&&r){let e=r.getBoundingClientRect(),t=l(o.orientation);t===`horizontal`&&e.left!==i.left?o.setActivationDirection(e.left>i.left?`right`:`left`):t===`vertical`&&e.top!==i.top&&o.setActivationDirection(e.top>i.top?`down`:`up`)}let a=l(o.value),s=a!=null,c=l(u.value);if(e.type!==`click`&&s&&o.setOpenReason(L.triggerHover),k===`touch`&&e.type!==`click`)return;s&&e.type!==`keydown`&&o.setValue(c,j(e.type===`mouseenter`?L.triggerHover:L.triggerPress,e,t));let d=l(E);if(e.type===`mouseenter`&&k!==`touch`&&(!l(o.nested)||!l(o.positionerElement))&&d){let e=()=>{se(t,oe)};s&&a!==c?queueMicrotask(e):e()}},F=e=>{l(g)||le(e)},I=_e({disabled:g,nativeButton:w,focusableWhenDisabled:()=>!0,tabIndex:()=>typeof n.tabindex==`number`||typeof n.tabindex==`string`?n.tabindex:0,type:()=>n.type===`button`||n.type===`submit`||n.type===`reset`?n.type:void 0}),ue=e=>{k=e.pointerType},de=e=>{k=e.pointerType,o.restoreOutsidePointerEvents()},fe=e=>{if(l(g)||!l(D)||k===`touch`)return;let t=e.currentTarget;oe=e.clientX!==0||e.clientY!==0?[e.clientX,e.clientY]:void 0,o.cancelHoverClose();let n=l(o.open),r=l(u.value);if(n){l(o.value)!==r&&ce(),F(e);return}let i=l(o.mounted)&&l(o.positionerElement)?0:l(o.delay);o.scheduleHoverOpen(r,i,e,t),i<=0?(ce(),se(t,oe)):ce(i+500)};f(()=>({active:T(),reason:o.openReason(),el:O(),floating:E()}),({active:e,reason:t,el:n,floating:r})=>{e&&t===L.triggerHover&&n&&r&&se(n)});let R=e=>{if(o.cancelHoverOpen(),!l(o.open)){o.restoreOutsidePointerEvents();return}if(!l(T)||!l(ee))return;let t=e.relatedTarget,n=l(o.popupElement),r=l(o.positionerElement),i=l(o.viewportElement);P(t)&&(n&&N(n,t)||r&&N(r,t)||i&&N(i,t)||o.descendantContains(t)||ne(t)&&t.closest(`[data-base-ui-navigation-menu-trigger]`))||l(o.openReason)===L.triggerHover&&o.scheduleHoverClose(l(o.closeDelay),e,e.currentTarget)},me=e=>{I.handleClick(e,e=>{let t=e.currentTarget,n=l(u.value);if(o.cancelHoverOpen(),o.cancelHoverClose(),l(T)){if(!l(ee)||l(o.openReason)===L.triggerHover&&A)return;o.setValue(null,j(L.triggerPress,e,t)),k=``}else A=!1,M.clear(),l(o.open)||o.setValue(n,j(L.triggerPress,e,t)),F(e)})},he=()=>{if(d&&!l(g)){let e=l(d.items).indexOf(re);e>-1&&d.setActiveIndex(e)}l(T)&&o.setViewportInert(!1)},V=e=>{if(I.handleKeyDown(e),l(g)||l(o.nested))return;let t=l(o.orientation),n=l(p)===`rtl`?`ArrowLeft`:`ArrowRight`,r=t===`horizontal`&&e.key===`ArrowDown`,i=t===`vertical`&&e.key===n;(r||i)&&(A=!1,o.setValue(l(u.value),j(L.listNavigation,e,e.currentTarget)),F(e),e.preventDefault(),e.stopPropagation())},ye=e=>{I.handleKeyUp(e)},be={get open(){return T()},get disabled(){return g()}},xe=x(n,`disabled`,`nativeButton`,`type`,`tabindex`,`ref`,`onClick`,`onMouseEnter`,`onMouseLeave`,`onPointerEnter`,`onPointerDown`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return[S(z,m({defaultTag:`button`,state:be,get type(){return I.type()},get disabled(){return I.disabled()},get role(){return I.role()},get tabindex(){return I.tabIndex()},get"aria-disabled"(){return I.ariaDisabled()},get"aria-expanded"(){return T()?`true`:`false`},get"aria-controls"(){return t(()=>!!T())()?o.popupElement()?.id:void 0},get"data-popup-open"(){return T()?``:void 0},get"data-pressed"(){return T()?``:void 0},get"data-disabled"(){return I.dataDisabled()}},{[Ce]:``},xe,{ref:[n.ref,e=>te(e)],get onClick(){return B(n.onClick,me)},get onMouseEnter(){return B(n.onMouseEnter,fe)},get onMouseLeave(){return B(n.onMouseLeave,R)},get onPointerEnter(){return B(n.onPointerEnter,ue)},get onPointerDown(){return B(n.onPointerDown,de)},get onFocus(){return B(n.onFocus,he)},get onBlur(){return B(n.onBlur,h)},get onKeyDown(){return B(n.onKeyDown,V)},get onKeyUp(){return B(n.onKeyUp,ye)}})),t(()=>t(()=>!!T())()?[(()=>{var e=_(He);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Fe]:``},{style:pe,onFocus:e=>{let t=l(E);t&&Y(e,t)?o.beforeInsideRef.current?.focus():Re(l(O))?.focus()}}],!1),y(()=>e=>{o.beforeOutsideRef.current=e},e),v(),e})(),(()=>{var e=_(He);return b(()=>({e:o.viewportElement()?.id,t:c(pe)}),({e:t,t:n},r)=>{t!==r?.e&&s(e,`aria-owns`,t),a(e,n,r?.t)}),e})(),(()=>{var e=_(He);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Fe]:``},{style:pe,onFocus:e=>{let t=l(E);if(t&&Y(e,t))o.setViewportInert(!1),i(),(o.afterInsideRef.current??l(O))?.focus();else{let n=Le(l(O));l(o.nested)&&!l(o.positionerElement)&&t&&n&&N(t,n)&&(n=ze(o.afterInsideRef.current,1)),n?.focus();let r=l(o.rootElement);l(o.nested)&&!l(o.positionerElement)||n&&r&&N(r,n)||o.setValue(null,j(L.focusOut,e))}}}],!1),y(()=>e=>{o.afterOutsideRef.current=e},e),v(),e})()]:void 0)]}function We(e){let t=G();return S(ce,{owner:`NavigationMenu`,get mounted(){return t.mounted},portalProps:e})}var Ge={side:`flip`,align:`shift`,fallbackAxisSide:`start`},Ke={side:`flip`,align:`shift`,fallbackAxisSide:`none`};function qe(t){let n=G();le(`NavigationMenu`);let[r,i]=e(!1),a=()=>n.mounted()&&r(),o=se({mounted:n.mounted,floatingElement:n.positionerElement,contentElement:n.popupElement,anchor:()=>t.anchor,fallbackReferenceElement:n.activeTriggerElement,side:()=>t.side,defaultSide:`bottom`,align:()=>t.align,sideOffset:()=>t.sideOffset,alignOffset:()=>t.alignOffset,collisionPadding:()=>t.collisionPadding,arrowPadding:()=>t.arrowPadding,positionMethod:()=>t.positionMethod,collisionBoundary:()=>t.collisionBoundary,collisionAvoidance:()=>t.collisionAvoidance??(n.nested()?Ge:Ke),disableAnchorTracking:()=>t.disableAnchorTracking,sticky:()=>t.sticky,useOffsetPosition:()=>!0,onPositionedChange(e){e?i(!0):l(n.mounted)||i(!1)}});n.setSideGetter(()=>l(o.side));let s=ve(),c=ve(),[u,d]=e(l(n.open)),p=l(n.open);C(()=>{s.clear(),c.clear(),n.setSideGetter(void 0),n.setPositionerElement(void 0)}),f(n.positionerElement,e=>{if(!e)return;let t=t=>{Y(t)&&(t.type===`focusin`?X:Be)(e)},n=ye(e,`focusin`,t,!0),r=ye(e,`focusout`,t,!0);return()=>{n(),r()}}),f(()=>({isOpen:n.open(),node:n.positionerElement()}),({isOpen:e,node:t})=>{if(!e)return;p&&s.start(0,()=>{p=!1,c.isStarted()||d(!1)});let n=t?.ownerDocument.defaultView??window;return ye(n,`resize`,()=>{d(!0),c.start(100,()=>{d(!1)})})});let h={get open(){return n.open()},get side(){return o.side()},get align(){return o.align()},get anchorHidden(){return o.anchorHidden()},get instant(){return u()}},g=()=>({position:t.positionMethod??`absolute`,...!a()||n.transitionStatus()===`starting`?{transition:`none`}:void 0}),_=()=>{n.cancelHoverClose(),n.restoreOutsidePointerEvents()},v=e=>{if(!l(n.open))return;let t=e.relatedTarget,r=l(n.rootElement),i=l(n.positionerElement),a=l(n.popupElement);P(t)&&(i&&N(i,t)||a&&N(a,t)||r&&N(r,t)||n.descendantContains(t))||l(n.openReason)===L.triggerHover&&n.scheduleHoverClose(l(n.closeDelay),e)},y=x(t,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`disableAnchorTracking`,`ref`,`collisionAvoidance`,`onMouseEnter`,`onMouseLeave`);return S(ae,{owner:`NavigationMenu`,get value(){return o.positionerContextValue},get children(){return S(z,m({defaultTag:`div`,state:h,role:`presentation`,get hidden(){return!n.mounted()||void 0},get inert(){return!n.open()||void 0},get"data-open"(){return n.open()?``:void 0},get"data-closed"(){return n.open()?void 0:``},get"data-side"(){return o.side()},get"data-align"(){return o.align()},get"data-anchor-hidden"(){return o.anchorHidden()?``:void 0},get"data-instant"(){return u()?``:void 0}},y,{ref:[t.ref,e=>n.setPositionerElement(e)],get baseStyle(){return g()},get onMouseEnter(){return B(t.onMouseEnter,_)},get onMouseLeave(){return B(t.onMouseLeave,v)}}))}})}var Je=T(`<span>`),Ye=T(`<div>`);function Xe(e){let i=G(),a=!!F(`NavigationMenu`,!0),s=R(()=>typeof e.id==`string`?e.id:void 0,`nav-viewport`);C(()=>{i.setViewportElement(void 0),i.setViewportTargetElement(void 0)});let c=()=>i.positionerElement()??i.viewportElement(),u=()=>a||i.open(),d=e=>[t(()=>t(()=>!!u())()?(()=>{var e=_(Je);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Fe]:``},{style:pe,onFocus:e=>{let t=l(c);t&&Y(e,t)?Le(t)?.focus():i.beforeOutsideRef.current?.focus()}}],!1),y(()=>e=>{i.beforeInsideRef.current=e},e),v(),e})():void 0),e,t(()=>t(()=>!!u())()?(()=>{var e=_(Je);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Fe]:``},{style:pe,onFocus:e=>{let t=l(c);t&&Y(e,t)?Re(t)?.focus():i.afterOutsideRef.current?.focus()}}],!1),y(()=>e=>{i.afterInsideRef.current=e},e),v(),e})():void 0)],f=e=>{let t=e.relatedTarget,n=e.currentTarget,r=l(i.activeTriggerElement);P(t)&&!N(n,t)&&t!==r&&i.setViewportInert(!0)},p=()=>{a||(i.cancelHoverClose(),i.restoreOutsidePointerEvents())},h=e=>{if(a||!l(i.open))return;let t=e.relatedTarget,n=l(i.rootElement),r=l(i.viewportElement);P(t)&&(r&&N(r,t)||n&&N(n,t)||i.descendantContains(t))||l(i.openReason)===L.triggerHover&&i.scheduleHoverClose(l(i.closeDelay),e)},g=x(e,`id`,`ref`,`children`,`onBlur`,`onMouseEnter`,`onMouseLeave`),b=S(z,m({defaultTag:`div`,get id(){return s()},get inert(){return!a&&i.viewportInert()?!0:void 0}},g,{ref:[e.ref,e=>i.setViewportElement(e)],get onBlur(){return B(e.onBlur,f)},get onMouseEnter(){return B(e.onMouseEnter,p)},get onMouseLeave(){return B(e.onMouseLeave,h)},get children(){return a?e.children:d((()=>{var t=_(Ye);return y(()=>e=>{i.setViewportTargetElement(e)},t),w(t,o(()=>e.children)),t})())}}));return S(n,{when:a,fallback:b,get children(){return d(b)}})}function Ze(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n=Number.parseFloat(t.width)||0,r=Number.parseFloat(t.height)||0,i=M(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r;return(Math.round(n)!==a||Math.round(r)!==o)&&(n=a,r=o),{width:n,height:r}}var Qe={width:0,height:0};function $e(e){e.style.setProperty(U,`auto`),e.style.setProperty(we,`auto`)}function et(e,t){return e.style.removeProperty(U),e.style.removeProperty(we),t.style.removeProperty(xe),t.style.removeProperty(Se),Ze(e)}function tt(){let e;return{request(t){e!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(e),typeof requestAnimationFrame==`function`?e=requestAnimationFrame(()=>{e=void 0,t()}):t()},cancel(){e!==void 0&&typeof cancelAnimationFrame==`function`&&(cancelAnimationFrame(e),e=void 0)}}}function nt(e,t,n){let r=()=>{n?.aborted||t()};if(typeof e.getAnimations!=`function`){r();return}let i=()=>{if(n?.aborted)return;let t=e.getAnimations().filter(e=>{let t=e.effect?.getComputedTiming();return!t||Number.isFinite(t.duration)});t.length===0?r():Promise.allSettled(t.map(e=>e.finished)).then(()=>{r()})};if(typeof requestAnimationFrame==`function`){let e=requestAnimationFrame(i);n?.addEventListener(`abort`,()=>{cancelAnimationFrame(e)},{once:!0})}else queueMicrotask(i)}function rt(e){let t=G(),n=F(`NavigationMenu`),r=ge(),i=R(()=>typeof e.id==`string`?e.id:void 0,`nav-popup`),a=tt(),o=tt(),s=tt(),c=Qe,u=null,d=null,p=()=>{d?.abort(),d=null},h=e=>{p();let t=new AbortController;d=t,nt(e,()=>{d===t&&(d=null),$e(e)},t.signal)},g=(e,n,r,i)=>{p();let{width:a,height:o}=et(e,n),u=a||c.width,d=o||c.height,f=r,m=i;(m===0||f===0)&&(f=u,m=d),W(e,f,m),Te(n,u,d),s.request(()=>{l(t.open)&&(W(e,u,d),h(e))})},_=(e,n,r,i)=>{s.cancel(),a.cancel(),p(),r!==0&&i!==0&&(Ee(e,n,r,i),a.request(()=>{a.request(()=>{let{width:a,height:o}=et(e,n),c=a||r,u=o||i;Ee(e,n,r,i),s.request(()=>{l(t.open)&&(Ee(e,n,c,u),h(e))})})}))},v=(e,t)=>{s.cancel(),p();let{width:n,height:r}=et(e,t);n!==0&&r!==0&&(c={width:n,height:r},$e(e),Te(t,n,r))},y=t.registerBeforeValueSwitch(()=>{let e=l(t.popupElement),n=l(t.positionerElement);if(!e||!n)return;let{width:r,height:i}=Ze(e);u=r>0&&i>0?{width:r,height:i}:c});C(()=>{y(),a.cancel(),o.cancel(),s.cancel(),p(),t.setPopupElement(void 0)}),f(t.open,e=>{e||(a.cancel(),s.cancel(),p(),u=null)}),f(t.mounted,e=>{e||(c=Qe,u=null)}),f(t.popupElement,e=>{if(!e)return;let n=t.transition.registerElement(e),r;return typeof ResizeObserver==`function`&&(r=new ResizeObserver(()=>{c={width:e.offsetWidth,height:e.offsetHeight}}),r.observe(e)),()=>{r?.disconnect(),n()}}),f(()=>({isOpen:t.open(),popup:t.popupElement(),positioner:t.positionerElement()}),({isOpen:e,popup:t,positioner:n})=>{if(!e||!t||!n)return;let r=n.ownerDocument.defaultView??window,i=ye(r,`resize`,()=>{o.request(()=>v(t,n))});return()=>{o.cancel(),i()}}),f(()=>({isOpen:t.open(),popup:t.popupElement(),positioner:t.positionerElement(),contentEl:t.currentContentElement(),status:t.transitionStatus()}),({isOpen:e,popup:t,positioner:n,contentEl:r,status:i})=>{if(!e||!t||!n||!r||typeof MutationObserver!=`function`)return;let a=new MutationObserver(()=>{if(i===`starting`||t.hasAttribute(`data-starting-style`)){v(t,n);return}let e=t.style.getPropertyValue(U),r=t.style.getPropertyValue(we);e!==``&&e!==`auto`&&r!==``&&r!==`auto`?_(t,n,t.offsetWidth||c.width,t.offsetHeight||c.height):g(t,n,c.width,c.height)});return a.observe(r,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`hidden`]}),()=>{a.disconnect()}}),f(()=>({isOpen:t.open(),value:t.value(),popup:t.popupElement(),positioner:t.positionerElement(),status:t.transitionStatus(),contentEl:t.currentContentElement()}),({isOpen:e,popup:t,positioner:n})=>{if(!e||!t||!n)return;let r=u??Ze(t);u=null,g(t,n,r.width,r.height)}),be({open:t.open,enabled:()=>!!t.popupElement(),layerEntry:t.layerEntry,isOutsidePressEnabled:()=>fe(t.layerEntry),isInside:e=>{if(de(t.layerEntry,e))return!0;let n=l(t.activeTriggerElement);return!!(n&&N(n,e)||t.descendantContains(e)||ne(e)&&e.closest(`[data-base-ui-navigation-menu-trigger]`))},createDetails:(e,n)=>j(e,n,l(t.activeTriggerElement)),onDismiss(e,n,r){t.setValue(null,r)}});let b={get open(){return t.open()},get transitionStatus(){return t.transitionStatus()},get side(){return n.side()},get align(){return n.align()},get anchorHidden(){return n.anchorHidden()}},w=()=>{let e=n.side(),i=e===`left`||e===(r()===`rtl`?`inline-end`:`inline-start`),a=e===`top`||i?{position:`absolute`,[e===`top`?`bottom`:`top`]:`0`,[i?`right`:`left`]:`0`}:{},o=t.transitionStatus()===`starting`?{transition:`none`}:void 0;return{...a,...o}},T=x(e,`id`,`ref`);return S(z,m({defaultTag:`nav`,state:b,get id(){return i()},tabindex:-1},()=>t.transition.dataAttrs,{get"data-side"(){return n.side()},get"data-align"(){return n.align()},get"data-anchor-hidden"(){return n.anchorHidden()?``:void 0}},T,{ref:[e.ref,e=>t.setPopupElement(e)],get baseStyle(){return w()}}))}function it(e){let t=G(),n=F(`NavigationMenu`);return S(I,{owner:`NavigationMenu`,get open(){return t.open},get disableStartingTransition(){return t.transitionStatus()===`starting`},state:{get open(){return t.open()},get side(){return n.side()},get align(){return n.align()},get uncentered(){return n.arrowUncentered()}},arrowProps:e})}function at(t){let n=G(),r=Ne(),[i,a]=e(),o=()=>!!t.active,s=()=>!!t.closeOnClick,c={element:i};f(i,e=>{if(e&&r)return r.registerItem(c)});let u={get active(){return o()}},d=e=>{l(s)&&n.setValue(null,j(L.linkPress,e,e.currentTarget))},p=()=>{if(!r)return;let e=l(r.items).indexOf(c);e>-1&&r.setActiveIndex(e)},h=Ve(),g=x(t,`active`,`closeOnClick`,`ref`,`onClick`,`onFocus`,`onBlur`);return S(z,m({defaultTag:`a`,state:u,get"aria-current"(){return o()?`page`:void 0},get"data-active"(){return o()?``:void 0}},g,{ref:[t.ref,e=>a(e)],get onClick(){return B(t.onClick,d)},get onFocus(){return B(t.onFocus,p)},get onBlur(){return B(t.onBlur,h)}}))}function ot(e){let t=q(),n=G(),r=()=>n.open()&&n.value()===t.value(),i={get open(){return r()}},a=x(e,`ref`,`children`);return S(z,m({defaultTag:`span`,state:i,"aria-hidden":`true`,get"data-popup-open"(){return r()?``:void 0}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get children(){return e.children??`▼`}}))}var st=T(`<ul class="m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1">`),ct=T(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),lt=T(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),ut=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),dt=T(`<li>`),ft=T(`<svg><path d="M12 6H4l4 4.5z">`);function pt(){return S(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(K,{class:`relative flex gap-px`,get children(){return[S(J,{get children(){return[S(Q,{class:gt,get children(){return[`Overview`,S(ot,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(ht,{})}})]}}),S(Z,{class:_t,get children(){var e=_(st);return w(e,S(u,{each:yt,children:e=>(()=>{var t=_(dt);return w(t,S(mt,{get href(){return e.href},class:vt,get children(){return[(()=>{var t=_(lt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(ut);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(J,{get children(){return[S(Q,{class:gt,get children(){return[`Handbook`,S(ot,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(ht,{})}})]}}),S(Z,{class:_t,get children(){var e=_(ct);return w(e,S(u,{each:bt,children:e=>(()=>{var t=_(dt);return w(t,S(mt,{get href(){return e.href},class:vt,get children(){return[(()=>{var t=_(lt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(ut);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(J,{get children(){return S(mt,{class:gt,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),S(We,{get children(){return S(qe,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(rt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(it,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(Xe,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function mt(e){return S(at,e)}function ht(e){var t=_(ft);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var gt=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,_t=`h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,vt=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,yt=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`},{href:`#about`,title:`About`,description:`Learn more about Base\xA0UI and our mission.`}],bt=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],xt=T(`<span class="m-0 mb-1 block text-sm leading-4 font-normal">Handbook`),St=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">How to use Base\xA0UI effectively.`),Ct=T(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),wt=T(`<ul class="m-0 grid list-none grid-cols-2 p-0 min-[640px]:grid-cols-[12rem_12rem]"><!$><!/><li>`),Tt=T(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),Et=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),Dt=T(`<li>`),Ot=T(`<svg><path d="M12 6H4l4 4.5z">`),kt=T(`<svg><path d="M6 12V4l4.5 4z">`);function At(){return S(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(K,{class:`relative flex gap-px`,get children(){return S(J,{get children(){return[S(Q,{class:Pt,get children(){return[`Overview`,S(ot,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Mt,{})}})]}}),S(Z,{class:Ft,get children(){var e=_(wt),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling;return w(e,S(u,{each:Lt,children:e=>(()=>{var t=_(Dt);return w(t,S(jt,{get href(){return e.href},class:It,get children(){return[(()=>{var t=_(Tt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Et);return w(t,o(()=>e.description)),t})()]}})),t})()}),n,r),w(i,S(Ae,{orientation:`vertical`,get children(){return[S(K,{get children(){return S(J,{get children(){return[S(Q,{class:It,get children(){return[_(xt),_(St),S(ot,{class:`absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center justify-center transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Nt,{})}})]}}),S(Z,{class:Ft,get children(){var e=_(Ct);return w(e,S(u,{each:Rt,children:e=>(()=>{var t=_(Dt);return w(t,S(jt,{get href(){return e.href},class:It,get children(){return[(()=>{var t=_(Tt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Et);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}})}}),S(We,{get children(){return S(qe,{sideOffset:8,alignOffset:-8,align:`end`,side:`right`,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(rt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return S(Xe,{class:`relative h-full w-full overflow-hidden`})}})}})}})]}})),e}})]}})}}),S(We,{get children(){return S(qe,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(rt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(it,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(Xe,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function jt(e){return S(at,e)}function Mt(e){var t=_(Ot);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}function Nt(e){var t=_(kt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var Pt=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,Ft=`h-full w-[calc(100vw_-_40px)] p-2 min-[500px]:w-max min-[500px]:min-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,It=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,Lt=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`}],Rt=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],zt=T(`<div class="grid grid-cols-1 overflow-hidden overflow-clip min-[700px]:grid-cols-[13rem_minmax(0,1fr)]"><!$><!/><!$><!/>`),Bt=T(`<div class="flex flex-col gap-4 p-4 text-neutral-950 dark:text-white"><div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400"></p></div><ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),Vt=T(`<span class="text-sm leading-4 font-normal text-neutral-950 dark:text-white">`),Ht=T(`<span class="text-sm text-neutral-500 dark:text-neutral-400">`),Ut=T(`<div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400">`),Wt=T(`<ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),Gt=T(`<h5 class="m-0 text-sm leading-4 font-normal">`),Kt=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),qt=T(`<li>`),Jt=T(`<svg><path d="M12 6H4l4 4.5z">`);function Yt(t){let[n,r]=e(!0);return f(()=>t,e=>{if(typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(e);r(t.matches);let n=()=>r(t.matches);return t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)}),n}function Xt(){let e=Yt(`(min-width: 700px)`);return S(Ae,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(K,{class:`relative flex gap-px`,get children(){return[S(J,{get children(){return[S(Q,{class:$t,get children(){return[`Product`,S(ot,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Qt,{})}})]}}),S(Z,{class:tn,get children(){return S(Ae,{class:`overflow-hidden overflow-clip text-neutral-950 dark:text-white`,get orientation(){return e()?`vertical`:`horizontal`},defaultValue:`developers`,get children(){var e=_(zt),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,s]=g(i.nextSibling);return w(e,S(K,{class:`m-0 flex list-none flex-row gap-1 overflow-x-auto p-2 min-[700px]:h-[var(--popup-height)] min-[700px]:flex-col min-[700px]:gap-px min-[700px]:overflow-x-visible min-[700px]:overflow-y-clip min-[700px]:border-r min-[700px]:border-r-neutral-950 min-[700px]:transition-[height] min-[700px]:duration-[var(--duration)] min-[700px]:ease-[var(--easing)] dark:min-[700px]:border-r-white`,get children(){return S(u,{each:sn,children:e=>S(J,{get value(){return e.value},get children(){return[S(Q,{class:rn,get children(){return[(()=>{var t=_(Vt);return w(t,o(()=>e.label)),t})(),(()=>{var t=_(Ht);return w(t,o(()=>e.hint)),t})()]}}),S(Z,{class:an,get children(){return[(()=>{var t=_(Ut),n=t.firstChild,r=n.nextSibling;return w(n,o(()=>e.title)),w(r,o(()=>e.description)),t})(),(()=>{var t=_(Wt);return w(t,S(u,{get each(){return e.links},children:e=>(()=>{var t=_(qt);return w(t,S(Zt,{class:on,get href(){return e.href},get children(){return[(()=>{var t=_(Gt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Kt);return w(t,o(()=>e.description)),t})()]}})),t})()})),t})()]}})]}})})}}),n,r),w(e,S(Xe,{class:`relative min-h-[16.5rem] overflow-hidden border-t border-neutral-950 min-[700px]:border-t-0 dark:border-white`}),a,s),e}})}})]}}),S(J,{get children(){return[S(Q,{class:$t,get children(){return[`Learn`,S(ot,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Qt,{})}})]}}),S(Z,{class:nn,get children(){var e=_(Bt),t=e.firstChild,n=t.firstChild,r=n.nextSibling,i=t.nextSibling;return w(n,o(()=>cn.title)),w(r,o(()=>cn.description)),w(i,S(u,{each:ln,children:e=>(()=>{var t=_(qt);return w(t,S(Zt,{class:on,get href(){return e.href},get children(){return[(()=>{var t=_(Gt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Kt);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(J,{get children(){return S(Zt,{class:$t,href:`#releases`,children:`Releases`})}}),S(J,{get children(){return S(Zt,{class:$t,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),S(We,{get children(){return S(qe,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(rt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[ending-style]:transition-[opacity,scale] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(it,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(Xe,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function Zt(e){return S(at,e)}function Qt(e){var t=_(Jt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var $t=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,en=`h-full w-[calc(100vw_-_40px)] transition-[opacity,translate] duration-[calc(var(--duration)*0.5),var(--duration)] ease-[ease,cubic-bezier(0.4,0,0.2,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[calc(var(--duration)*0.5)] data-[ending-style]:ease-[ease] data-[starting-style]:data-[activation-direction=left]:translate-x-[-2rem] data-[starting-style]:data-[activation-direction=right]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=left]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=right]:translate-x-[-2rem]`,tn=`${en} p-0 min-[700px]:[width:min(675px,calc(100vw-40px))]`,nn=`${en} p-0 min-[700px]:[width:min(500px,calc(100vw-40px))]`,rn=`m-0 flex w-full min-w-[10rem] flex-col items-start gap-1 border-0 bg-transparent p-2 text-left text-inherit hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,an=`flex h-full translate-x-0 flex-col gap-4 p-4 min-[700px]:blur-0 transition-[opacity,translate,filter] duration-[var(--duration)] ease-[var(--easing)] min-[700px]:duration-[calc(var(--duration)*1.35)] min-[700px]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:opacity-0 data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%] min-[700px]:data-[starting-style]:data-[activation-direction=up]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=down]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=up]:translate-y-[-72px] min-[700px]:data-[starting-style]:data-[activation-direction=down]:translate-y-[72px] min-[700px]:data-[starting-style]:blur-[2px] min-[700px]:data-[ending-style]:data-[activation-direction=up]:translate-y-[72px] min-[700px]:data-[ending-style]:data-[activation-direction=down]:translate-y-[-72px] min-[700px]:data-[ending-style]:blur-[2px]`,on=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,sn=[{value:`developers`,label:`Developers`,hint:`Go from idea to UI faster.`,title:`Build product UI without giving up control`,description:`Start with accessible parts and shape them to your app instead of working around a preset design system.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Install Base UI and get your first interactive primitive on screen fast.`},{href:`#composition`,title:`Composition`,description:`Wrap and combine parts to match your product structure without hacks.`}]},{value:`systems`,label:`Design Systems`,hint:`Keep patterns aligned across teams.`,title:`Turn shared standards into working components`,description:`Connect tokens, states, and accessibility rules once, then give every product team the same solid starting point.`,links:[{href:`#styling`,title:`Styling`,description:`Map tokens and component states to your own CSS or utility setup.`},{href:`#accessibility`,title:`Accessibility`,description:`Review keyboard support and semantic defaults before anything ships.`},{href:`#tooltip`,title:`Tooltip`,description:`Set one clear pattern for lightweight help, hints, and field guidance.`},{href:`#popover`,title:`Popover`,description:`Handle richer anchored panels like menus, inspectors, and onboarding.`}]},{value:`managers`,label:`Engineering Leads`,hint:`Roll out shared UI without drag.`,title:`Give squads clear defaults and room to move`,description:`Use the docs to align on quality bars, upgrades, and extension points while still leaving teams space to customize.`,links:[{href:`#releases`,title:`Releases`,description:`Track version changes and migration notes before upgrades surprise teams.`},{href:`#typescript`,title:`TypeScript`,description:`See how the primitives type custom wrappers and shared abstractions.`},{href:`#forms`,title:`Forms`,description:`Standardize validation and field patterns teams reach for constantly.`}]},{value:`startups`,label:`Startups`,hint:`Ship polished basics while things change.`,title:`Get sturdy UI foundations in place early`,description:`Cover the hard interaction details now so your team can spend more time on the product ideas that actually differentiate you.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Get the package installed and your first component working in minutes.`},{href:`#menu`,title:`Menu`,description:`Add action menus with keyboard support and focus handling already done.`},{href:`#dialog`,title:`Dialog`,description:`Launch settings or upgrade flows without rebuilding focus management.`}]}],cn={title:`Where teams usually start`,description:`These are the docs people reach for first when they are turning a prototype into shared UI.`},ln=[{href:`#accessibility`,title:`Accessibility handbook`,description:`Take a practical pass over focus order, semantics, and keyboard support.`},{href:`#composition`,title:`Composition handbook`,description:`Learn when to wrap parts, share behavior, and expose flexible APIs.`},{href:`#styling`,title:`Styling handbook`,description:`Apply tokens and state styles without fighting the underlying markup.`}],$=te(`# Navigation Menu

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the navigation menu.
Renders a \`<nav>\` element at the root, or \`<div>\` element when nested.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| actionsRef | \`((actions: NavigationMenuRootActions) => void) \\| { current: NavigationMenuRootActions \\| null }\` | - | A ref to imperative actions. - \`unmount\`: Ends the closing phase of the navigation menu popup after an externally controlled closing animation finishes. Call \`preventUnmountOnClose()\` in \`onValueChange\` first, otherwise the navigation menu popup completes closing on its own. Whether it leaves the DOM is decided by \`keepMounted\` on the portal. - \`close\`: Closes the navigation menu imperatively when called. |
| onOpenChangeComplete | \`((open: boolean) => void)\` | - | Event handler called after any animations complete when the navigation menu is closed. |
| value | \`Value \\| null\` | \`null\` | The controlled value of the navigation menu item that should be currently open. When non-nullish, the menu will be open. When nullish, the menu will be closed. To render an uncontrolled navigation menu, use the \`defaultValue\` prop instead. |
| defaultValue | \`Value \\| null\` | \`null\` | The uncontrolled value of the item that should be initially selected. To render a controlled navigation menu, use the \`value\` prop instead. |
| onValueChange | \`((value: Value \\| null, eventDetails: NavigationMenuRootChangeEventDetails) => void)\` | - | Callback fired when the value changes. |
| delay | \`number\` | \`50\` | How long to wait before opening the navigation popup. Specified in milliseconds. |
| closeDelay | \`number\` | \`50\` | How long to wait before closing the navigation popup. Specified in milliseconds. |
| orientation | \`'horizontal' \\| 'vertical'\` | \`'horizontal'\` | The orientation of the navigation menu. |
| class | \`ClassValue \\| ((state: NavigationMenuRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### List

Contains a list of navigation menu items.
Renders a \`<ul>\` element.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuListState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Item

An individual navigation menu item.
Renders a \`<li>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`any\` | - | A unique value that identifies this navigation menu item. If no value is provided, a unique ID will be generated automatically. Use when controlling the navigation menu programmatically. |
| class | \`ClassValue \\| ((state: NavigationMenuItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuItemState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuContentState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Content Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the content begins animating in. |
| data-ending-style | - | Present when the content is animating out. |
| data-activation-direction | 'left' | 'right' | 'up' | 'down' | Which direction another trigger was activated from. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPortalState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPositionerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to the specified side. |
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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuViewportState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Backdrop

A backdrop for the navigation menu popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NavigationMenuBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NavigationMenuBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuBackdropState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuPopupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to the specified side. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuLinkState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NavigationMenuIconState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Icon Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the navigation menu is open and the item is active. |
`,[`Root`,`List`,`Item`,`Content`,`Trigger`,`Portal`,`Positioner`,`Viewport`,`Backdrop`,`Popup`,`Arrow`,`Link`,`Icon`]);function un(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`},ee(),e.components),{CodeBlock:n,Demo:r}=t;return r||fn(`Demo`,!0),n||fn(`CodeBlock`,!0),D(O,{children:[E(r,{preview:E(pt,{}),title:`BasicNavigationMenu.tsx`,children:E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
] as const`,lang:`tsx`,title:`BasicNavigationMenu.tsx`})}),`
`,E(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,E(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { NavigationMenu } from '@subf/ui/navigation-menu'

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
)`,lang:`tsx`,title:`Anatomy`}),`
`,E(t.h2,{id:`examples`,children:`Examples`}),`
`,E(t.h3,{id:`nested-submenus`,children:`Nested submenus`}),`
`,D(t.p,{children:[`Nest a `,E(t.code,{children:`<NavigationMenu.Root>`}),` inside `,E(t.code,{children:`<NavigationMenu.Content>`}),` to build multi-level navigation flyouts.`]}),`
`,E(r,{preview:E(At,{}),title:`NavigationMenuNested.tsx`,children:E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
] as const`,lang:`tsx`,title:`NavigationMenuNested.tsx`})}),`
`,E(t.h3,{id:`nested-inline-submenus`,children:`Nested inline submenus`}),`
`,D(t.p,{children:[`For second-level navigation that stays inside the same popup panel, omit the nested `,E(t.code,{children:`<NavigationMenu.Portal>`}),` and render only `,E(t.code,{children:`List`}),` + `,E(t.code,{children:`Viewport`}),` with a `,E(t.code,{children:`defaultValue`}),`.`]}),`
`,E(r,{preview:E(Xt,{}),title:`NavigationMenuNestedInline.tsx`,children:E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
] as const`,lang:`tsx`,title:`NavigationMenuNestedInline.tsx`})}),`
`,E(t.h3,{id:`custom-links`,children:`Custom links`}),`
`,D(t.p,{children:[`The `,E(t.code,{children:`<NavigationMenu.Link>`}),` part renders an `,E(t.code,{children:`<a>`}),` element by default, which `,E(t.code,{children:`@solidjs/router`}),` intercepts automatically for client-side navigation. You can also wrap it with preloading or custom link logic using the `,E(t.code,{children:`render`}),` prop.`]}),`
`,E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { usePreloadRoute } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/router'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { usePreloadRoute } from '@solidjs/router'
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
}`,lang:`tsx`,title:`Solid Router example`}),`
`,E(t.h3,{id:`large-menus`,children:`Large menus`}),`
`,E(t.p,{children:`When you have large menu content that doesn't fit in the viewport in some cases, you usually have two choices:`}),`
`,D(t.ol,{children:[`
`,E(t.li,{children:`Compress the navigation menu content`}),`
`]}),`
`,D(t.p,{children:[`You can change the layout of the navigation menu to render less content or be more compact by reducing the space it takes up.
If your content is flexible, you can use the `,E(t.code,{children:`max-height`}),` property on `,E(t.code,{children:`.Popup`}),` to limit the height of the navigation menu to let it compress itself while preventing overflow.`]}),`
`,E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Content,
.Popup {
  max-height: var(--available-height);
}`,lang:`css`,title:`Compact layout`}),`
`,D(t.ol,{start:`2`,children:[`
`,E(t.li,{children:`Make the navigation menu scrollable`}),`
`]}),`
`,E(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  overflow-y</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">auto</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Content,
.Popup {
  max-height: var(--available-height);
}

.Content {
  overflow-y: auto;
}`,lang:`css`,title:`Scrollable layout`}),`
`,D(t.p,{children:[`Native scrollbars are visible while transitioning content, so we recommend using the `,E(t.a,{href:`/components/scroll-area`,children:`Scroll Area`}),` component instead of native scrollbars to keep them hidden, which also allows the `,E(t.code,{children:`Arrow`}),` to be centered correctly.`]}),`
`,E(t.h2,{id:`closing-animations`,children:`Closing animations`}),`
`,D(t.p,{children:[`The popup stays rendered until its closing animation finishes.
See `,E(t.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.
For Navigation Menu, call `,E(t.code,{children:`eventDetails.preventUnmountOnClose()`}),` in `,E(t.code,{children:`onValueChange`}),` when the value becomes `,E(t.code,{children:`null`}),`, and use `,E(t.code,{children:`actionsRef.current.close()`}),` instead of setting `,E(t.code,{children:`value`}),` to `,E(t.code,{children:`null`}),` directly.`]}),`
`,E(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,E(t.h3,{id:`root`,children:`Root`}),`
`,E($.Root,{}),`
`,E(t.h3,{id:`list`,children:`List`}),`
`,E($.List,{}),`
`,E(t.h3,{id:`item`,children:`Item`}),`
`,E($.Item,{}),`
`,E(t.h3,{id:`trigger`,children:`Trigger`}),`
`,E($.Trigger,{}),`
`,E(t.h3,{id:`icon`,children:`Icon`}),`
`,E($.Icon,{}),`
`,E(t.h3,{id:`content`,children:`Content`}),`
`,E($.Content,{}),`
`,E(t.h3,{id:`link`,children:`Link`}),`
`,E($.Link,{}),`
`,E(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,E($.Backdrop,{}),`
`,E(t.h3,{id:`portal`,children:`Portal`}),`
`,E($.Portal,{}),`
`,E(t.h3,{id:`positioner`,children:`Positioner`}),`
`,E($.Positioner,{}),`
`,E(t.h3,{id:`popup`,children:`Popup`}),`
`,E($.Popup,{}),`
`,E(t.h3,{id:`viewport`,children:`Viewport`}),`
`,E($.Viewport,{}),`
`,E(t.h3,{id:`arrow`,children:`Arrow`}),`
`,E($.Arrow,{})]})}function dn(e={}){let{wrapper:t}=Object.assign({},ee(),e.components);return t?E(t,Object.assign({},e,{children:E(un,e)})):un(e)}function fn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var pn=e=>{let t=ee();return S(t.DocPage,{routePath:`/components/navigation-menu`,title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`,packagePath:`@subf/ui/navigation-menu`,baseUiHref:`https://base-ui.com/react/components/navigation-menu`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Nested submenus`,slug:`nested-submenus`},{depth:3,text:`Nested inline submenus`,slug:`nested-inline-submenus`},{depth:3,text:`Custom links`,slug:`custom-links`},{depth:3,text:`Large menus`,slug:`large-menus`},{depth:2,text:`Closing animations`,slug:`closing-animations`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`}],get children(){return S(dn,e)}})},mn={},hn={title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`,package:`@subf/ui/navigation-menu`,baseUi:`https://base-ui.com/react/components/navigation-menu`};export{pn as default,hn as frontmatter,mn as route};