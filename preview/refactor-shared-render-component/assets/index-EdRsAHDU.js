import{$ as e,D as t,G as n,I as r,Kt as i,L as a,M as o,N as s,O as c,Ot as l,U as u,X as d,Y as f,a as p,at as m,c as h,g,h as _,j as v,k as y,m as ee,ot as b,p as x,q as S,st as C,w,z as T}from"./base-DkqqqTY3.js";import{i as E,n as D,r as O,t as k}from"./mdx-CNRsa41O.js";import{t as te}from"./createTypes-CDp_WRWC.js";import{t as A}from"./create-context-provider-dViKbuMc.js";import{t as ne}from"./controllable-value-CEVK3T42.js";import{t as j}from"./event-details-bAch4_7V.js";import{t as M}from"./event-listener-DF01zb1S.js";import{a as N,c as re,n as P,o as ie,r as F,s as I,t as L}from"./dom-C6hbTMul.js";import{i as R,n as ae,r as oe}from"./overlay-stack-BsoMgyi8.js";import{t as z}from"./safe-polygon-CIoKSyCh.js";import{t as B}from"./reasons-9a1L_1WR.js";import{t as V}from"./render-BqcrkZcY.js";import{t as se}from"./timeout-manager--tQO-Oak.js";import{t as ce}from"./transition-status-WneMpzbx.js";import{t as le}from"./composite-Cw846sAX.js";import{n as ue}from"./direction-context-CkKck2RT.js";import{t as H}from"./events-oAW4gp05.js";import{r as de,t as U}from"./utils-C5qus9F2.js";import{n as fe,t as pe}from"./button-behavior-B7VzTS-w.js";import{i as me,n as he,r as ge,t as W}from"./placement-CzOw0ydH.js";import{t as G}from"./outside-press-DODOo7Vx.js";var _e=`--positioner-width`,K=`--positioner-height`,ve=`data-base-ui-navigation-menu-trigger`,ye=`--popup-width`,be=`--popup-height`;function xe(e,t,n){e.style.setProperty(ye,`${t}px`),e.style.setProperty(be,`${n}px`)}function Se(e,t,n){e.style.setProperty(_e,`${t}px`),e.style.setProperty(K,`${n}px`)}function Ce(e,t,n,r){xe(e,n,r),Se(t,n,r)}var[we,,Te]=A(`NavigationMenuRoot`);function q(e){let t=Te();if(t===void 0&&!e)throw Error(`Base UI: NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>.`);return t}var Ee=new Set([B.triggerHover,B.outsidePress,B.focusOut]);function J(n){let r=Te(),i=()=>r!=null,a=()=>n.delay??50,o=()=>n.closeDelay??50,s=()=>n.orientation??`horizontal`,[c,u]=ne({value:()=>n.value,defaultValue:()=>n.defaultValue===void 0?null:n.defaultValue,onChange(e,t){n.onValueChange?.(e,t)}}),p=()=>c()!==void 0&&c()!==null,[h,g]=e(),[_,v]=e(),[y,ee]=e(),[x,w]=e(),[T,E]=e(),[D,O]=e(null),[k,te]=e(null),[A,N]=e(),re=()=>{let e=k();return e!==null&&e.v===c()},ie=e=>{te(e?{v:l(c)}:null)},F,ae=()=>F?F():`bottom`,oe=e=>{F=e},le=new Set,[ue,H]=e(0),de=(e,t)=>{let n={getValue:e,element:t};return le.add(n),H(e=>e+1),()=>{le.delete(n),H(e=>e+1)}},U=d(()=>{ue();let e=c();if(e!=null){for(let t of le)if(t.getValue()===e)return t.element}}),fe=new Set,[pe,me]=e(0),he=(e,t)=>{let n={getValue:e,element:t};return fe.add(n),me(e=>e+1),()=>{fe.delete(n),me(e=>e+1)}},ge=d(()=>{pe();let e=c();if(e==null)return null;for(let t of fe)if(t.getValue()===e)return t.element;return null}),W,G=null,ve;f(U,e=>{e&&(G=e)}),f(y,e=>{e&&(ve=e)});let ye={current:null},be={current:null},xe={current:null},Se={current:null},q={abortController:null,owner:null},J=d(e=>{let t=p();return e===void 0?0:t?e+1:e}),[De,Oe]=e(-1),[ke,Ae]=e(-1),je=()=>!p()&&De()===J(),Me=()=>!p()&&ke()===J(),Ne=ce({open:p}),Y=()=>Me()&&!p()?!1:!p()&&je()?!0:Ne.mounted(),Pe=()=>!p()&&je()&&!Me()?`ending`:Ne.transitionStatus(),Fe={mounted:Y,transitionStatus:Pe,dataAttrs:{get"data-open"(){return p()?``:void 0},get"data-closed"(){return p()?void 0:``},get"data-starting-style"(){return Pe()===`starting`?``:void 0},get"data-ending-style"(){return Pe()===`ending`?``:void 0}},registerElement:Ne.registerElement},Ie=()=>{let e=l(h),t=l(y)??ve,r=e?.ownerDocument??t?.ownerDocument??document,i=P(r);if(!(W&&Ee.has(W))&&I(G)&&t!=null&&(i===(t.ownerDocument??r).body||i!=null&&L(t,i))){try{G.focus({preventScroll:!0})}catch{G.focus()}G=void 0}n.onOpenChangeComplete?.(!1),O(null),W=void 0,ve=void 0},Le=l(Y);f(Y,e=>{Le&&!e&&Ie(),Le=e}),f(()=>({isOpen:p(),popup:y(),positioner:_()}),({isOpen:e,popup:t,positioner:n})=>{if(e||!t||!n)return;let r=Number.parseFloat(n.style.getPropertyValue(_e)),i=Number.parseFloat(n.style.getPropertyValue(K));r>0&&i>0&&Ce(t,n,r,i)}),f(T,e=>{if(e)return Ne.registerElement(e)});let Re={contentElement:()=>l(()=>y()??x()),triggerElement:()=>l(()=>U()??h())};f(p,e=>{if(e)return R(Re)});let ze=new Set,Be=e=>(ze.add(e),()=>{ze.delete(e)}),Ve=e=>{if(!e)return!1;for(let t of ze)if(t.contains(e))return!0;return!1},He=()=>{for(let e of ze)if(e.isOpen())return!0;return!1};if(r){let e=r.registerChildRoot({contains(e){let t=l(h),n=l(y),r=l(x);return!!(t&&L(t,e)||n&&L(n,e)||r&&L(r,e)||Ve(e))},isOpen:()=>l(p)});C(e)}let Ue=se(),X=se(),We=null,Ge=null,Ke=null,qe,Z=()=>{qe?.(),qe=void 0,We&&=(We.style.pointerEvents=``,null),Ge&&=(Ge.style.pointerEvents=``,null),Ke&&=(Ke.style.pointerEvents=``,null)},Je=(e,t,n,r=`bottom`,i)=>{Z(),We=e,Ge=t,Ke=n,e.style.pointerEvents=`none`,t.style.pointerEvents=`auto`,n.style.pointerEvents=`auto`;let a=e.ownerDocument;qe=M(a,`mousemove`,e=>{let a=e.target;if(a&&L(n,a)){Z();return}let o=t.getBoundingClientRect();if(o.width>0&&o.height>0&&e.clientX>=o.left&&e.clientX<=o.right&&e.clientY>=o.top&&e.clientY<=o.bottom)return;let s=n.getBoundingClientRect();s.width<=0&&s.height<=0?Z():z(e,r,t,n,i,2)||Z()},!0)};C(()=>{Ue.clear(),X.clear(),Z()}),f(p,e=>{e||(Ue.clear(),X.clear(),Z())});let Ye=(e,t)=>{e??(W=t.reason);let n=!1,a=Object.assign(t,{preventUnmountOnClose(){n=!0}}),o=l(c);(e===o||u(e,a)||!a.isCanceled)&&(e==null?(o!=null&&Oe(n?l(J):-1),O(null)):N(t.reason),i()&&e==null&&t.reason===B.linkPress&&r&&r.setValue(null,t))},Q=()=>{Ue.clear()},Xe=()=>{X.clear(),r?.onChildHoverEnter()},Ze=(e,t,n,i)=>{X.clear(),r?.onChildHoverEnter(),t<=0?(Ue.clear(),Ye(e,j(B.triggerHover,n,i))):Ue.start(t,()=>{Ye(e,j(B.triggerHover,n,i))})},Qe=(e,t,n)=>{Ue.clear();let i=()=>{He()||(Ye(null,j(B.triggerHover,t,n)),r?.onChildHoverLeave(t))};e<=0?(X.clear(),i()):X.start(e,i)},$e=()=>{X.clear(),r?.onChildHoverEnter()},et=e=>{if(!l(p))return;let t=e.relatedTarget,n=l(h),r=l(y);t&&(n&&L(n,t)||r&&L(r,t)||Ve(t))||Qe(l(o),e)},tt={unmount:()=>{l(p)||(Oe(-1),Ae(l(J)))},close:()=>Ye(null,j(B.imperativeAction))};f(()=>n.actionsRef,e=>{if(e)return typeof e==`function`?e(tt):e.current=tt,()=>{typeof e!=`function`&&(e.current=null)}});let nt={open:p,value:c,setValue:Ye,mounted:Y,transitionStatus:Pe,transition:Fe,rootElement:h,setRootElement:g,positionerElement:_,setPositionerElement:v,popupElement:y,setPopupElement:ee,viewportElement:x,setViewportElement:w,viewportTargetElement:T,setViewportTargetElement:E,activeTriggerElement:U,registerTrigger:de,prevTriggerElement:()=>G,setPrevTriggerElement:e=>{G=e},currentContentElement:ge,registerContent:he,activationDirection:()=>p()?D():null,setActivationDirection:O,nested:i,delay:a,closeDelay:o,orientation:s,viewportInert:re,setViewportInert:ie,side:ae,setSideGetter:oe,openReason:A,setOpenReason:N,beforeInsideRef:ye,afterInsideRef:be,beforeOutsideRef:xe,afterOutsideRef:Se,popupAutoSizeResetRef:q,layerEntry:Re,scheduleHoverOpen:Ze,cancelHoverOpen:Q,scheduleHoverClose:Qe,cancelHoverClose:Xe,blockOutsidePointerEvents:Je,restoreOutsidePointerEvents:Z,registerChildRoot:Be,descendantContains:Ve,hasOpenChild:He,onChildHoverEnter:$e,onChildHoverLeave:et},rt=()=>({open:p(),nested:i()}),it=b(n,`defaultValue`,`value`,`onValueChange`,`actionsRef`,`delay`,`closeDelay`,`orientation`,`onOpenChangeComplete`,`render`,`class`,`style`,`ref`);return S(we,{value:nt,get children(){return S(V,m({get defaultTag(){return i()?`div`:`nav`},get render(){return n.render},state:rt},it,{ref:[n.ref,e=>g(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(rt()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(rt()):n.style}}))}})}var[De,Oe,ke]=A(`NavigationMenuComposite`);function Ae(e){let n=q(),r=ue(),i=le({orientation:n.orientation,direction:r,loop:()=>!1,manageFocus:()=>!0}),a=e=>{if(n.nested())return;e.defaultPrevented||i.handleKeyDown(e);let t=l(n.orientation);(t===`horizontal`&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)||t===`vertical`&&(e.key===`ArrowUp`||e.key===`ArrowDown`))&&e.stopPropagation()},o=()=>({open:n.open()}),s=b(e,`render`,`class`,`style`,`ref`,`onKeyDown`),c=()=>S(V,m({defaultTag:`ul`,get render(){return e.render},state:o},s,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(o()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(o()):e.style},get onKeyDown(){return H(e.onKeyDown,a)}}));return t(()=>t(()=>!n.nested())()?S(De,{value:i,get children(){return c()}}):c())}var[je,,Me]=A(`NavigationMenuItem`);function Ne(){let e=Me();if(!e)throw Error(`Base UI: NavigationMenuItem parts must be used within a <NavigationMenu.Item>.`);return e}function Y(e){let n=de(void 0,`nav-item`),r=()=>e.value===void 0?n():e.value,i=b(e,`value`,`render`,`class`,`style`,`ref`);return S(je,{value:{value:r},get children(){return S(V,m({defaultTag:`li`,get render(){return e.render}},i,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(U):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(U):e.style}}))}})}var Pe=`data-base-ui-focus-guard`,Fe={position:`fixed`,top:`0`,left:`0`,width:`1px`,height:`1px`,padding:`0`,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,"white-space":`nowrap`,border:`0`},Ie=`a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]`;function Le(e){return Array.from(e.children).find(e=>e.localName===`summary`)}function Re(e){if(!e||!I(e)||!e.matches(Ie))return!1;let t=e.localName;return t===`summary`?e.parentElement!==null&&e.parentElement.localName===`details`&&Le(e.parentElement)===e:t===`details`?Le(e)===void 0:t!==`input`||e.type!==`hidden`}function ze(e){if(!Re(e)||!e.isConnected||e.matches(`:disabled`))return!1;for(let t of F(e)){let n=t!==e,r=t.localName===`slot`;if(t.hasAttribute(`inert`)||t.inert===!0||t.hasAttribute(`hidden`)||n&&t.localName===`details`&&!t.open&&!L(Le(t)??t,e))return!1;if(!r){let e=t.ownerDocument.defaultView?.getComputedStyle(t);if(e?.display===`none`||!n&&(e?.visibility===`hidden`||e?.visibility===`collapse`))return!1}}return!0}function Be(e){let t=e.tabIndex;if(t<0){let t=e.localName;if(t===`details`||t===`audio`||t===`video`||e.isContentEditable)return 0}return t}function Ve(e){if(e.localName!==`input`)return null;let t=e;return t.type===`radio`&&t.name!==``?t:null}function He(e,t){let n=Ve(e);if(!n)return!0;let r=t.find(e=>{let t=Ve(e);return t?.name===n.name&&t.form===n.form&&t.checked});return r?r===n:t.find(e=>{let t=Ve(e);return t?.name===n.name&&t.form===n.form})===n}function Ue(e){return ze(e)&&Be(e)>=0}function X(e){let t=N(e).filter(ze);return t.filter(e=>Be(e)>=0&&He(e,t))}function We(e,t){let n=X(e),r=n.length;if(r===0)return;let i=P(e.ownerDocument),a=i?n.indexOf(i):-1;return n[a===-1?t===1?0:r-1:a+t]}function Ge(e){return e?We(e.ownerDocument.body,1)??e:null}function Ke(e){return e?We(e.ownerDocument.body,-1)??e:null}function qe(e,t,n){if(!e)return null;let r=N(e.ownerDocument.body).filter(Re),i=r.indexOf(e);if(i===-1)return null;let a=r.filter(ze);for(let e=1;e<r.length;e+=1){let o=r[(i+t*e+r.length)%r.length];if(o&&(!n||!L(n,o))&&Ue(o)&&He(o,a))return o}return r[i]??null}function Z(e,t){let n=t??e.currentTarget,r=e.relatedTarget;return!n||!re(r)||!L(n,r)}function Je(e){let t=X(e);for(let e of t)e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)}function Ye(e){let t=N(e).filter(e=>I(e)&&e.matches(`[data-tabindex]`));for(let e of t){let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute(`tabindex`,t):e.removeAttribute(`tabindex`)}}function Q(r){let i=q(),a=Ne(),o=ue(),s=()=>!!r.keepMounted,c=()=>i.mounted()&&i.value()===a.value(),[l,u]=e(),[h,g]=e(!1),_=ce({open:c}),v=()=>_.mounted()&&i.mounted(),y=()=>i.viewportTargetElement()??i.viewportElement(),ee=d(e=>!!(e||s()&&y())),x=le({orientation:()=>`both`,direction:o,loop:()=>!1,manageFocus:()=>!0}),C=()=>({open:c(),transitionStatus:_.transitionStatus(),activationDirection:i.activationDirection()}),w=e=>{let t=e.target;ie(t)&&t.hasAttribute(`data-base-ui-focus-guard`)||g(!0)},T=e=>{let t=e.currentTarget,n=e.relatedTarget;re(n)&&L(t,n)||g(!1)},E=e=>{e.defaultPrevented||x.handleKeyDown(e)},D=()=>{let e=!c()&&v(),t=typeof r.style==`function`?r.style(C()):r.style;return e?typeof t==`string`?`position:absolute;top:0;left:0;${t}`:{position:`absolute`,top:`0`,left:`0`,...t}:t},O=b(r,`keepMounted`,`render`,`class`,`style`,`ref`,`onFocus`,`onBlur`,`onKeyDown`),k=e=>S(De,{value:x,get children(){return S(V,m({defaultTag:`div`,get render(){return r.render},state:C,hidden:e?!0:void 0,get inert(){return!c()&&v()&&!h()?!0:void 0},get"data-open"(){return c()?``:void 0},get"data-closed"(){return c()?void 0:``},get"data-starting-style"(){return _.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return _.transitionStatus()===`ending`?``:void 0},get"data-activation-direction"(){return i.activationDirection()??void 0}},O,{ref:[r.ref,e=>u(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(C()):r.class},get style(){return D()},get onFocus(){return H(r.onFocus,w)},get onBlur(){return H(r.onBlur,T)},get onKeyDown(){return H(r.onKeyDown,E)}}))}}),te=()=>s()&&!y()&&!ee(),A=()=>!!y()&&(v()||s());return f(()=>te()||A()?l():void 0,e=>{if(!e)return;let t=_.registerElement(e),n=i.registerContent(a.value,e);return()=>{t(),n()}}),[S(n,{get when(){return te()},get children(){return k(!0)}}),t(()=>t(()=>!!A())()?S(p,{get mount(){return y()},get children(){return k(s()&&!v())}}):void 0)]}function Xe(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n=Number.parseFloat(t.width)||0,r=Number.parseFloat(t.height)||0,i=I(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r;return(Math.round(n)!==a||Math.round(r)!==o)&&(n=a,r=o),{width:n,height:r}}function Ze(){let e=q();return function(t){let n=l(e.positionerElement),r=l(e.popupElement),i=l(e.rootElement),a=t.currentTarget,o=re(t.relatedTarget)?t.relatedTarget:null;!n||!r||a&&L(r,a)||o&&L(r,o)||i&&o&&L(i,o)||e.descendantContains(o)||e.setValue(null,j(B.focusOut,t))}}var Qe=T(`<button>`),$e=T(`<span>`),et={width:0,height:0};function tt(e){e.style.setProperty(ye,`auto`),e.style.setProperty(be,`auto`)}function nt(e,t){return e.style.removeProperty(ye),e.style.removeProperty(be),t.style.removeProperty(_e),t.style.removeProperty(K),Xe(e)}function rt(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.left+r.width/2-(n.left+n.width/2),a=r.top+r.height/2-(n.top+n.height/2);return Math.abs(i)>=Math.abs(a)?i>=0?`right`:`left`:a>=0?`bottom`:`top`}function it(){let e;return{request(t){e!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(e),typeof requestAnimationFrame==`function`?e=requestAnimationFrame(()=>{e=void 0,t()}):t()},cancel(){e!==void 0&&typeof cancelAnimationFrame==`function`&&(cancelAnimationFrame(e),e=void 0)}}}function at(e,t,n){let r=()=>{n?.aborted||t()};if(typeof e.getAnimations!=`function`){r();return}let i=()=>{if(n?.aborted)return;let t=e.getAnimations().filter(e=>{let t=e.effect?.getComputedTiming();return!t||Number.isFinite(t.duration)});t.length===0?r():Promise.allSettled(t.map(e=>e.finished)).then(()=>{r()})};if(typeof requestAnimationFrame==`function`){let e=requestAnimationFrame(i);n?.addEventListener(`abort`,()=>{cancelAnimationFrame(e)},{once:!0})}else queueMicrotask(i)}function ot(n){let o=q(),u=Ne(),d=ke(),p=ue(),h=Ze(),g=()=>!!n.disabled,w=()=>fe(n.nativeButton,n.render),T=()=>o.open()&&o.value()===u.value(),E=()=>(o.positionerElement()!==void 0||!o.open())&&!g(),D=()=>o.positionerElement()??o.viewportElement(),O=()=>(D()!==void 0||!o.open())&&!g(),[k,te]=e(),A=``,ne=!0,N=se(),P=it(),F=it(),I=it(),R=et,ae=!1,oe={element:k,disabled:g};f(k,e=>{if(!e)return;let t=o.registerTrigger(u.value,e),n=d?.registerItem(oe);return()=>{t(),n?.()}});let z=(e=!1)=>{(e||o.popupAutoSizeResetRef.owner===l(u.value))&&(o.popupAutoSizeResetRef.abortController?.abort(),o.popupAutoSizeResetRef.abortController=null,o.popupAutoSizeResetRef.owner=null)},V=e=>{z(!0);let t=new AbortController;o.popupAutoSizeResetRef.abortController=t,o.popupAutoSizeResetRef.owner=l(u.value),at(e,()=>{o.popupAutoSizeResetRef.abortController=null,o.popupAutoSizeResetRef.owner=null,tt(e)},t.signal)},ce=(e,t,n,r)=>{z(!0);let{width:i,height:a}=nt(e,t),o=i||R.width,s=a||R.height,c=n,u=r;(u===0||c===0)&&(c=o,u=s),xe(e,c,u),Se(t,o,s),I.request(()=>{l(T)&&(xe(e,o,s),V(e))})},le=(e,t,n,r)=>{I.cancel(),P.cancel(),z(!0),n!==0&&r!==0&&(Ce(e,t,n,r),P.request(()=>{P.request(()=>{let{width:i,height:a}=nt(e,t),o=i||n,s=a||r;Ce(e,t,n,r),I.request(()=>{l(T)&&(Ce(e,t,o,s),V(e))})})}))},de=(e,t)=>{I.cancel(),z(!0);let{width:n,height:r}=nt(e,t);n!==0&&r!==0&&(R={width:n,height:r},tt(e),Se(t,n,r))};f(T,e=>{e||(P.cancel(),I.cancel(),z())}),f(o.open,e=>{e||(N.clear(),P.cancel(),I.cancel(),z(!0),ae=!1,A=``)}),f(o.mounted,e=>{e||(R=et)}),f(o.popupElement,e=>{if(!e||typeof ResizeObserver!=`function`)return;let t=new ResizeObserver(()=>{R={width:e.offsetWidth,height:e.offsetHeight}});return t.observe(e),()=>{t.disconnect()}}),f(()=>({isOpen:o.open(),active:T(),popup:o.popupElement(),positioner:o.positionerElement()}),({isOpen:e,active:t,popup:n,positioner:r})=>{if(!e||!t||!n||!r)return;let i=r.ownerDocument.defaultView??window,a=M(i,`resize`,()=>{F.request(()=>de(n,r))});return()=>{F.cancel(),a()}}),f(()=>({active:T(),popup:o.popupElement(),positioner:o.positionerElement(),contentEl:o.currentContentElement(),status:o.transitionStatus()}),({active:e,popup:t,positioner:n,contentEl:r,status:i})=>{if(!e||!t||!n||!r||typeof MutationObserver!=`function`)return;let a=new MutationObserver(()=>{if(i===`starting`||t.hasAttribute(`data-starting-style`)){de(t,n);return}let e=t.style.getPropertyValue(ye),r=t.style.getPropertyValue(be);e!==``&&e!==`auto`&&r!==``&&r!==`auto`?le(t,n,t.offsetWidth||R.width,t.offsetHeight||R.height):ce(t,n,R.width,R.height)});return a.observe(r,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`hidden`]}),()=>{a.disconnect()}}),f(()=>({isOpen:o.open(),popup:o.popupElement(),positioner:o.positionerElement(),status:o.transitionStatus(),contentEl:o.currentContentElement()}),({isOpen:e,popup:t,positioner:n})=>{if(!l(T)||!e||!t||!n)return;if(ae){ae=!1;return}let{width:r,height:i}=Xe(t);ce(t,n,r,i)}),C(()=>{P.cancel(),F.cancel(),I.cancel(),z(),N.clear(),l(T)&&o.restoreOutsidePointerEvents()});let U=e=>l(o.nested)&&l(o.positionerElement)?null:e.closest(`ul`),me=(e,t)=>l(o.positionerElement)?l(o.side):l(o.nested)?rt(e,t):l(o.orientation)===`vertical`?l(p)===`rtl`?`left`:`right`:`bottom`,he,ge=(e,t)=>{if(A===`touch`)return;let n=l(D);if(!n||l(o.nested)&&l(o.positionerElement))return;let r=U(e)??e.ownerDocument.body;o.blockOutsidePointerEvents(r,e,n,me(e,n),t??he)},W=(e=500)=>{ne=!0,N.start(e,()=>{ne=!1})},G=e=>{let t=e.currentTarget,n=o.prevTriggerElement(),r=l(k),i=n?.getBoundingClientRect();if(l(o.mounted)&&i&&r){let e=r.getBoundingClientRect(),t=l(o.orientation);t===`horizontal`&&e.left!==i.left?o.setActivationDirection(e.left>i.left?`right`:`left`):t===`vertical`&&e.top!==i.top&&o.setActivationDirection(e.top>i.top?`down`:`up`)}let a=l(o.value),s=a!=null,c=l(u.value);if(e.type!==`click`&&s&&o.setOpenReason(B.triggerHover),A===`touch`&&e.type!==`click`)return;s&&e.type!==`keydown`&&o.setValue(c,j(e.type===`mouseenter`?B.triggerHover:B.triggerPress,e,t));let d=l(D);if(e.type===`mouseenter`&&A!==`touch`&&(!l(o.nested)||!l(o.positionerElement))&&d){let e=()=>{ge(t,he)};s&&a!==c?queueMicrotask(e):e()}},_e=e=>{if(l(g))return;let t=l(o.popupElement),n=l(o.positionerElement);if(!t||!n){G(e);return}let{width:r,height:i}=Xe(t),a=l(o.value),s=l(u.value),c=a!=null&&a!==s&&(e.type===`click`||A!==`touch`);G(e),c&&(ae=!0),ce(t,n,r,i)},K=pe({disabled:g,nativeButton:w,focusableWhenDisabled:()=>!0,tabIndex:()=>typeof n.tabindex==`number`||typeof n.tabindex==`string`?n.tabindex:0,type:()=>n.type===`button`||n.type===`submit`||n.type===`reset`?n.type:void 0}),we=e=>{A=e.pointerType},Te=e=>{A=e.pointerType,o.restoreOutsidePointerEvents()},Ee=e=>{if(l(g)||!l(O)||A===`touch`)return;let t=e.currentTarget;he=e.clientX!==0||e.clientY!==0?[e.clientX,e.clientY]:void 0,o.cancelHoverClose();let n=l(o.open),r=l(u.value);if(n){l(o.value)!==r&&W(),_e(e);return}let i=l(o.mounted)&&l(o.positionerElement)?0:l(o.delay);o.scheduleHoverOpen(r,i,e,t),i<=0?(W(),ge(t,he)):W(i+500)};f(()=>({active:T(),reason:o.openReason(),el:k(),floating:D()}),({active:e,reason:t,el:n,floating:r})=>{e&&t===B.triggerHover&&n&&r&&ge(n)});let J=e=>{if(o.cancelHoverOpen(),!l(o.open)){o.restoreOutsidePointerEvents();return}if(!l(T)||!l(E))return;let t=e.relatedTarget,n=l(o.popupElement),r=l(o.positionerElement),i=l(o.viewportElement);re(t)&&(n&&L(n,t)||r&&L(r,t)||i&&L(i,t)||o.descendantContains(t)||ie(t)&&t.closest(`[data-base-ui-navigation-menu-trigger]`))||l(o.openReason)===B.triggerHover&&o.scheduleHoverClose(l(o.closeDelay),e,e.currentTarget)},De=e=>{K.handleClick(e,e=>{let t=e.currentTarget,n=l(u.value);if(o.cancelHoverOpen(),o.cancelHoverClose(),l(T)){if(!l(E)||l(o.openReason)===B.triggerHover&&ne)return;o.setValue(null,j(B.triggerPress,e,t)),A=``}else ne=!1,N.clear(),l(o.open)||o.setValue(n,j(B.triggerPress,e,t)),_e(e)})},Oe=()=>{if(d&&!l(g)){let e=l(d.items).indexOf(oe);e>-1&&d.setActiveIndex(e)}l(T)&&o.setViewportInert(!1)},Ae=e=>{if(K.handleKeyDown(e),l(g)||l(o.nested))return;let t=l(o.orientation),n=l(p)===`rtl`?`ArrowLeft`:`ArrowRight`,r=t===`horizontal`&&e.key===`ArrowDown`,i=t===`vertical`&&e.key===n;(r||i)&&(ne=!1,o.setValue(l(u.value),j(B.listNavigation,e,e.currentTarget)),_e(e),e.preventDefault(),e.stopPropagation())},je=e=>{K.handleKeyUp(e)},Me=()=>({open:T(),disabled:g()}),Y=b(n,`disabled`,`nativeButton`,`type`,`tabindex`,`render`,`class`,`style`,`ref`,`onClick`,`onMouseEnter`,`onMouseLeave`,`onPointerEnter`,`onPointerDown`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return[S(e=>{let t=l(()=>n.render);if(typeof t==`function`)return l(()=>t(e,Me()));if(typeof t==`string`){let t=x(()=>n.render);return S(t,e)}var i=_(Qe);return r(i,e,!1),v(),i},m({get type(){return K.type()},get disabled(){return K.disabled()},get role(){return K.role()},get tabindex(){return K.tabIndex()},get"aria-disabled"(){return K.ariaDisabled()},get"aria-expanded"(){return T()?`true`:`false`},get"aria-controls"(){return t(()=>!!T())()?o.popupElement()?.id:void 0},get"data-popup-open"(){return T()?``:void 0},get"data-pressed"(){return T()?``:void 0},get"data-disabled"(){return K.dataDisabled()}},{[ve]:``},Y,{ref:[n.ref,e=>te(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(Me()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(Me()):n.style},get onClick(){return H(n.onClick,De)},get onMouseEnter(){return H(n.onMouseEnter,Ee)},get onMouseLeave(){return H(n.onMouseLeave,J)},get onPointerEnter(){return H(n.onPointerEnter,we)},get onPointerDown(){return H(n.onPointerDown,Te)},get onFocus(){return H(n.onFocus,Oe)},get onBlur(){return H(n.onBlur,h)},get onKeyDown(){return H(n.onKeyDown,Ae)},get onKeyUp(){return H(n.onKeyUp,je)}})),t(()=>t(()=>!!T())()?[(()=>{var e=_($e);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Pe]:``},{style:Fe,onFocus:e=>{let t=l(D);t&&Z(e,t)?o.beforeInsideRef.current?.focus():Ke(l(k))?.focus()}}],!1),y(()=>e=>{o.beforeOutsideRef.current=e},e),v(),e})(),(()=>{var e=_($e);return ee(()=>({e:o.viewportElement()?.id,t:c(Fe)}),({e:t,t:n},r)=>{t!==r?.e&&s(e,`aria-owns`,t),a(e,n,r?.t)}),e})(),(()=>{var e=_($e);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Pe]:``},{style:Fe,onFocus:e=>{let t=l(D);if(t&&Z(e,t))o.setViewportInert(!1),i(),(o.afterInsideRef.current??l(k))?.focus();else{let n=Ge(l(k));l(o.nested)&&!l(o.positionerElement)&&t&&n&&L(t,n)&&(n=qe(o.afterInsideRef.current,1)),n?.focus();let r=l(o.rootElement);l(o.nested)&&!l(o.positionerElement)||n&&r&&L(r,n)||o.setValue(null,j(B.focusOut,e))}}}],!1),y(()=>e=>{o.afterOutsideRef.current=e},e),v(),e})()]:void 0)]}var[st,,ct]=A(`NavigationMenuPortal`);function lt(){let e=ct();if(e===void 0)throw Error(`Base UI: <NavigationMenu.Portal> is missing.`);return e}function ut(e){let n=q(),r=()=>!!e.keepMounted,i=()=>r()||n.mounted(),a=b(e,`container`,`keepMounted`,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!i())()?S(st,{value:{keepMounted:r},get children(){return S(p,{get mount(){return e.container??void 0},get children(){return S(V,m({defaultTag:`div`,get render(){return e.render}},a,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(U):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(U):e.style}}))}})}}):void 0)}var[dt,,ft]=A(`NavigationMenuPositioner`);function pt(e=!1){let t=ft();if(!t&&!e)throw Error(`Base UI: NavigationMenuPositionerContext is missing. NavigationMenuPositioner parts must be placed within <NavigationMenu.Positioner>.`);return t}var mt=()=>!1,ht={side:`flip`,align:`shift`,fallbackAxisSide:`start`},gt={side:`flip`,align:`shift`,fallbackAxisSide:`none`};function _t(n){let r=q();lt();let[i,a]=e(),[o,s]=e(),[c,u]=e(!1),[p,h]=e(),[g,_]=e(),v=()=>r.mounted()&&c(),y=d(()=>n.side??`bottom`),ee=d(()=>n.align??`center`),x=()=>p()??y(),w=()=>g()??ee();r.setSideGetter(()=>l(x));let T=se(),E=se(),[D,O]=e(l(r.open)),k=l(r.open);C(()=>{T.clear(),E.clear(),r.setSideGetter(void 0),r.setPositionerElement(void 0)}),f(r.positionerElement,e=>{if(!e)return;let t=t=>{Z(t)&&(t.type===`focusin`?Ye:Je)(e)},n=M(e,`focusin`,t,!0),r=M(e,`focusout`,t,!0);return()=>{n(),r()}}),f(()=>({isOpen:r.open(),node:r.positionerElement()}),({isOpen:e,node:t})=>{if(!e)return;k&&T.start(0,()=>{k=!1,E.isStarted()||O(!1)});let n=t?.ownerDocument.defaultView??window;return M(n,`resize`,()=>{O(!0),E.start(100,()=>{O(!1)})})}),me({open:r.mounted,floatingElement:r.positionerElement,contentElement:r.popupElement,arrowElement:i,arrowPadding:()=>n.arrowPadding,getReferenceElement:()=>typeof n.anchor==`function`?n.anchor()??void 0:n.anchor?n.anchor:r.activeTriggerElement(),placement:()=>he(y(),ee()),gutter:()=>n.sideOffset??0,shift:()=>n.alignOffset??0,overflowPadding:()=>n.collisionPadding??5,positionMethod:()=>n.positionMethod,collisionBoundary:()=>n.collisionBoundary,collisionAvoidance:()=>n.collisionAvoidance??(r.nested()?ht:gt),disableAnchorTracking:()=>!!n.disableAnchorTracking,flip:()=>!0,slide:()=>!0,overlap:()=>!!n.sticky,sameWidth:()=>!1,useOffsetPosition:()=>!0,onArrowPositionChange:s,onPlacementChange(e){let t=W(e);h(t.side),_(t.align)},onPositionedChange(e){e?u(!0):l(r.mounted)||u(!1)}});let te=d(()=>ge(o())),A=()=>(o()?.centerOffset??0)!==0,ne=e=>{a(e)},j=()=>({open:r.open(),side:x(),align:w(),anchorHidden:mt(),instant:D()}),N=()=>{let e=n.positionMethod??`absolute`,t=!v()||r.transitionStatus()===`starting`,i=typeof n.style==`function`?n.style(j()):n.style;return typeof i==`string`?`position:${e};${t?`transition:none;`:``}${i}`:{position:e,...t?{transition:`none`}:void 0,...i}},P=()=>{r.cancelHoverClose(),r.restoreOutsidePointerEvents()},ie=e=>{if(!l(r.open))return;let t=e.relatedTarget,n=l(r.rootElement),i=l(r.positionerElement),a=l(r.popupElement);re(t)&&(i&&L(i,t)||a&&L(a,t)||n&&L(n,t)||r.descendantContains(t))||l(r.openReason)===B.triggerHover&&r.scheduleHoverClose(l(r.closeDelay),e)},F=b(n,`render`,`anchor`,`positionMethod`,`side`,`sideOffset`,`align`,`alignOffset`,`collisionBoundary`,`collisionPadding`,`arrowPadding`,`sticky`,`disableAnchorTracking`,`class`,`style`,`ref`,`collisionAvoidance`,`onMouseEnter`,`onMouseLeave`);return S(dt,{value:{side:x,align:w,anchorHidden:mt,arrowUncentered:A,arrowStyles:te,setArrowElement:ne},get children(){return S(V,m({defaultTag:`div`,get render(){return n.render},state:j,role:`presentation`,get hidden(){return!r.mounted()||void 0},get inert(){return!r.open()||void 0},get"data-open"(){return r.open()?``:void 0},get"data-closed"(){return r.open()?void 0:``},get"data-side"(){return x()},get"data-align"(){return w()},get"data-anchor-hidden"(){return mt()?``:void 0},get"data-instant"(){return D()?``:void 0}},F,{ref:[n.ref,e=>r.setPositionerElement(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(j()):n.class},get style(){return N()},get onMouseEnter(){return H(n.onMouseEnter,P)},get onMouseLeave(){return H(n.onMouseLeave,ie)}}))}})}var vt=T(`<span>`),yt=T(`<div>`);function bt(e){let i=q(),a=!!pt(!0),s=de(()=>typeof e.id==`string`?e.id:void 0,`nav-viewport`);C(()=>{i.setViewportElement(void 0),i.setViewportTargetElement(void 0)});let c=()=>i.positionerElement()??i.viewportElement(),u=()=>a||i.open(),d=e=>[t(()=>t(()=>!!u())()?(()=>{var e=_(vt);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Pe]:``},{style:Fe,onFocus:e=>{let t=l(c);t&&Z(e,t)?Ge(t)?.focus():i.beforeOutsideRef.current?.focus()}}],!1),y(()=>e=>{i.beforeInsideRef.current=e},e),v(),e})():void 0),e,t(()=>t(()=>!!u())()?(()=>{var e=_(vt);return r(e,[{tabindex:0,"aria-hidden":`true`},{[Pe]:``},{style:Fe,onFocus:e=>{let t=l(c);t&&Z(e,t)?Ke(t)?.focus():i.afterOutsideRef.current?.focus()}}],!1),y(()=>e=>{i.afterInsideRef.current=e},e),v(),e})():void 0)],f=e=>{let t=e.relatedTarget,n=e.currentTarget,r=l(i.activeTriggerElement);re(t)&&!L(n,t)&&t!==r&&i.setViewportInert(!0)},p=()=>{a||(i.cancelHoverClose(),i.restoreOutsidePointerEvents())},h=e=>{if(a||!l(i.open))return;let t=e.relatedTarget,n=l(i.rootElement),r=l(i.viewportElement);re(t)&&(r&&L(r,t)||n&&L(n,t)||i.descendantContains(t))||l(i.openReason)===B.triggerHover&&i.scheduleHoverClose(l(i.closeDelay),e)},g=b(e,`id`,`render`,`class`,`style`,`ref`,`children`,`onBlur`,`onMouseEnter`,`onMouseLeave`),ee=S(t=>{let n=l(()=>e.render);if(typeof n==`function`)return l(()=>n(t,U));if(typeof n==`string`){let n=x(()=>e.render);return S(n,t)}var i=_(yt);return r(i,t,!1),v(),i},m({get id(){return s()},get inert(){return!a&&i.viewportInert()?!0:void 0}},g,{ref:[e.ref,e=>i.setViewportElement(e)],get class(){return t(()=>typeof e.class==`function`)()?e.class(U):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(U):e.style},get onBlur(){return H(e.onBlur,f)},get onMouseEnter(){return H(e.onMouseEnter,p)},get onMouseLeave(){return H(e.onMouseLeave,h)},get children(){return a?e.children:d((()=>{var t=_(yt);return y(()=>e=>{i.setViewportTargetElement(e)},t),w(t,o(()=>e.children)),t})())}}));return S(n,{when:a,fallback:ee,get children(){return d(ee)}})}function xt(e){let n=q(),r=pt(),i=ue(),a=de(()=>typeof e.id==`string`?e.id:void 0,`nav-popup`);C(()=>{n.setPopupElement(void 0)}),f(n.popupElement,e=>{if(e)return n.transition.registerElement(e)}),f(()=>({isOpen:n.open(),node:n.popupElement()}),({isOpen:e,node:t})=>{if(!e||!t)return;let r=t.ownerDocument,i=M(r,`keydown`,e=>{if(e.key!==`Escape`||e.defaultPrevented||!oe(n.layerEntry))return;let t=j(B.escapeKey,e,l(n.activeTriggerElement));n.setValue(null,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()}),a=G({isEnabled:()=>oe(n.layerEntry),isInside:e=>{if(ae(n.layerEntry,e))return!0;let t=l(n.activeTriggerElement);return!!(t&&L(t,e)||n.descendantContains(e)||ie(e)&&e.closest(`[data-base-ui-navigation-menu-trigger]`))},onPress:e=>{n.setValue(null,j(B.outsidePress,e,l(n.activeTriggerElement)))}}),o=M(r,`pointerdown`,a.pointerdown,!0),s=M(r,`pointermove`,a.pointermove,!0),c=M(r,`pointerup`,a.pointerup,!0),u=M(r,`pointercancel`,a.pointercancel,!0);return()=>{i(),o(),s(),c(),u(),a.dispose()}});let o=()=>({open:n.open(),transitionStatus:n.transitionStatus(),side:r.side(),align:r.align(),anchorHidden:r.anchorHidden()}),s=()=>{let t=r.side(),a=t===`left`||t===(i()===`rtl`?`inline-end`:`inline-start`),s=t===`top`||a,c=s?{position:`absolute`,[t===`top`?`bottom`:`top`]:`0`,[a?`right`:`left`]:`0`}:{},l=n.transitionStatus()===`starting`?{transition:`none`}:void 0,u=typeof e.style==`function`?e.style(o()):e.style;return typeof u==`string`?`${s?`position:absolute;${t===`top`?`bottom`:`top`}:0;${a?`right`:`left`}:0;`:``}${l?`transition:none;`:``}${u}`:{...c,...l,...u}},c=b(e,`id`,`render`,`class`,`style`,`ref`);return S(V,m({defaultTag:`nav`,get render(){return e.render},state:o,get id(){return a()},tabindex:-1},()=>n.transition.dataAttrs,{get"data-side"(){return r.side()},get"data-align"(){return r.align()},get"data-anchor-hidden"(){return r.anchorHidden()?``:void 0}},c,{ref:[e.ref,e=>n.setPopupElement(e)],get class(){return t(()=>typeof e.class==`function`)()?e.class(o()):e.class},get style(){return s()}}))}function St(e){let n=q(),r=pt();C(()=>{r.setArrowElement(void 0)});let i=()=>({open:n.open(),side:r.side(),align:r.align(),uncentered:r.arrowUncentered()}),a=()=>{let t=r.arrowStyles(),a=n.transitionStatus()===`starting`?{transition:`none`}:void 0,o=typeof e.style==`function`?e.style(i()):e.style;return typeof o==`string`?`position:absolute;${a?`transition:none;`:``}${o}`:{...t,...a,...o}},o=b(e,`render`,`class`,`style`,`ref`);return S(V,m({defaultTag:`div`,get render(){return e.render},state:i,"aria-hidden":`true`,get"data-open"(){return n.open()?``:void 0},get"data-closed"(){return n.open()?void 0:``},get"data-side"(){return r.side()},get"data-align"(){return r.align()},get"data-uncentered"(){return r.arrowUncentered()?``:void 0}},o,{ref:[e.ref,e=>r.setArrowElement(e)],get class(){return t(()=>typeof e.class==`function`)()?e.class(i()):e.class},get style(){return a()}}))}function Ct(n){let r=q(),i=ke(),[a,o]=e(),s=()=>!!n.active,c=()=>!!n.closeOnClick,u={element:a};f(a,e=>{if(e&&i)return i.registerItem(u)});let d=()=>({active:s()}),p=e=>{l(c)&&r.setValue(null,j(B.linkPress,e,e.currentTarget))},h=()=>{if(!i)return;let e=l(i.items).indexOf(u);e>-1&&i.setActiveIndex(e)},g=Ze(),_=b(n,`active`,`closeOnClick`,`render`,`class`,`style`,`ref`,`onClick`,`onFocus`,`onBlur`);return S(V,m({defaultTag:`a`,get render(){return n.render},state:d,get"aria-current"(){return s()?`page`:void 0},get"data-active"(){return s()?``:void 0}},_,{ref:[n.ref,e=>o(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(d()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(d()):n.style},get onClick(){return H(n.onClick,p)},get onFocus(){return H(n.onFocus,h)},get onBlur(){return H(n.onBlur,g)}}))}function wt(e){let n=Ne(),r=q(),i=()=>r.open()&&r.value()===n.value(),a=()=>({open:i()}),o=b(e,`render`,`class`,`style`,`ref`,`children`);return S(V,m({defaultTag:`span`,get render(){return e.render},state:a,"aria-hidden":`true`,get"data-popup-open"(){return i()?``:void 0}},o,{ref(t){var n=e.ref;typeof n==`function`||Array.isArray(n)?h(n,t):e.ref=t},get class(){return t(()=>typeof e.class==`function`)()?e.class(a()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(a()):e.style},get children(){return e.children??`▼`}}))}var Tt=T(`<ul class="m-0 grid list-none grid-cols-2 p-0 max-[500px]:grid-cols-1">`),Et=T(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),Dt=T(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),Ot=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),kt=T(`<li>`),At=T(`<svg><path d="M12 6H4l4 4.5z">`);function jt(){return S(J,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(Ae,{class:`relative flex gap-px`,get children(){return[S(Y,{get children(){return[S(ot,{class:Pt,get children(){return[`Overview`,S(wt,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Nt,{})}})]}}),S(Q,{class:Ft,get children(){var e=_(Tt);return w(e,S(u,{each:Lt,children:e=>(()=>{var t=_(kt);return w(t,S(Mt,{get href(){return e.href},class:It,get children(){return[(()=>{var t=_(Dt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Ot);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(Y,{get children(){return[S(ot,{class:Pt,get children(){return[`Handbook`,S(wt,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Nt,{})}})]}}),S(Q,{class:Ft,get children(){var e=_(Et);return w(e,S(u,{each:Rt,children:e=>(()=>{var t=_(kt);return w(t,S(Mt,{get href(){return e.href},class:It,get children(){return[(()=>{var t=_(Dt);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Ot);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(Y,{get children(){return S(Mt,{class:Pt,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),S(ut,{get children(){return S(_t,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(xt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(St,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(bt,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function Mt(e){return S(Ct,e)}function Nt(e){var t=_(At);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var Pt=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,Ft=`h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,It=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,Lt=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`},{href:`#about`,title:`About`,description:`Learn more about Base\xA0UI and our mission.`}],Rt=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],zt=T(`<span class="m-0 mb-1 block text-sm leading-4 font-normal">Handbook`),Bt=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">How to use Base\xA0UI effectively.`),Vt=T(`<ul class="m-0 flex max-w-[400px] list-none flex-col justify-center p-0">`),Ht=T(`<ul class="m-0 grid list-none grid-cols-2 p-0 min-[640px]:grid-cols-[12rem_12rem]"><!$><!/><li>`),Ut=T(`<h3 class="m-0 mb-1 text-sm leading-4 font-normal">`),Wt=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),Gt=T(`<li>`),Kt=T(`<svg><path d="M12 6H4l4 4.5z">`),qt=T(`<svg><path d="M6 12V4l4.5 4z">`);function Jt(){return S(J,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(Ae,{class:`relative flex gap-px`,get children(){return S(Y,{get children(){return[S(ot,{class:Qt,get children(){return[`Overview`,S(wt,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Xt,{})}})]}}),S(Q,{class:$t,get children(){var e=_(Ht),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling;return w(e,S(u,{each:tn,children:e=>(()=>{var t=_(Gt);return w(t,S(Yt,{get href(){return e.href},class:en,get children(){return[(()=>{var t=_(Ut);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Wt);return w(t,o(()=>e.description)),t})()]}})),t})()}),n,r),w(i,S(J,{orientation:`vertical`,get children(){return[S(Ae,{get children(){return S(Y,{get children(){return[S(ot,{class:en,get children(){return[_(zt),_(Bt),S(wt,{class:`absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center justify-center transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(Zt,{})}})]}}),S(Q,{class:$t,get children(){var e=_(Vt);return w(e,S(u,{each:nn,children:e=>(()=>{var t=_(Gt);return w(t,S(Yt,{get href(){return e.href},class:en,get children(){return[(()=>{var t=_(Ut);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(Wt);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}})}}),S(ut,{get children(){return S(_t,{sideOffset:8,alignOffset:-8,align:`end`,side:`right`,class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(xt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return S(bt,{class:`relative h-full w-full overflow-hidden`})}})}})}})]}})),e}})]}})}}),S(ut,{get children(){return S(_t,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(xt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(St,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(bt,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function Yt(e){return S(Ct,e)}function Xt(e){var t=_(Kt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}function Zt(e){var t=_(qt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var Qt=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,$t=`h-full w-[calc(100vw_-_40px)] p-2 min-[500px]:w-max min-[500px]:min-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]`,en=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,tn=[{href:`#quick-start`,title:`Quick Start`,description:`Install and assemble your first component.`},{href:`#accessibility`,title:`Accessibility`,description:`Learn how we build accessible components.`},{href:`#releases`,title:`Releases`,description:`See what’s new in the latest Base\xA0UI versions.`}],nn=[{href:`#styling`,title:`Styling`,description:`Base\xA0UI components can be styled with plain CSS, Tailwind CSS, CSS-in-JS, or CSS Modules.`},{href:`#animation`,title:`Animation`,description:`Base\xA0UI components can be animated with CSS transitions, CSS animations, or JavaScript libraries.`},{href:`#composition`,title:`Composition`,description:`Base\xA0UI components can be replaced and composed with your own existing components.`}],rn=T(`<div class="grid grid-cols-1 overflow-hidden overflow-clip min-[700px]:grid-cols-[13rem_minmax(0,1fr)]"><!$><!/><!$><!/>`),an=T(`<div class="flex flex-col gap-4 p-4 text-neutral-950 dark:text-white"><div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400"></p></div><ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),on=T(`<span class="text-sm leading-4 font-normal text-neutral-950 dark:text-white">`),sn=T(`<span class="text-sm text-neutral-500 dark:text-neutral-400">`),cn=T(`<div><h4 class="m-0 text-base leading-5 font-normal"></h4><p class="m-0 mt-1 text-sm text-neutral-500 dark:text-neutral-400">`),ln=T(`<ul class="-mx-2 m-0 flex list-none flex-col gap-0 p-0">`),un=T(`<h5 class="m-0 text-sm leading-4 font-normal">`),dn=T(`<p class="m-0 text-sm text-neutral-500 dark:text-neutral-400">`),fn=T(`<li>`),pn=T(`<svg><path d="M12 6H4l4 4.5z">`);function mn(t){let[n,r]=e(!0);return f(()=>t,e=>{if(typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(e);r(t.matches);let n=()=>r(t.matches);return t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)}),n}function hn(){let e=mn(`(min-width: 700px)`);return S(J,{class:`min-w-max text-neutral-950 dark:text-white`,get children(){return[S(Ae,{class:`relative flex gap-px`,get children(){return[S(Y,{get children(){return[S(ot,{class:vn,get children(){return[`Product`,S(wt,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(_n,{})}})]}}),S(Q,{class:bn,get children(){return S(J,{class:`overflow-hidden overflow-clip text-neutral-950 dark:text-white`,get orientation(){return e()?`vertical`:`horizontal`},defaultValue:`developers`,get children(){var e=_(rn),t=e.firstChild,[n,r]=g(t.nextSibling),i=n.nextSibling,[a,s]=g(i.nextSibling);return w(e,S(Ae,{class:`m-0 flex list-none flex-row gap-1 overflow-x-auto p-2 min-[700px]:h-[var(--popup-height)] min-[700px]:flex-col min-[700px]:gap-px min-[700px]:overflow-x-visible min-[700px]:overflow-y-clip min-[700px]:border-r min-[700px]:border-r-neutral-950 min-[700px]:transition-[height] min-[700px]:duration-[var(--duration)] min-[700px]:ease-[var(--easing)] dark:min-[700px]:border-r-white`,get children(){return S(u,{each:Tn,children:e=>S(Y,{get value(){return e.value},get children(){return[S(ot,{class:Sn,get children(){return[(()=>{var t=_(on);return w(t,o(()=>e.label)),t})(),(()=>{var t=_(sn);return w(t,o(()=>e.hint)),t})()]}}),S(Q,{class:Cn,get children(){return[(()=>{var t=_(cn),n=t.firstChild,r=n.nextSibling;return w(n,o(()=>e.title)),w(r,o(()=>e.description)),t})(),(()=>{var t=_(ln);return w(t,S(u,{get each(){return e.links},children:e=>(()=>{var t=_(fn);return w(t,S(gn,{class:wn,get href(){return e.href},get children(){return[(()=>{var t=_(un);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(dn);return w(t,o(()=>e.description)),t})()]}})),t})()})),t})()]}})]}})})}}),n,r),w(e,S(bt,{class:`relative min-h-[16.5rem] overflow-hidden border-t border-neutral-950 min-[700px]:border-t-0 dark:border-white`}),a,s),e}})}})]}}),S(Y,{get children(){return[S(ot,{class:vn,get children(){return[`Learn`,S(wt,{class:`transition-transform duration-200 ease-[ease] data-[popup-open]:rotate-180`,get children(){return S(_n,{})}})]}}),S(Q,{class:xn,get children(){var e=_(an),t=e.firstChild,n=t.firstChild,r=n.nextSibling,i=t.nextSibling;return w(n,o(()=>En.title)),w(r,o(()=>En.description)),w(i,S(u,{each:Dn,children:e=>(()=>{var t=_(fn);return w(t,S(gn,{class:wn,get href(){return e.href},get children(){return[(()=>{var t=_(un);return w(t,o(()=>e.title)),t})(),(()=>{var t=_(dn);return w(t,o(()=>e.description)),t})()]}})),t})()})),e}})]}}),S(Y,{get children(){return S(gn,{class:vn,href:`#releases`,children:`Releases`})}}),S(Y,{get children(){return S(gn,{class:vn,href:`https://github.com/mui/base-ui`,children:`GitHub`})}})]}}),S(ut,{get children(){return S(_t,{sideOffset:10,collisionPadding:{top:5,bottom:5,left:20,right:20},collisionAvoidance:{side:`none`},class:`h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5`,style:{"--duration":`0.35s`,"--easing":`cubic-bezier(0.22, 1, 0.36, 1)`},get children(){return S(xt,{class:`relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[opacity,transform,width,height,scale] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-[ease] data-[ending-style]:transition-[opacity,scale] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[S(St,{class:`relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:bottom-0 before:left-1/2 before:block before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-neutral-950 before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 dark:before:border-white dark:before:bg-neutral-950`}),S(bt,{class:`relative h-full w-full overflow-hidden`})]}})}})}})]}})}function gn(e){return S(Ct,e)}function _n(e){var t=_(pn);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),v(),t}var vn=`flex h-8 items-center justify-center gap-1.5 bg-transparent px-2 text-sm font-normal text-neutral-950 no-underline select-none min-[501px]:px-3 hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,yn=`h-full w-[calc(100vw_-_40px)] transition-[opacity,translate] duration-[calc(var(--duration)*0.5),var(--duration)] ease-[ease,cubic-bezier(0.4,0,0.2,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[calc(var(--duration)*0.5)] data-[ending-style]:ease-[ease] data-[starting-style]:data-[activation-direction=left]:translate-x-[-2rem] data-[starting-style]:data-[activation-direction=right]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=left]:translate-x-[2rem] data-[ending-style]:data-[activation-direction=right]:translate-x-[-2rem]`,bn=`${yn} p-0 min-[700px]:[width:min(675px,calc(100vw-40px))]`,xn=`${yn} p-0 min-[700px]:[width:min(500px,calc(100vw-40px))]`,Sn=`m-0 flex w-full min-w-[10rem] flex-col items-start gap-1 border-0 bg-transparent p-2 text-left text-inherit hover:bg-neutral-100 data-[pressed]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800 dark:data-[pressed]:bg-neutral-800`,Cn=`flex h-full translate-x-0 flex-col gap-4 p-4 min-[700px]:blur-0 transition-[opacity,translate,filter] duration-[var(--duration)] ease-[var(--easing)] min-[700px]:duration-[calc(var(--duration)*1.35)] min-[700px]:ease-[cubic-bezier(0.16,1,0.3,1)] data-[starting-style]:data-[activation-direction=left]:opacity-0 data-[starting-style]:data-[activation-direction=right]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:opacity-0 data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%] min-[700px]:data-[starting-style]:data-[activation-direction=up]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=down]:opacity-0 min-[700px]:data-[starting-style]:data-[activation-direction=up]:translate-y-[-72px] min-[700px]:data-[starting-style]:data-[activation-direction=down]:translate-y-[72px] min-[700px]:data-[starting-style]:blur-[2px] min-[700px]:data-[ending-style]:data-[activation-direction=up]:translate-y-[72px] min-[700px]:data-[ending-style]:data-[activation-direction=down]:translate-y-[-72px] min-[700px]:data-[ending-style]:blur-[2px]`,wn=`relative block h-full w-full border-0 bg-transparent p-2 text-left text-inherit no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:hover:bg-neutral-800`,Tn=[{value:`developers`,label:`Developers`,hint:`Go from idea to UI faster.`,title:`Build product UI without giving up control`,description:`Start with accessible parts and shape them to your app instead of working around a preset design system.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Install Base UI and get your first interactive primitive on screen fast.`},{href:`#composition`,title:`Composition`,description:`Wrap and combine parts to match your product structure without hacks.`}]},{value:`systems`,label:`Design Systems`,hint:`Keep patterns aligned across teams.`,title:`Turn shared standards into working components`,description:`Connect tokens, states, and accessibility rules once, then give every product team the same solid starting point.`,links:[{href:`#styling`,title:`Styling`,description:`Map tokens and component states to your own CSS or utility setup.`},{href:`#accessibility`,title:`Accessibility`,description:`Review keyboard support and semantic defaults before anything ships.`},{href:`#tooltip`,title:`Tooltip`,description:`Set one clear pattern for lightweight help, hints, and field guidance.`},{href:`#popover`,title:`Popover`,description:`Handle richer anchored panels like menus, inspectors, and onboarding.`}]},{value:`managers`,label:`Engineering Leads`,hint:`Roll out shared UI without drag.`,title:`Give squads clear defaults and room to move`,description:`Use the docs to align on quality bars, upgrades, and extension points while still leaving teams space to customize.`,links:[{href:`#releases`,title:`Releases`,description:`Track version changes and migration notes before upgrades surprise teams.`},{href:`#typescript`,title:`TypeScript`,description:`See how the primitives type custom wrappers and shared abstractions.`},{href:`#forms`,title:`Forms`,description:`Standardize validation and field patterns teams reach for constantly.`}]},{value:`startups`,label:`Startups`,hint:`Ship polished basics while things change.`,title:`Get sturdy UI foundations in place early`,description:`Cover the hard interaction details now so your team can spend more time on the product ideas that actually differentiate you.`,links:[{href:`#quick-start`,title:`Quick start`,description:`Get the package installed and your first component working in minutes.`},{href:`#menu`,title:`Menu`,description:`Add action menus with keyboard support and focus handling already done.`},{href:`#dialog`,title:`Dialog`,description:`Launch settings or upgrade flows without rebuilding focus management.`}]}],En={title:`Where teams usually start`,description:`These are the docs people reach for first when they are turning a prototype into shared UI.`},Dn=[{href:`#accessibility`,title:`Accessibility handbook`,description:`Take a practical pass over focus order, semantics, and keyboard support.`},{href:`#composition`,title:`Composition handbook`,description:`Learn when to wrap parts, share behavior, and expose flexible APIs.`},{href:`#styling`,title:`Styling handbook`,description:`Apply tokens and state styles without fighting the underlying markup.`}],$=te(`# Navigation Menu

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

Positions the navigation menu against the currently active trigger.
Renders a \`<div>\` element.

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
`,[`Root`,`List`,`Item`,`Content`,`Trigger`,`Portal`,`Positioner`,`Viewport`,`Backdrop`,`Popup`,`Arrow`,`Link`,`Icon`]);function On(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`},E(),e.components),{CodeBlock:n,Demo:r}=t;return r||An(`Demo`,!0),n||An(`CodeBlock`,!0),O(k,{children:[D(r,{preview:D(jt,{}),title:`BasicNavigationMenu.tsx`,children:D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,D(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,D(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NavigationMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/navigation-menu'</span></span>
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
`,D(t.h2,{id:`examples`,children:`Examples`}),`
`,D(t.h3,{id:`nested-submenus`,children:`Nested submenus`}),`
`,O(t.p,{children:[`Nest a `,D(t.code,{children:`<NavigationMenu.Root>`}),` inside `,D(t.code,{children:`<NavigationMenu.Content>`}),` to build multi-level navigation flyouts.`]}),`
`,D(r,{preview:D(Jt,{}),title:`NavigationMenuNested.tsx`,children:D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,D(t.h3,{id:`nested-inline-submenus`,children:`Nested inline submenus`}),`
`,O(t.p,{children:[`For second-level navigation that stays inside the same popup panel, omit the nested `,D(t.code,{children:`<NavigationMenu.Portal>`}),` and render only `,D(t.code,{children:`List`}),` + `,D(t.code,{children:`Viewport`}),` with a `,D(t.code,{children:`defaultValue`}),`.`]}),`
`,D(r,{preview:D(hn,{}),title:`NavigationMenuNestedInline.tsx`,children:D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,D(t.h3,{id:`custom-links`,children:`Custom links`}),`
`,O(t.p,{children:[`The `,D(t.code,{children:`<NavigationMenu.Link>`}),` part renders an `,D(t.code,{children:`<a>`}),` element by default, which `,D(t.code,{children:`@solidjs/router`}),` intercepts automatically for client-side navigation. You can also wrap it with preloading or custom link logic using the `,D(t.code,{children:`render`}),` prop.`]}),`
`,D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { usePreloadRoute } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/router'</span></span>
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
`,D(t.h3,{id:`large-menus`,children:`Large menus`}),`
`,D(t.p,{children:`When you have large menu content that doesn't fit in the viewport in some cases, you usually have two choices:`}),`
`,O(t.ol,{children:[`
`,D(t.li,{children:`Compress the navigation menu content`}),`
`]}),`
`,O(t.p,{children:[`You can change the layout of the navigation menu to render less content or be more compact by reducing the space it takes up.
If your content is flexible, you can use the `,D(t.code,{children:`max-height`}),` property on `,D(t.code,{children:`.Popup`}),` to limit the height of the navigation menu to let it compress itself while preventing overflow.`]}),`
`,D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Popup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  max-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--available-height</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Content,
.Popup {
  max-height: var(--available-height);
}`,lang:`css`,title:`Compact layout`}),`
`,O(t.ol,{start:`2`,children:[`
`,D(t.li,{children:`Make the navigation menu scrollable`}),`
`]}),`
`,D(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Content</span><span class="__shiki_1zt9fc">,</span></span>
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
`,O(t.p,{children:[`Native scrollbars are visible while transitioning content, so we recommend using the `,D(t.a,{href:`/components/scroll-area`,children:`Scroll Area`}),` component instead of native scrollbars to keep them hidden, which also allows the `,D(t.code,{children:`Arrow`}),` to be centered correctly.`]}),`
`,D(t.h2,{id:`closing-animations`,children:`Closing animations`}),`
`,O(t.p,{children:[`The popup stays rendered until its closing animation finishes.
See `,D(t.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.
For Navigation Menu, call `,D(t.code,{children:`eventDetails.preventUnmountOnClose()`}),` in `,D(t.code,{children:`onValueChange`}),` when the value becomes `,D(t.code,{children:`null`}),`, and use `,D(t.code,{children:`actionsRef.current.close()`}),` instead of setting `,D(t.code,{children:`value`}),` to `,D(t.code,{children:`null`}),` directly.`]}),`
`,D(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,D(t.h3,{id:`root`,children:`Root`}),`
`,D($.Root,{}),`
`,D(t.h3,{id:`list`,children:`List`}),`
`,D($.List,{}),`
`,D(t.h3,{id:`item`,children:`Item`}),`
`,D($.Item,{}),`
`,D(t.h3,{id:`trigger`,children:`Trigger`}),`
`,D($.Trigger,{}),`
`,D(t.h3,{id:`icon`,children:`Icon`}),`
`,D($.Icon,{}),`
`,D(t.h3,{id:`content`,children:`Content`}),`
`,D($.Content,{}),`
`,D(t.h3,{id:`link`,children:`Link`}),`
`,D($.Link,{}),`
`,D(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,D($.Backdrop,{}),`
`,D(t.h3,{id:`portal`,children:`Portal`}),`
`,D($.Portal,{}),`
`,D(t.h3,{id:`positioner`,children:`Positioner`}),`
`,D($.Positioner,{}),`
`,D(t.h3,{id:`popup`,children:`Popup`}),`
`,D($.Popup,{}),`
`,D(t.h3,{id:`viewport`,children:`Viewport`}),`
`,D($.Viewport,{}),`
`,D(t.h3,{id:`arrow`,children:`Arrow`}),`
`,D($.Arrow,{})]})}function kn(e={}){let{wrapper:t}=Object.assign({},E(),e.components);return t?D(t,Object.assign({},e,{children:D(On,e)})):On(e)}function An(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var jn=e=>{let t=E();return S(t.DocPage,{routePath:`/components/navigation-menu`,title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`,packagePath:`@subf/ui/navigation-menu`,baseUiHref:`https://base-ui.com/react/components/navigation-menu`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Nested submenus`,slug:`nested-submenus`},{depth:3,text:`Nested inline submenus`,slug:`nested-inline-submenus`},{depth:3,text:`Custom links`,slug:`custom-links`},{depth:3,text:`Large menus`,slug:`large-menus`},{depth:2,text:`Closing animations`,slug:`closing-animations`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow`}],get children(){return S(kn,e)}})},Mn={},Nn={title:`Navigation Menu`,description:`A collection of links and menus for website navigation with hover intent, composite keyboard navigation, animated viewport transitions, and nested submenus.`,section:`Components`,package:`@subf/ui/navigation-menu`,baseUi:`https://base-ui.com/react/components/navigation-menu`};export{jn as default,Nn as frontmatter,Mn as route};