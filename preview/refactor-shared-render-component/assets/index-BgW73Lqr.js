import{$ as e,D as t,G as n,N as r,Ot as i,U as a,X as o,Y as s,at as c,h as l,m as u,ot as d,q as f,w as p,z as m}from"./base-DkqqqTY3.js";import{i as h,n as g,r as _,t as v}from"./mdx-CNRsa41O.js";import{t as y}from"./createTypes-CDp_WRWC.js";import{t as b}from"./create-context-provider-dViKbuMc.js";import{t as x}from"./csp-context-Dt9fN0P9.js";import{t as S}from"./events-DBoLG75p.js";import{a as ee,i as te,n as C,t as w}from"./render-C4vmXNBA.js";import{t as T}from"./timeout-manager--tQO-Oak.js";import{n as E}from"./direction-context-CkKck2RT.js";var D=`base-ui-disable-scrollbar`,O=`base-ui-scroll-area-content`,ne=`.${D}{scrollbar-width:none}@supports not (scrollbar-width:none){.${D}::-webkit-scrollbar{display:none}}`,re=`@supports (-webkit-backdrop-filter:none){@layer{.${O}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`;function k(e,t,n){return Math.min(Math.max(e,t),n)}function A(e,t,n){if(!e)return 0;let r=(e.ownerDocument?.defaultView??window).getComputedStyle(e),i=`${t}${n===`x`?`Inline`:`Block`}`,a=Number.parseFloat(r[`${i}Start`])||0;return n===`x`&&t===`margin`?a*2:a+(Number.parseFloat(r[`${i}End`])||0)}function ie(e,t){if(t<=0)return 0;let n=k(e,0,t),r=n,i=t-n,a=r<=1,o=i<=1;return a&&o?r<=i?0:t:a?0:o?t:n}function j(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&`host`in n){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host||null}}return!1}function M(e){return`composedPath`in e&&typeof e.composedPath==`function`?e.composedPath()[0]??e.target:e.target}function ae(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg/i.test(e)}function oe(e,t){return typeof e.getAnimations==`function`?e.getAnimations(t).filter(e=>{let t=e.effect?.getTiming();return t?.duration!==1/0&&t?.iterations!==1/0}):[]}function N(e,t){if(!t)return e;if(typeof t==`string`){let n=Object.entries(e).filter(([,e])=>e!==void 0).map(([e,t])=>`${e}: ${String(t)}`).join(`; `);return n?`${n}; ${t}`:t}return{...e,...t}}function P(e,t){return t?typeof t==`string`?`${e} ${t}`:[e,t]:e}var[se,F]=b(`ScrollAreaRoot`),I=`--scroll-area-corner-height`,ce=`--scroll-area-corner-width`,le=m(`<style>`),ue={x:0,y:0},L={width:0,height:0},R={xStart:!1,xEnd:!1,yStart:!1,yEnd:!1},de={x:!0,y:!0,corner:!0};function fe(e){let t=typeof e==`number`?{xStart:e,xEnd:e,yStart:e,yEnd:e}:e;return{xStart:Math.max(0,t?.xStart||0),xEnd:Math.max(0,t?.xEnd||0),yStart:Math.max(0,t?.yStart||0),yEnd:Math.max(0,t?.yEnd||0)}}function z(i){let a=o(()=>fe(i.overflowEdgeThreshold)),s=ee(),m=T(),h=T(),g=x(),[_,v]=e(!1),[y,b]=e(!1),[C,E]=e(!1),[D,O]=e(!1),[k,ie]=e(!1),[M,ae]=e(L),[oe,P]=e(L),[F,z]=e(R),[B,V]=e(de),pe=null,H={current:null},U={current:null},me={current:null},W={current:null},G={current:null},he={current:null},K=null,q=0,J=0,ge=0,_e=0,Y=`vertical`,X=ue,Z=null;function ve(e){let t=e?E:b,n=e?m:h;t(!0),n.start(500,()=>{t(!1)})}function ye(e){let t=e.x-X.x,n=e.y-X.y;X=e,n!==0&&ve(!0),t!==0&&ve(!1)}function be(){let e=H.current;e&&Z===null&&(Z=e.style.scrollSnapType,e.style.scrollSnapType=`none`)}function xe(e){if(e.button!==0||K!==null&&(Y===`vertical`?W.current:G.current)?.hasPointerCapture?.(K))return;K=e.pointerId,q=e.clientY,J=e.clientX,Y=e.currentTarget?.getAttribute(`data-orientation`)===`horizontal`?`horizontal`:`vertical`;let t=H.current;t&&(ge=t.scrollTop,_e=t.scrollLeft,be()),(Y===`vertical`?W.current:G.current)?.setPointerCapture?.(e.pointerId)}function Se(e){if(e.pointerId!==K)return;K=null,(Y===`vertical`?E:b)(!1),Z!==null&&(H.current&&(H.current.style.scrollSnapType=Z),Z=null);let t=Y===`vertical`?W.current:G.current;t?.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture?.(e.pointerId)}function Ce(e){if(e.pointerId!==K)return;if(e.buttons%2==0){Se(e);return}let t=H.current;if(!t)return;let n=Y===`vertical`,r=n?W.current:G.current,i=n?U.current:me.current;if(!r||!i)return;let a=n?`y`:`x`,o=A(i,`padding`,a),s=A(r,`margin`,a),c=n?r.offsetHeight:r.offsetWidth,l=(n?i.offsetHeight:i.offsetWidth)-c-o-s,u=n?e.clientY-q:e.clientX-J,d=l<=0?0:u/l,f=n?t.scrollHeight:t.scrollWidth,p=n?t.clientHeight:t.clientWidth,m=(n?ge:_e)+d*(f-p);n?t.scrollTop=m:t.scrollLeft=m,e.preventDefault(),ve(n)}function we(e){O(e.pointerType===`touch`)}function Te(e){if(we(e),e.pointerType!==`touch`){let t=j(pe,e.target);v(t)}}let Ee=()=>y()||C(),Q=()=>({get scrolling(){return Ee()},get hasOverflowX(){return!B().x},get hasOverflowY(){return!B().y},get overflowXStart(){return F().xStart},get overflowXEnd(){return F().xEnd},get overflowYStart(){return F().yStart},get overflowYEnd(){return F().yEnd},get cornerHidden(){return B().corner}}),De={handlePointerDown:xe,handlePointerMove:Ce,handlePointerUp:Se,handleScroll:ye,disableViewportSnap:be,cornerSize:M,setCornerSize:ae,thumbSize:oe,setThumbSize:P,hasMeasuredScrollbar:k,setHasMeasuredScrollbar:ie,touchModality:D,cornerRef:he,scrollingX:y,scrollingY:C,hovering:_,setHovering:v,viewportRef:H,scrollbarYRef:U,scrollbarXRef:me,thumbYRef:W,thumbXRef:G,rootId:s,hiddenState:B,setHiddenState:V,overflowEdges:F,setOverflowEdges:z,viewportState:Q,overflowEdgeThreshold:a},$=()=>{let e=M();return N({position:`relative`,[I]:`${e.height}px`,[ce]:`${e.width}px`},typeof i.style==`function`?i.style(Q()):i.style)},Oe=d(i,`render`,`class`,`style`,`ref`,`overflowEdgeThreshold`,`onPointerEnter`,`onPointerMove`,`onPointerDown`,`onPointerLeave`);return f(se,{value:De,get children(){return[f(n,{get when(){return!g.disableStyleElements()},get children(){var e=l(le);return p(e,ne+re),u(()=>g.nonce(),t=>{r(e,`nonce`,t)}),e}}),f(w,c({defaultTag:`div`,get render(){return i.render},get state(){return te(Q,[`scrolling`,`hasOverflowX`,`hasOverflowY`,`overflowXStart`,`overflowXEnd`,`overflowYStart`,`overflowYEnd`,`cornerHidden`])},role:`presentation`,get"data-hovering"(){return _()?``:void 0},get"data-scrolling"(){return Ee()?``:void 0},get"data-has-overflow-x"(){return B().x?void 0:``},get"data-has-overflow-y"(){return B().y?void 0:``},get"data-overflow-x-start"(){return F().xStart?``:void 0},get"data-overflow-x-end"(){return F().xEnd?``:void 0},get"data-overflow-y-start"(){return F().yStart?``:void 0},get"data-overflow-y-end"(){return F().yEnd?``:void 0}},Oe,{ref:[i.ref,e=>{pe=e}],get onPointerEnter(){return S(i.onPointerEnter,Te)},get onPointerMove(){return S(i.onPointerMove,Te)},get onPointerDown(){return S(i.onPointerDown,we)},get onPointerLeave(){return S(i.onPointerLeave,()=>{v(!1)})},get class(){return t(()=>typeof i.class==`function`)()?i.class(Q()):i.class},get style(){return $()}}))]}})}var B=`--scroll-area-thumb-height`,V=`--scroll-area-thumb-width`,[pe,H]=b(`ScrollAreaViewport`),U=[`--scroll-area-overflow-x-start`,`--scroll-area-overflow-x-end`,`--scroll-area-overflow-y-start`,`--scroll-area-overflow-y-end`],me=()=>{},W=!1;function G(){if(!(W||ae())){if(typeof CSS<`u`&&`registerProperty`in CSS)for(let e of U)try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}W=!0}}function he(e){let t=e.clientHeight>=e.scrollHeight,n=e.clientWidth>=e.scrollWidth;return{y:t,x:n,corner:t||n}}function K(e,t){for(let n in t)if(e[n]!==t[n])return t;return e}function q(e,t,n,r,i,a,o){let s=k(n,0,r),c=n-s,l=Math.max(16,a*i/(i+Math.abs(c)));return e.style.setProperty(t,c?`${l}px`:``),(r?s/r*o:0)+(c>0?a-l:0)}function J(t){let n=F(),r=E(),[a,o]=e(null),l=!0,u=[NaN,NaN,NaN,NaN],p=T(),m=T();function h(){let e=n.viewportRef.current,t=n.scrollbarYRef.current,a=n.scrollbarXRef.current,o=n.thumbYRef.current,s=n.thumbXRef.current,c=n.cornerRef.current;if(!e)return;let l=e.scrollHeight,d=e.scrollWidth,f=e.clientHeight,p=e.clientWidth,m=e.scrollTop,h=e.scrollLeft,g=Number.isNaN(u[0]);if(u[0]=f,u[1]=l,u[2]=p,u[3]=d,g&&n.setHasMeasuredScrollbar(!0),l===0||d===0)return;let _=i(r),v=i(n.cornerSize),y=i(n.overflowEdgeThreshold),b=he(e),x=b.y,S=b.x,ee=p/d,te=f/l,C=Math.max(0,d-p),w=Math.max(0,l-f),T=0,E=0;S||(T=ie(_===`rtl`?-h:h,C),E=C-T);let D=x?0:ie(m,w),O=x?0:w-D,ne=S?0:p,re=x?0:f,k=0,j=0;!S&&!x&&(k=t?.offsetWidth||0,j=a?.offsetHeight||0);let M=v.width===0&&v.height===0,ae=M?k:0,oe=M?j:0,N=A(a,`padding`,`x`),P=A(t,`padding`,`y`),se=A(s,`margin`,`x`),F=A(o,`margin`,`y`),I=ne-N-se,ce=re-P-F,le=a?Math.min(a.offsetWidth-ae,I):I,ue=t?Math.min(t.offsetHeight-oe,ce):ce,L=Math.max(16,le*ee),R=Math.max(16,ue*te);if(n.setThumbSize(e=>K(e,{width:L,height:R})),t&&o){let e=q(o,B,m,w,l,R,t.offsetHeight-R-P-F);o.style.transform=`translate3d(0,${e}px,0)`}if(a&&s){let e=a.offsetWidth-L-N-se,t=q(s,V,_===`rtl`?-h:h,C,d,L,e);s.style.transform=`translate3d(${_===`rtl`?-t:t}px,0,0)`}let de=[T,E,D,O];U.forEach((t,n)=>{e.style.setProperty(t,`${de[n]}px`)}),c&&n.setCornerSize(e=>K(e,{width:k,height:j})),n.setHiddenState(e=>K(e,b));let fe={xStart:!S&&T>y.xStart,xEnd:!S&&E>y.xEnd,yStart:!x&&D>y.yStart,yEnd:!x&&O>y.yEnd};n.setOverflowEdges(e=>K(e,fe))}s(()=>a(),e=>{if(G(),!e)return;e.matches?.(`:hover`)&&n.setHovering(!0);let t=!0,r;if(typeof ResizeObserver<`u`){let t=!1;r=new ResizeObserver(()=>{!t&&(t=!0,u[0]===e.clientHeight&&u[1]===e.scrollHeight&&u[2]===e.clientWidth&&u[3]===e.scrollWidth)||h()}),r.observe(e)}return m.start(0,()=>{if(!t||typeof e.getAnimations!=`function`)return;let n=oe(e,{subtree:!0});n.length!==0&&Promise.allSettled(n.map(e=>e.finished.then(me))).then(()=>{t&&h()}).catch(()=>{})}),()=>{t=!1,r?.disconnect(),m.clear(),n.viewportRef.current===e&&(n.viewportRef.current=null)}}),s(()=>({el:a(),hidden:n.hiddenState(),dir:r(),xStart:n.overflowEdgeThreshold().xStart,xEnd:n.overflowEdgeThreshold().xEnd,yStart:n.overflowEdgeThreshold().yStart,yEnd:n.overflowEdgeThreshold().yEnd}),({el:e})=>{if(!e)return;let t=!1;return queueMicrotask(()=>{t||h()}),()=>{t=!0}});function g(){l=!1}function _(){let e=n.viewportRef.current;e&&(h(),(i(n.touchModality)||!l)&&n.handleScroll({x:e.scrollLeft,y:e.scrollTop}),p.start(100,()=>{l=!0}))}let v=()=>P(D,typeof t.class==`function`?t.class(n.viewportState()):t.class),y=()=>N({overflow:`scroll`},typeof t.style==`function`?t.style(n.viewportState()):t.style),b=d(t,`render`,`class`,`style`,`ref`,`onScroll`,`onWheel`,`onPointerMove`,`onPointerEnter`,`onKeyDown`);return f(pe,{value:{computeThumbPosition:h},get children(){return f(w,c({defaultTag:`div`,get render(){return t.render},get state(){return n.viewportState},get"data-id"(){return`${n.rootId()}-viewport`},get tabindex(){return n.hiddenState().x&&n.hiddenState().y?-1:0},get"data-scrolling"(){return n.scrollingX()||n.scrollingY()?``:void 0},get"data-has-overflow-x"(){return n.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return n.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return n.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return n.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return n.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return n.overflowEdges().yEnd?``:void 0}},b,{ref:[t.ref,e=>{let t=e;n.viewportRef.current=t,o(t)}],get onScroll(){return S(t.onScroll,_)},get onWheel(){return S(t.onWheel,g)},get onPointerMove(){return S(t.onPointerMove,g)},get onPointerEnter(){return S(t.onPointerEnter,g)},get onKeyDown(){return S(t.onKeyDown,g)},get class(){return v()},get style(){return y()}}))}})}var[ge,_e]=b(`ScrollAreaScrollbar`);function Y(n){let r=F(),a=E(),o=()=>n.orientation??`vertical`,l=()=>o()===`vertical`,u=()=>!!n.keepMounted,[p,m]=e(null),h=()=>!r.hasMeasuredScrollbar()&&!u(),g=()=>l()?r.hiddenState().y:r.hiddenState().x,_=()=>u()||!g(),v=()=>l()?r.scrollingY():r.scrollingX();s(()=>({el:p(),isVertical:l(),rendered:_()}),({el:e,isVertical:t,rendered:n})=>{if(e&&n)return t?r.scrollbarYRef.current=e:r.scrollbarXRef.current=e,()=>{t&&r.scrollbarYRef.current===e?r.scrollbarYRef.current=null:!t&&r.scrollbarXRef.current===e&&(r.scrollbarXRef.current=null)}}),s(()=>({el:p(),rendered:_(),isVertical:l(),dir:a()}),({el:e,rendered:t,isVertical:n,dir:i})=>{if(!t||!e)return;let a=e=>{let t=r.viewportRef.current;if(!t||e.ctrlKey)return;let a=!n,o=a?`scrollLeft`:`scrollTop`,s=a?e.deltaX:e.deltaY;if(s===0)return;let c=a?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,l=a&&i===`rtl`?-c:0,u=a&&i===`rtl`?0:c,d=t[o];d<=l&&s<0||d>=u&&s>0||(e.preventDefault(),t[o]=Math.min(u,Math.max(l,d+s)),r.handleScroll({x:t.scrollLeft,y:t.scrollTop}))};return e.addEventListener(`wheel`,a,{passive:!1}),()=>{e.removeEventListener(`wheel`,a)}});function y(e){if(e.button!==0)return;let t=i(l),n=M(e),o=t?r.thumbYRef.current:r.thumbXRef.current;if(o&&j(o,n))return;let s=r.viewportRef.current;if(!s)return;let c=t?r.scrollbarYRef.current:r.scrollbarXRef.current;if(!o||!c)return;let u=t?`y`:`x`,d=A(o,`margin`,u),f=A(c,`padding`,u),p=t?o.offsetHeight:o.offsetWidth,m=c.getBoundingClientRect(),h=t?e.clientY-m.top-p/2-f+d/2:e.clientX-m.left-p/2-f+d/2,g=t?s.scrollHeight:s.scrollWidth,_=t?s.clientHeight:s.clientWidth,v=(t?c.offsetHeight:c.offsetWidth)-p-f-d;if(v<=0)return;let y=h/v,b=g-_,x=i(a);r.disableViewportSnap(),t?s.scrollTop=y*b:s.scrollLeft=x===`rtl`?-(1-y)*b:y*b,r.handleScroll({x:s.scrollLeft,y:s.scrollTop}),r.handlePointerDown(e)}let b={get scrolling(){return v()},get hasOverflowX(){return!r.hiddenState().x},get hasOverflowY(){return!r.hiddenState().y},get overflowXStart(){return r.overflowEdges().xStart},get overflowXEnd(){return r.overflowEdges().xEnd},get overflowYStart(){return r.overflowEdges().yStart},get overflowYEnd(){return r.overflowEdges().yEnd},get cornerHidden(){return r.hiddenState().corner},get hovering(){return r.hovering()},get orientation(){return o()}},x=()=>{let e=l(),t=r.thumbSize();return N({position:`absolute`,"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`,visibility:h()?`hidden`:void 0,...e?{top:0,bottom:`var(${I})`,"inset-inline-end":0,[B]:`${t.height}px`}:{"inset-inline-start":0,"inset-inline-end":`var(${ce})`,bottom:0,[V]:`${t.width}px`}},typeof n.style==`function`?n.style(b):n.style)},ee=d(n,`render`,`class`,`style`,`ref`,`orientation`,`keepMounted`,`onPointerDown`,`onMouseDown`,`onPointerUp`,`onPointerCancel`);return t(()=>t(()=>!!_())()?f(ge,{value:{orientation:o},get children(){return f(w,c({defaultTag:`div`,get render(){return n.render},state:b,get"data-id"(){return`${r.rootId()}-scrollbar`},"aria-hidden":`true`,get"data-orientation"(){return o()},get"data-hovering"(){return r.hovering()?``:void 0},get"data-scrolling"(){return v()?``:void 0},get"data-has-overflow-x"(){return r.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return r.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return r.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return r.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return r.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return r.overflowEdges().yEnd?``:void 0}},ee,{ref:[n.ref,e=>{m(e)}],get onPointerDown(){return S(n.onPointerDown,y)},get onMouseDown(){return S(n.onMouseDown,e=>{e.preventDefault()})},get onPointerUp(){return S(n.onPointerUp,r.handlePointerUp)},get onPointerCancel(){return S(n.onPointerCancel,r.handlePointerUp)},get class(){return t(()=>typeof n.class==`function`)()?n.class(b):n.class},get style(){return x()}}))}}):void 0)}function X(t){let{computeThumbPosition:n}=H(),r=F(),[a,o]=e(null),l=i(r.hasMeasuredScrollbar);s(()=>a(),e=>{if(typeof ResizeObserver>`u`||!e)return;let t=!1,r=new ResizeObserver(()=>{!t&&(t=!0,!l)||n()});return r.observe(e),()=>{r.disconnect()}});let u=()=>P(O,typeof t.class==`function`?t.class(r.viewportState()):t.class),p=()=>N({"min-width":`100%`,display:`table`},typeof t.style==`function`?t.style(r.viewportState()):t.style),m=d(t,`render`,`class`,`style`,`ref`);return f(w,c({defaultTag:`div`,get render(){return t.render},get state(){return te(r.viewportState,[`scrolling`,`hasOverflowX`,`hasOverflowY`,`overflowXStart`,`overflowXEnd`,`overflowYStart`,`overflowYEnd`,`cornerHidden`])},role:`presentation`,get"data-scrolling"(){return r.scrollingX()||r.scrollingY()?``:void 0},get"data-has-overflow-x"(){return r.hiddenState().x?void 0:``},get"data-has-overflow-y"(){return r.hiddenState().y?void 0:``},get"data-overflow-x-start"(){return r.overflowEdges().xStart?``:void 0},get"data-overflow-x-end"(){return r.overflowEdges().xEnd?``:void 0},get"data-overflow-y-start"(){return r.overflowEdges().yStart?``:void 0},get"data-overflow-y-end"(){return r.overflowEdges().yEnd?``:void 0}},m,{ref:[t.ref,e=>{o(e)}],get class(){return u()},get style(){return p()}}))}function Z(n){let r=F(),i=_e(),[a,o]=e(null),l=()=>i.orientation()===`vertical`,u=()=>l()?r.scrollingY():r.scrollingX();s(()=>({el:a(),isVertical:l()}),({el:e,isVertical:t})=>{if(e)return t?r.thumbYRef.current=e:r.thumbXRef.current=e,()=>{t&&r.thumbYRef.current===e?r.thumbYRef.current=null:!t&&r.thumbXRef.current===e&&(r.thumbXRef.current=null)}});let p=()=>({get scrolling(){return u()},get orientation(){return i.orientation()}}),m=()=>N({visibility:r.hasMeasuredScrollbar()?void 0:`hidden`,...l()?{height:`var(${B})`}:{width:`var(${V})`}},typeof n.style==`function`?n.style(p()):n.style),h=d(n,`render`,`class`,`style`,`ref`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`);return f(w,c({defaultTag:`div`,get render(){return n.render},state:p,get"data-orientation"(){return i.orientation()},get"data-scrolling"(){return u()?``:void 0}},h,{ref:[n.ref,e=>{o(e)}],get onPointerDown(){return S(n.onPointerDown,r.handlePointerDown)},get onPointerMove(){return S(n.onPointerMove,r.handlePointerMove)},get onPointerUp(){return S(n.onPointerUp,r.handlePointerUp)},get onPointerCancel(){return S(n.onPointerCancel,r.handlePointerUp)},get class(){return t(()=>typeof n.class==`function`)()?n.class(p()):n.class},get style(){return m()}}))}function ve(n){let r=F(),[i,a]=e(null),o=()=>!r.hiddenState().corner;s(()=>({el:i(),rendered:o()}),({el:e,rendered:t})=>{if(e&&t)return r.cornerRef.current=e,()=>{r.cornerRef.current===e&&(r.cornerRef.current=null)}});let l=()=>{let e=r.cornerSize();return N({position:`absolute`,bottom:0,"inset-inline-end":0,width:`${e.width}px`,height:`${e.height}px`},typeof n.style==`function`?n.style(C):n.style)},u=d(n,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!o())()?f(w,c({defaultTag:`div`,get render(){return n.render},"aria-hidden":`true`},u,{ref:[n.ref,e=>{a(e)}],get class(){return t(()=>typeof n.class==`function`)()?n.class(C):n.class},get style(){return l()}})):void 0)}var ye=m(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),be=m(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function xe(){return f(z,{class:`h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950`,get children(){return[f(J,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(X,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[l(ye),l(be)]}})}}),f(Y,{class:`m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return f(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var Se=m(`<ul class="m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0">`),Ce=m(`<li class="flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400">`),we=Array.from({length:100},(e,t)=>t+1);function Te(){return f(z,{class:`h-80 w-80 max-w-[calc(100vw-8rem)]`,get children(){return[f(J,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(X,{class:`pt-3 pr-6 pb-6 pl-3`,get children(){var e=l(Se);return p(e,f(a,{each:we,children:e=>(()=>{var t=l(Ce);return p(t,e),t})()})),e}})}}),f(Y,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,get children(){return f(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}}),f(Y,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,orientation:`horizontal`,get children(){return f(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}}),f(ve,{})]}})}var Ee=m(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),Q=m(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function De(){return f(z,{class:`h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white`,get children(){return[f(J,{class:`h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat`,get children(){return f(X,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[l(Ee),l(Q)]}})}}),f(Y,{class:`m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return f(Z,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var $=y(`# Scroll Area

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
`,[`Root`,`Viewport`,`Scrollbar`,`Content`,`Thumb`,`Corner`]);function Oe(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},h(),e.components),{CodeBlock:n,Demo:r}=t;return r||Ae(`Demo`,!0),n||Ae(`CodeBlock`,!0),_(v,{children:[g(r,{preview:g(xe,{}),title:`ScrollArea.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,g(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,g(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,g(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,_(t.ul,{children:[`
`,_(t.li,{children:[_(t.strong,{children:[`Wrap the content in `,g(t.code,{children:`<ScrollArea.Content>`})]}),`: This part updates the scrollbars when the content changes size, and keeps scrolling fast in Safari when the scroll area contains many elements.`]}),`
`]}),`
`,g(t.h2,{id:`examples`,children:`Examples`}),`
`,g(t.h3,{id:`both-scrollbars`,children:`Both scrollbars`}),`
`,_(t.p,{children:[`Use `,g(t.code,{children:`<ScrollArea.Corner>`}),` to prevent the scrollbars from intersecting.`]}),`
`,g(r,{preview:g(Te,{}),title:`ScrollAreaBoth.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,g(t.h3,{id:`gradient-scroll-fade`,children:`Gradient scroll fade`}),`
`,g(t.p,{children:`Use the viewport overflow CSS variables to drive a CSS mask, which gradually increases the fade as the user scrolls away from the edges.`}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Viewport</span><span class="__shiki_1zt9fc"> {</span></span>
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
`,_(t.p,{children:[`For SSR, both `,g(t.code,{children:`var()`}),` calls need a fallback so the mask is visible before the overflow CSS variables hydrate. Without one, the whole `,g(t.code,{children:`mask-image`}),` value is invalid until then.`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-start, 0px);</span></span>
<span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-end, 40px);</span></span></code></pre>`,code:`var(--scroll-area-overflow-y-start, 0px);
var(--scroll-area-overflow-y-end, 40px);`,lang:`css`,title:`SSR fallback`}),`
`,_(t.p,{children:[`When the fade is applied to `,g(t.code,{children:`<ScrollArea.Viewport>`}),` itself, the variables can be used directly. However, inheritance to children is disabled, so they must explicitly opt-in using the `,g(t.code,{children:`inherit`}),` keyword.`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Child</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Child {
  --scroll-area-overflow-y-start: inherit;
  --scroll-area-overflow-y-end: inherit;
}`,lang:`css`,title:`Child element opt-in`}),`
`,g(r,{preview:g(De,{}),title:`ScrollAreaScrollFade.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,g(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,g(t.h3,{id:`root`,children:`Root`}),`
`,g($.Root,{}),`
`,g(t.h3,{id:`viewport`,children:`Viewport`}),`
`,g($.Viewport,{}),`
`,g(t.h3,{id:`content`,children:`Content`}),`
`,g($.Content,{}),`
`,g(t.h3,{id:`scrollbar`,children:`Scrollbar`}),`
`,g($.Scrollbar,{}),`
`,g(t.h3,{id:`thumb`,children:`Thumb`}),`
`,g($.Thumb,{}),`
`,g(t.h3,{id:`corner`,children:`Corner`}),`
`,g($.Corner,{})]})}function ke(e={}){let{wrapper:t}=Object.assign({},h(),e.components);return t?g(t,Object.assign({},e,{children:g(Oe,e)})):Oe(e)}function Ae(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var je=e=>{let t=h();return f(t.DocPage,{routePath:`/components/scroll-area`,title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,packagePath:`@subf/ui/scroll-area`,baseUiHref:`https://base-ui.com/react/components/scroll-area`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Both scrollbars`,slug:`both-scrollbars`},{depth:3,text:`Gradient scroll fade`,slug:`gradient-scroll-fade`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Scrollbar`,slug:`scrollbar`},{depth:3,text:`Thumb`,slug:`thumb`},{depth:3,text:`Corner`,slug:`corner`}],get children(){return f(ke,e)}})},Me={},Ne={title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,package:`@subf/ui/scroll-area`,baseUi:`https://base-ui.com/react/components/scroll-area`};export{je as default,Ne as frontmatter,Me as route};