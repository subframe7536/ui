import{$ as e,D as t,I as n,Ot as r,U as i,X as a,Y as o,at as s,g as c,h as l,j as u,ot as d,p as f,q as p,w as m,z as h}from"./base-CtiRzem-.js";import{i as g,n as _,r as v,t as y}from"./mdx-cVbaT4iO.js";import{t as b}from"./createTypes-BAt7aK4R.js";import{t as x}from"./create-context-provider-BfYNfVM-.js";import{a as S,c as C,i as w,n as T,o as E,r as D,s as O,t as k}from"./DialogTrigger-CQZVGUKc.js";import{t as A}from"./utils-DVz5acw5.js";import{n as j,o as M,t as N}from"./dom-C0Hnzuea.js";import{t as P}from"./event-details-bAch4_7V.js";import{t as F}from"./event-listener-DF01zb1S.js";import{t as I}from"./events-BWBjnaDp.js";import{i as L,r as ee,t as R}from"./focus-DQD0gLM3.js";import{t as z}from"./outside-press-BJApAFHD.js";import{n as te,r as B}from"./overlay-stack-BPHvYrXo.js";import{t as V}from"./reasons-9a1L_1WR.js";var H=`--nested-drawers`,ne=`--drawer-height`,U=`--drawer-frontmost-height`,re=`--drawer-swipe-movement-x`,ie=`--drawer-swipe-movement-y`,W=`--drawer-snap-point-offset`,ae=`--drawer-swipe-strength`,[oe,se,ce]=x(`DrawerRoot`);function G(e){let t=ce();if(e!==!0&&t===void 0)throw Error(`Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>.`);return t}var K=`--drawer-swipe-progress`,le=h(`<div>`);function q(i){let a=C(),c=G(),[m,h]=e(),g=()=>!!i.forceRender||!a.nested();o(m,e=>{if(c.setBackdropElement(e),!e)return;let t=a.transition.registerElement(e);return()=>{t(),c.setBackdropElement(void 0)}});let _={get open(){return a.open()},get transitionStatus(){return a.transitionStatus()}},v=d(i,`render`,`forceRender`,`class`,`style`,`ref`),y=e=>{if(typeof i.render==`function`)return r(()=>i.render(e,_));if(typeof i.render==`string`){let t=f(()=>i.render);return p(t,e)}var t=l(le);return n(t,e,!1),u(),t},b=()=>{let e={"pointer-events":a.open()?void 0:`none`,"user-select":`none`,"-webkit-user-select":`none`,[K]:`0`,[ae]:`1`},t=typeof i.style==`function`?i.style(_):i.style;return typeof t==`string`?`${a.open()?``:`pointer-events: none; `}user-select: none; -webkit-user-select: none; ${K}: 0; ${ae}: 1; ${t}`:{...e,...t}};return t(()=>t(()=>!!g())()?p(y,s({role:`presentation`,get hidden(){return!a.mounted()||void 0}},()=>a.transition.dataAttrs,v,{ref:[i.ref,e=>h(e)],get class(){return t(()=>typeof i.class==`function`)()?i.class(_):i.class},get style(){return b()}})):void 0)}function J(e){return p(O,e)}var ue=`data-drawer-content`,de=h(`<div>`);function Y(e){C();let i=d(e,`render`,`class`,`style`);return p(t=>{if(typeof e.render==`function`)return r(()=>e.render(t,A));if(typeof e.render==`string`){let n=f(()=>e.render);return p(n,t)}var i=l(de);return n(i,t,!1),u(),i},s({[ue]:``},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(A):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(A):e.style}}))}function X(e){return p(E,e)}var[Z,,fe]=x(`DrawerProvider`),pe=`data-base-ui-swipe-ignore`,me=`[${pe}]`,he=`swipe`,ge=40,_e=10,ve=50,ye=4,be=80,xe=1,Se=`button,a,input,select,textarea,label,[role="button"]`;function Q(e,t,n){return Math.min(Math.max(e,t),n)}function Ce(e){return e?.ownerDocument??document}function we(e){return Ce(e).defaultView??window}function Te(){return typeof navigator>`u`?!1:/android/i.test(navigator.userAgent)}function Ee(e){if(`composedPath`in e&&typeof e.composedPath==`function`){let t=e.composedPath();if(t.length>0)return t[0]??e.target}return e.target}function De(e,t){if(!e)return null;let n=e.closest(t);if(n)return n;let r=e;for(;r;){if(M(r)&&r.matches(t))return r;if(r.parentNode)r=r.parentNode;else{let e=r.getRootNode();r=e.nodeType===11&&`host`in e?e.host:null}}return null}function Oe(e,t,n){if(!e)return null;if(`elementFromPoint`in e&&typeof e.elementFromPoint==`function`)try{let r=e.elementFromPoint(t,n);if(r)return r}catch{}return null}function ke(e){let t=we(e).getComputedStyle(e).transform,n=0,r=0,i=1;if(t&&t!==`none`){let e=t.match(/^matrix3d\(([^)]+)\)$/);if(e?.[1]){let t=e[1].split(`,`).map(Number);t.length===16&&(i=Math.hypot(t[0]??1,t[1]??0)||1,n=t[12]??0,r=t[13]??0)}else{let e=t.match(/^matrix\(([^)]+)\)$/);if(e?.[1]){let t=e[1].split(`,`).map(Number);t.length===6&&(i=Math.hypot(t[0]??1,t[1]??0)||1,n=t[4]??0,r=t[5]??0)}}}return{x:Number.isFinite(n)?n:0,y:Number.isFinite(r)?r:0,scale:Number.isFinite(i)&&i>0?i:1}}function Ae(e,t){let n=we(e).getComputedStyle(e),r=t===`vertical`?n.overflowY:n.overflowX;return/(auto|scroll|overlay)/.test(r)?t===`vertical`?e.scrollHeight>e.clientHeight:e.scrollWidth>e.clientWidth:!1}function je(e,t,n){let r=e instanceof Node?e:null;for(;r&&r!==t;){if(r instanceof HTMLElement&&Ae(r,n))return r;if(r.parentNode)r=r.parentNode;else{let e=r.getRootNode();r=e.nodeType===11&&`host`in e?e.host:null}}return t instanceof HTMLElement&&Ae(t,n)?t:null}function Me(e,t,n){let r=e instanceof Node?e:null;for(;r&&r!==t;){if(r instanceof HTMLElement&&Ae(r,n))return r;if(r.parentNode)r=r.parentNode;else{let e=r.getRootNode();r=e.nodeType===11&&`host`in e?e.host:null}}return null}function Ne(e,t,n){switch(e){case`up`:return-n;case`down`:return n;case`left`:return-t;case`right`:return t;default:return 0}}function Pe(e,t,n){let r=(e,t,r)=>e<0&&!n.includes(t)||e>0&&!n.includes(r)?Math.sign(e)*Math.abs(e)**.5:e;return{x:r(e,`left`,`right`),y:r(t,`up`,`down`)}}var Fe=(e,t,n)=>n<0&&e>t||n>0&&e<t?e:t;function Ie(e,t,n){return{x:Fe(t.x,e.x,n.x),y:Fe(t.y,e.y,n.y)}}function Le(e,t,n){return(!e.includes(`left`)||!e.includes(`right`))&&(!e.includes(`up`)||!e.includes(`down`))&&t-n>=_e}function Re(e,t,n,r){return e.find(e=>Ne(e,t,n)>r)}function ze(e){return Number.isFinite(e)&&e>0?e:null}function Be(e,t){return`translate3d(${e.x}px,${e.y}px,0) scale(${t})`}function Ve(e){return e%2==1}function He(e,t,n){let r=e[n];if(typeof r==`function`)try{r.call(e,t)}catch{}}function Ue(e){if(`touches`in e){let t=e.touches[0];return t?{x:t.clientX,y:t.clientY}:null}return{x:e.clientX,y:e.clientY}}function We(e){return`touches`in e||e.pointerType===`touch`}function Ge(t){let{enabled:n,directions:r,element:i,movementCssVars:a,canStart:o,ignoreSelectorWhenTouch:s=!0,ignoreScrollableAncestors:c=!1,swipeThreshold:l,onDismiss:u,onProgress:d,onCancel:f,onSwipeStart:p,onRelease:m,onSwipingChange:h,trackDrag:g=!0}=t,_=Math.max(0,typeof l==`number`?l:ge),[v,y]=e(void 0),[b,x]=e(!1),[S,C]=e(!1),w={x:0,y:0},T={x:0,y:0},E=null,D={x:0,y:0,scale:1},O,k=0,A=!1,j={x:0,y:0},M=!1,P=!1,F=null,I=!1,L=!1,ee={width:0,height:0},R=0,z=_,te=null,B=null,V=null,H=!1,ne={x:0,y:0},U=null,re=!1,ie=null;function W(){return r()}function ae(){let e=W();return e.length===1?e[0]:void 0}function oe(){let e=W();return e.includes(`left`)||e.includes(`right`)?`horizontal`:`vertical`}function se(e){re!==e&&(re=e,x(e),h?.(e))}function ce(e){if(!e)return;let t=i();if(!t||!te)return;let n=te({element:t,direction:e});z=Math.max(0,n)}function G(e,t){let n=Number.isFinite(e)?Q(e,0,1):0,r=n!==R,i=!1;t&&(i=!U||U.deltaX!==t.deltaX||U.deltaY!==t.deltaY||U.direction!==t.direction),(r||i)&&(R=n,t?U=t:r&&(U=null),d?.(n,t))}function K(e){let t=i();if(!g||!t){e||(ie=null);return}let n=t.style;e?(ie||=[n.transition,n.transform],n.transition=`none`):ie&&=([n.transition,n.transform]=ie,null);let r=T.x-D.x,o=T.y-D.y;e&&(n.transform=Be(T,D.scale)),n.setProperty(a.x,`${r}px`),n.setProperty(a.y,`${o}px`)}function le(e,t){if(t!==null){if(V&&t>V.time){let n=Math.abs(e.x-V.x)<xe&&Math.abs(e.y-V.y)<xe,r=n&&!H;if(H=n,r)return;let i=Math.max(t-V.time,ye);ne={x:(e.x-V.x)/i,y:(e.y-V.y)/i}}V={x:e.x,y:e.y,time:t}}}function q(){y(void 0),se(!1),C(!1),G(0),z=_,te=null,w={x:0,y:0},T={x:0,y:0},D={x:0,y:0,scale:1},O=void 0,k=0,A=!1,j={x:0,y:0},M=!1,E=null,P=!1,F=null,I=!1,L=!1,ee={width:0,height:0},B=null,V=null,H=!1,ne={x:0,y:0},U=null,K(!1)}function J(e,t){let n=Oe(i()?.getRootNode(),e.x,e.y)??Ee(t);return n instanceof Element?n:null}function ue(e,t){let n=je(e,t,oe()),r=Ce(n);return n===r.body||n===r.documentElement?null:n}function de(){P=!1,F=null}function Y(){de(),I=!1,E=null}function X(e,t,n){I=!1;let r=We(e),a=J(t,e),o=Ce(i()).body,u=r&&o?ue(a,o):null,d=n?.ignoreScrollableTarget??!1;if(u&&!d||(I=!!(u&&d),De(a,Se)&&(!r||s)))return!1;let f=i();if(c&&f&&a&&!(n?.ignoreScrollableAncestors??!1)&&Me(a,f,oe())!==null)return!1;if(A=!1,O=void 0,k=0,w=t,B=ze(e.timeStamp),V=null,H=!1,ne={x:0,y:0},j=t,E=t,z=_,te=typeof l==`function`?l:null,f){ee={width:f.offsetWidth,height:f.offsetHeight},ce(ae());let t=ke(f);D=t,T={x:t.x,y:t.y},le({x:t.x,y:t.y},B),`touches`in e||He(f,e.pointerId,`setPointerCapture`)}return p?.(e),se(!0),M=!0,G(0),K(!0),!0}function Z(e){if(Y(),!re)return;se(!1),T={x:D.x,y:D.y},y(void 0),L=!1,K(!1);let t=i();t&&`pointerId`in e&&He(t,e.pointerId,`releasePointerCapture`),G(0,{deltaX:0,deltaY:0,direction:void 0}),f?.(e)}function fe(e,t,n){let r=W(),i=r.includes(`up`)||r.includes(`down`),a=r.includes(`left`)||r.includes(`right`),o=(e,t,n,i,a)=>e>0&&t<=0&&r.includes(i)||e<0&&t>=Math.max(0,n)&&r.includes(a);return i&&n!==0?o(n,e.scrollTop,e.scrollHeight-e.clientHeight,`down`,`up`):a&&t!==0?o(t,e.scrollLeft,e.scrollWidth-e.clientWidth,`right`,`left`):null}function pe(e){if(!n()||e.defaultPrevented||!(`touches`in e)&&e.button!==0)return;let t=Ue(e);t&&(P=!0,F=t,I=!1,L=!(`touches`in e),(!o||o(t,{nativeEvent:e,direction:ae()}))&&X(e,t)&&de())}function me(e,t,r,i){if(!n()||!re)return;let a=Ee(e);if(We(e)&&!I){let t=i??e.currentTarget;if(t&&ue(a,t))return}if(!(`touches`in e)&&e.cancelable&&e.preventDefault(),M&&(M=!1,g)){w=t;let n=ze(e.timeStamp);n!==null&&(B=n),V=null,H=!1}j=Ie(j,t,r);let o=t.x-w.x,s=t.y-w.y,c=t.y-j.y,l=t.x-j.x,u=W(),d=u.includes(`left`)||u.includes(`right`),f=u.includes(`up`)||u.includes(`down`);if(O){let e=O,t=Ne(e,l,c);t>z?(A=!1,y(e)):Le(u,k,t)&&(A=!0)}else{let e;e=Math.abs(o)>=Math.abs(s)?o>0?`right`:`left`:s>0?`down`:`up`,u.includes(e)&&(O=e,k=Ne(e,o,s),y(e),ce(e))}let p=Pe(o,s,u),m=D.x,h=D.y;d&&(m+=p.x),f&&(h+=p.y);let _=m!==T.x||h!==T.y;T={x:m,y:h},_&&K(!0),le({x:m,y:h},ze(e.timeStamp));let v=m-D.x,b=h-D.y,x={deltaX:v,deltaY:b,direction:O},S=0,C=ae()??O;if(C){let e=C===`left`||C===`right`?ee.width:ee.height,t=D.scale||1,n=Ne(C,v,b);e>0&&t>0&&n>0&&(S=n/(e*t))}G(S,x)}function he(e){if(!n())return;let t=T.x-D.x,r=T.y-D.y,a={deltaX:t,deltaY:r,direction:O};if(!re){Y(),G(0,a);return}se(!1),Y(),L=!1;let o=i();o&&!(`touches`in e)&&He(o,e.pointerId,`releasePointerCapture`);let s=B,c=ze(e.timeStamp),l=s!==null&&c!==null&&c>s?c-s:0,d=l>0?Math.max(l,ve):0,f=d>0?t/d:0,p=d>0?r/d:0,h=ne.x,g=ne.y;if(V&&c!==null&&c>=V.time){let e=c-V.time;if(e<=be){let t=Math.max(e,ye),n=T.x-V.x,r=T.y-V.y,i=n/t,a=r/t;Math.abs(n)>=xe&&(h=i),Math.abs(r)>=xe&&(g=a)}else h=0,g=0}let _=m?.({event:e,direction:O,deltaX:t,deltaY:r,velocityX:f,velocityY:p,releaseVelocityX:h,releaseVelocityY:g}),v=typeof _==`boolean`,b=!1,x;v?(b=_,x=O??ae()):A||(x=Re(W(),t,r,z),b=x!==void 0),b&&x?(y(x),C(!0),K(!1),u?.(e,{direction:x})):(T={x:D.x,y:D.y},y(void 0),K(!1),G(0,a))}function _e(e,t){let n=Ue(e);if(!n)return;let r=!1;if(!(`touches`in e)){let t=Ve(e.buttons);if(t&&(L=!0),e.buttons!==0&&!t){Z(e);return}if(e.buttons===0&&L){if(!re){he(e);return}r=!0}}if(!re&&P){if(!We(e)&&e.defaultPrevented){Y();return}if(!o||o(n,{nativeEvent:e,direction:ae()})){let t=F,r=!1;if(We(e)){let a=i();if(t&&a){let i=J(n,e),o=Ce(a).body,s=o?ue(i,o):null;if(s&&(N(a,s)||N(s,a))){let e=fe(s,n.x-t.x,n.y-t.y);if(e===!1)return;e===!0&&(r=!0)}}}X(e,n,{ignoreScrollableTarget:r,ignoreScrollableAncestors:r})&&(t&&r?(de(),w=t,j=t,E=t,M=!1):(de(),I=!1))}}let a=E===null?{x:0,y:0}:{x:n.x-E.x,y:n.y-E.y};E=n,me(e,n,a,t),r&&!(`touches`in e)&&he(e)}function we(e,t){_e(e,t)}function Te(){let e=re,t=T.x-D.x,n=T.y-D.y;return!e&&t===0&&n===0&&!S()?{[a.x]:`0px`,[a.y]:`0px`}:{transition:e?`none`:void 0,transform:e?Be(T,D.scale):void 0,[a.x]:`${t}px`,[a.y]:`${n}px`}}return{swiping:b,swipeDirection:v,dragDismissed:S,onPointerDown:e=>{n()&&pe(e)},onPointerMove:e=>{n()&&_e(e)},onPointerUp:e=>{n()&&he(e)},onPointerCancel:e=>{n()&&Z(e)},onTouchStart:e=>{n()&&pe(e)},onTouchMove:e=>{n()&&_e(e)},onTouchEnd:e=>{n()&&he(e)},onTouchCancel:e=>{n()&&Z(e)},moveNative:we,getDragStyles:Te,reset:q}}function Ke(e,t){let n=e+t;return n>=0?t:-Math.sqrt(-n)-e}function qe(e,t,n){if(!Number.isFinite(t)||t<=0)return null;if(typeof e==`number`)return Number.isFinite(e)?e<=1?Q(e,0,1)*t:e:null;let r=e.trim();if(r.endsWith(`px`)){let e=Number.parseFloat(r);return Number.isFinite(e)?e:null}if(r.endsWith(`rem`)){let e=Number.parseFloat(r);return Number.isFinite(e)?e*n:null}return null}function Je(e,t){let n=-1,r=1/0;for(let i=0;i<e.length;i+=1){let a=e[i];if(a===void 0)continue;let o=Math.abs(a-t);o<r&&(r=o,n=i)}return n}function Ye(){let t=C(),n=G(),[r,i]=e(0),[s,c]=e(16);function l(e){let t=Ce(e).documentElement,n=we(e);i(e?e.offsetHeight:t.clientHeight);let r=Number.parseFloat(n.getComputedStyle(t).fontSize);Number.isFinite(r)&&c(r)}o(()=>({viewportEl:n.viewportElement(),mounted:t.mounted(),open:t.open()}),({viewportEl:e})=>{if(l(e),!e||typeof ResizeObserver!=`function`)return;let t=new ResizeObserver(()=>l(e));return t.observe(e),()=>{t.disconnect()}});let u=a(()=>{let e=n.snapPoints(),t=r(),i=n.popupHeight(),a=s();if(!e||e.length===0||t<=0||i<=0)return[];let o=Math.min(i,t),c=e.map(e=>{let n=qe(e,t,a);if(n===null)return null;let r=Q(n,0,o);return{value:e,height:r,offset:Math.max(0,i-r)}}).filter(e=>!!e);if(c.length<=1)return c;let l=[],u=[];for(let e=c.length-1;e>=0;--e){let t=c[e];t&&(u.some(e=>Math.abs(e-t.height)<=1)||(u.push(t.height),l.push(t)))}return l.reverse(),l}),d=a(()=>{let e=n.activeSnapPoint();if(e===null)return;let t=u(),i=t.find(t=>Object.is(t.value,e));if(i)return i;let a=r(),o=n.popupHeight(),c=Math.min(o,a),l=qe(e,a,s());if(l===null)return;let d=Q(l,0,c),f=Je(t.map(e=>e.height),d);return f>=0?t[f]:void 0}),f=a(()=>d()?.offset??null);return{snapPoints:n.snapPoints,activeSnapPoint:n.activeSnapPoint,setActiveSnapPoint:n.setActiveSnapPoint,popupHeight:n.popupHeight,viewportHeight:r,resolvedSnapPoints:u,activeSnapPointOffset:f}}var[Xe,,Ze]=x(`DrawerViewport`),Qe=h(`<div>`),$e=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Home`,`End`]),et=!1;function tt(){if(!et){if(typeof CSS<`u`&&`registerProperty`in CSS){for(let e of[re,ie,W])try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}for(let{name:e,initialValue:t}of[{name:K,initialValue:`0`},{name:ae,initialValue:`1`}])try{CSS.registerProperty({name:e,syntax:`<number>`,inherits:!1,initialValue:t})}catch{}}et=!0}}function nt(e){if(typeof e==`function`)return e()??void 0;if(e instanceof HTMLElement)return e}function rt(i){let c=C(),m=G();S();let h=Ze(),{snapPoints:g,activeSnapPoint:_,activeSnapPointOffset:v}=Ye(),[y,b]=e(),[x,w]=e(0),T=0,E=a(()=>m.nestedOpenDrawerCount()>0),D=()=>h?.swiping()??!1,O=()=>h?.swipeStrength()??null;o(()=>i.id,e=>{typeof e==`string`&&e&&c.setPopupId(e)}),o(y,e=>{if(c.setPopupElement(e),!e)return;let t=c.transition.registerElement(e);return()=>{t(),c.setPopupElement(void 0)}});function k(e){if(!e)return;let t=e.offsetHeight,n=r(m.frontmostHeight),i=r(m.hasNestedDrawer);if(T>0&&n>T&&t>T)return;if(T>0&&i){let e=T;w(e),m.onPopupHeightChange(e);return}let a=t;a!==T&&(T=a,w(a),m.onPopupHeightChange(a))}o(()=>({mounted:c.mounted(),node:y(),nestedOpen:E()}),({mounted:e,node:t})=>{if(!e){T=0,w(0),m.onPopupHeightChange(0);return}if(!t||(tt(),k(t),typeof ResizeObserver!=`function`))return;let n=new ResizeObserver(()=>k(t));return n.observe(t),()=>{n.disconnect()}}),o(y,e=>{if(!e)return;let t=m.nestedSwipeProgressStore,n=()=>{let n=t.getSnapshot();n>0?e.style.setProperty(K,`${n}`):e.style.setProperty(K,`0`)};n();let r=t.subscribe(n);return()=>{r(),e.style.setProperty(K,`0`)}}),o(()=>({isOpen:c.open(),frontmost:m.frontmostHeight()}),({isOpen:e,frontmost:t})=>{if(e)return m.notifyParentFrontmostHeight?.(t),()=>{m.notifyParentFrontmostHeight?.(0)}}),o(()=>({isOpen:c.open(),status:c.transitionStatus()}),({isOpen:e,status:t})=>{if(!m.notifyParentHasNestedDrawer)return;let n=e||t===`ending`;return m.notifyParentHasNestedDrawer(n),()=>{m.notifyParentHasNestedDrawer?.(!1)}});let A;o(()=>({isOpen:c.open(),node:y()}),({isOpen:e,node:t})=>{if(!e||!t)return;let n=t.ownerDocument;A=n.activeElement instanceof HTMLElement?n.activeElement:void 0;let a=r(()=>i.initialFocus);if(a!==!1){let e=nt(a);L(e||t)}return()=>{let e=r(()=>i.finalFocus);if(e===!1)return;let t=nt(e);if(t){L(t);return}let n=r(c.triggerElement);n&&ee(n)||A&&A.isConnected&&L(A)}}),o(()=>({isOpen:c.open(),node:y()}),({isOpen:e,node:t})=>{if(!e||!t)return;let n=t.ownerDocument,i=F(n,`keydown`,e=>{if(e.key!==`Escape`||e.defaultPrevented||!B(c.layerEntry))return;let t=P(V.escapeKey,e,r(c.triggerElement));c.setOpen(!1,t),!t.isCanceled&&!t.isPropagationAllowed&&e.stopPropagation()}),a=z({isEnabled:()=>m.outsidePressEnabledRef.current&&!r(c.disablePointerDismissal)&&B(c.layerEntry),isInside:e=>te(c.layerEntry,e),onPress:e=>{c.setOpen(!1,P(V.outsidePress,e,r(c.triggerElement)))}}),o=F(n,`pointerdown`,a.pointerdown,!0),s=F(n,`pointermove`,a.pointermove,!0),l=F(n,`pointerup`,a.pointerup,!0),u=F(n,`pointercancel`,a.pointercancel,!0);return()=>{i(),o(),s(),l(),u(),a.dispose()}});let j={get open(){return c.open()},get nested(){return m.nested()},get transitionStatus(){return c.transitionStatus()},get expanded(){return _()===1},get nestedDrawerOpen(){return E()},get nestedDrawerSwiping(){return m.nestedSwiping()},get swipeDirection(){return m.swipeDirection()},get swiping(){return D()}},M=()=>{let e=m.swipeDirection(),t=g(),n=v(),r=x(),a=m.frontmostHeight(),o=c.transitionStatus(),s=m.hasNestedDrawer(),l=m.nestedOpenDrawerCount(),u=D(),d=O(),f;r&&(s||o===`ending`)&&(f=`${r}px`);let p=!!(t&&t.length>0)&&(e===`down`||e===`up`),_=null;p&&n!==null&&(_=e===`up`?-n:n);let y=h?{...h.getDragStyles()}:{};if(p&&e===`down`){let e=n??0,t=Number.parseFloat(String(y[ie]));y=u&&Number.isFinite(t)?{...y,transform:void 0,[ie]:`${Ke(e,t)}px`}:{...y,transform:void 0}}let b={...y,[K]:`0`,[H]:String(l),[ne]:f,[W]:typeof _==`number`?`${_}px`:`0px`,[U]:a?`${a}px`:void 0,[ae]:typeof d==`number`&&Number.isFinite(d)&&d>0?`${d}`:`1`},S=typeof i.style==`function`?i.style(j):i.style;if(typeof S==`string`){let e=Object.entries(b).filter(([,e])=>e!==void 0).map(([e,t])=>`${e}: ${t}`).join(`; `);return e?`${e}; ${S}`:S}return{...b,...S}},N=d(i,`render`,`initialFocus`,`finalFocus`,`class`,`style`,`ref`,`onKeyDown`);return p(e=>{if(typeof i.render==`function`)return r(()=>i.render(e,j));if(typeof i.render==`string`){let t=f(()=>i.render);return p(t,e)}var t=l(Qe);return n(t,e,!1),u(),t},s({get id(){return i.id??c.popupId()},get role(){return c.role()},get hidden(){return!c.mounted()||void 0},get"aria-modal"(){return c.modal()===!0?`true`:void 0},get"aria-labelledby"(){return c.titleId()},get"aria-describedby"(){return c.descriptionId()},tabindex:-1},()=>c.transition.dataAttrs,{get"data-nested"(){return m.nested()?``:void 0},get"data-expanded"(){return _()===1?``:void 0},get"data-nested-drawer-open"(){return E()?``:void 0},get"data-nested-drawer-swiping"(){return m.nestedSwiping()?``:void 0},get"data-swipe-direction"(){return m.swipeDirection()},get"data-swiping"(){return D()?``:void 0}},N,{ref:[i.ref,e=>b(e)],get class(){return t(()=>typeof i.class==`function`)()?i.class(j):i.class},get style(){return M()},get onKeyDown(){return I(i.onKeyDown,e=>{if($e.has(e.key)&&e.stopPropagation(),e.key===`Tab`&&c.modal()!==!1){let t=y();t&&R(e,t)}})}}))}function it(e){return p(w,e)}function at(){let e=0,t=new Set;return{getSnapshot:()=>e,set(n){let r=Number.isFinite(n)?n:0;r!==e&&(e=r,t.forEach(e=>{e()}))},subscribe(e){return t.add(e),()=>{t.delete(e)}}}}function ot(e){let t=fe(),n=C(),i=G(),s=a(()=>i.nestedOpenDrawerCount()===0);o(n.open,e=>{t?.setDrawerOpen(n,e)}),o(()=>t,e=>{if(e)return()=>{e.removeDrawer(n)}}),o(n.open,t=>{if(t&&e.parentDrawerCtx)return e.parentDrawerCtx.registerNestedDrawerOpen()});function c(e){if(!r(n.open))return;let t=P(V.closeWatcher,e);e.cancelable||(t.cancel=()=>{}),n.setOpen(!1,t),t.isCanceled&&e.preventDefault()}return o(()=>({isOpen:n.open(),topmost:s(),popupEl:n.popupElement()}),({isOpen:e,topmost:t,popupEl:n})=>{if(!e||!t||!Te())return;let r=we(n).CloseWatcher;if(!r)return;let i=new r,a=F(i,`cancel`,c);return()=>{a(),i.destroy()}}),null}function st(n){let i=G(!0),o=a(()=>n.swipeDirection??`down`),s=a(()=>n.snapToSequentialPoints??!1),c=a(()=>n.snapPoints),[l,u]=e(0),[d,f]=e(0),[m,h]=e(!1),[g,_]=e(0),[v,y]=e(!1),[b,x]=e(void 0),[S,C]=e(void 0),w=at(),T=a(()=>n.defaultSnapPoint===void 0?n.snapPoints?.[0]??null:n.defaultSnapPoint),[E,O]=e(r(T)),k=()=>n.snapPoint!==void 0,A=!1,j={current:!1},M={current:!0};function N(e,t){let r=t??P(V.none);n.onSnapPointChange?.(e,r),r.isCanceled||k()||O(()=>e)}let F=a(()=>{if(k())return n.snapPoint??null;let e=E(),t=c();return!t||t.length===0?e:e===null||!t.some(t=>Object.is(t,e))?T():e});function I(e){u(e),!A&&e>0&&f(e)}function L(e){if(e>0){A=!0,f(e);return}A=!1;let t=r(l);t>0&&f(t)}function ee(e){h(e)}function R(e){w.set(e),i?.onNestedSwipeProgressChange(e)}function z(e){y(e),i?.onNestedSwipingChange(e)}function te(){return _(e=>e+1),()=>{_(e=>Math.max(0,e-1))}}function B(e,t){if(n.onOpenChange?.(e,t),t.isCanceled)return;let i=r(c);!e&&i&&i.length>0&&N(r(T),P(t.reason,t.event,t.trigger))}let H={swipeDirection:o,swipeAreaActiveRef:j,outsidePressEnabledRef:M,snapToSequentialPoints:s,snapPoints:c,activeSnapPoint:F,setActiveSnapPoint:N,frontmostHeight:d,popupHeight:l,hasNestedDrawer:m,nestedOpenDrawerCount:g,registerNestedDrawerOpen:te,nested:()=>i!==void 0,nestedSwiping:v,nestedSwipeProgressStore:w,onNestedDrawerPresenceChange:ee,onPopupHeightChange:I,onNestedFrontmostHeightChange:L,onNestedSwipingChange:z,onNestedSwipeProgressChange:R,notifyParentFrontmostHeight:i?.onNestedFrontmostHeightChange,notifyParentSwipingChange:i?.onNestedSwipingChange,notifyParentSwipeProgressChange:i?.onNestedSwipeProgressChange,notifyParentHasNestedDrawer:i?.onNestedDrawerPresenceChange,backdropElement:b,setBackdropElement:x,viewportElement:S,setViewportElement:C},ne=e=>{n.actionsRef?.({close:e.close,unmount:e.close})},U=e=>[p(ot,{parentDrawerCtx:i}),t(()=>{let t=n.children;return typeof t==`function`?t(e):t})];return p(oe,{value:H,get children(){return p(D,{get open(){return n.open},get defaultOpen(){return n.defaultOpen},onOpenChange:B,get onOpenChangeComplete(){return n.onOpenChangeComplete},get disablePointerDismissal(){return n.disablePointerDismissal},get modal(){return n.modal},get actionsRef(){return n.actionsRef?ne:void 0},get handle(){return n.handle},get triggerId(){return n.triggerId},get defaultTriggerId(){return n.defaultTriggerId},children:U})}})}var ct=`data-ending-style`,lt=`data-swipe-dismiss`,ut=`data-swiping`;function dt(e){return p(T,e)}function ft(e){return p(k,e)}var[pt,,mt]=x(`DrawerVirtualKeyboard`),ht=h(`<div>`),gt=10,_t=.5,vt=.5,yt=300,bt=4,xt=.2,St=4,Ct=80,wt=360,Tt=.1,Et=6,Dt=2,Ot=`[${ue}]`,kt={horizontal:`[${pe}="x"]`,vertical:`[${pe}="y"]`};function At(i){let c=C(),m=G();S();let h=fe(),g=mt(),{snapPoints:_,resolvedSnapPoints:v,activeSnapPoint:y,activeSnapPointOffset:b,setActiveSnapPoint:x,popupHeight:w}=Ye(),[T,E]=e(),[D,O]=e(null);o(T,e=>(m.setViewportElement(e),()=>{m.setViewportElement(void 0)}));let k=h?.visualStateStore,A=a(()=>m.nestedOpenDrawerCount()>0),j=a(()=>{let e=m.swipeDirection();return e===`left`||e===`right`?`horizontal`:`vertical`}),L=()=>j()===`vertical`,ee=()=>L()?`horizontal`:`vertical`,R,z=null,te=!1,B=!1,V=``,H=!1,U=!1,W=null,oe=a(()=>{let e=_(),t=v(),n=m.swipeDirection();if(!e||e.length<2||t.length<2||n!==`down`&&n!==`up`)return null;let r=t.map(e=>e.offset).sort((e,t)=>e-t),i=r[0]??0;return{minOffset:i,range:(r[1]??i)-i}}),se=a(()=>{let e=oe(),t=b();return!e||t===null||e.range<=0?null:Q((t-e.minOffset)/e.range,0,1)}),ce=a(()=>{let e=_(),t=m.swipeDirection();return e&&e.length>0&&(t===`down`||t===`up`)?t===`down`?[`down`,`up`]:[`up`,`down`]:[t]});function le(e){r(c.popupElement)?.toggleAttribute(lt,e),r(m.backdropElement)?.toggleAttribute(lt,e)}function q(){le(!1),r(c.popupElement)?.removeAttribute(ct),O(null)}o(()=>({backdrop:m.backdropElement(),release:D()}),({backdrop:e,release:t})=>{e?.style.setProperty(ae,`${t??1}`)});function J(){B&&(B=!1,m.notifyParentSwipingChange?.(!1))}function ue(e,t,n){let i=r(c.open),a=r(m.nested),o=r(m.frontmostHeight),s=i&&!a&&t,l=s?e:0,u=i&&t?e:0;n&&m.notifyParentSwipeProgressChange&&(m.notifyParentSwipeProgressChange(u),u<=0&&J()),k?.set({swipeProgress:l,frontmostHeight:l>0?o:0});let d=r(m.backdropElement);if(!d)return;let f=s&&l>0;d.style.setProperty(K,f?`${l}`:`0`),f&&o>0?d.style.setProperty(ne,`${o}px`):d.style.removeProperty(ne)}function de(e,t,n,i,a,o,s,c){let l=Pt(e,t);if(l<=0)return null;let u=r(_),d=((t===`down`||t===`up`)&&u&&u.length>0?r(b)??0:0)+Ne(t,n,i),f=Math.max(0,l-d);if(f<=0)return null;let p=Ne(t,s,c),m=Math.abs(p)>0?p:Ne(t,a,o);return m<=xt?null:Tt+(Q(f/Q(m,xt,St),Ct,wt)-Ct)/280*.9}function Y(e){if(B||!e)return;let t=Ne(e.direction??r(m.swipeDirection),e.deltaX,e.deltaY);Math.abs(t)<gt||(B=!0,m.notifyParentSwipingChange?.(!0))}let X=()=>(ue(0,!0,!0),q(),!1),Z=Ge({enabled:()=>r(c.mounted)&&!r(A),directions:()=>r(ce),element:()=>r(c.popupElement),ignoreSelectorWhenTouch:!1,ignoreScrollableAncestors:!0,movementCssVars:{x:re,y:ie},onSwipeStart(e){if(`touches`in e||e.pointerType===`touch`)return;let t=r(c.popupElement),n=Ce(t).getSelection?.();if(!n||n.isCollapsed||!t)return;let i=M(n.anchorNode)?n.anchorNode:n.anchorNode?.parentElement,a=M(n.focusNode)?n.focusNode:n.focusNode?.parentElement;(i&&N(t,i)||a&&N(t,a))&&n.removeAllRanges()},onSwipingChange(e){te=e,jt(r(m.backdropElement),e),!e&&!m.notifyParentSwipeProgressChange&&J()},swipeThreshold({element:e,direction:t}){return Ft(e,t)},canStart(e,t){let n=r(c.popupElement);if(!n)return!1;let i=t.nativeEvent,a=`touches`in i||i.pointerType===`touch`,o=a?W:null,s=n.ownerDocument,l=Oe(n.getRootNode(),e.x,e.y);return!(!o?.startedInPopup&&l&&!N(n,l)||a&&Bt(s,n)||o?.hasCrossAxisGestureTarget&&!o.drawerAxisAttributed&&o.allowSwipe!==!0)},onProgress(e,t){let n=te;n&&Y(t);let i=r(_),a=r(m.swipeDirection),o=r(b),s=!!(i&&i.length>0);if(n&&a===`down`&&s&&t){let e=r(c.popupElement);e&&(e.style.removeProperty(`transform`),e.style.setProperty(ie,`${Ke(o??0,t.deltaY)}px`))}let l=e,u=r(oe),d=r(w);if(u&&d>0&&u.range>0){let e=o??u.minOffset,i=e=>Q((e-u.minOffset)/u.range,0,1);if(n&&t&&Number.isFinite(t.deltaY))l=i(Q(e+t.deltaY,0,d));else{let e=r(se);e!==null&&(l=e)}}n||(m.notifyParentSwipeProgressChange?.(0),J()),ue(l,!0,n)},onRelease({event:e,deltaX:t,deltaY:n,direction:i,velocityX:a,velocityY:o,releaseVelocityX:s,releaseVelocityY:l}){let u=r(c.popupElement);if(!u){q();return}function d(e){J(),le(!0),u.style.removeProperty(`transition`),u.setAttribute(ct,``),O(de(u,e,t,n,a,o,s,l))}let f=r(_),p=r(m.swipeDirection);if(!f||f.length===0){if(!i){q();return}let e=Ne(i,t,n);if(e<=0)return q(),!1;if(Ne(i,a,o)>=_t)return d(i),!0;let r=e>Ft(u,i);return r?d(i):q(),r}if(p!==`down`&&p!==`up`){q();return}let h=r(w);if(!h)return q(),!1;let g=r(v);if(g.length===0){q();return}let S=p===`down`?n:-n,C=Math.sign(S),T=p===`down`?l:-l,E=p===`down`?o:-o,D=T;if(C!==0&&Math.abs(S)>=gt){let e=Math.sign(D);e!==0&&e!==C&&(D=E)}let k=r(b)??0,A=Q(k+S,0,h),j=Math.abs(D)>=vt?Q(D,-4,bt)*yt:0,M=r(m.snapToSequentialPoints),N=M?A:Q(A+j,0,h),F=P(he,e),I=e=>(x(e.value,F),X()),L=e=>i?(x(null,F),F.isCanceled?X():(R=r(y),d(p),!0)):I(e);if(M){let e=[...g].sort((e,t)=>e.offset-t.offset),t=e.map(e=>e.offset),n=Je(t,k),r=e[Je(t,N)],i=Math.sign(D),a=C!==0&&i!==0&&i===C&&Math.abs(D)>=vt,o=N;if(a){let t=Q(n+C,0,e.length-1);if(t!==n){let n=e[t];n&&(C>0?N<n.offset:N>n.offset)&&(r=n,o=n.offset)}else if(C>0&&r)return L(r)}return r?Math.abs(o-h)<Math.abs(o-r.offset)?L(r):I(r):X()}let ee=g[Je(g.map(e=>e.offset),N)];return ee?D>=_t&&S>0||Math.abs(N-h)<Math.abs(N-ee.offset)?L(ee):I(ee):X()},onDismiss(e){k?.set({swipeProgress:0,frontmostHeight:0});let t=r(m.backdropElement);t&&(t.style.setProperty(K,`0`),t.style.removeProperty(ne));let n=P(he,e);if(c.setOpen(!1,n),n.isCanceled)R!==void 0&&x(R,P(he,e)),R=void 0,Z.reset(),q();else if(r(c.open)){let t=e;z!==null&&cancelAnimationFrame(z),z=requestAnimationFrame(()=>{z=null,r(c.open)?(R!==void 0&&x(R,P(he,t)),R=void 0,q(),Z.reset()):R=void 0})}else R=void 0,le(!0)}});o(()=>({rootElement:m.viewportElement()??c.popupElement(),isOpen:c.open(),isMounted:c.mounted(),nestedOpen:A(),axis:j(),dir:m.swipeDirection()}),({rootElement:e,isOpen:t,isMounted:n,nestedOpen:r,axis:i,dir:a})=>{if(!e||!t||!n)return;let o=Ce(e),s=i===`vertical`;function c(t,n,c){let l=s?c.clientY-n.lastY:c.clientX-n.lastX;if(t.touches.length===2||Bt(o,e)||r||Vt(n,t,c,s))return;let u=n.scrollTarget;if(!u||u===o.documentElement||u===o.body)t.cancelable&&t.preventDefault(),t.stopPropagation(),Z.moveNative(t,e);else if(!Ut(u,i))t.cancelable&&t.preventDefault(),t.stopPropagation();else{if(l!==0){let e=Kt(u,i,a,l);n.allowSwipe?t.cancelable&&t.preventDefault():t.cancelable&&e?(n.allowSwipe=!0,t.preventDefault()):n.allowSwipe=!1}n.allowSwipe===!0&&(t.stopPropagation(),Z.moveNative(t,e))}}function l(e){if(g?.onTouchMove(e),U)return;let t=e.touches[0];t&&W&&(c(e,W,t),W.lastX=t.clientX,W.lastY=t.clientY)}return F(o,`touchmove`,l,{passive:!1,capture:!0})}),o(()=>({range:oe(),isSwiping:Z.swiping(),isOpen:c.open(),isNested:m.nested(),progress:se(),frontmost:m.frontmostHeight()}),({range:e,isSwiping:t,isOpen:n,isNested:r,progress:i})=>{e&&!t&&ue(!n||r?0:i??0,!0,!1)}),o(c.open,e=>{if(m.notifyParentSwipeProgressChange)return e||m.notifyParentSwipeProgressChange(0),()=>{m.notifyParentSwipeProgressChange?.(0)}}),o(c.open,e=>{e&&(m.swipeAreaActiveRef.current||Z.reset(),q())}),o(()=>m.backdropElement(),e=>()=>{z!==null&&(cancelAnimationFrame(z),z=null),k?.set({swipeProgress:0,frontmostHeight:0}),jt(e,!1);let t=r(m.backdropElement);t!==e&&jt(t,!1),J()});function pe(e){U=e,W=null}function me(){pe(!1),V=``,H=!1}function ge(e){return V=``,e.pointerType!==`touch`}let _e={get open(){return c.open()},get transitionStatus(){return c.transitionStatus()},get nested(){return m.nested()},get nestedDialogOpen(){return A()}},ve=d(i,`render`,`class`,`style`,`ref`,`children`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`,`onTouchStart`,`onTouchEnd`,`onTouchCancel`);return p(e=>{if(typeof i.render==`function`)return r(()=>i.render(e,_e));if(typeof i.render==`string`){let t=f(()=>i.render);return p(t,e)}var t=l(ht);return n(t,e,!1),u(),t},s({role:`presentation`,get hidden(){return!c.mounted()||void 0}},()=>c.transition.dataAttrs,{get"data-nested"(){return m.nested()?``:void 0}},ve,{ref:[i.ref,e=>E(e)],get class(){return t(()=>typeof i.class==`function`)()?i.class(_e):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style(_e):i.style},get onPointerDown(){return I(i.onPointerDown,e=>{if(V=e.pointerType,H=e.pointerType===`pen`,!r(c.open)||!r(c.mounted)||r(A))return;let t=Oe(e.currentTarget.getRootNode(),e.clientX,e.clientY)??(Ee(e)instanceof Element?Ee(e):null);Mt(t)||Nt(t)||e.pointerType!==`touch`&&Z.onPointerDown(e)})},get onPointerMove(){return I(i.onPointerMove,e=>{e.pointerType!==`touch`&&Z.onPointerMove(e)})},get onPointerUp(){return I(i.onPointerUp,e=>{ge(e)&&Z.onPointerUp(e)})},get onPointerCancel(){return I(i.onPointerCancel,e=>{ge(e)&&Z.onPointerCancel(e)})},get onTouchStart(){return I(i.onTouchStart,e=>{if(V===`pen`&&H){H=!1,pe(!1);return}if(!r(c.open)||!r(c.mounted)||r(A)){pe(!1);return}let t=e.touches[0];if(!t)return;let n=e.currentTarget;if(Lt(e)){pe(!1);return}let i=Oe(n.getRootNode(),t.clientX,t.clientY)??(Ee(e)instanceof Element?Ee(e):null),a=Ee(e),o=M(a)?a:n;if(!N(n,o)){pe(!0);return}g?.onTouchStart(e);let s=r(ee);if(De(i,`[data-base-ui-swipe-ignore]:not(${kt[s]})`)){pe(!0);return}U=!1;let l=r(j),u=r(m.swipeDirection),d=je(o,n,l),f=je(o,n,s)!==null||De(i,kt[s])!==null,p=null;d&&(p=Gt(d,l,u)?null:!1);let h=r(c.popupElement);W={startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,startedInPopup:!!(h&&i&&N(h,i)),scrollTarget:d,hasCrossAxisGestureTarget:f,allowSwipe:p,preserveNativeCrossAxisScroll:!1,drawerAxisAttributed:!1},Z.onTouchStart(e)})},get onTouchEnd(){return I(i.onTouchEnd,e=>{g?.onTouchEnd(e),me(),Z.onTouchEnd(e)})},get onTouchCancel(){return I(i.onTouchCancel,e=>{g?.onTouchCancel(),me(),Z.onTouchCancel(e)})},get children(){return p(Xe,{get value(){return{swiping:Z.swiping,getDragStyles:Z.getDragStyles,swipeStrength:D,setSwipeDismissed:le}},get children(){return i.children}})}}))}function jt(e,t){e?.toggleAttribute(ut,t)}function Mt(e){return!!De(e,me)}function Nt(e){return!!De(e,Ot)}function Pt(e,t){return t===`left`||t===`right`?e.offsetWidth:e.offsetHeight}function Ft(e,t){return Math.max(Pt(e,t)*.5,gt)}function It(e){return M(e)&&e.tagName===`INPUT`&&e.type===`range`}function Lt(e){return e.composedPath().some(e=>It(e))}function Rt(e){return e.tagName===`INPUT`||e.tagName===`TEXTAREA`}function zt(e,t){let n=M(e.anchorNode)?e.anchorNode:e.anchorNode?.parentElement,r=M(e.focusNode)?e.focusNode:e.focusNode?.parentElement;return e.containsNode(t,!0)||!!(n&&N(t,n))||!!(r&&N(t,r))}function Bt(e,t){let n=j(e);if(n&&N(t,n)&&Rt(n)){let{selectionStart:e,selectionEnd:t}=n;if(e!=null&&t!=null&&e<t)return!0}let r=e.getSelection?.();return!r||r.isCollapsed?!1:zt(r,t)}function Vt(e,t,n,r){if(e.preserveNativeCrossAxisScroll)return!0;if(e.drawerAxisAttributed||e.allowSwipe===!0||!e.hasCrossAxisGestureTarget)return!1;if(!t.cancelable)return e.preserveNativeCrossAxisScroll=!0,!0;let i=r?n.clientY-e.startY:n.clientX-e.startX,a=r?n.clientX-e.startX:n.clientY-e.startY,o=Math.abs(i),s=Math.abs(a);return s>=Et&&s>o+Dt?(e.preserveNativeCrossAxisScroll=!0,!0):o>=Et?(e.drawerAxisAttributed=!0,!1):!0}function Ht(e,t){if(t===`vertical`){let t=Math.max(0,e.scrollHeight-e.clientHeight);return{offset:e.scrollTop,max:t}}let n=Math.max(0,e.scrollWidth-e.clientWidth);return{offset:e.scrollLeft,max:n}}function Ut(e,t){return Ht(e,t).max>0}function Wt(e,t){return t===`vertical`?e===`down`:e===`right`}function Gt(e,t,n){let r=Wt(n,t),{offset:i,max:a}=Ht(e,t);return r?i<=0:i>=a}function Kt(e,t,n,r){return(Wt(n,t)?r>0:r<0)&&Gt(e,t,n)}var qt=h(`<div class="flex justify-end gap-3">`);function Jt(){return p(st,{swipeDirection:`right`,get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Open drawer`}),p(it,{get children(){return[p(q,{class:`[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh`}),p(At,{class:`[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding)`,get children(){return p(rt,{class:`[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] h-full w-[calc(20rem+3rem)] max-w-[calc(100%-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return p(Y,{class:`mx-auto w-full max-w-[32rem]`,get children(){return[p(dt,{class:`mb-1 text-base font-bold`,children:`Drawer`}),p(X,{class:`mb-6 text-sm text-neutral-600 dark:text-neutral-400`,children:`This is a drawer that slides in from the side. You can swipe to dismiss it.`}),(()=>{var e=l(qt);return m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`})),e})()]}})}})}})]}})]}})}var Yt=h(`<div class="mx-auto mb-4 h-1 w-12 bg-neutral-300 dark:bg-neutral-700">`),Xt=h(`<div class="flex justify-center gap-3">`);function Zt(){return p(st,{get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Open bottom drawer`}),p(it,{get children(){return[p(q,{class:`[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh`}),p(At,{class:`fixed inset-0 flex items-end justify-center`,get children(){return p(rt,{class:`-mb-[3rem] w-full max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] border-t border-neutral-950 bg-white px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] pt-4 text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateY(calc(100%-3rem+2px))] data-[starting-style]:[transform:translateY(calc(100%-3rem+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(Yt),p(Y,{class:`mx-auto w-full max-w-[32rem]`,get children(){return[p(dt,{class:`mb-1 text-base font-bold text-center`,children:`Notifications`}),p(X,{class:`mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400`,children:`You are all caught up. Good job!`}),(()=>{var e=l(Xt);return m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`})),e})()]}})]}})}})]}})]}})}var Qt=h(`<div class="flex justify-end gap-3">`);function $t(){return p(st,{swipeDirection:`right`,modal:!1,disablePointerDismissal:!0,get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Open non-modal drawer`}),p(it,{get children(){return p(At,{class:`[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding) pointer-events-none`,get children(){return p(rt,{class:`[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] pointer-events-auto h-full w-[calc(20rem+3rem)] max-w-[calc(100vw-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return p(Y,{class:`mx-auto w-full max-w-[32rem]`,get children(){return[p(dt,{class:`mb-1 text-base font-bold`,children:`Non-modal drawer`}),p(X,{class:`mb-6 text-sm text-neutral-600 dark:text-neutral-400`,children:`This drawer does not trap focus and ignores outside clicks. Use the close button or swipe to dismiss it.`}),(()=>{var e=l(Qt);return m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`})),e})()]}})}})}})}})]}})}var en=h(`<div class="mx-auto mb-4 h-1 w-12 bg-neutral-300 transition-opacity duration-[200ms] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100 dark:bg-neutral-700">`),tn=h(`<ul class="mb-6 list-disc pl-5 text-neutral-700 dark:text-neutral-300"><li>Passkeys enabled</li><li>2FA via authenticator app</li><li>3 signed-in devices`),nn=h(`<div class="grid gap-2 mb-4"><label class="text-sm font-bold text-neutral-700 dark:text-neutral-300"for=device-name-tw>Device name</label><input id=device-name-tw class="h-8 w-full border border-neutral-950 bg-white px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"value="Personal laptop">`),rn=h(`<div class="grid gap-2 mb-4"><label class="text-sm font-bold text-neutral-700 dark:text-neutral-300"for=notes-tw>Notes</label><textarea id=notes-tw class="min-h-32 w-full resize-y border border-neutral-950 bg-white p-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"rows=3>Rotate recovery codes and revoke older sessions.`),an=h(`<div class="flex justify-end">`),on=h(`<div class="flex items-center justify-end gap-4"><div class=mr-auto></div><!$><!/>`);function sn(){return p(st,{get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Open drawer stack`}),p(it,{get children(){return[p(q,{class:`[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh`}),p(At,{class:`fixed inset-0 flex items-end justify-center`,get children(){return p(rt,{class:cn,get children(){return[l(en),p(Y,{class:ln,get children(){return[p(dt,{class:`mb-1 text-base font-bold text-center`,children:`Account`}),p(X,{class:`mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400`,children:`Nested drawers can be styled to stack, while each drawer remains independently focus managed.`}),(()=>{var e=l(on),t=e.firstChild,n=t.nextSibling,[r,i]=c(n.nextSibling);return m(t,p(st,{get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Security settings`}),p(it,{get children(){return p(At,{class:`fixed inset-0 flex items-end justify-center`,get children(){return p(rt,{class:cn,get children(){return[l(en),p(Y,{class:ln,get children(){return[p(dt,{class:`mb-1 text-base font-bold text-center`,children:`Security`}),p(X,{class:`mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400`,children:`Review sign-in activity and update your security preferences.`}),l(tn),(()=>{var e=l(on),t=e.firstChild,n=t.nextSibling,[r,i]=c(n.nextSibling);return m(t,p(st,{get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Advanced options`}),p(it,{get children(){return p(At,{class:`fixed inset-0 flex items-end justify-center`,get children(){return p(rt,{class:cn,get children(){return[l(en),p(Y,{class:ln,get children(){return[p(dt,{class:`mb-1 text-base font-bold text-center`,children:`Advanced`}),p(X,{class:`mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400`,children:`This drawer is taller to demonstrate variable-height stacking.`}),l(nn),l(rn),(()=>{var e=l(an);return m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Done`})),e})()]}})]}})}})}})]}})),m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`}),r,i),e})()]}})]}})}})}})]}})),m(e,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`}),r,i),e})()]}})]}})}})]}})]}})}var cn=`[--bleed:3rem] [--peek:1rem] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-step:0.05] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--scale-base:calc(max(0,1-(var(--nested-drawers)*var(--stack-step))))] [--scale:clamp(0,calc(var(--scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--shrink:calc(1-var(--scale))] [--height:max(0px,calc(var(--drawer-frontmost-height,var(--drawer-height))-var(--bleed)))] group/popup relative -mx-px -mb-[3rem] w-[calc(100%+2px)] max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] [height:var(--drawer-height,auto)] border border-neutral-950 border-b-0 bg-white px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform-origin:50%_calc(100%-var(--bleed))] [transform:translateY(calc(var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--shrink)*var(--height))))_scale(var(--scale))] after:pointer-events-none after:absolute after:inset-0 after:bg-transparent after:content-[''] after:transition-[background-color] after:duration-[450ms] after:ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[swiping]:duration-0 data-[nested-drawer-swiping]:duration-0 data-[starting-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:opacity-[0.9999] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[nested-drawer-swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[nested-drawer-open]:h-[calc(var(--height)+var(--bleed))] data-[nested-drawer-open]:overflow-hidden data-[nested-drawer-open]:after:bg-black/5 dark:border-white dark:border-b-0 dark:bg-neutral-950 dark:text-white dark:shadow-none [transition:transform_450ms_cubic-bezier(0.32,0.72,0,1),height_450ms_cubic-bezier(0.32,0.72,0,1),opacity_450ms_cubic-bezier(0.32,0.72,0,1)]`,ln=`mx-auto w-full max-w-[32rem] transition-opacity duration-[300ms] ease-[cubic-bezier(0.45,1.005,0,1.005)] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100`,un=h(`<div class="shrink-0 border-b border-neutral-300 px-6 pt-3.5 pb-4 touch-none select-none dark:border-neutral-700"><div class="mx-auto mb-2.5 h-1 w-12 shrink-0 bg-neutral-300 dark:bg-neutral-700"></div><!$><!/>`),dn=h(`<div class="mx-auto w-full max-w-90"><!$><!/><div class="grid gap-3 mb-6"aria-hidden=true></div><div class="flex items-center justify-end gap-3">`),fn=h(`<div class="h-12 bg-neutral-200 dark:bg-neutral-700">`),pn=1,mn=[30];function hn(e){return`${e+pn}rem`}var gn=[...mn.map(hn),1],_n=Array.from({length:20},(e,t)=>t);function vn(){return p(st,{snapPoints:gn,get children(){return[p(ft,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Open snap drawer`}),p(it,{get children(){return[p(q,{class:`[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh`}),p(At,{class:`fixed inset-0 flex items-end justify-center touch-none [--bleed:3rem] after:pointer-events-none after:fixed after:inset-x-0 after:bottom-0 after:h-[var(--bleed)] after:bg-white after:content-[''] data-[closed]:after:opacity-0 dark:after:bg-neutral-950`,get children(){return p(rt,{class:`relative z-1 flex w-full max-h-[calc(100%-var(--top-margin))] supports-[-webkit-touch-callout:none]:max-h-[calc(100dvh-var(--top-margin))] min-h-0 flex-col overflow-visible border-t border-neutral-950 bg-white text-neutral-950 outline-none touch-none shadow-[0.25rem_0.25rem_0] shadow-black/12 [padding-bottom:max(0px,calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] [transform:translateY(calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-[var(--bleed)] after:bg-[inherit] after:content-[''] data-[ending-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[padding-bottom:0] data-[ending-style]:[padding-bottom:0] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,style:{"--top-margin":`${pn}rem`},get children(){return[(()=>{var e=l(un),t=e.firstChild.nextSibling,[n,r]=c(t.nextSibling);return m(e,p(dt,{class:`cursor-default text-center text-base font-bold`,children:`Snap points`}),n,r),e})(),p(Y,{class:`min-h-0 flex-1 overflow-y-auto overscroll-contain touch-auto px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]`,get children(){var e=l(dn),t=e.firstChild,[n,r]=c(t.nextSibling),a=n.nextSibling,o=a.nextSibling;return m(e,p(X,{class:`mb-4 text-sm text-neutral-600 text-center dark:text-neutral-400`,children:`Drag the sheet to snap between a compact peek and a near full-height view.`}),n,r),m(a,p(i,{each:_n,children:()=>l(fn)})),m(o,p(J,{class:`flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,children:`Close`})),e}})]}})}})]}})]}})}var $=b(`# Drawer

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Backdrop

An overlay displayed beneath the popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| forceRender | \`boolean\` | \`false\` | Whether the backdrop is forced to render even when nested. |
| class | \`ClassValue \\| ((state: DrawerBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerBackdropState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the drawer is open. |
| data-closed | - | Present when the drawer is closed. |
| data-starting-style | - | Present when the drawer begins animating in. |
| data-ending-style | - | Present when the drawer is animating out. |

**Backdrop CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --drawer-swipe-progress | number | The swipe progress of the drawer gesture. |

### Close

A button that closes the drawer.
Renders a \`<button>\` element.

**Close Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: DialogCloseState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DialogCloseState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DialogCloseState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Close Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the button is disabled. |

### Content

A container for the drawer contents.
Renders a \`<div>\` element.

**Content Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DrawerContentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerContentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerContentState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Description

A paragraph with additional information about the drawer.
Renders a \`<p>\` element.

**Description Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DialogDescriptionState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DialogDescriptionState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DialogDescriptionState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Indent

A wrapper element intended to contain your app's main UI.
Applies \`data-active\` when any drawer within the nearest \`<Drawer.Provider>\` is open.
Renders a \`<div>\` element.

**Indent Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DrawerIndentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerIndentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerIndentState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### IndentBackground

An element placed before \`<Drawer.Indent>\` to render a background layer that can be styled based on whether any drawer is open.
Renders a \`<div>\` element.

**IndentBackground Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DrawerIndentBackgroundState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerIndentBackgroundState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerIndentBackgroundState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Popup

A container for the drawer contents.
Renders a \`<div>\` element.

**Popup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| initialFocus | \`FocusTarget\` | - | Determines the element to focus when the drawer is opened. - \`false\`: Do not move focus. - \`true\`: Move focus based on the default behavior (the popup element). - \`HTMLElement\` or getter: Move focus to the specified element. |
| finalFocus | \`FocusTarget\` | - | Determines the element to focus when the drawer is closed. - \`false\`: Do not move focus. - \`true\`: Move focus based on the default behavior (trigger or previously focused element). - \`HTMLElement\` or getter: Move focus to the specified element. |
| class | \`ClassValue \\| ((state: DrawerPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerPopupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the drawer is open. |
| data-closed | - | Present when the drawer is closed. |
| data-starting-style | - | Present when the drawer begins animating in. |
| data-ending-style | - | Present when the drawer is animating out. |
| data-expanded | - | Present when the drawer is at the expanded (full-height) snap point. |
| data-nested-drawer-open | - | Present when a nested drawer is open. |
| data-nested-drawer-swiping | - | Present when a nested drawer is being swiped. |
| data-swipe-dismiss | - | Present when the drawer is dismissed by swiping. |
| data-swipe-direction | 'up' | 'down' | 'left' | 'right' | Indicates the swipe direction. |
| data-swiping | - | Present when the drawer is being swiped. |

**Popup CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --nested-drawers | number | The number of nested drawers that are currently open. |
| --drawer-height | CSS length | The height of the drawer popup. |
| --drawer-frontmost-height | CSS length | The height of the frontmost open drawer in the current nested drawer stack. |
| --drawer-swipe-movement-x | CSS length | The swipe movement on the X axis. |
| --drawer-swipe-movement-y | CSS length | The swipe movement on the Y axis. |
| --drawer-snap-point-offset | CSS length | The snap point offset used for translating the drawer. |
| --drawer-swipe-strength | number | A scalar (0.1-1) used to scale the swipe release transition duration in CSS. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| container | \`Element \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| children | \`JSX.Element\` | - | - |

### Provider

Provides a shared context for coordinating global Drawer UI, such as indent/background effects based on whether any Drawer is open.
Doesn't render its own HTML element.

**Provider Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | - |

### Root

Groups all parts of the drawer.
Doesn't render its own HTML element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| open | \`boolean\` | - | Whether the drawer is currently open. |
| defaultOpen | \`boolean\` | \`false\` | Whether the drawer is initially open. To render a controlled drawer, use the \`open\` prop instead. |
| modal | \`boolean \\| 'trap-focus'\` | \`true\` | Determines if the drawer enters a modal state when open. - \`true\`: user interaction is limited to just the drawer: focus is trapped, document page scroll is locked, and pointer interactions on outside elements are disabled. - \`false\`: user interaction with the rest of the document is allowed. - \`'trap-focus'\`: focus is trapped inside the drawer, but document page scroll is not locked and pointer interactions outside of it remain enabled. |
| onOpenChange | \`((open: boolean, eventDetails: DrawerRootChangeEventDetails) => void)\` | - | Event handler called when the drawer is opened or closed. |
| onOpenChangeComplete | \`((open: boolean) => void)\` | - | Event handler called after any animations complete when the drawer is opened or closed. |
| disablePointerDismissal | \`boolean\` | \`false\` | Whether to prevent the drawer from closing on outside presses. For non-modal drawers, this also prevents the drawer from closing when focus moves outside of it. |
| actionsRef | \`((actions: DrawerRootActions) => void)\` | - | A callback ref to imperative actions. - \`unmount\`: Ends the closing phase of the drawer after an externally controlled closing animation finishes. - \`close\`: Closes the drawer imperatively when called. |
| handle | \`DrawerHandle<Payload>\` | - | A handle to associate the drawer with a trigger. If specified, allows detached triggers to control the drawer's open state. Can be created with the Drawer.createHandle() method. |
| triggerId | \`string \\| null\` | - | ID of the trigger that the drawer is associated with. This is useful in conjunction with the \`open\` prop to create a controlled drawer. There's no need to specify this prop when the drawer is uncontrolled (that is, when the \`open\` prop is not set). |
| defaultTriggerId | \`string \\| null\` | - | ID of the trigger that the drawer is associated with. This is useful in conjunction with the \`defaultOpen\` prop to create an initially open drawer. |
| children | \`JSX.Element \\| ((props: { payload: Payload }) => JSX.Element)\` | - | The content of the drawer, or a render function receiving \`{ payload }\`. |
| swipeDirection | \`DrawerSwipeDirection\` | \`'down'\` | The swipe direction used to dismiss the drawer. |
| snapPoints | \`Array<DrawerSnapPoint>\` | - | Snap points used to position the drawer. Use numbers between 0 and 1 to represent fractions of the viewport height, numbers greater than 1 as pixel values, or strings in \`px\`/\`rem\` units (for example, \`'148px'\` or \`'30rem'\`). |
| snapToSequentialPoints | \`boolean\` | \`false\` | Disables velocity-based snap skipping so drag distance determines the next snap point. |
| snapPoint | \`DrawerSnapPoint \\| null\` | - | The currently active snap point. Use with \`onSnapPointChange\` to control the snap point. |
| defaultSnapPoint | \`DrawerSnapPoint \\| null\` | - | The initial snap point value when uncontrolled. |
| onSnapPointChange | \`(( snapPoint: DrawerSnapPoint \\| null, eventDetails: DrawerRootSnapPointChangeEventDetails, ) => void)\` | - | Callback fired when the snap point changes. |

### SwipeArea

An invisible area that listens for swipe gestures to open the drawer.
Renders a \`<div>\` element.

**SwipeArea Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the swipe area is disabled. |
| swipeDirection | \`DrawerSwipeDirection\` | - | The swipe direction that opens the drawer. Defaults to the opposite of \`Drawer.Root\` \`swipeDirection\`. |
| class | \`ClassValue \\| ((state: DrawerSwipeAreaState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerSwipeAreaState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerSwipeAreaState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**SwipeArea Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the drawer is open. |
| data-closed | - | Present when the drawer is closed. |
| data-disabled | - | Present when the swipe area is disabled. |
| data-swipe-direction | 'up' | 'down' | 'left' | 'right' | Indicates the swipe direction. |
| data-swiping | - | Present when the drawer is being swiped. |

### Title

A heading that labels the drawer.
Renders an \`<h2>\` element.

**Title Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DialogTitleState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DialogTitleState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DialogTitleState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Trigger

A button that opens the drawer.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| payload | \`Payload\` | - | A payload to pass to the dialog when this trigger opens it. |
| handle | \`DrawerHandle<Payload>\` | - | A handle to associate the trigger with a drawer. Can be created with the \`Drawer.createHandle()\` method. |
| class | \`ClassValue \\| ((state: DialogTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DialogTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DialogTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding dialog is open. |
| data-disabled | - | Present when the trigger is disabled. |

### Viewport

A positioning container for the drawer popup that can be made scrollable.
Renders a \`<div>\` element.

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: DrawerViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: DrawerViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, DrawerViewportState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Viewport Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the drawer is open. |
| data-closed | - | Present when the drawer is closed. |
| data-starting-style | - | Present when the drawer begins animating in. |
| data-ending-style | - | Present when the drawer is animating out. |
| data-nested | - | Present when the drawer is nested within another drawer. |

**Viewport CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --drawer-keyboard-inset | CSS length | The software keyboard inset, measured from the bottom edge of the layout viewport. Present only when the drawer is wrapped in \`Drawer.VirtualKeyboardProvider\`. |

### VirtualKeyboardProvider

Provides keyboard-aware focus and scroll handling for bottom-sheet drawers with form fields.

**VirtualKeyboardProvider Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | - |

### createHandle

Creates a new handle to connect a \`Drawer.Root\` with detached \`Drawer.Trigger\` components.

### Handle

Controls a Drawer imperatively and associates detached \`Drawer.Trigger\` components with a
\`Drawer.Root\`. Create one with \`Drawer.createHandle()\` and pass it to the \`handle\` prop of the
root and of any triggers rendered outside of it.

The imperative methods take effect only while a root using this handle is mounted; calls made
before a root attaches (or after it unmounts) are ignored.
`,[`Backdrop`,`Close`,`Content`,`Description`,`Indent`,`IndentBackground`,`Popup`,`Portal`,`Provider`,`Root`,`SwipeArea`,`Title`,`Trigger`,`Viewport`,`VirtualKeyboardProvider`,`createHandle`,`Handle`]);function yn(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},g(),e.components),{CodeBlock:n,Demo:r}=t;return r||xn(`Demo`,!0),n||xn(`CodeBlock`,!0),v(y,{children:[_(r,{preview:_(Jt,{}),title:`BasicDrawer.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicDrawerDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> swipeDirection</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open drawer</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding)"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] h-full w-[calc(20rem+3rem)] max-w-[calc(100%-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto w-full max-w-[32rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold"</span><span class="__shiki_1zt9fc">>Drawer&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                This is a drawer that slides in from the side. You can swipe to dismiss it.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex justify-end gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function BasicDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root swipeDirection="right">
      <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Open drawer
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop class="[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
        <Drawer.Viewport class="[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding)">
          <Drawer.Popup class="[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] h-full w-[calc(20rem+3rem)] max-w-[calc(100%-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Drawer.Content class="mx-auto w-full max-w-[32rem]">
              <Drawer.Title class="mb-1 text-base font-bold">Drawer</Drawer.Title>
              <Drawer.Description class="mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                This is a drawer that slides in from the side. You can swipe to dismiss it.
              </Drawer.Description>
              <div class="flex justify-end gap-3">
                <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                  Close
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}`,lang:`tsx`,title:`BasicDrawer.tsx`})}),`
`,_(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,v(t.ul,{children:[`
`,v(t.li,{children:[v(t.strong,{children:[`Drawer extends `,_(t.a,{href:`/components/dialog`,children:`Dialog`}),`:`]}),` It adds gesture support, snap points, and indent effects. If you don't need these, use Dialog instead. A panel that slides in from the edge of the screen and doesn't need gesture support is a positioned Dialog.`]}),`
`]}),`
`,_(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,_(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.IndentBackground</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Indent</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.SwipeArea</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Indent</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Provider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Drawer } from '@subf/ui/drawer'

export default () => (
  <Drawer.Provider>
    <Drawer.IndentBackground />
    <Drawer.Indent>
      <Drawer.Root>
        <Drawer.Trigger />
        <Drawer.SwipeArea />
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Viewport>
            <Drawer.Popup>
              <Drawer.Content>
                <Drawer.Title />
                <Drawer.Description />
                <Drawer.Close />
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </Drawer.Indent>
  </Drawer.Provider>
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.p,{children:[`Drawer supports swipe gestures to dismiss. Set `,_(t.code,{children:`swipeDirection`}),` to control which direction dismisses the drawer. `,_(t.code,{children:`<Drawer.Content>`}),` allows text selection of its children without swipe interference when using a mouse pointer.`]}),`
`,v(t.p,{children:[`Add `,_(t.code,{children:`data-base-ui-swipe-ignore`}),` to a descendant to opt it out of swipe dismissal for all input types. If the element only handles touch drags along one axis, such as a JavaScript carousel, set the value to `,_(t.code,{children:`x`}),` or `,_(t.code,{children:`y`}),` so touch drags along the other axis still swipe the drawer.`]}),`
`,v(t.p,{children:[`Use `,_(t.code,{children:`<Drawer.VirtualKeyboardProvider>`}),` when a bottom sheet contains form fields and you want `,_(t.code,{children:`@subf/ui`}),` to manage keyboard-aware focus and scroll handling for software keyboards. Drawers without this provider are unaffected.`]}),`
`,_(t.h2,{id:`examples`,children:`Examples`}),`
`,_(t.h3,{id:`state`,children:`State`}),`
`,_(t.p,{children:`By default, Drawer is an uncontrolled component that manages its own state.`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">>Open&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">>Example drawer&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Drawer.Root>
  <Drawer.Trigger>Open</Drawer.Trigger>
  <Drawer.Portal>
    <Drawer.Viewport>
      <Drawer.Popup>
        <Drawer.Content>
          <Drawer.Title>Example drawer</Drawer.Title>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Content>
      </Drawer.Popup>
    </Drawer.Viewport>
  </Drawer.Portal>
</Drawer.Root>`,lang:`tsx`,title:`Uncontrolled drawer`}),`
`,v(t.p,{children:[`Use `,_(t.code,{children:`open`}),` and `,_(t.code,{children:`onOpenChange`}),` props if you need to access or control the state of the drawer.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setOpen</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">>Open&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">>Example drawer&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span></code></pre>`,code:`const [open, setOpen] = createSignal(false)
return (
  <Drawer.Root open={open()} onOpenChange={setOpen}>
    <Drawer.Trigger>Open</Drawer.Trigger>
    <Drawer.Portal>
      <Drawer.Viewport>
        <Drawer.Popup>
          <Drawer.Content>
            <Drawer.Title>Example drawer</Drawer.Title>
            <Drawer.Close>Close</Drawer.Close>
          </Drawer.Content>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  </Drawer.Root>
)`,lang:`tsx`,title:`Controlled drawer`}),`
`,_(t.h3,{id:`position`,children:`Position`}),`
`,v(t.p,{children:[`Positioning is handled by your styles. `,_(t.code,{children:`swipeDirection`}),` defaults to `,_(t.code,{children:`"down"`}),` for bottom sheets. Use `,_(t.code,{children:`"up"`}),`, `,_(t.code,{children:`"left"`}),`, or `,_(t.code,{children:`"right"`}),` for other drawer positions.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> swipeDirection</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Drawer.Root swipeDirection="right">`,lang:`tsx`,title:`Swipe directions`}),`
`,_(r,{preview:_(Zt,{}),title:`PositionDrawer.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PositionDrawerDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open bottom drawer</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-end justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"-mb-[3rem] w-full max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] border-t border-neutral-950 bg-white px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] pt-4 text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateY(calc(100%-3rem+2px))] data-[starting-style]:[transform:translateY(calc(100%-3rem+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto mb-4 h-1 w-12 bg-neutral-300 dark:bg-neutral-700"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto w-full max-w-[32rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                You are all caught up. Good job!</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex justify-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function PositionDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root>
      <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Open bottom drawer
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop class="[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
        <Drawer.Viewport class="fixed inset-0 flex items-end justify-center">
          <Drawer.Popup class="-mb-[3rem] w-full max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] border-t border-neutral-950 bg-white px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] pt-4 text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:[transform:translateY(calc(100%-3rem+2px))] data-[starting-style]:[transform:translateY(calc(100%-3rem+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <div class="mx-auto mb-4 h-1 w-12 bg-neutral-300 dark:bg-neutral-700" />
            <Drawer.Content class="mx-auto w-full max-w-[32rem]">
              <Drawer.Title class="mb-1 text-base font-bold text-center">
                Notifications
              </Drawer.Title>
              <Drawer.Description class="mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400">
                You are all caught up. Good job!
              </Drawer.Description>
              <div class="flex justify-center gap-3">
                <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                  Close
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}`,lang:`tsx`,title:`PositionDrawer.tsx`})}),`
`,_(t.h3,{id:`nested-drawers`,children:`Nested drawers`}),`
`,v(t.p,{children:[`Use the `,_(t.code,{children:`[data-nested-drawer-open]`}),` selector and the `,_(t.code,{children:`--nested-drawers`}),` CSS variable to style drawers when a nested drawer is open.`]}),`
`,v(t.p,{children:[`This demo stacks nested drawers using a constant peek so the frontmost drawer stays anchored to the bottom while the ones behind it are scaled down and lifted. It also uses the `,_(t.code,{children:`--drawer-height`}),` and `,_(t.code,{children:`--drawer-frontmost-height`}),` CSS variables to handle varying drawer heights.`]}),`
`,_(r,{preview:_(sn,{}),title:`NestedDrawer.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NestedDrawerDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open drawer stack</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-end justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold text-center"</span><span class="__shiki_1zt9fc">>Account&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Nested drawers can be styled to stack, while each drawer remains independently focus</span></span>
<span class="line"><span class="__shiki_1zt9fc">                managed.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-end gap-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mr-auto"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      Security settings</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-end justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              Security</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              Review sign-in activity and update your security preferences.</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 list-disc pl-5 text-neutral-700 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">>Passkeys enabled&#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">>2FA via authenticator app&#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">>3 signed-in devices&#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-end gap-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mr-auto"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    Advanced options</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-end justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">contentClassName</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold text-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            Advanced</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            This drawer is taller to demonstrate variable-height</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            stacking.</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid gap-2 mb-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-700 dark:text-neutral-300"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"device-name-tw"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                              Device name</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;</span><span class="__shiki_2c0kud">input</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"device-name-tw"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-950 bg-white px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Personal laptop"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid gap-2 mb-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-700 dark:text-neutral-300"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notes-tw"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                              Notes</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;</span><span class="__shiki_2c0kud">textarea</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notes-tw"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-h-32 w-full resize-y border border-neutral-950 bg-white p-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Rotate recovery codes and revoke older sessions."</span></span>
<span class="line"><span class="__shiki_29s5v0">                                              rows</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex justify-end"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                              Done</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "[--bleed:3rem] [--peek:1rem] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-step:0.05] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--scale-base:calc(max(0,1-(var(--nested-drawers)*var(--stack-step))))] [--scale:clamp(0,calc(var(--scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--shrink:calc(1-var(--scale))] [--height:max(0px,calc(var(--drawer-frontmost-height,var(--drawer-height))-var(--bleed)))] group/popup relative -mx-px -mb-[3rem] w-[calc(100%+2px)] max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] [height:var(--drawer-height,auto)] border border-neutral-950 border-b-0 bg-white px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform-origin:50%_calc(100%-var(--bleed))] [transform:translateY(calc(var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--shrink)*var(--height))))_scale(var(--scale))] after:pointer-events-none after:absolute after:inset-0 after:bg-transparent after:content-[''] after:transition-[background-color] after:duration-[450ms] after:ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[swiping]:duration-0 data-[nested-drawer-swiping]:duration-0 data-[starting-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:opacity-[0.9999] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[nested-drawer-swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[nested-drawer-open]:h-[calc(var(--height)+var(--bleed))] data-[nested-drawer-open]:overflow-hidden data-[nested-drawer-open]:after:bg-black/5 dark:border-white dark:border-b-0 dark:bg-neutral-950 dark:text-white dark:shadow-none [transition:transform_450ms_cubic-bezier(0.32,0.72,0,1),height_450ms_cubic-bezier(0.32,0.72,0,1),opacity_450ms_cubic-bezier(0.32,0.72,0,1)]"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> contentClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'mx-auto w-full max-w-[32rem] transition-opacity duration-[300ms] ease-[cubic-bezier(0.45,1.005,0,1.005)] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> handleClassName</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'mx-auto mb-4 h-1 w-12 bg-neutral-300 transition-opacity duration-[200ms] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100 dark:bg-neutral-700'</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function NestedDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root>
      <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Open drawer stack
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop class="[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
        <Drawer.Viewport class="fixed inset-0 flex items-end justify-center">
          <Drawer.Popup class={popupClassName}>
            <div class={handleClassName} />
            <Drawer.Content class={contentClassName}>
              <Drawer.Title class="mb-1 text-base font-bold text-center">Account</Drawer.Title>
              <Drawer.Description class="mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400">
                Nested drawers can be styled to stack, while each drawer remains independently focus
                managed.
              </Drawer.Description>

              <div class="flex items-center justify-end gap-4">
                <div class="mr-auto">
                  <Drawer.Root>
                    <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                      Security settings
                    </Drawer.Trigger>
                    <Drawer.Portal>
                      <Drawer.Viewport class="fixed inset-0 flex items-end justify-center">
                        <Drawer.Popup class={popupClassName}>
                          <div class={handleClassName} />
                          <Drawer.Content class={contentClassName}>
                            <Drawer.Title class="mb-1 text-base font-bold text-center">
                              Security
                            </Drawer.Title>
                            <Drawer.Description class="mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400">
                              Review sign-in activity and update your security preferences.
                            </Drawer.Description>

                            <ul class="mb-6 list-disc pl-5 text-neutral-700 dark:text-neutral-300">
                              <li>Passkeys enabled</li>
                              <li>2FA via authenticator app</li>
                              <li>3 signed-in devices</li>
                            </ul>

                            <div class="flex items-center justify-end gap-4">
                              <div class="mr-auto">
                                <Drawer.Root>
                                  <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                                    Advanced options
                                  </Drawer.Trigger>
                                  <Drawer.Portal>
                                    <Drawer.Viewport class="fixed inset-0 flex items-end justify-center">
                                      <Drawer.Popup class={popupClassName}>
                                        <div class={handleClassName} />
                                        <Drawer.Content class={contentClassName}>
                                          <Drawer.Title class="mb-1 text-base font-bold text-center">
                                            Advanced
                                          </Drawer.Title>
                                          <Drawer.Description class="mb-6 text-sm text-neutral-600 text-center dark:text-neutral-400">
                                            This drawer is taller to demonstrate variable-height
                                            stacking.
                                          </Drawer.Description>

                                          <div class="grid gap-2 mb-4">
                                            <label
                                              class="text-sm font-bold text-neutral-700 dark:text-neutral-300"
                                              for="device-name-tw"
                                            >
                                              Device name
                                            </label>
                                            <input
                                              id="device-name-tw"
                                              class="h-8 w-full border border-neutral-950 bg-white px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
                                              value="Personal laptop"
                                            />
                                          </div>

                                          <div class="grid gap-2 mb-4">
                                            <label
                                              class="text-sm font-bold text-neutral-700 dark:text-neutral-300"
                                              for="notes-tw"
                                            >
                                              Notes
                                            </label>
                                            <textarea
                                              id="notes-tw"
                                              class="min-h-32 w-full resize-y border border-neutral-950 bg-white p-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
                                              value="Rotate recovery codes and revoke older sessions."
                                              rows={3}
                                            />
                                          </div>

                                          <div class="flex justify-end">
                                            <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                                              Done
                                            </Drawer.Close>
                                          </div>
                                        </Drawer.Content>
                                      </Drawer.Popup>
                                    </Drawer.Viewport>
                                  </Drawer.Portal>
                                </Drawer.Root>
                              </div>

                              <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                                Close
                              </Drawer.Close>
                            </div>
                          </Drawer.Content>
                        </Drawer.Popup>
                      </Drawer.Viewport>
                    </Drawer.Portal>
                  </Drawer.Root>
                </div>

                <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                  Close
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}

const popupClassName =
  "[--bleed:3rem] [--peek:1rem] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-step:0.05] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--scale-base:calc(max(0,1-(var(--nested-drawers)*var(--stack-step))))] [--scale:clamp(0,calc(var(--scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--shrink:calc(1-var(--scale))] [--height:max(0px,calc(var(--drawer-frontmost-height,var(--drawer-height))-var(--bleed)))] group/popup relative -mx-px -mb-[3rem] w-[calc(100%+2px)] max-h-[calc(80%+3rem)] supports-[-webkit-touch-callout:none]:max-h-[calc(80vh+3rem)] [height:var(--drawer-height,auto)] border border-neutral-950 border-b-0 bg-white px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px)+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform-origin:50%_calc(100%-var(--bleed))] [transform:translateY(calc(var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--shrink)*var(--height))))_scale(var(--scale))] after:pointer-events-none after:absolute after:inset-0 after:bg-transparent after:content-[''] after:transition-[background-color] after:duration-[450ms] after:ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[swiping]:duration-0 data-[nested-drawer-swiping]:duration-0 data-[starting-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:[transform:translateY(calc(100%-var(--bleed)+2px))] data-[ending-style]:opacity-[0.9999] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[ending-style]:data-[nested-drawer-swiping]:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[nested-drawer-open]:h-[calc(var(--height)+var(--bleed))] data-[nested-drawer-open]:overflow-hidden data-[nested-drawer-open]:after:bg-black/5 dark:border-white dark:border-b-0 dark:bg-neutral-950 dark:text-white dark:shadow-none [transition:transform_450ms_cubic-bezier(0.32,0.72,0,1),height_450ms_cubic-bezier(0.32,0.72,0,1),opacity_450ms_cubic-bezier(0.32,0.72,0,1)]"

const contentClassName =
  'mx-auto w-full max-w-[32rem] transition-opacity duration-[300ms] ease-[cubic-bezier(0.45,1.005,0,1.005)] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100'

const handleClassName =
  'mx-auto mb-4 h-1 w-12 bg-neutral-300 transition-opacity duration-[200ms] group-data-[nested-drawer-open]/popup:opacity-0 group-data-[nested-drawer-swiping]/popup:opacity-100 dark:bg-neutral-700'`,lang:`tsx`,title:`NestedDrawer.tsx`})}),`
`,_(t.h3,{id:`snap-points`,children:`Snap points`}),`
`,v(t.p,{children:[`Use `,_(t.code,{children:`snapPoints`}),` to snap a bottom sheet drawer to preset heights. Numbers between 0 and 1 represent fractions of the viewport height, and numbers greater than 1 are treated as pixel values. String values support `,_(t.code,{children:`px`}),` and `,_(t.code,{children:`rem`}),` units (for example, `,_(t.code,{children:`'148px'`}),` or `,_(t.code,{children:`'30rem'`}),`).`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> snapPoints</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'148px'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">snapPoint</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSnapPoint</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Drawer</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SnapPoint</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(snapPoints[</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> snapPoints</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">snapPoints</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> snapPoint</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">snapPoint</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onSnapPointChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setSnapPoint</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const snapPoints = ['148px', 1]
const [snapPoint, setSnapPoint] = createSignal<Drawer.Root.SnapPoint | null>(snapPoints[0])

<Drawer.Root snapPoints={snapPoints} snapPoint={snapPoint()} onSnapPointChange={setSnapPoint}>
  {/* ... */}
</Drawer.Root>`,lang:`tsx`,title:`Snap points`}),`
`,_(t.p,{children:`Apply the snap point offset in your styles when using vertical drawers:`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-snap-point-offset</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-movement-y</span><span class="__shiki_1zt9fc">)));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerPopup {
  transform: translateY(calc(var(--drawer-snap-point-offset) + var(--drawer-swipe-movement-y)));
}`,lang:`css`,title:`Snap point offset`}),`
`,_(r,{preview:_(vn,{}),title:`SnapPointsDrawer.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TOP_MARGIN_REM</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> VISIBLE_SNAP_POINTS_REM</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">30</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> toViewportSnapPoint</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">heightRem</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">heightRem</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> TOP_MARGIN_REM</span><span class="__shiki_141hbl">}rem\`</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> snapPoints</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1xjoh3">VISIBLE_SNAP_POINTS_REM</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">(toViewportSnapPoint), </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PLACEHOLDER_ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> index)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SnapPointsDrawerDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> snapPoints</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">snapPoints</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open snap drawer</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Backdrop</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fixed inset-0 flex items-end justify-center touch-none [--bleed:3rem] after:pointer-events-none after:fixed after:inset-x-0 after:bottom-0 after:h-[var(--bleed)] after:bg-white after:content-[''] data-[closed]:after:opacity-0 dark:after:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative z-1 flex w-full max-h-[calc(100%-var(--top-margin))] supports-[-webkit-touch-callout:none]:max-h-[calc(100dvh-var(--top-margin))] min-h-0 flex-col overflow-visible border-t border-neutral-950 bg-white text-neutral-950 outline-none touch-none shadow-[0.25rem_0.25rem_0] shadow-black/12 [padding-bottom:max(0px,calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] [transform:translateY(calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-[var(--bleed)] after:bg-[inherit] after:content-[''] data-[ending-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[padding-bottom:0] data-[ending-style]:[padding-bottom:0] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">            style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ </span><span class="__shiki_141hbl">'--top-margin'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1xjoh3">TOP_MARGIN_REM</span><span class="__shiki_141hbl">}rem\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 border-b border-neutral-300 px-6 pt-3.5 pb-4 touch-none select-none dark:border-neutral-700"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto mb-2.5 h-1 w-12 shrink-0 bg-neutral-300 dark:bg-neutral-700"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-center text-base font-bold"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Snap points</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-h-0 flex-1 overflow-y-auto overscroll-contain touch-auto px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto w-full max-w-90"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-4 text-sm text-neutral-600 text-center dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Drag the sheet to snap between a compact peek and a near full-height view.</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid gap-3 mb-6"</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PLACEHOLDER_ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-12 bg-neutral-200 dark:bg-neutral-700"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-end gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'
import { For } from 'solid-js'

const TOP_MARGIN_REM = 1
const VISIBLE_SNAP_POINTS_REM = [30]

function toViewportSnapPoint(heightRem: number) {
  return \`\${heightRem + TOP_MARGIN_REM}rem\`
}

const snapPoints = [...VISIBLE_SNAP_POINTS_REM.map(toViewportSnapPoint), 1]
const PLACEHOLDER_ITEMS = Array.from({ length: 20 }, (_, index) => index)

export function SnapPointsDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root snapPoints={snapPoints}>
      <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Open snap drawer
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop class="[--backdrop-opacity:0.2] [--bleed:3rem] dark:[--backdrop-opacity:0.7] fixed inset-0 bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:duration-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh" />
        <Drawer.Viewport class="fixed inset-0 flex items-end justify-center touch-none [--bleed:3rem] after:pointer-events-none after:fixed after:inset-x-0 after:bottom-0 after:h-[var(--bleed)] after:bg-white after:content-[''] data-[closed]:after:opacity-0 dark:after:bg-neutral-950">
          <Drawer.Popup
            class="relative z-1 flex w-full max-h-[calc(100%-var(--top-margin))] supports-[-webkit-touch-callout:none]:max-h-[calc(100dvh-var(--top-margin))] min-h-0 flex-col overflow-visible border-t border-neutral-950 bg-white text-neutral-950 outline-none touch-none shadow-[0.25rem_0.25rem_0] shadow-black/12 [padding-bottom:max(0px,calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] [transform:translateY(calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-[var(--bleed)] after:bg-[inherit] after:content-[''] data-[ending-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[transform:translateY(calc(100%+2px))] data-[starting-style]:[padding-bottom:0] data-[ending-style]:[padding-bottom:0] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"
            style={{ '--top-margin': \`\${TOP_MARGIN_REM}rem\` }}
          >
            <div class="shrink-0 border-b border-neutral-300 px-6 pt-3.5 pb-4 touch-none select-none dark:border-neutral-700">
              <div class="mx-auto mb-2.5 h-1 w-12 shrink-0 bg-neutral-300 dark:bg-neutral-700" />
              <Drawer.Title class="cursor-default text-center text-base font-bold">
                Snap points
              </Drawer.Title>
            </div>
            <Drawer.Content class="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-auto px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
              <div class="mx-auto w-full max-w-90">
                <Drawer.Description class="mb-4 text-sm text-neutral-600 text-center dark:text-neutral-400">
                  Drag the sheet to snap between a compact peek and a near full-height view.
                </Drawer.Description>
                <div class="grid gap-3 mb-6" aria-hidden="true">
                  <For each={PLACEHOLDER_ITEMS}>
                    {() => <div class="h-12 bg-neutral-200 dark:bg-neutral-700" />}
                  </For>
                </div>
                <div class="flex items-center justify-end gap-3">
                  <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                    Close
                  </Drawer.Close>
                </div>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}`,lang:`tsx`,title:`SnapPointsDrawer.tsx`})}),`
`,v(t.p,{children:[`By default, the drawer can skip snap points when swiping quickly. Specify the `,_(t.code,{children:`snapToSequentialPoints`}),` prop to disable velocity-based skipping so the snap target is determined by drag distance (you can still drag past multiple points).`]}),`
`,_(t.h3,{id:`virtual-keyboard-aware`,children:`Virtual keyboard aware`}),`
`,v(t.p,{children:[`Wrap a bottom sheet in `,_(t.code,{children:`<Drawer.VirtualKeyboardProvider>`}),` to make it react to software keyboards when it contains form controls. When the keyboard opens, the provider scrolls the body to keep the focused field visible.`]}),`
`,v(t.ul,{children:[`
`,v(t.li,{children:[_(t.strong,{children:`Keep the popup frame stable:`}),` place header and footer content outside a plain scrollable body.`]}),`
`,v(t.li,{children:[_(t.strong,{children:`Lift a pinned footer input:`}),` if a footer contains its own input, reserve a footer slot below the scroll area and offset it by `,_(t.code,{children:`var(--drawer-keyboard-inset, 0px)`}),`. Switch the focused footer to `,_(t.code,{children:`position: fixed`}),` — positioned against the popup, since its `,_(t.code,{children:`transform`}),` contains fixed descendants — and add the inset to its bottom padding.`]}),`
`,v(t.li,{children:[v(t.strong,{children:[`Always include the `,_(t.code,{children:`0px`}),` fallback:`]}),` the provider only sets `,_(t.code,{children:`--drawer-keyboard-inset`}),` while the keyboard is aligned, so a bare `,_(t.code,{children:`var(--drawer-keyboard-inset)`}),` is invalid before the first alignment and after cleanup.`]}),`
`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Drawer.VirtualKeyboardProvider</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.VirtualKeyboardProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Drawer.Root>
  <Drawer.VirtualKeyboardProvider>{/* ... */}</Drawer.VirtualKeyboardProvider>
</Drawer.Root>`,lang:`tsx`,title:`Virtual keyboard aware drawer`}),`
`,_(t.h3,{id:`indent-effect`,children:`Indent effect`}),`
`,v(t.p,{children:[`Scale the background down when any drawer opens by wrapping your app in `,_(t.code,{children:`<Drawer.Provider>`}),` and use `,_(t.code,{children:`<Drawer.IndentBackground>`}),` + `,_(t.code,{children:`<Drawer.Indent>`}),` at the top of your tree. Any `,_(t.code,{children:`<Drawer.Root>`}),` within the provider notifies it when it mounts, which activates the indent parts (they receive `,_(t.code,{children:`[data-active]`}),` state attributes).`]}),`
`,_(t.h3,{id:`non-modal`,children:`Non-modal`}),`
`,v(t.p,{children:[`Set `,_(t.code,{children:`modal={false}`}),` to opt out of focus trapping and `,_(t.code,{children:`disablePointerDismissal`}),` to keep the drawer open on outside clicks.`]}),`
`,_(r,{preview:_($t,{}),title:`NonModalDrawer.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Drawer } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/drawer'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NonModalDrawerDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> swipeDirection</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span><span class="__shiki_29s5v0"> modal</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> disablePointerDismissal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Open non-modal drawer</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding) pointer-events-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] pointer-events-auto h-full w-[calc(20rem+3rem)] max-w-[calc(100vw-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-auto w-full max-w-[32rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-1 text-base font-bold"</span><span class="__shiki_1zt9fc">>Non-modal drawer&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mb-6 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                This drawer does not trap focus and ignores outside clicks. Use the close button or</span></span>
<span class="line"><span class="__shiki_1zt9fc">                swipe to dismiss it.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex justify-end gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Close</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Drawer } from '@subf/ui/drawer'

export function NonModalDrawerDemo(): JSX.Element {
  return (
    <Drawer.Root swipeDirection="right" modal={false} disablePointerDismissal>
      <Drawer.Trigger class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Open non-modal drawer
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Viewport class="[--viewport-padding:0px] supports-[-webkit-touch-callout:none]:[--viewport-padding:0.625rem] fixed inset-0 flex items-stretch justify-end p-(--viewport-padding) pointer-events-none">
          <Drawer.Popup class="[--bleed:3rem] supports-[-webkit-touch-callout:none]:[--bleed:0px] pointer-events-auto h-full w-[calc(20rem+3rem)] max-w-[calc(100vw-3rem+3rem)] -mr-[3rem] border-l border-neutral-950 bg-white p-6 pr-[calc(1.5rem+3rem)] text-neutral-950 outline-none shadow-[0.25rem_0.25rem_0] shadow-black/12 overflow-y-auto overscroll-contain touch-auto [transform:translateX(var(--drawer-swipe-movement-x))] transition-[transform,box-shadow] duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] data-[swiping]:select-none data-[ending-style]:shadow-[0.25rem_0.25rem_0] data-[ending-style]:shadow-black/0 data-[ending-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[starting-style]:shadow-[0.25rem_0.25rem_0] data-[starting-style]:shadow-black/0 data-[starting-style]:[transform:translateX(calc(100%-var(--bleed)+var(--viewport-padding)+2px))] data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)] supports-[-webkit-touch-callout:none]:mr-0 supports-[-webkit-touch-callout:none]:w-[20rem] supports-[-webkit-touch-callout:none]:max-w-[calc(100vw-3rem)] supports-[-webkit-touch-callout:none]:border supports-[-webkit-touch-callout:none]:pr-6 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Drawer.Content class="mx-auto w-full max-w-[32rem]">
              <Drawer.Title class="mb-1 text-base font-bold">Non-modal drawer</Drawer.Title>
              <Drawer.Description class="mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                This drawer does not trap focus and ignores outside clicks. Use the close button or
                swipe to dismiss it.
              </Drawer.Description>
              <div class="flex justify-end gap-3">
                <Drawer.Close class="flex h-8 items-center justify-center gap-2 border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
                  Close
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}`,lang:`tsx`,title:`NonModalDrawer.tsx`})}),`
`,_(t.h3,{id:`swipe-to-open`,children:`Swipe to open`}),`
`,v(t.p,{children:[`Place `,_(t.code,{children:`<Drawer.SwipeArea>`}),` along the edge of the viewport to enable swipe-to-open gestures.`]}),`
`,_(t.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,v(t.p,{children:[`A drawer can be controlled by a trigger located either inside or outside the `,_(t.code,{children:`<Drawer.Root>`}),` component. For simple, one-off interactions, place the `,_(t.code,{children:`<Drawer.Trigger>`}),` inside `,_(t.code,{children:`<Drawer.Root>`}),`.`]}),`
`,v(t.p,{children:[`However, if defining the drawer's content next to its trigger is not practical, you can use a detached trigger. This involves placing the `,_(t.code,{children:`<Drawer.Trigger>`}),` outside of `,_(t.code,{children:`<Drawer.Root>`}),` and linking them with a `,_(t.code,{children:`handle`}),` created by the `,_(t.code,{children:`Drawer.createHandle()`}),` function.`]}),`
`,v(t.p,{children:[`The imperative methods on the handle, such as `,_(t.code,{children:`open()`}),` and `,_(t.code,{children:`openWithPayload()`}),`, require a `,_(t.code,{children:`<Drawer.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoDrawer</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Drawer.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoDrawer</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Open&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoDrawer</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  ...</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoDrawer = Drawer.createHandle()

<Drawer.Trigger handle={demoDrawer}>Open</Drawer.Trigger>

<Drawer.Root handle={demoDrawer}>
  ...
</Drawer.Root>`,lang:`tsx`,title:`Detached triggers`}),`
`,v(t.p,{children:[`The drawer can render different content depending on which trigger opened it. This is achieved by passing a `,_(t.code,{children:`payload`}),` to the `,_(t.code,{children:`<Drawer.Trigger>`}),` and using the function-as-a-child pattern in `,_(t.code,{children:`<Drawer.Root>`}),`.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoDrawer</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Drawer.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoDrawer</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ title: </span><span class="__shiki_141hbl">'Profile'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Profile</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoDrawer</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ title: </span><span class="__shiki_141hbl">'Settings'</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Settings</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoDrawer</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload?.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Drawer.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Drawer.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const demoDrawer = Drawer.createHandle<{ title: string }>()

<Drawer.Trigger handle={demoDrawer} payload={{ title: 'Profile' }}>
  Profile
</Drawer.Trigger>

<Drawer.Trigger handle={demoDrawer} payload={{ title: 'Settings' }}>
  Settings
</Drawer.Trigger>

<Drawer.Root handle={demoDrawer}>
  {({ payload }) => (
    <Drawer.Portal>
      <Drawer.Popup>
        <Drawer.Content>
          <Drawer.Title>{payload?.title}</Drawer.Title>
        </Drawer.Content>
      </Drawer.Popup>
    </Drawer.Portal>
  )}
</Drawer.Root>`,lang:`tsx`,title:`Detached triggers with payload`}),`
`,_(t.h3,{id:`stacking-and-animations`,children:`Stacking and animations`}),`
`,v(t.p,{children:[`Use CSS transitions or animations to animate drawer opening, closing, swipe interactions, and nested stacking. The `,_(t.code,{children:`data-starting-style`}),` attribute is applied when a drawer starts to open, and `,_(t.code,{children:`data-ending-style`}),` is applied when it starts to close.`]}),`
`,v(t.p,{children:[`The `,_(t.code,{children:`--nested-drawers`}),` CSS variable can be used to determine stack depth. The frontmost drawer has index `,_(t.code,{children:`0`}),`.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --stack-step</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0.05</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --stack-scale</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--nested-drawers</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--stack-step</span><span class="__shiki_1zt9fc">)));</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-movement-y</span><span class="__shiki_1zt9fc">)) </span><span class="__shiki_1xjoh3">scale</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--stack-scale</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerPopup {
  --stack-step: 0.05;
  --stack-scale: calc(1 - (var(--nested-drawers) * var(--stack-step)));
  transform: translateY(var(--drawer-swipe-movement-y)) scale(var(--stack-scale));
}`,lang:`css`,title:`Stack depth`}),`
`,v(t.p,{children:[`When stacked drawers have varying heights, use the `,_(t.code,{children:`--drawer-height`}),` and `,_(t.code,{children:`--drawer-frontmost-height`}),` variables to keep collapsed drawers aligned with the frontmost one.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --bleed</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1k5ro0">rem</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --stack-height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">max</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1xjoh3">    0</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-frontmost-height</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-height</span><span class="__shiki_1zt9fc">)) </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--bleed</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">  );</span></span>
<span class="line"><span class="__shiki_1xjoh3">  height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-height</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">auto</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-nested-drawer-open</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  height</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--stack-height</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--bleed</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1xjoh3">  overflow</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">hidden</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerPopup {
  --bleed: 3rem;
  --stack-height: max(
    0px,
    calc(var(--drawer-frontmost-height, var(--drawer-height)) - var(--bleed))
  );
  height: var(--drawer-height, auto);
}

