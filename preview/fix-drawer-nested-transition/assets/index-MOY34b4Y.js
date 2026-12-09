import{a as e,o as t,s as n,t as r}from"./mdx-components-B3IZLuwi.js";import{D as i,J as a,K as o,N as s,U as c,X as l,Z as u,ct as d,et as f,h as p,kt as m,m as h,ot as g,st as _,w as v,z as y}from"./base-C2i83pMf.js";import{t as b}from"./createTypes-B8KhV2py.js";import{a as x,o as S,s as C,t as w}from"./render-CxckxL12.js";import{c as T,h as E}from"./dom-DifoZGze.js";import{t as D}from"./create-context-provider-DjkPAeNK.js";import{t as O}from"./csp-context-CWtt8QCj.js";import{t as k}from"./events-Cyj9xJix.js";import{t as A}from"./timeout-manager-iXPmDwAL.js";import{n as ee}from"./direction-context-D79sgFin.js";var j=`base-ui-disable-scrollbar`,M=`base-ui-scroll-area-content`,te=`.${j}{scrollbar-width:none}@supports not (scrollbar-width:none){.${j}::-webkit-scrollbar{display:none}}`,ne=`@supports (-webkit-backdrop-filter:none){@layer{.${M}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`;function N(e,t,n){if(!e)return 0;let r=(e.ownerDocument?.defaultView??window).getComputedStyle(e),i=`${t}${n===`x`?`Inline`:`Block`}`,a=Number.parseFloat(r[`${i}Start`])||0;return n===`x`&&t===`margin`?a*2:a+(Number.parseFloat(r[`${i}End`])||0)}function re(e,t){if(t<=0)return 0;let n=x(e,0,t),r=n,i=t-n,a=r<=1,o=i<=1;return a&&o?r<=i?0:t:a?0:o?t:n}function ie(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&`host`in n){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host||null}}return!1}function ae(e,t){return typeof e.getAnimations==`function`?e.getAnimations(t).filter(e=>{let t=e.effect?.getTiming();return t?.duration!==1/0&&t?.iterations!==1/0}):[]}var[oe,P]=D(`ScrollAreaRoot`),F=`--scroll-area-corner-height`,I=`--scroll-area-corner-width`,se=y(`<style>`),ce={x:0,y:0},le={width:0,height:0},ue={xStart:!1,xEnd:!1,yStart:!1,yEnd:!1},L={x:!0,y:!0,corner:!0};function R(e){let t=typeof e==`number`?{xStart:e,xEnd:e,yStart:e,yEnd:e}:e;return{xStart:Math.max(0,t?.xStart||0),xEnd:Math.max(0,t?.xEnd||0),yStart:Math.max(0,t?.yStart||0),yEnd:Math.max(0,t?.yEnd||0)}}function z(e){let t=u(()=>R(e.overflowEdgeThreshold)),n=S(),r=A(),i=A(),c=O(),[l,m]=f(!1),[y,b]=f(!1,{ownedWrite:!0}),[x,C]=f(!1,{ownedWrite:!0}),[T,E]=f(!1),[D,ee]=f(!1),[j,M]=f(le),[re,ae]=f(le),[P,z]=f(ue),[B,V]=f(L),H=null,U=null,W=null,G=null,K=null,q=null,de=null,J=null,fe=0,Y=0,pe=0,me=0,X=`vertical`,Z=ce,Q=null;function he(e){let t=e?C:b,n=e?r:i;t(!0),n.start(500,()=>{t(!1)})}function ge(e){let t=e.x-Z.x,n=e.y-Z.y;Z=e,n!==0&&he(!0),t!==0&&he(!1)}function _e(){let e=U;e&&Q===null&&(Q=e.style.scrollSnapType,e.style.scrollSnapType=`none`)}function ve(e){if(e.button!==0||J!==null&&(X===`vertical`?K:q)?.hasPointerCapture?.(J))return;J=e.pointerId,fe=e.clientY,Y=e.clientX,X=e.currentTarget?.getAttribute(`data-orientation`)===`horizontal`?`horizontal`:`vertical`;let t=U;t&&(pe=t.scrollTop,me=t.scrollLeft,_e()),(X===`vertical`?K:q)?.setPointerCapture?.(e.pointerId)}function ye(){let e=J;if(J=null,e!==null){(X===`vertical`?C:b)(!1);let t=X===`vertical`?K:q;t?.hasPointerCapture?.(e)&&t.releasePointerCapture?.(e)}Q!==null&&(U&&(U.style.scrollSnapType=Q),Q=null)}d(ye);function be(e){e.pointerId===J&&ye()}function xe(e){if(e.pointerId!==J)return;if(e.buttons%2==0){be(e);return}let t=U;if(!t)return;let n=X===`vertical`,r=n?K:q,i=n?W:G;if(!r||!i)return;let a=n?`y`:`x`,o=N(i,`padding`,a),s=N(r,`margin`,a),c=n?r.offsetHeight:r.offsetWidth,l=(n?i.offsetHeight:i.offsetWidth)-c-o-s,u=n?e.clientY-fe:e.clientX-Y,d=l<=0?0:u/l,f=n?t.scrollHeight:t.scrollWidth,p=n?t.clientHeight:t.clientWidth,m=(n?pe:me)+d*(f-p);n?t.scrollTop=m:t.scrollLeft=m,e.preventDefault(),he(n)}function Se(e){E(e.pointerType===`touch`)}function Ce(e){if(Se(e),e.pointerType!==`touch`){let t=ie(H,e.target);m(t)}}let we=()=>y()||x(),Te={get scrolling(){return we()},get hasOverflowX(){return!B().x},get hasOverflowY(){return!B().y},get overflowXStart(){return P().xStart},get overflowXEnd(){return P().xEnd},get overflowYStart(){return P().yStart},get overflowYEnd(){return P().yEnd},get cornerHidden(){return B().corner}},$={handlePointerDown:ve,handlePointerMove:xe,handlePointerUp:be,resetPointerDrag:ye,handleScroll:ge,disableViewportSnap:_e,cornerSize:j,setCornerSize:M,thumbSize:re,setThumbSize:ae,hasMeasuredScrollbar:D,setHasMeasuredScrollbar:ee,touchModality:T,getCornerElement:()=>de,setCornerElement:e=>{de=e},scrollingX:y,scrollingY:x,hovering:l,setHovering:m,getViewportElement:()=>U,setViewportElement:e=>{U=e},getScrollbarYElement:()=>W,setScrollbarYElement:e=>{W=e},getScrollbarXElement:()=>G,setScrollbarXElement:e=>{G=e},getThumbYElement:()=>K,setThumbYElement:e=>{K=e},getThumbXElement:()=>q,setThumbXElement:e=>{q=e},rootId:n,hiddenState:B,setHiddenState:V,overflowEdges:P,setOverflowEdges:z,viewportState:Te,overflowEdgeThreshold:t},Ee=()=>{let e=j();return{position:`relative`,[F]:`${e.height}px`,[I]:`${e.width}px`}},De=_(e,`ref`,`overflowEdgeThreshold`,`onPointerEnter`,`onPointerMove`,`onPointerDown`,`onPointerLeave`);return a(oe,{value:$,get children(){return[a(o,{get when(){return!c.disableStyleElements()},get children(){var e=p(se);return v(e,te+ne),h(()=>c.nonce(),t=>{s(e,`nonce`,t)}),e}}),a(w,g({defaultTag:`div`,state:Te,role:`presentation`,get"data-hovering"(){return l()},get"data-scrolling"(){return we()},get"data-has-overflow-x"(){return!B().x},get"data-has-overflow-y"(){return!B().y},get"data-overflow-x-start"(){return P().xStart},get"data-overflow-x-end"(){return P().xEnd},get"data-overflow-y-start"(){return P().yStart},get"data-overflow-y-end"(){return P().yEnd}},De,{ref:[e.ref,e=>{H=e}],get onPointerEnter(){return k(e.onPointerEnter,Ce)},get onPointerMove(){return k(e.onPointerMove,Ce)},get onPointerDown(){return k(e.onPointerDown,Se)},get onPointerLeave(){return k(e.onPointerLeave,()=>{m(!1)})},get baseStyle(){return Ee()}}))]}})}var B=`--scroll-area-thumb-height`,V=`--scroll-area-thumb-width`,[H,U]=D(`ScrollAreaViewport`),W=[`--scroll-area-overflow-x-start`,`--scroll-area-overflow-x-end`,`--scroll-area-overflow-y-start`,`--scroll-area-overflow-y-end`],G=()=>{},K=!1;function q(){if(!(K||E())){if(typeof CSS<`u`&&`registerProperty`in CSS)for(let e of W)try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}K=!0}}function de(e){let t=e.clientHeight>=e.scrollHeight,n=e.clientWidth>=e.scrollWidth;return{y:t,x:n,corner:t||n}}function J(e,t){for(let n in t)if(e[n]!==t[n])return t;return e}function fe(e,t,n,r,i,a,o){let s=x(n,0,r),c=n-s,l=Math.max(16,a*i/(i+Math.abs(c)));return e.style.setProperty(t,c?`${l}px`:``),(r?s/r*o:0)+(c>0?a-l:0)}function Y(e){let t=P(),n=ee(),[r,i]=f(null),o=!0,s=[NaN,NaN,NaN,NaN],c=A(),u=A();function d(){let e=t.getViewportElement(),r=t.getScrollbarYElement(),i=t.getScrollbarXElement(),a=t.getThumbYElement(),o=t.getThumbXElement(),c=t.getCornerElement();if(!e)return;let l=e.scrollHeight,u=e.scrollWidth,d=e.clientHeight,f=e.clientWidth,p=e.scrollTop,h=e.scrollLeft,g=Number.isNaN(s[0]);if(s[0]=d,s[1]=l,s[2]=f,s[3]=u,g&&t.setHasMeasuredScrollbar(!0),l===0||u===0)return;let _=m(n),v=m(t.cornerSize),y=m(t.overflowEdgeThreshold),b=de(e),x=b.y,S=b.x,C=f/u,w=d/l,T=Math.max(0,u-f),E=Math.max(0,l-d),D=0,O=0;S||(D=re(_===`rtl`?-h:h,T),O=T-D);let k=x?0:re(p,E),A=x?0:E-k,ee=S?0:f,j=x?0:d,M=0,te=0;!S&&!x&&(M=r?.offsetWidth||0,te=i?.offsetHeight||0);let ne=v.width===0&&v.height===0,ie=ne?M:0,ae=ne?te:0,oe=N(i,`padding`,`x`),P=N(r,`padding`,`y`),F=N(o,`margin`,`x`),I=N(a,`margin`,`y`),se=ee-oe-F,ce=j-P-I,le=i?Math.min(i.offsetWidth-ie,se):se,ue=r?Math.min(r.offsetHeight-ae,ce):ce,L=Math.max(16,le*C),R=Math.max(16,ue*w);if(t.setThumbSize(e=>J(e,{width:L,height:R})),r&&a){let e=fe(a,B,p,E,l,R,r.offsetHeight-R-P-I);a.style.transform=`translate3d(0,${e}px,0)`}if(i&&o){let e=i.offsetWidth-L-oe-F,t=fe(o,V,_===`rtl`?-h:h,T,u,L,e);o.style.transform=`translate3d(${_===`rtl`?-t:t}px,0,0)`}let z=[D,O,k,A];W.forEach((t,n)=>{e.style.setProperty(t,`${z[n]}px`)}),c&&t.setCornerSize(e=>J(e,{width:M,height:te})),t.setHiddenState(e=>J(e,b));let H={xStart:!S&&D>y.xStart,xEnd:!S&&O>y.xEnd,yStart:!x&&k>y.yStart,yEnd:!x&&A>y.yEnd};t.setOverflowEdges(e=>J(e,H))}l(()=>r(),e=>{if(q(),!e)return;e.matches?.(`:hover`)&&t.setHovering(!0);let n=!0,r;if(typeof ResizeObserver<`u`){let t=!1;r=new ResizeObserver(()=>{!t&&(t=!0,s[0]===e.clientHeight&&s[1]===e.scrollHeight&&s[2]===e.clientWidth&&s[3]===e.scrollWidth)||d()}),r.observe(e)}return u.start(0,()=>{if(!n||typeof e.getAnimations!=`function`)return;let t=ae(e,{subtree:!0});t.length!==0&&Promise.allSettled(t.map(e=>e.finished.then(G))).then(()=>{n&&d()}).catch(()=>{})}),()=>{n=!1,r?.disconnect(),u.clear(),t.getViewportElement()===e&&t.setViewportElement(null)}}),l(()=>({el:r(),hidden:t.hiddenState(),dir:n(),xStart:t.overflowEdgeThreshold().xStart,xEnd:t.overflowEdgeThreshold().xEnd,yStart:t.overflowEdgeThreshold().yStart,yEnd:t.overflowEdgeThreshold().yEnd}),({el:e})=>{if(!e)return;let t=!1;return queueMicrotask(()=>{t||d()}),()=>{t=!0}});function p(){o=!1}function h(){let e=t.getViewportElement();e&&(d(),(m(t.touchModality)||!o)&&t.handleScroll({x:e.scrollLeft,y:e.scrollTop}),c.start(100,()=>{o=!0}))}let v=_(e,`ref`,`onScroll`,`onWheel`,`onPointerMove`,`onPointerEnter`,`onKeyDown`);return a(H,{value:{computeThumbPosition:d},get children(){return a(w,g({defaultTag:`div`,get state(){return t.viewportState},get"data-id"(){return`${t.rootId()}-viewport`},get tabindex(){return t.hiddenState().x&&t.hiddenState().y?-1:0},get"data-scrolling"(){return t.scrollingX()||t.scrollingY()},get"data-has-overflow-x"(){return!t.hiddenState().x},get"data-has-overflow-y"(){return!t.hiddenState().y},get"data-overflow-x-start"(){return t.overflowEdges().xStart},get"data-overflow-x-end"(){return t.overflowEdges().xEnd},get"data-overflow-y-start"(){return t.overflowEdges().yStart},get"data-overflow-y-end"(){return t.overflowEdges().yEnd}},v,{ref:[e.ref,e=>{let n=e;t.setViewportElement(n),i(n)}],get onScroll(){return k(e.onScroll,h)},get onWheel(){return k(e.onWheel,p)},get onPointerMove(){return k(e.onPointerMove,p)},get onPointerEnter(){return k(e.onPointerEnter,p)},get onKeyDown(){return k(e.onKeyDown,p)},baseClass:j,baseStyle:{overflow:`scroll`}}))}})}var[pe,me]=D(`ScrollAreaScrollbar`);function X(e){let t=P(),n=ee(),r=()=>e.orientation??`vertical`,o=()=>r()===`vertical`,s=()=>!!e.keepMounted,[c,u]=f(null),d=()=>!t.hasMeasuredScrollbar()&&!s(),p=()=>o()?t.hiddenState().y:t.hiddenState().x,h=()=>s()||!p(),v=()=>o()?t.scrollingY():t.scrollingX();l(()=>({el:c(),isVertical:o(),rendered:h()}),({el:e,isVertical:n,rendered:r})=>{if(e&&r)return n?t.setScrollbarYElement(e):t.setScrollbarXElement(e),()=>{t.resetPointerDrag(),n&&t.getScrollbarYElement()===e?t.setScrollbarYElement(null):!n&&t.getScrollbarXElement()===e&&t.setScrollbarXElement(null)}}),l(()=>({el:c(),rendered:h(),isVertical:o(),dir:n()}),({el:e,rendered:n,isVertical:r,dir:i})=>{if(!n||!e)return;let a=e=>{let n=t.getViewportElement();if(!n||e.ctrlKey)return;let a=!r,o=a?`scrollLeft`:`scrollTop`,s=a?e.deltaX:e.deltaY;if(s===0)return;let c=a?n.scrollWidth-n.clientWidth:n.scrollHeight-n.clientHeight,l=a&&i===`rtl`?-c:0,u=a&&i===`rtl`?0:c,d=n[o];d<=l&&s<0||d>=u&&s>0||(e.preventDefault(),n[o]=Math.min(u,Math.max(l,d+s)),t.handleScroll({x:n.scrollLeft,y:n.scrollTop}))};return e.addEventListener(`wheel`,a,{passive:!1}),()=>{e.removeEventListener(`wheel`,a)}});function y(e){if(e.button!==0)return;let r=m(o),i=T(e),a=r?t.getThumbYElement():t.getThumbXElement();if(a&&ie(a,i))return;let s=t.getViewportElement();if(!s)return;let c=r?t.getScrollbarYElement():t.getScrollbarXElement();if(!a||!c)return;let l=r?`y`:`x`,u=N(a,`margin`,l),d=N(c,`padding`,l),f=r?a.offsetHeight:a.offsetWidth,p=c.getBoundingClientRect(),h=r?e.clientY-p.top-f/2-d+u/2:e.clientX-p.left-f/2-d+u/2,g=r?s.scrollHeight:s.scrollWidth,_=r?s.clientHeight:s.clientWidth,v=(r?c.offsetHeight:c.offsetWidth)-f-d-u;if(v<=0)return;let y=h/v,b=g-_,x=m(n);t.disableViewportSnap(),r?s.scrollTop=y*b:s.scrollLeft=x===`rtl`?-(1-y)*b:y*b,t.handleScroll({x:s.scrollLeft,y:s.scrollTop}),t.handlePointerDown(e)}let b=C(t.viewportState,{get scrolling(){return v()},get hovering(){return t.hovering()},get orientation(){return r()}}),x=()=>{let e=o(),n=t.thumbSize();return{position:`absolute`,"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`,visibility:d()?`hidden`:void 0,...e?{top:0,bottom:`var(${F})`,"inset-inline-end":0,[B]:`${n.height}px`}:{"inset-inline-start":0,"inset-inline-end":`var(${I})`,bottom:0,[V]:`${n.width}px`}}},S=_(e,`ref`,`orientation`,`keepMounted`,`onPointerDown`,`onMouseDown`,`onPointerUp`,`onPointerCancel`);return i(()=>i(()=>!!h())()?a(pe,{value:{orientation:r},get children(){return a(w,g({defaultTag:`div`,state:b,get"data-id"(){return`${t.rootId()}-scrollbar`},"aria-hidden":`true`,get"data-orientation"(){return r()},get"data-hovering"(){return t.hovering()},get"data-scrolling"(){return v()},get"data-has-overflow-x"(){return!t.hiddenState().x},get"data-has-overflow-y"(){return!t.hiddenState().y},get"data-overflow-x-start"(){return t.overflowEdges().xStart},get"data-overflow-x-end"(){return t.overflowEdges().xEnd},get"data-overflow-y-start"(){return t.overflowEdges().yStart},get"data-overflow-y-end"(){return t.overflowEdges().yEnd}},S,{ref:[e.ref,e=>{u(e)}],get onPointerDown(){return k(e.onPointerDown,y)},get onMouseDown(){return k(e.onMouseDown,e=>{e.preventDefault()})},get onPointerUp(){return k(e.onPointerUp,t.handlePointerUp)},get onPointerCancel(){return k(e.onPointerCancel,t.handlePointerUp)},get baseStyle(){return x()}}))}}):void 0)}function Z(e){let{computeThumbPosition:t}=U(),n=P(),[r,i]=f(null),o=m(n.hasMeasuredScrollbar);l(()=>r(),e=>{if(typeof ResizeObserver>`u`||!e)return;let n=!1,r=new ResizeObserver(()=>{!n&&(n=!0,!o)||t()});return r.observe(e),()=>{r.disconnect()}});let s=_(e,`ref`);return a(w,g({defaultTag:`div`,get state(){return n.viewportState},role:`presentation`,get"data-scrolling"(){return n.scrollingX()||n.scrollingY()},get"data-has-overflow-x"(){return!n.hiddenState().x},get"data-has-overflow-y"(){return!n.hiddenState().y},get"data-overflow-x-start"(){return n.overflowEdges().xStart},get"data-overflow-x-end"(){return n.overflowEdges().xEnd},get"data-overflow-y-start"(){return n.overflowEdges().yStart},get"data-overflow-y-end"(){return n.overflowEdges().yEnd}},s,{ref:[e.ref,e=>{i(e)}],baseClass:M,baseStyle:{"min-width":`100%`,display:`table`}}))}function Q(e){let t=P(),n=me(),r=null,i=()=>n.orientation()===`vertical`,o=()=>i()?t.scrollingY():t.scrollingX();l(i,e=>{if(r)return e?t.setThumbYElement(r):t.setThumbXElement(r),()=>{e&&t.getThumbYElement()===r?t.setThumbYElement(null):!e&&t.getThumbXElement()===r&&t.setThumbXElement(null)}}),d(()=>{r&&=(t.getThumbYElement()===r&&t.setThumbYElement(null),t.getThumbXElement()===r&&t.setThumbXElement(null),null)});let s={get scrolling(){return o()},get orientation(){return n.orientation()}},c=()=>({visibility:t.hasMeasuredScrollbar()?void 0:`hidden`,...i()?{height:`var(${B})`}:{width:`var(${V})`}}),u=_(e,`ref`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`);return a(w,g({defaultTag:`div`,state:s,get"data-orientation"(){return n.orientation()},get"data-scrolling"(){return o()}},u,{ref:[e.ref,e=>{r=e,m(i)?t.setThumbYElement(r):t.setThumbXElement(r)}],get onPointerDown(){return k(e.onPointerDown,t.handlePointerDown)},get onPointerMove(){return k(e.onPointerMove,t.handlePointerMove)},get onPointerUp(){return k(e.onPointerUp,t.handlePointerUp)},get onPointerCancel(){return k(e.onPointerCancel,t.handlePointerUp)},get baseStyle(){return c()}}))}function he(e){let t=P(),n=null,r=()=>!t.hiddenState().corner;l(r,e=>{!e&&n&&t.getCornerElement()===n&&t.setCornerElement(null)}),d(()=>{n&&t.getCornerElement()===n&&t.setCornerElement(null)});let o=()=>{let e=t.cornerSize();return{position:`absolute`,bottom:0,"inset-inline-end":0,width:`${e.width}px`,height:`${e.height}px`}},s=_(e,`ref`);return i(()=>i(()=>!!r())()?a(w,g({defaultTag:`div`,"aria-hidden":`true`},s,{ref:[e.ref,e=>{n=e,t.setCornerElement(n)}],get baseStyle(){return o()}})):void 0)}var ge=y(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),_e=y(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function ve(){return a(z,{class:`h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950`,get children(){return[a(Y,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return a(Z,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[p(ge),p(_e)]}})}}),a(X,{class:`m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return a(Q,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var ye=y(`<ul class="m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0">`),be=y(`<li class="flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400">`),xe=Array.from({length:100},(e,t)=>t+1);function Se(){return a(z,{class:`h-80 w-80 max-w-[calc(100vw-8rem)]`,get children(){return[a(Y,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return a(Z,{class:`pt-3 pr-6 pb-6 pl-3`,get children(){var e=p(ye);return v(e,a(c,{each:xe,children:e=>(()=>{var t=p(be);return v(t,e),t})()})),e}})}}),a(X,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,get children(){return a(Q,{class:`w-full bg-neutral-950 dark:bg-white`})}}),a(X,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,orientation:`horizontal`,get children(){return a(Q,{class:`w-full bg-neutral-950 dark:bg-white`})}}),a(he,{})]}})}var Ce=y(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),we=y(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function Te(){return a(z,{class:`h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white`,get children(){return[a(Y,{class:`h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat`,get children(){return a(Z,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[p(Ce),p(we)]}})}}),a(X,{class:`m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return a(Q,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var $=b(`# Scroll Area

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
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaViewportState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaScrollbarState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Scrollbar Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the scrollbar. |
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
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaContentState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaThumbState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Thumb Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the scrollbar. |
| data-scrolling | - | Present when the user scrolls inside the scroll area. |

### Corner

A small rectangular area that appears at the intersection of horizontal and vertical scrollbars.
Renders a \`<div>\` element.

**Corner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ScrollAreaCornerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ScrollAreaCornerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ScrollAreaCornerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |
`,[`Root`,`Viewport`,`Scrollbar`,`Content`,`Thumb`,`Corner`]);function Ee(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Oe(`Demo`,!0),o||Oe(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(ve,{}),title:`ScrollArea.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[n(a.strong,{children:[`Wrap the content in `,t(a.code,{children:`<ScrollArea.Content>`})]}),`: This part updates the scrollbars when the content changes size, and keeps scrolling fast in Safari when the scroll area contains many elements.`]}),`
`]}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`both-scrollbars`,children:`Both scrollbars`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`<ScrollArea.Corner>`}),` to prevent the scrollbars from intersecting.`]}),`
`,t(s,{preview:t(Se,{}),title:`ScrollAreaBoth.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`gradient-scroll-fade`,children:`Gradient scroll fade`}),`
`,t(a.p,{children:`Use the viewport overflow CSS variables to drive a CSS mask, which gradually increases the fade as the user scrolls away from the edges.`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Viewport</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  mask-image</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">linear-gradient</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1k5ro0">    to</span><span class="__shiki_1xjoh3"> bottom</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transparent</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    black</span><span class="__shiki_1xjoh3"> min</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">)),</span></span>
<span class="line"><span class="__shiki_1xjoh3">    black</span><span class="__shiki_1xjoh3"> calc</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1k5ro0">%</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> min</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">var</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">--scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1k5ro0">px</span><span class="__shiki_1zt9fc">))),</span></span>
<span class="line"><span class="__shiki_1xjoh3">    transparent</span><span class="__shiki_1xjoh3"> 100</span><span class="__shiki_1k5ro0">%</span></span>
<span class="line"><span class="__shiki_1zt9fc">  );</span></span>
<span class="line"><span class="__shiki_1xjoh3">  mask-repeat</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">no-repeat</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Viewport {
  mask-image: linear-gradient(
    to bottom,
    transparent 0,
    black min(40px, var(--scroll-area-overflow-y-start, 0px)),
    black calc(100% - min(40px, var(--scroll-area-overflow-y-end, 40px))),
    transparent 100%
  );
  mask-repeat: no-repeat;
}`,title:`scroll-area.module.css`}),`
`,n(a.p,{children:[`For SSR, both `,t(a.code,{children:`var()`}),` calls need a fallback so the mask is visible before the overflow CSS variables hydrate. Without one, the whole `,t(a.code,{children:`mask-image`}),` value is invalid until then.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-start, 0px);</span></span>
<span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-end, 40px);</span></span></code></pre>`,lang:`css`,code:`var(--scroll-area-overflow-y-start, 0px);
var(--scroll-area-overflow-y-end, 40px);`,title:`SSR fallback`}),`
`,n(a.p,{children:[`When the fade is applied to `,t(a.code,{children:`<ScrollArea.Viewport>`}),` itself, the variables can be used directly. However, inheritance to children is disabled, so they must explicitly opt-in using the `,t(a.code,{children:`inherit`}),` keyword.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Child</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Child {
  --scroll-area-overflow-y-start: inherit;
  --scroll-area-overflow-y-end: inherit;
}`,title:`Child element opt-in`}),`
`,t(s,{preview:t(Te,{}),title:`ScrollAreaScrollFade.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`viewport`,children:`Viewport`}),`
`,t($.Viewport,{}),`
`,t(a.h3,{id:`content`,children:`Content`}),`
`,t($.Content,{}),`
`,t(a.h3,{id:`scrollbar`,children:`Scrollbar`}),`
`,t($.Scrollbar,{}),`
`,t(a.h3,{id:`thumb`,children:`Thumb`}),`
`,t($.Thumb,{}),`
`,t(a.h3,{id:`corner`,children:`Corner`}),`
`,t($.Corner,{})]})}function De(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Ee,e)})):Ee(e)}function Oe(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ke=e=>t(De,Object.assign({frontmatter:je,headings:Me,routePath:`/components/scroll-area`,path:`components/scroll-area/index`},e)),Ae={info:{title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`},metadata:{title:`Scroll Area — @subf/ui`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,links:[{rel:`alternate`,href:`/preview/fix-drawer-nested-transition/components/scroll-area.md`}]}},je={title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,package:`@subf/ui/scroll-area`,baseUi:`https://base-ui.com/react/components/scroll-area`},Me=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Both scrollbars`,slug:`both-scrollbars`},{depth:3,text:`Gradient scroll fade`,slug:`gradient-scroll-fade`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Scrollbar`,slug:`scrollbar`},{depth:3,text:`Thumb`,slug:`thumb`},{depth:3,text:`Corner`,slug:`corner`}];export{ke as default,je as frontmatter,Me as headings,Ae as route};