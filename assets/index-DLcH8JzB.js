import{$ as e,D as t,G as n,I as r,N as i,Ot as a,U as o,X as s,Y as c,at as l,h as u,j as d,m as f,ot as p,p as m,q as h,w as g,z as _}from"./base-CtiRzem-.js";import{i as v,n as y,r as b,t as x}from"./mdx-cVbaT4iO.js";import{t as S}from"./createTypes-BAt7aK4R.js";import{t as C}from"./create-context-provider-BfYNfVM-.js";import{t as w}from"./csp-context-DvCTjIXQ.js";import{t as T}from"./events-BWBjnaDp.js";import{t as E}from"./timeout-manager-9gUtSt1O.js";import{r as D,t as O}from"./utils-DVz5acw5.js";import{n as k}from"./direction-context-F__om4HR.js";var A=`base-ui-disable-scrollbar`,ee=`base-ui-scroll-area-content`,te=`.${A}{scrollbar-width:none}@supports not (scrollbar-width:none){.${A}::-webkit-scrollbar{display:none}}`,ne=`@supports (-webkit-backdrop-filter:none){@layer{.${ee}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`;function j(e,t,n){return Math.min(Math.max(e,t),n)}function M(e,t,n){if(!e)return 0;let r=(e.ownerDocument?.defaultView??window).getComputedStyle(e),i=`${t}${n===`x`?`Inline`:`Block`}`,a=Number.parseFloat(r[`${i}Start`])||0;return n===`x`&&t===`margin`?a*2:a+(Number.parseFloat(r[`${i}End`])||0)}function re(e,t){if(t<=0)return 0;let n=j(e,0,t),r=n,i=t-n,a=r<=1,o=i<=1;return a&&o?r<=i?0:t:a?0:o?t:n}function N(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&`host`in n){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host||null}}return!1}function ie(e){return`composedPath`in e&&typeof e.composedPath==`function`?e.composedPath()[0]??e.target:e.target}function ae(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg/i.test(e)}function oe(e,t){return typeof e.getAnimations==`function`?e.getAnimations(t).filter(e=>{let t=e.effect?.getTiming();return t?.duration!==1/0&&t?.iterations!==1/0}):[]}function P(e,t){if(!t)return e;if(typeof t==`string`){let n=Object.entries(e).filter(([,e])=>e!==void 0).map(([e,t])=>`${e}: ${String(t)}`).join(`; `);return n?`${n}; ${t}`:t}return{...e,...t}}function F(e,t){return t?typeof t==`string`?`${e} ${t}`:`${e} ${String(t)}`:e}var[se,I]=C(`ScrollAreaRoot`),ce=`--scroll-area-corner-height`,le=`--scroll-area-corner-width`,ue=_(`<div>`),L=_(`<style>`),de={x:0,y:0},fe={width:0,height:0},pe={xStart:!1,xEnd:!1,yStart:!1,yEnd:!1},me={x:!0,y:!0,corner:!0};function he(e){let t=typeof e==`number`?{xStart:e,xEnd:e,yStart:e,yEnd:e}:e;return{xStart:Math.max(0,t?.xStart||0),xEnd:Math.max(0,t?.xEnd||0),yStart:Math.max(0,t?.yStart||0),yEnd:Math.max(0,t?.yEnd||0)}}function R(o){let c=s(()=>he(o.overflowEdgeThreshold)),_=D(),v=E(),y=E(),b=w(),[x,S]=e(!1),[C,O]=e(!1),[k,A]=e(!1),[ee,j]=e(!1),[re,ie]=e(!1),[ae,oe]=e(fe),[F,I]=e(fe),[R,z]=e(pe),[B,ge]=e(me),_e=null,V={current:null},ve={current:null},ye={current:null},H={current:null},U={current:null},be={current:null},W=null,xe=0,Se=0,Ce=0,G=0,K=`vertical`,q=de,J=null;function we(e){let t=e?A:O,n=e?v:y;t(!0),n.start(500,()=>{t(!1)})}function Te(e){let t=e.x-q.x,n=e.y-q.y;q=e,n!==0&&we(!0),t!==0&&we(!1)}function Y(){let e=V.current;e&&J===null&&(J=e.style.scrollSnapType,e.style.scrollSnapType=`none`)}function Ee(e){if(e.button!==0||W!==null&&(K===`vertical`?H.current:U.current)?.hasPointerCapture?.(W))return;W=e.pointerId,xe=e.clientY,Se=e.clientX,K=e.currentTarget?.getAttribute(`data-orientation`)===`horizontal`?`horizontal`:`vertical`;let t=V.current;t&&(Ce=t.scrollTop,G=t.scrollLeft,Y()),(K===`vertical`?H.current:U.current)?.setPointerCapture?.(e.pointerId)}function X(e){if(e.pointerId!==W)return;W=null,(K===`vertical`?A:O)(!1),J!==null&&(V.current&&(V.current.style.scrollSnapType=J),J=null);let t=K===`vertical`?H.current:U.current;t?.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture?.(e.pointerId)}function De(e){if(e.pointerId!==W)return;if(e.buttons%2==0){X(e);return}let t=V.current;if(!t)return;let n=K===`vertical`,r=n?H.current:U.current,i=n?ve.current:ye.current;if(!r||!i)return;let a=n?`y`:`x`,o=M(i,`padding`,a),s=M(r,`margin`,a),c=n?r.offsetHeight:r.offsetWidth,l=(n?i.offsetHeight:i.offsetWidth)-c-o-s,u=n?e.clientY-xe:e.clientX-Se,d=l<=0?0:u/l,f=n?t.scrollHeight:t.scrollWidth,p=n?t.clientHeight:t.clientWidth,m=(n?Ce:G)+d*(f-p);n?t.scrollTop=m:t.scrollLeft=m,e.preventDefault(),we(n)}function Z(e){j(e.pointerType===`touch`)}function Oe(e){if(Z(e),e.pointerType!==`touch`){let t=N(_e,e.target);S(t)}}let ke=()=>C()||k(),Q=()=>({get scrolling(){return ke()},get hasOverflowX(){return!B().x},get hasOverflowY(){return!B().y},get overflowXStart(){return R().xStart},get overflowXEnd(){return R().xEnd},get overflowYStart(){return R().yStart},get overflowYEnd(){return R().yEnd},get cornerHidden(){return B().corner}}),Ae={handlePointerDown:Ee,handlePointerMove:De,handlePointerUp:X,handleScroll:Te,disableViewportSnap:Y,cornerSize:ae,setCornerSize:oe,thumbSize:F,setThumbSize:I,hasMeasuredScrollbar:re,setHasMeasuredScrollbar:ie,touchModality:ee,cornerRef:be,scrollingX:C,scrollingY:k,hovering:x,setHovering:S,viewportRef:V,scrollbarYRef:ve,scrollbarXRef:ye,thumbYRef:H,thumbXRef:U,rootId:_,hiddenState:B,setHiddenState:ge,overflowEdges:R,setOverflowEdges:z,viewportState:Q,overflowEdgeThreshold:c},je=()=>{let e=ae();return P({position:`relative`,[ce]:`${e.height}px`,[le]:`${e.width}px`},typeof o.style==`function`?o.style(Q()):o.style)},Me=p(o,`render`,`class`,`style`,`ref`,`overflowEdgeThreshold`,`onPointerEnter`,`onPointerMove`,`onPointerDown`,`onPointerLeave`),Ne=e=>{if(typeof o.render==`function`)return a(()=>o.render(e,Q()));if(typeof o.render==`string`){let t=m(()=>o.render);return h(t,e)}var t=u(ue);return r(t,e,!1),d(),t};return h(se,{value:Ae,get children(){return[h(n,{get when(){return!b.disableStyleElements()},get children(){var e=u(L);return g(e,te+ne),f(()=>b.nonce(),t=>{i(e,`nonce`,t)}),e}}),h(Ne,l({role:`presentation`,get"data-hovering"(){return x()?``:void 0},get"data-scrolling"(){return ke()?``:void 0},get"data-has-overflow-x"(){return B().x?void 0:``},get"data-has-overflow-y"(){return B().y?void 0:``},get"data-overflow-x-start"(){return R().xStart?``:void 0},get"data-overflow-x-end"(){return R().xEnd?``:void 0},get"data-overflow-y-start"(){return R().yStart?``:void 0},get"data-overflow-y-end"(){return R().yEnd?``:void 0}},Me,{ref:[o.ref,e=>{_e=e}],get onPointerEnter(){return T(o.onPointerEnter,Oe)},get onPointerMove(){return T(o.onPointerMove,Oe)},get onPointerDown(){return T(o.onPointerDown,Z)},get onPointerLeave(){return T(o.onPointerLeave,()=>{S(!1)})},get class(){return t(()=>typeof o.class==`function`)()?o.class(Q()):o.class},get style(){return je()}}))]}})}var z=`--scroll-area-thumb-height`,B=`--scroll-area-thumb-width`,[ge,_e]=C(`ScrollAreaViewport`),V=`--scroll-area-overflow-x-start`,ve=`--scroll-area-overflow-x-end`,ye=`--scroll-area-overflow-y-start`,H=`--scroll-area-overflow-y-end`,U=_(`<div>`),be=[V,ve,ye,H],W=()=>{},xe=!1;function Se(){if(!(xe||ae())){if(typeof CSS<`u`&&`registerProperty`in CSS)for(let e of be)try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}xe=!0}}function Ce(e){let t=e.clientHeight>=e.scrollHeight,n=e.clientWidth>=e.scrollWidth;return{y:t,x:n,corner:t||n}}function G(e,t){for(let n in t)if(e[n]!==t[n])return t;return e}function K(e,t,n,r,i,a,o){let s=j(n,0,r),c=n-s,l=Math.max(16,a*i/(i+Math.abs(c)));return e.style.setProperty(t,c?`${l}px`:``),(r?s/r*o:0)+(c>0?a-l:0)}function q(t){let n=I(),i=k(),[o,s]=e(null),f=!0,g=[NaN,NaN,NaN,NaN],_=E(),v=E();function y(){let e=n.viewportRef.current,t=n.scrollbarYRef.current,r=n.scrollbarXRef.current,o=n.thumbYRef.current,s=n.thumbXRef.current,c=n.cornerRef.current;if(!e)return;let l=e.scrollHeight,u=e.scrollWidth,d=e.clientHeight,f=e.clientWidth,p=e.scrollTop,m=e.scrollLeft,h=Number.isNaN(g[0]);if(g[0]=d,g[1]=l,g[2]=f,g[3]=u,h&&n.setHasMeasuredScrollbar(!0),l===0||u===0)return;let _=a(i),v=a(n.cornerSize),y=a(n.overflowEdgeThreshold),b=Ce(e),x=b.y,S=b.x,C=f/u,w=d/l,T=Math.max(0,u-f),E=Math.max(0,l-d),D=0,O=0;S||(D=re(_===`rtl`?-m:m,T),O=T-D);let k=x?0:re(p,E),A=x?0:E-k,ee=S?0:f,te=x?0:d,ne=0,j=0;!S&&!x&&(ne=t?.offsetWidth||0,j=r?.offsetHeight||0);let N=v.width===0&&v.height===0,ie=N?ne:0,ae=N?j:0,oe=M(r,`padding`,`x`),P=M(t,`padding`,`y`),F=M(s,`margin`,`x`),se=M(o,`margin`,`y`),I=ee-oe-F,ce=te-P-se,le=r?Math.min(r.offsetWidth-ie,I):I,ue=t?Math.min(t.offsetHeight-ae,ce):ce,L=Math.max(16,le*C),de=Math.max(16,ue*w);if(n.setThumbSize(e=>G(e,{width:L,height:de})),t&&o){let e=K(o,z,p,E,l,de,t.offsetHeight-de-P-se);o.style.transform=`translate3d(0,${e}px,0)`}if(r&&s){let e=r.offsetWidth-L-oe-F,t=K(s,B,_===`rtl`?-m:m,T,u,L,e);s.style.transform=`translate3d(${_===`rtl`?-t:t}px,0,0)`}let fe=[D,O,k,A];be.forEach((t,n)=>{e.style.setProperty(t,`${fe[n]}px`)}),c&&n.setCornerSize(e=>G(e,{width:ne,height:j})),n.setHiddenState(e=>G(e,b));let pe={xStart:!S&&D>y.xStart,xEnd:!S&&O>y.xEnd,yStart:!x&&k>y.yStart,yEnd:!x&&A>y.yEnd};n.setOverflowEdges(e=>G(e,pe))}c(()=>o(),e=>{if(Se(),!e)return;e.matches?.(`:hover`)&&n.setHovering(!0);let t=!0,r;if(typeof ResizeObserver<`u`){let t=!1;r=new ResizeObserver(()=>{!t&&(t=!0,g[0]===e.clientHeight&&g[1]===e.scrollHeight&&g[2]===e.clientWidth&&g[3]===e.scrollWidth)||y()}),r.observe(e)}return v.start(0,()=>{if(!t||typeof e.getAnimations!=`function`)return;let n=oe(e,{subtree:!0});n.length!==0&&Promise.allSettled(n.map(e=>e.finished.then(W))).then(()=>{t&&y()}).catch(()=>{})}),()=>{t=!1,r?.disconnect(),v.clear(),n.viewportRef.current===e&&(n.viewportRef.current=null)}}),c(()=>({el:o(),hidden:n.hiddenState(),dir:i(),xStart:n.overflowEdgeThreshold().xStart,xEnd:n.overflowEdgeThreshold().xEnd,yStart:n.overflowEdgeThreshold().yStart,yEnd:n.overflowEdgeThreshold().yEnd}),({el:e})=>{if(!e)return;let t=!1;return queueMicrotask(()=>{t||y()}),()=>{t=!0}});function b(){f=!1}function x(){let e=n.viewportRef.current;e&&(y(),(a(n.touchModality)||!f)&&n.handleScroll({x:e.scrollLeft,y:e.scrollTop}),_.start(100,()=>{f=!0}))}let S=()=>F(A,typeof t.class==`function`?t.class(n.viewportState()):t.class),C=()=>P({overflow:`scroll`},typeof t.style==`function`?t.style(n.viewportState()):t.style),w=p(t,`render`,`class`,`style`,`ref`,`onScroll`,`onWheel`,`onPointerMove`,`onPointerEnter`,`onKeyDown`),D=e=>{if(typeof t.render==`function`)return a(()=>t.render(e,n.viewportState()));if(typeof t.render==`string`){let n=m(()=>t.render);return h(n,e)}var i=u(U);return r(i,e,!1),d(),i};return h(ge,{value:{computeThumbPosition:y},get children(){return h(D,l({get"data-id"(){return`${n.rootId()}-viewport`},get tabindex(){return n.hiddenState().x&&n.hiddenState().y?-1:0},get"data-scrolling"(){return n.scrollingX()||n.scrollingY()?``:void 0},get"data-has-overflow-x"(){return n.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return n.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return n.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return n.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return n.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return n.overflowEdges().yEnd?``:void 0}},w,{ref:[t.ref,e=>{let t=e;n.viewportRef.current=t,s(t)}],get onScroll(){return T(t.onScroll,x)},get onWheel(){return T(t.onWheel,b)},get onPointerMove(){return T(t.onPointerMove,b)},get onPointerEnter(){return T(t.onPointerEnter,b)},get onKeyDown(){return T(t.onKeyDown,b)},get class(){return S()},get style(){return C()}}))}})}var[J,we]=C(`ScrollAreaScrollbar`),Te=_(`<div>`);function Y(n){let i=I(),o=k(),s=()=>n.orientation??`vertical`,f=()=>s()===`vertical`,g=()=>!!n.keepMounted,[_,v]=e(null),y=()=>!i.hasMeasuredScrollbar()&&!g(),b=()=>f()?i.hiddenState().y:i.hiddenState().x,x=()=>g()||!b(),S=()=>f()?i.scrollingY():i.scrollingX();c(()=>({el:_(),isVertical:f(),rendered:x()}),({el:e,isVertical:t,rendered:n})=>{if(e&&n)return t?i.scrollbarYRef.current=e:i.scrollbarXRef.current=e,()=>{t&&i.scrollbarYRef.current===e?i.scrollbarYRef.current=null:!t&&i.scrollbarXRef.current===e&&(i.scrollbarXRef.current=null)}}),c(()=>({el:_(),rendered:x(),isVertical:f(),dir:o()}),({el:e,rendered:t,isVertical:n,dir:r})=>{if(!t||!e)return;let a=e=>{let t=i.viewportRef.current;if(!t||e.ctrlKey)return;let a=!n,o=a?`scrollLeft`:`scrollTop`,s=a?e.deltaX:e.deltaY;if(s===0)return;let c=a?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,l=a&&r===`rtl`?-c:0,u=a&&r===`rtl`?0:c,d=t[o];d<=l&&s<0||d>=u&&s>0||(e.preventDefault(),t[o]=Math.min(u,Math.max(l,d+s)),i.handleScroll({x:t.scrollLeft,y:t.scrollTop}))};return e.addEventListener(`wheel`,a,{passive:!1}),()=>{e.removeEventListener(`wheel`,a)}});function C(e){if(e.button!==0)return;let t=a(f),n=ie(e),r=t?i.thumbYRef.current:i.thumbXRef.current;if(r&&N(r,n))return;let s=i.viewportRef.current;if(!s)return;let c=t?i.scrollbarYRef.current:i.scrollbarXRef.current;if(!r||!c)return;let l=t?`y`:`x`,u=M(r,`margin`,l),d=M(c,`padding`,l),p=t?r.offsetHeight:r.offsetWidth,m=c.getBoundingClientRect(),h=t?e.clientY-m.top-p/2-d+u/2:e.clientX-m.left-p/2-d+u/2,g=t?s.scrollHeight:s.scrollWidth,_=t?s.clientHeight:s.clientWidth,v=(t?c.offsetHeight:c.offsetWidth)-p-d-u;if(v<=0)return;let y=h/v,b=g-_,x=a(o);i.disableViewportSnap(),t?s.scrollTop=y*b:s.scrollLeft=x===`rtl`?-(1-y)*b:y*b,i.handleScroll({x:s.scrollLeft,y:s.scrollTop}),i.handlePointerDown(e)}let w=()=>({get scrolling(){return S()},get hasOverflowX(){return!i.hiddenState().x},get hasOverflowY(){return!i.hiddenState().y},get overflowXStart(){return i.overflowEdges().xStart},get overflowXEnd(){return i.overflowEdges().xEnd},get overflowYStart(){return i.overflowEdges().yStart},get overflowYEnd(){return i.overflowEdges().yEnd},get cornerHidden(){return i.hiddenState().corner},get hovering(){return i.hovering()},get orientation(){return s()}}),E=()=>{let e=f(),t=i.thumbSize();return P({position:`absolute`,"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`,visibility:y()?`hidden`:void 0,...e?{top:0,bottom:`var(${ce})`,"inset-inline-end":0,[z]:`${t.height}px`}:{"inset-inline-start":0,"inset-inline-end":`var(${le})`,bottom:0,[B]:`${t.width}px`}},typeof n.style==`function`?n.style(w()):n.style)},D=p(n,`render`,`class`,`style`,`ref`,`orientation`,`keepMounted`,`onPointerDown`,`onMouseDown`,`onPointerUp`,`onPointerCancel`),O=e=>{if(typeof n.render==`function`)return a(()=>n.render(e,w()));if(typeof n.render==`string`){let t=m(()=>n.render);return h(t,e)}var t=u(Te);return r(t,e,!1),d(),t};return t(()=>t(()=>!!x())()?h(J,{value:{orientation:s},get children(){return h(O,l({get"data-id"(){return`${i.rootId()}-scrollbar`},"aria-hidden":`true`,get"data-orientation"(){return s()},get"data-hovering"(){return i.hovering()?``:void 0},get"data-scrolling"(){return S()?``:void 0},get"data-has-overflow-x"(){return i.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return i.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return i.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return i.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return i.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return i.overflowEdges().yEnd?``:void 0}},D,{ref:[n.ref,e=>{v(e)}],get onPointerDown(){return T(n.onPointerDown,C)},get onMouseDown(){return T(n.onMouseDown,e=>{e.preventDefault()})},get onPointerUp(){return T(n.onPointerUp,i.handlePointerUp)},get onPointerCancel(){return T(n.onPointerCancel,i.handlePointerUp)},get class(){return t(()=>typeof n.class==`function`)()?n.class(w()):n.class},get style(){return E()}}))}}):void 0)}var Ee=_(`<div>`);function X(t){let{computeThumbPosition:n}=_e(),i=I(),[o,s]=e(null),f=a(i.hasMeasuredScrollbar);c(()=>o(),e=>{if(typeof ResizeObserver>`u`||!e)return;let t=!1,r=new ResizeObserver(()=>{!t&&(t=!0,!f)||n()});return r.observe(e),()=>{r.disconnect()}});let g=()=>F(ee,typeof t.class==`function`?t.class(i.viewportState()):t.class),_=()=>P({"min-width":`100%`,display:`table`},typeof t.style==`function`?t.style(i.viewportState()):t.style),v=p(t,`render`,`class`,`style`,`ref`);return h(e=>{if(typeof t.render==`function`)return a(()=>t.render(e,i.viewportState()));if(typeof t.render==`string`){let n=m(()=>t.render);return h(n,e)}var n=u(Ee);return r(n,e,!1),d(),n},l({role:`presentation`,get"data-scrolling"(){return i.scrollingX()||i.scrollingY()?``:void 0},get"data-has-overflow-x"(){return i.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return i.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return i.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return i.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return i.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return i.overflowEdges().yEnd?``:void 0}},v,{ref:[t.ref,e=>{s(e)}],get class(){return g()},get style(){return _()}}))}var De=_(`<div>`);function Z(n){let i=I(),o=we(),[s,f]=e(null),g=()=>o.orientation()===`vertical`,_=()=>g()?i.scrollingY():i.scrollingX();c(()=>({el:s(),isVertical:g()}),({el:e,isVertical:t})=>{if(e)return t?i.thumbYRef.current=e:i.thumbXRef.current=e,()=>{t&&i.thumbYRef.current===e?i.thumbYRef.current=null:!t&&i.thumbXRef.current===e&&(i.thumbXRef.current=null)}});let v=()=>({get scrolling(){return _()},get orientation(){return o.orientation()}}),y=()=>P({visibility:i.hasMeasuredScrollbar()?void 0:`hidden`,...g()?{height:`var(${z})`}:{width:`var(${B})`}},typeof n.style==`function`?n.style(v()):n.style),b=p(n,`render`,`class`,`style`,`ref`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`);return h(e=>{if(typeof n.render==`function`)return a(()=>n.render(e,v()));if(typeof n.render==`string`){let t=m(()=>n.render);return h(t,e)}var t=u(De);return r(t,e,!1),d(),t},l({get"data-orientation"(){return o.orientation()},get"data-scrolling"(){return _()?``:void 0}},b,{ref:[n.ref,e=>{f(e)}],get onPointerDown(){return T(n.onPointerDown,i.handlePointerDown)},get onPointerMove(){return T(n.onPointerMove,i.handlePointerMove)},get onPointerUp(){return T(n.onPointerUp,i.handlePointerUp)},get onPointerCancel(){return T(n.onPointerCancel,i.handlePointerUp)},get class(){return t(()=>typeof n.class==`function`)()?n.class(v()):n.class},get style(){return y()}}))}var Oe=_(`<div>`);function ke(n){let i=I(),[o,s]=e(null),f=()=>!i.hiddenState().corner;c(()=>({el:o(),rendered:f()}),({el:e,rendered:t})=>{if(e&&t)return i.cornerRef.current=e,()=>{i.cornerRef.current===e&&(i.cornerRef.current=null)}});let g=()=>{let e=i.cornerSize();return P({position:`absolute`,bottom:0,"inset-inline-end":0,width:`${e.width}px`,height:`${e.height}px`},typeof n.style==`function`?n.style(O):n.style)},_=p(n,`render`,`class`,`style`,`ref`),v=e=>{if(typeof n.render==`function`)return a(()=>n.render(e,O));if(typeof n.render==`string`){let t=m(()=>n.render);return h(t,e)}var t=u(Oe);return r(t,e,!1),d(),t};return t(()=>t(()=>!!f())()?h(v,l({"aria-hidden":`true`},_,{ref:[n.ref,e=>{s(e)}],get class(){return t(()=>typeof n.class==`function`)()?n.class(O):n.class},get style(){return g()}})):void 0)}var Q=_(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),Ae=_(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function je(){return h(R,{class:`h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950`,get children(){return[h(q,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return h(X,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[u(Q),u(Ae)]}})}}),h(Y,{class:`m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return h(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var Me=_(`<ul class="m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0">`),Ne=_(`<li class="flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400">`),Pe=Array.from({length:100},(e,t)=>t+1);function Fe(){return h(R,{class:`h-80 w-80 max-w-[calc(100vw-8rem)]`,get children(){return[h(q,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return h(X,{class:`pt-3 pr-6 pb-6 pl-3`,get children(){var e=u(Me);return g(e,h(o,{each:Pe,children:e=>(()=>{var t=u(Ne);return g(t,e),t})()})),e}})}}),h(Y,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,get children(){return h(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}}),h(Y,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,orientation:`horizontal`,get children(){return h(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}}),h(ke,{})]}})}var Ie=_(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),Le=_(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function Re(){return h(R,{class:`h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white`,get children(){return[h(q,{class:`h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat`,get children(){return h(X,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[u(Ie),u(Le)]}})}}),h(Y,{class:`m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return h(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var $=S(`# Scroll Area

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the scroll area.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| overflowEdgeThreshold | \`number \\| Partial<{ xStart: number xEnd: number yStart: number yEnd: number }>\` | \`0\` | The threshold in pixels that must be passed before the overflow edge attributes are applied. Accepts a single number for all edges or an object to configure them individually. |
| class | \`ClassValue \\| ((state: ScrollAreaRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-hovering | - | Present when the pointer is over the scroll area. |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |
| data-has-overflow-x | - | Present when the scroll area content is wider than the viewport. |
| data-has-overflow-y | - | Present when the scroll area content is taller than the viewport. |
| data-overflow-x-start | - | Present when there is overflow on the horizontal start side. |
| data-overflow-x-end | - | Present when there is overflow on the horizontal end side. |
| data-overflow-y-start | - | Present when there is overflow on the vertical start side. |
| data-overflow-y-end | - | Present when there is overflow on the vertical end side. |

**Root CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --scroll-area-corner-height | number | The scroll area's corner height. |
| --scroll-area-corner-width | number | The scroll area's corner width. |

### Viewport

The actual scrollable container of the scroll area.
Renders a \`<div>\` element.

**Viewport Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ScrollAreaViewportState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaViewportState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaViewportState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Viewport Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |
| data-has-overflow-x | - | Present when the scroll area content is wider than the viewport. |
| data-has-overflow-y | - | Present when the scroll area content is taller than the viewport. |
| data-overflow-x-start | - | Present when there is overflow on the horizontal start side. |
| data-overflow-x-end | - | Present when there is overflow on the horizontal end side. |
| data-overflow-y-start | - | Present when there is overflow on the vertical start side. |
| data-overflow-y-end | - | Present when there is overflow on the vertical end side. |

**Viewport CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --scroll-area-overflow-x-start | number | The distance from the horizontal start edge in pixels. |
| --scroll-area-overflow-x-end | number | The distance from the horizontal end edge in pixels. |
| --scroll-area-overflow-y-start | number | The distance from the vertical start edge in pixels. |
| --scroll-area-overflow-y-end | number | The distance from the vertical end edge in pixels. |

### Scrollbar

A vertical or horizontal scrollbar for the scroll area.
Renders a \`<div>\` element.

**Scrollbar Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`ScrollAreaScrollbarOrientation\` | \`'vertical'\` | Whether the scrollbar controls vertical or horizontal scroll. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element in the DOM when the viewport isn't scrollable. |
| class | \`ClassValue \\| ((state: ScrollAreaScrollbarState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaScrollbarState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaScrollbarState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Scrollbar Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the scrollbar. |
| data-hovering | - | Present when the pointer is over the scroll area. |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |
| data-has-overflow-x | - | Present when the scroll area content is wider than the viewport. |
| data-has-overflow-y | - | Present when the scroll area content is taller than the viewport. |
| data-overflow-x-start | - | Present when there is overflow on the horizontal start side. |
| data-overflow-x-end | - | Present when there is overflow on the horizontal end side. |
| data-overflow-y-start | - | Present when there is overflow on the vertical start side. |
| data-overflow-y-end | - | Present when there is overflow on the vertical end side. |

**Scrollbar CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --scroll-area-thumb-height | number | The scroll area thumb's height. |
| --scroll-area-thumb-width | number | The scroll area thumb's width. |

### Content

A container for the content of the scroll area.
Renders a \`<div>\` element.

**Content Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ScrollAreaContentState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaContentState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaContentState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Content Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |
| data-has-overflow-x | - | Present when the scroll area content is wider than the viewport. |
| data-has-overflow-y | - | Present when the scroll area content is taller than the viewport. |
| data-overflow-x-start | - | Present when there is overflow on the horizontal start side. |
| data-overflow-x-end | - | Present when there is overflow on the horizontal end side. |
| data-overflow-y-start | - | Present when there is overflow on the vertical start side. |
| data-overflow-y-end | - | Present when there is overflow on the vertical end side. |

### Thumb

The draggable part of the scrollbar that indicates the current scroll position.
Renders a \`<div>\` element.

**Thumb Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ScrollAreaThumbState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaThumbState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaThumbState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Thumb Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the scrollbar. |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |

### Corner

A small rectangular area that appears at the intersection of horizontal and vertical scrollbars.
Renders a \`<div>\` element.

**Corner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ScrollAreaCornerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaCornerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaCornerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |
`,[`Root`,`Viewport`,`Scrollbar`,`Content`,`Thumb`,`Corner`]);function ze(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},v(),e.components),{CodeBlock:n,Demo:r}=t;return r||Ve(`Demo`,!0),n||Ve(`CodeBlock`,!0),b(x,{children:[y(r,{preview:y(je,{}),title:`ScrollArea.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScrollAreaBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Vernacular architecture is building done outside any academic tradition, and without</span></span>
<span class="line"><span class="__shiki_1zt9fc">            professional guidance. It is not a particular architectural movement or style, but</span></span>
<span class="line"><span class="__shiki_1zt9fc">            rather a broad category, encompassing a wide range and variety of building types, with</span></span>
<span class="line"><span class="__shiki_1zt9fc">            differing methods of construction, from around the world, both historical and extant and</span></span>
<span class="line"><span class="__shiki_1zt9fc">            classical and modern. Vernacular architecture constitutes 95% of the world</span><span class="__shiki_fgdawr">&#x26;apos;</span><span class="__shiki_1zt9fc">s built</span></span>
<span class="line"><span class="__shiki_1zt9fc">            environment, as estimated in 1995 by Amos Rapoport, as measured against the small</span></span>
<span class="line"><span class="__shiki_1zt9fc">            percentage of new buildings every year designed by architects and built by engineers.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            This type of architecture usually serves immediate, local needs, is constrained by the</span></span>
<span class="line"><span class="__shiki_1zt9fc">            materials available in its particular region and reflects local traditions and cultural</span></span>
<span class="line"><span class="__shiki_1zt9fc">            practices. The study of vernacular architecture does not examine formally schooled</span></span>
<span class="line"><span class="__shiki_1zt9fc">            architects, but instead that of the design skills and tradition of local builders, who</span></span>
<span class="line"><span class="__shiki_1zt9fc">            were rarely given any attribution for the work. More recently, vernacular architecture</span></span>
<span class="line"><span class="__shiki_1zt9fc">            has been examined by designers and the building industry in an effort to be more energy</span></span>
<span class="line"><span class="__shiki_1zt9fc">            conscious with contemporary design and construction—part of a broader interest in</span></span>
<span class="line"><span class="__shiki_1zt9fc">            sustainable design.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

export function ScrollAreaBasicDemo() {
  return (
    <ScrollArea.Root class="h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950">
      <ScrollArea.Viewport class="h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        <ScrollArea.Content class="flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white">
          <p>
            Vernacular architecture is building done outside any academic tradition, and without
            professional guidance. It is not a particular architectural movement or style, but
            rather a broad category, encompassing a wide range and variety of building types, with
            differing methods of construction, from around the world, both historical and extant and
            classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built
            environment, as estimated in 1995 by Amos Rapoport, as measured against the small
            percentage of new buildings every year designed by architects and built by engineers.
          </p>
          <p>
            This type of architecture usually serves immediate, local needs, is constrained by the
            materials available in its particular region and reflects local traditions and cultural
            practices. The study of vernacular architecture does not examine formally schooled
            architects, but instead that of the design skills and tradition of local builders, who
            were rarely given any attribution for the work. More recently, vernacular architecture
            has been examined by designers and the building industry in an effort to be more energy
            conscious with contemporary design and construction—part of a broader interest in
            sustainable design.
          </p>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar class="m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto">
        <ScrollArea.Thumb class="w-full bg-neutral-950 dark:bg-white" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}`,lang:`tsx`,title:`ScrollArea.tsx`})}),`
`,y(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_29s5v0"> orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_29s5v0"> orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"horizontal"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Corner</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

export default () => (
  <ScrollArea.Root>
    <ScrollArea.Viewport>
      <ScrollArea.Content />
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Scrollbar orientation="horizontal">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,y(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,b(t.ul,{children:[`
`,b(t.li,{children:[b(t.strong,{children:[`Wrap the content in `,y(t.code,{children:`<ScrollArea.Content>`})]}),`: This part updates the scrollbars when the content changes size, and keeps scrolling fast in Safari when the scroll area contains many elements.`]}),`
`]}),`
`,y(t.h2,{id:`examples`,children:`Examples`}),`
`,y(t.h3,{id:`both-scrollbars`,children:`Both scrollbars`}),`
`,b(t.p,{children:[`Use `,y(t.code,{children:`<ScrollArea.Corner>`}),` to prevent the scrollbars from intersecting.`]}),`
`,y(r,{preview:y(Fe,{}),title:`ScrollAreaBoth.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">i</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> i </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScrollAreaBothDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-80 w-80 max-w-[calc(100vw-8rem)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pt-3 pr-6 pb-6 pl-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">ul</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0"</span></span>
<span class="line"><span class="__shiki_29s5v0">        orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"horizontal"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Corner</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { ScrollArea } from '@subf/ui/scroll-area'
import { For } from 'solid-js'

const ITEMS = Array.from({ length: 100 }, (_, i) => i + 1)

export function ScrollAreaBothDemo() {
  return (
    <ScrollArea.Root class="h-80 w-80 max-w-[calc(100vw-8rem)]">
      <ScrollArea.Viewport class="h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        <ScrollArea.Content class="pt-3 pr-6 pb-6 pl-3">
          <ul class="m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0">
            <For each={ITEMS}>
              {(item) => (
                <li class="flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400">
                  {item}
                </li>
              )}
            </For>
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar class="relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0">
        <ScrollArea.Thumb class="w-full bg-neutral-950 dark:bg-white" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar
        class="relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0"
        orientation="horizontal"
      >
        <ScrollArea.Thumb class="w-full bg-neutral-950 dark:bg-white" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  )
}`,lang:`tsx`,title:`ScrollAreaBoth.tsx`})}),`
`,y(t.h3,{id:`gradient-scroll-fade`,children:`Gradient scroll fade`}),`
`,y(t.p,{children:`Use the viewport overflow CSS variables to drive a CSS mask, which gradually increases the fade as the user scrolls away from the edges.`}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Viewport</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  mask-image</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">linear-gradient</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1k5ro0">    to</span><span class="__shiki_1xjoh3"> bottom</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transparent</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    black</span><span class="__shiki_1xjoh3"> min</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">)),</span></span>
<span class="line"><span class="__shiki_1xjoh3">    black</span><span class="__shiki_1xjoh3"> calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> min</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">))),</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transparent</span><span class="__shiki_1xjoh3"> 100</span><span class="__shiki_1k5ro0">%</span></span>
<span class="line"><span class="__shiki_1zt9fc">  );</span></span>
<span class="line"><span class="__shiki_1xjoh3">  mask-repeat</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">no-repeat</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Viewport {
  mask-image: linear-gradient(
    to bottom,
    transparent 0,
    black min(40px, var(--scroll-area-overflow-y-start, 0px)),
    black calc(100% - min(40px, var(--scroll-area-overflow-y-end, 40px))),
    transparent 100%
  );
  mask-repeat: no-repeat;
}`,lang:`css`,title:`scroll-area.module.css`}),`
`,b(t.p,{children:[`For SSR, both `,y(t.code,{children:`var()`}),` calls need a fallback so the mask is visible before the overflow CSS variables hydrate. Without one, the whole `,y(t.code,{children:`mask-image`}),` value is invalid until then.`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-start, 0px);</span></span>
<span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-end, 40px);</span></span></code></pre>`,code:`var(--scroll-area-overflow-y-start, 0px);
var(--scroll-area-overflow-y-end, 40px);`,lang:`css`,title:`SSR fallback`}),`
`,b(t.p,{children:[`When the fade is applied to `,y(t.code,{children:`<ScrollArea.Viewport>`}),` itself, the variables can be used directly. However, inheritance to children is disabled, so they must explicitly opt-in using the `,y(t.code,{children:`inherit`}),` keyword.`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Child</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Child {
  --scroll-area-overflow-y-start: inherit;
  --scroll-area-overflow-y-end: inherit;
}`,lang:`css`,title:`Child element opt-in`}),`
`,y(r,{preview:y(Re,{}),title:`ScrollAreaScrollFade.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ScrollAreaScrollFadeDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Vernacular architecture is building done outside any academic tradition, and without</span></span>
<span class="line"><span class="__shiki_1zt9fc">            professional guidance. It is not a particular architectural movement or style, but</span></span>
<span class="line"><span class="__shiki_1zt9fc">            rather a broad category, encompassing a wide range and variety of building types, with</span></span>
<span class="line"><span class="__shiki_1zt9fc">            differing methods of construction, from around the world, both historical and extant and</span></span>
<span class="line"><span class="__shiki_1zt9fc">            classical and modern. Vernacular architecture constitutes 95% of the world</span><span class="__shiki_fgdawr">&#x26;apos;</span><span class="__shiki_1zt9fc">s built</span></span>
<span class="line"><span class="__shiki_1zt9fc">            environment, as estimated in 1995 by Amos Rapoport, as measured against the small</span></span>
<span class="line"><span class="__shiki_1zt9fc">            percentage of new buildings every year designed by architects and built by engineers.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            This type of architecture usually serves immediate, local needs, is constrained by the</span></span>
<span class="line"><span class="__shiki_1zt9fc">            materials available in its particular region and reflects local traditions and cultural</span></span>
<span class="line"><span class="__shiki_1zt9fc">            practices. The study of vernacular architecture does not examine formally schooled</span></span>
<span class="line"><span class="__shiki_1zt9fc">            architects, but instead that of the design skills and tradition of local builders, who</span></span>
<span class="line"><span class="__shiki_1zt9fc">            were rarely given any attribution for the work. More recently, vernacular architecture</span></span>
<span class="line"><span class="__shiki_1zt9fc">            has been examined by designers and the building industry in an effort to be more energy</span></span>
<span class="line"><span class="__shiki_1zt9fc">            conscious with contemporary design and construction—part of a broader interest in</span></span>
<span class="line"><span class="__shiki_1zt9fc">            sustainable design.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Content</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ScrollArea.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Scrollbar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ScrollArea.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

export function ScrollAreaScrollFadeDemo() {
  return (
    <ScrollArea.Root class="h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white">
      <ScrollArea.Viewport class="h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat">
        <ScrollArea.Content class="flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white">
          <p>
            Vernacular architecture is building done outside any academic tradition, and without
            professional guidance. It is not a particular architectural movement or style, but
            rather a broad category, encompassing a wide range and variety of building types, with
            differing methods of construction, from around the world, both historical and extant and
            classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built
            environment, as estimated in 1995 by Amos Rapoport, as measured against the small
            percentage of new buildings every year designed by architects and built by engineers.
          </p>
          <p>
            This type of architecture usually serves immediate, local needs, is constrained by the
            materials available in its particular region and reflects local traditions and cultural
            practices. The study of vernacular architecture does not examine formally schooled
            architects, but instead that of the design skills and tradition of local builders, who
            were rarely given any attribution for the work. More recently, vernacular architecture
            has been examined by designers and the building industry in an effort to be more energy
            conscious with contemporary design and construction—part of a broader interest in
            sustainable design.
          </p>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar class="m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto">
        <ScrollArea.Thumb class="w-full bg-neutral-950 dark:bg-white" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}`,lang:`tsx`,title:`ScrollAreaScrollFade.tsx`})}),`
`,y(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,y(t.h3,{id:`root`,children:`Root`}),`
`,y($.Root,{}),`
`,y(t.h3,{id:`viewport`,children:`Viewport`}),`
`,y($.Viewport,{}),`
`,y(t.h3,{id:`content`,children:`Content`}),`
`,y($.Content,{}),`
`,y(t.h3,{id:`scrollbar`,children:`Scrollbar`}),`
`,y($.Scrollbar,{}),`
`,y(t.h3,{id:`thumb`,children:`Thumb`}),`
`,y($.Thumb,{}),`
`,y(t.h3,{id:`corner`,children:`Corner`}),`
`,y($.Corner,{})]})}function Be(e={}){let{wrapper:t}=Object.assign({},v(),e.components);return t?y(t,Object.assign({},e,{children:y(ze,e)})):ze(e)}function Ve(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var He=e=>{let t=v();return h(t.DocPage,{routePath:`/components/scroll-area`,title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,packagePath:`@subf/ui/scroll-area`,baseUiHref:`https://base-ui.com/react/components/scroll-area`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Both scrollbars`,slug:`both-scrollbars`},{depth:3,text:`Gradient scroll fade`,slug:`gradient-scroll-fade`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Scrollbar`,slug:`scrollbar`},{depth:3,text:`Thumb`,slug:`thumb`},{depth:3,text:`Corner`,slug:`corner`}],get children(){return h(Be,e)}})},Ue={},We={title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,package:`@subf/ui/scroll-area`,baseUi:`https://base-ui.com/react/components/scroll-area`};export{He as default,We as frontmatter,Ue as route};