.DrawerPopup[data-nested-drawer-open] {
  height: calc(var(--stack-height) + var(--bleed));
  overflow: hidden;
}`,lang:`css`,title:`Variable-height stacking`}),`
`,v(t.p,{children:[`The `,_(t.code,{children:`data-nested-drawer-open`}),` attribute marks drawers behind the frontmost drawer. Use it with `,_(t.code,{children:`data-nested-drawer-swiping`}),` to dim or hide parent drawer content while keeping it visible during nested swipe interactions.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerContent</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition</span><span class="__shiki_1zt9fc">: opacity </span><span class="__shiki_1xjoh3">300</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-nested-drawer-open</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_29s5v0">.DrawerContent</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-nested-drawer-open</span><span class="__shiki_1zt9fc">][</span><span class="__shiki_29s5v0">data-nested-drawer-swiping</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_29s5v0">.DrawerContent</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerContent {
  transition: opacity 300ms;
}

.DrawerPopup[data-nested-drawer-open] .DrawerContent {
  opacity: 0;
}

.DrawerPopup[data-nested-drawer-open][data-nested-drawer-swiping] .DrawerContent {
  opacity: 1;
}`,lang:`css`,title:`Nested content visibility`}),`
`,v(t.p,{children:[`The `,_(t.code,{children:`--drawer-swipe-movement-x`}),`, `,_(t.code,{children:`--drawer-swipe-movement-y`}),`, and `,_(t.code,{children:`--drawer-snap-point-offset`}),` CSS variables can be used to create smooth drag and snap offsets:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-swipe-direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'right'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateX</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-movement-x</span><span class="__shiki_1zt9fc">));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-swipe-direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'down'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-snap-point-offset</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-movement-y</span><span class="__shiki_1zt9fc">)));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerPopup[data-swipe-direction='right'] {
  transform: translateX(var(--drawer-swipe-movement-x));
}

.DrawerPopup[data-swipe-direction='down'] {
  transform: translateY(calc(var(--drawer-snap-point-offset) + var(--drawer-swipe-movement-y)));
}`,lang:`css`,title:`Swipe and snap offset`}),`
`,v(t.p,{children:[`The `,_(t.code,{children:`data-swipe-direction`}),` attribute can be used with `,_(t.code,{children:`data-ending-style`}),` to animate directional dismissal:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">][</span><span class="__shiki_29s5v0">data-swipe-direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'right'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateX</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">][</span><span class="__shiki_29s5v0">data-swipe-direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">'down'</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transform</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">translateY</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerPopup[data-ending-style][data-swipe-direction='right'] {
  transform: translateX(100%);
}

.DrawerPopup[data-ending-style][data-swipe-direction='down'] {
  transform: translateY(100%);
}`,lang:`css`,title:`Swipe dismissal direction`}),`
`,v(t.p,{children:[`Use `,_(t.code,{children:`--drawer-swipe-progress`}),` to fade the backdrop as the drawer is swiped, and `,_(t.code,{children:`--drawer-swipe-strength`}),` to scale release transition durations based on swipe velocity.`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.DrawerBackdrop</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --backdrop-opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0.2</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  opacity</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--backdrop-opacity</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-progress</span><span class="__shiki_1zt9fc">)));</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerBackdrop</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-ending-style</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition-duration</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--drawer-swipe-strength</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 400</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1zt9fc">);</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerPopup</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-swiping</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_29s5v0">.DrawerBackdrop</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-swiping</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  transition-duration</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1k5ro0">ms</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.DrawerBackdrop {
  --backdrop-opacity: 0.2;
  opacity: calc(var(--backdrop-opacity) * (1 - var(--drawer-swipe-progress)));
}

.DrawerPopup[data-ending-style],
.DrawerBackdrop[data-ending-style] {
  transition-duration: calc(var(--drawer-swipe-strength) * 400ms);
}

.DrawerPopup[data-swiping],
.DrawerBackdrop[data-swiping] {
  transition-duration: 0ms;
}`,lang:`css`,title:`Backdrop and release timing`}),`
`,_(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,_(t.h3,{id:`provider`,children:`Provider`}),`
`,_($.Provider,{}),`
`,_(t.h3,{id:`indent-background`,children:`IndentBackground`}),`
`,_($.IndentBackground,{}),`
`,_(t.h3,{id:`indent`,children:`Indent`}),`
`,_($.Indent,{}),`
`,_(t.h3,{id:`root`,children:`Root`}),`
`,_($.Root,{}),`
`,_(t.h3,{id:`trigger`,children:`Trigger`}),`
`,_($.Trigger,{}),`
`,_(t.h3,{id:`swipe-area`,children:`SwipeArea`}),`
`,_($.SwipeArea,{}),`
`,_(t.h3,{id:`virtual-keyboard-provider`,children:`VirtualKeyboardProvider`}),`
`,_($.VirtualKeyboardProvider,{}),`
`,_(t.h3,{id:`portal`,children:`Portal`}),`
`,_($.Portal,{}),`
`,_(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,_($.Backdrop,{}),`
`,_(t.h3,{id:`viewport`,children:`Viewport`}),`
`,_($.Viewport,{}),`
`,_(t.h3,{id:`popup`,children:`Popup`}),`
`,_($.Popup,{}),`
`,_(t.h3,{id:`content`,children:`Content`}),`
`,_($.Content,{}),`
`,_(t.h3,{id:`title`,children:`Title`}),`
`,_($.Title,{}),`
`,_(t.h3,{id:`description`,children:`Description`}),`
`,_($.Description,{}),`
`,_(t.h3,{id:`close`,children:`Close`}),`
`,_($.Close,{}),`
`,_(t.h2,{id:`create-handle`,children:`createHandle`}),`
`,_($.createHandle,{}),`
`,_(t.h3,{id:`handle`,children:`Handle`}),`
`,_($.Handle,{})]})}function bn(e={}){let{wrapper:t}=Object.assign({},g(),e.components);return t?_(t,Object.assign({},e,{children:_(yn,e)})):yn(e)}function xn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Sn=e=>{let t=g();return p(t.DocPage,{routePath:`/components/drawer`,title:`Drawer`,description:`A panel that slides in from the edge of the screen with swipe-to-dismiss, snap points, nested drawers, and background indent coordination.`,section:`Components`,packagePath:`@subf/ui/drawer`,baseUiHref:`https://base-ui.com/react/components/drawer`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`State`,slug:`state`},{depth:3,text:`Position`,slug:`position`},{depth:3,text:`Nested drawers`,slug:`nested-drawers`},{depth:3,text:`Snap points`,slug:`snap-points`},{depth:3,text:`Virtual keyboard aware`,slug:`virtual-keyboard-aware`},{depth:3,text:`Indent effect`,slug:`indent-effect`},{depth:3,text:`Non-modal`,slug:`non-modal`},{depth:3,text:`Swipe to open`,slug:`swipe-to-open`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Stacking and animations`,slug:`stacking-and-animations`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Provider`,slug:`provider`},{depth:3,text:`IndentBackground`,slug:`indent-background`},{depth:3,text:`Indent`,slug:`indent`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`SwipeArea`,slug:`swipe-area`},{depth:3,text:`VirtualKeyboardProvider`,slug:`virtual-keyboard-provider`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Title`,slug:`title`},{depth:3,text:`Description`,slug:`description`},{depth:3,text:`Close`,slug:`close`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}],get children(){return p(bn,e)}})},Cn={},wn={title:`Drawer`,description:`A panel that slides in from the edge of the screen with swipe-to-dismiss, snap points, nested drawers, and background indent coordination.`,section:`Components`,package:`@subf/ui/drawer`,baseUi:`https://base-ui.com/react/components/drawer`};export{Sn as default,wn as frontmatter,Cn as route};