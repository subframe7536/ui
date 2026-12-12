import{c as e,o as t,s as n,t as r}from"./mdx-components-NfmNhght.js";import{$ as i,D as a,N as o,Nt as s,Q as c,U as l,X as u,ft as d,h as f,lt as p,m,q as h,rt as g,ut as _,w as v,z as y}from"./base-C12oLAEZ.js";import{t as b}from"./createTypes-DtkK-bWE.js";import{Ar as x,Cr as S,Ir as C,N as w,Or as T,Yn as E,fr as D,kr as O,nr as k,ut as A}from"./DocsLayout-Bl9TTGL0.js";import{t as ee}from"./csp-context-BWPf5Kdx.js";var j=`base-ui-disable-scrollbar`,M=`base-ui-scroll-area-content`,te=`.${j}{scrollbar-width:none}@supports not (scrollbar-width:none){.${j}::-webkit-scrollbar{display:none}}`,ne=`@supports (-webkit-backdrop-filter:none){@layer{.${M}{--scroll-area-overflow-x-start:initial;--scroll-area-overflow-x-end:initial;--scroll-area-overflow-y-start:initial;--scroll-area-overflow-y-end:initial}}}`;function N(e,t,n){if(!e)return 0;let r=(e.ownerDocument?.defaultView??window).getComputedStyle(e),i=`${t}${n===`x`?`Inline`:`Block`}`,a=Number.parseFloat(r[`${i}Start`])||0;return n===`x`&&t===`margin`?a*2:a+(Number.parseFloat(r[`${i}End`])||0)}function P(e,t){if(t<=0)return 0;let n=T(e,0,t),r=n,i=t-n,a=r<=1,o=i<=1;return a&&o?r<=i?0:t:a?0:o?t:n}function re(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&`host`in n){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host||null}}return!1}function ie(e,t){return typeof e.getAnimations==`function`?e.getAnimations(t).filter(e=>{let t=e.effect?.getTiming();return t?.duration!==1/0&&t?.iterations!==1/0}):[]}var[ae,F]=C(`ScrollAreaRoot`),oe=`--scroll-area-corner-height`,se=`--scroll-area-corner-width`,ce=y(`<style>`),I=new WeakMap;function le(e,t,n,r){let i=I.get(e);i||(i=new Map,I.set(e,i));let a=i.get(t);return a?(a.waiters.push({id:n,setIsOwner:r}),r(!1)):(i.set(t,{owner:n,waiters:[]}),r(!0)),()=>{let r=I.get(e),i=r?.get(t);if(r&&i){if(i.owner===n){let n=i.waiters.shift();n?(i.owner=n.id,n.setIsOwner(!0)):(r.delete(t),r.size===0&&I.delete(e))}else{let e=i.waiters.findIndex(e=>e.id===n);e!==-1&&i.waiters.splice(e,1)}}}}var ue={x:0,y:0},L={width:0,height:0},R={xStart:!1,xEnd:!1,yStart:!1,yEnd:!1},de={x:!0,y:!0,corner:!0};function fe(e){let t=typeof e==`number`?{xStart:e,xEnd:e,yStart:e,yEnd:e}:e;return{xStart:Math.max(0,t?.xStart||0),xEnd:Math.max(0,t?.xEnd||0),yStart:Math.max(0,t?.yStart||0),yEnd:Math.max(0,t?.yEnd||0)}}function z(e){let t=i(()=>fe(e.overflowEdgeThreshold)),n=O(),r=w(),s=w(),l=ee(),[y,b]=g(!1),[x,C]=g(!1,{ownedWrite:!0}),[T,E]=g(!1,{ownedWrite:!0}),[k,A]=g(!1),[j,M]=g(!1),[P,ie]=g(L),[F,I]=g(L),[z,B]=g(R),[V,pe]=g(de),me=null,[he,ge]=g(null),[_e,ve]=g(!0),ye=Symbol(`scroll-area-style`);c(()=>[l.disableStyleElements(),l.nonce()??``,he()],([e,t,n])=>{if(e){ve(!1);return}if(!n)return;let r=n.getRootNode();if(r.nodeType!==9&&r.nodeType!==11)ve(!0);else return le(r,t,ye,ve)});let H=null,U=null,W=null,G=null,K=null,q=null,J=null,Y=0,be=0,xe=0,Se=0,X=`vertical`,Ce=ue,Z=null;function we(e){let t=e?E:C,n=e?r:s;t(!0),n.start(500,()=>{t(!1)})}function Te(e){let t=e.x-Ce.x,n=e.y-Ce.y;Ce=e,n!==0&&we(!0),t!==0&&we(!1)}function Ee(){let e=H;e&&Z===null&&(Z=e.style.scrollSnapType,e.style.scrollSnapType=`none`)}function De(e){if(e.button!==0||J!==null&&(X===`vertical`?G:K)?.hasPointerCapture?.(J))return;J=e.pointerId,Y=e.clientY,be=e.clientX,X=e.currentTarget?.getAttribute(`data-orientation`)===`horizontal`?`horizontal`:`vertical`;let t=H;t&&(xe=t.scrollTop,Se=t.scrollLeft,Ee()),(X===`vertical`?G:K)?.setPointerCapture?.(e.pointerId)}function Oe(){let e=J;if(J=null,e!==null){(X===`vertical`?E:C)(!1);let t=X===`vertical`?G:K;t?.hasPointerCapture?.(e)&&t.releasePointerCapture?.(e)}Z!==null&&(H&&(H.style.scrollSnapType=Z),Z=null)}d(Oe);function Q(e){e.pointerId===J&&Oe()}function ke(e){if(e.pointerId!==J)return;if(e.buttons%2==0){Q(e);return}let t=H;if(!t)return;let n=X===`vertical`,r=n?G:K,i=n?U:W;if(!r||!i)return;let a=n?`y`:`x`,o=N(i,`padding`,a),s=N(r,`margin`,a),c=n?r.offsetHeight:r.offsetWidth,l=(n?i.offsetHeight:i.offsetWidth)-c-o-s,u=n?e.clientY-Y:e.clientX-be,d=l<=0?0:u/l,f=n?t.scrollHeight:t.scrollWidth,p=n?t.clientHeight:t.clientWidth,m=(n?xe:Se)+d*(f-p);n?t.scrollTop=m:t.scrollLeft=m,e.preventDefault(),we(n)}function Ae(e){A(e.pointerType===`touch`)}function $(e){if(Ae(e),e.pointerType!==`touch`){let t=re(me,e.target);b(t)}}let je=()=>x()||T(),Me={get scrolling(){return je()},get hasOverflowX(){return!V().x},get hasOverflowY(){return!V().y},get overflowXStart(){return z().xStart},get overflowXEnd(){return z().xEnd},get overflowYStart(){return z().yStart},get overflowYEnd(){return z().yEnd},get cornerHidden(){return V().corner}},Ne={handlePointerDown:De,handlePointerMove:ke,handlePointerUp:Q,resetPointerDrag:Oe,handleScroll:Te,disableViewportSnap:Ee,cornerSize:P,setCornerSize:ie,thumbSize:F,setThumbSize:I,hasMeasuredScrollbar:j,setHasMeasuredScrollbar:M,touchModality:k,getCornerElement:()=>q,setCornerElement:e=>{q=e},scrollingX:x,scrollingY:T,hovering:y,setHovering:b,getViewportElement:()=>H,setViewportElement:e=>{H=e},getScrollbarYElement:()=>U,setScrollbarYElement:e=>{U=e},getScrollbarXElement:()=>W,setScrollbarXElement:e=>{W=e},getThumbYElement:()=>G,setThumbYElement:e=>{G=e},getThumbXElement:()=>K,setThumbXElement:e=>{K=e},rootId:n,hiddenState:V,setHiddenState:pe,overflowEdges:z,setOverflowEdges:B,viewportState:Me,overflowEdgeThreshold:t},Pe=()=>{let e=P();return{position:`relative`,[oe]:`${e.height}px`,[se]:`${e.width}px`}},Fe=_(e,`ref`,`overflowEdgeThreshold`,`onPointerEnter`,`onPointerMove`,`onPointerDown`,`onPointerLeave`);return u(ae,{value:Ne,get children(){return[u(h,{get when(){return a(()=>!l.disableStyleElements())()&&_e()},get children(){var e=f(ce);return v(e,te+ne),m(()=>l.nonce(),t=>{o(e,`nonce`,t)}),e}}),u(S,p({defaultTag:`div`,state:Me,role:`presentation`,get"data-hovering"(){return y()},get"data-scrolling"(){return je()},get"data-has-overflow-x"(){return!V().x},get"data-has-overflow-y"(){return!V().y},get"data-overflow-x-start"(){return z().xStart},get"data-overflow-x-end"(){return z().xEnd},get"data-overflow-y-start"(){return z().yStart},get"data-overflow-y-end"(){return z().yEnd}},Fe,{ref:[e.ref,e=>{let t=e??null;me=t,ge(t)}],get onPointerEnter(){return D(e.onPointerEnter,$)},get onPointerMove(){return D(e.onPointerMove,$)},get onPointerDown(){return D(e.onPointerDown,Ae)},get onPointerLeave(){return D(e.onPointerLeave,()=>{b(!1)})},get baseStyle(){return Pe()}}))]}})}var B=`--scroll-area-thumb-height`,V=`--scroll-area-thumb-width`,[pe,me]=C(`ScrollAreaViewport`),he=[`--scroll-area-overflow-x-start`,`--scroll-area-overflow-x-end`,`--scroll-area-overflow-y-start`,`--scroll-area-overflow-y-end`],ge=()=>{},_e=!1;function ve(){if(!(_e||k())){if(typeof CSS<`u`&&`registerProperty`in CSS)for(let e of he)try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}_e=!0}}function ye(e){let t=e.clientHeight>=e.scrollHeight,n=e.clientWidth>=e.scrollWidth;return{y:t,x:n,corner:t||n}}function H(e,t){for(let n in t)if(e[n]!==t[n])return t;return e}function U(e,t,n,r,i,a,o){let s=T(n,0,r),c=n-s,l=Math.max(16,a*i/(i+Math.abs(c)));return e.style.setProperty(t,c?`${l}px`:``),(r?s/r*o:0)+(c>0?a-l:0)}function W(e){let t=F(),n=A(),[r,i]=g(null),a=!0,o=[NaN,NaN,NaN,NaN],l=w(),d=w();function f(){let e=t.getViewportElement(),r=t.getScrollbarYElement(),i=t.getScrollbarXElement(),a=t.getThumbYElement(),c=t.getThumbXElement(),l=t.getCornerElement();if(!e)return;let u=e.scrollHeight,d=e.scrollWidth,f=e.clientHeight,p=e.clientWidth,m=e.scrollTop,h=e.scrollLeft,g=Number.isNaN(o[0]);if(o[0]=f,o[1]=u,o[2]=p,o[3]=d,g&&t.setHasMeasuredScrollbar(!0),u===0||d===0)return;let _=s(n),v=s(t.cornerSize),y=s(t.overflowEdgeThreshold),b=ye(e),x=b.y,S=b.x,C=p/d,w=f/u,T=Math.max(0,d-p),E=Math.max(0,u-f),D=0,O=0;S||(D=P(_===`rtl`?-h:h,T),O=T-D);let k=x?0:P(m,E),A=x?0:E-k,ee=S?0:p,j=x?0:f,M=0,te=0;!S&&!x&&(M=r?.offsetWidth||0,te=i?.offsetHeight||0);let ne=v.width===0&&v.height===0,re=ne?M:0,ie=ne?te:0,ae=N(i,`padding`,`x`),F=N(r,`padding`,`y`),oe=N(c,`margin`,`x`),se=N(a,`margin`,`y`),ce=ee-ae-oe,I=j-F-se,le=i?Math.min(i.offsetWidth-re,ce):ce,ue=r?Math.min(r.offsetHeight-ie,I):I,L=Math.max(16,le*C),R=Math.max(16,ue*w);if(t.setThumbSize(e=>H(e,{width:L,height:R})),r&&a){let e=U(a,B,m,E,u,R,r.offsetHeight-R-F-se);a.style.transform=`translate3d(0,${e}px,0)`}if(i&&c){let e=i.offsetWidth-L-ae-oe,t=U(c,V,_===`rtl`?-h:h,T,d,L,e);c.style.transform=`translate3d(${_===`rtl`?-t:t}px,0,0)`}let de=[D,O,k,A];he.forEach((t,n)=>{e.style.setProperty(t,`${de[n]}px`)}),l&&t.setCornerSize(e=>H(e,{width:M,height:te})),t.setHiddenState(e=>H(e,b));let fe={xStart:!S&&D>y.xStart,xEnd:!S&&O>y.xEnd,yStart:!x&&k>y.yStart,yEnd:!x&&A>y.yEnd};t.setOverflowEdges(e=>H(e,fe))}c(()=>r(),e=>{if(ve(),!e)return;let n=!0;queueMicrotask(()=>{n&&e.matches?.(`:hover`)&&t.setHovering(!0)});let r;if(typeof ResizeObserver<`u`){let t=!1;r=new ResizeObserver(()=>{!t&&(t=!0,o[0]===e.clientHeight&&o[1]===e.scrollHeight&&o[2]===e.clientWidth&&o[3]===e.scrollWidth)||f()}),r.observe(e)}return d.start(0,()=>{if(!n||typeof e.getAnimations!=`function`)return;let t=ie(e,{subtree:!0});t.length!==0&&Promise.allSettled(t.map(e=>e.finished.then(ge))).then(()=>{n&&f()}).catch(()=>{})}),()=>{n=!1,r?.disconnect(),d.clear(),t.getViewportElement()===e&&t.setViewportElement(null)}}),c(()=>({el:r(),hidden:t.hiddenState(),dir:n(),xStart:t.overflowEdgeThreshold().xStart,xEnd:t.overflowEdgeThreshold().xEnd,yStart:t.overflowEdgeThreshold().yStart,yEnd:t.overflowEdgeThreshold().yEnd}),({el:e})=>{if(!e)return;let t=!1;return queueMicrotask(()=>{t||f()}),()=>{t=!0}});function m(){a=!1}function h(){let e=t.getViewportElement();e&&(f(),(s(t.touchModality)||!a)&&t.handleScroll({x:e.scrollLeft,y:e.scrollTop}),l.start(100,()=>{a=!0}))}let v=_(e,`ref`,`onScroll`,`onWheel`,`onPointerMove`,`onPointerEnter`,`onKeyDown`);return u(pe,{value:{computeThumbPosition:f},get children(){return u(S,p({defaultTag:`div`,get state(){return t.viewportState},get"data-id"(){return`${t.rootId()}-viewport`},get tabindex(){return t.hiddenState().x&&t.hiddenState().y?-1:0},get"data-scrolling"(){return t.scrollingX()||t.scrollingY()},get"data-has-overflow-x"(){return!t.hiddenState().x},get"data-has-overflow-y"(){return!t.hiddenState().y},get"data-overflow-x-start"(){return t.overflowEdges().xStart},get"data-overflow-x-end"(){return t.overflowEdges().xEnd},get"data-overflow-y-start"(){return t.overflowEdges().yStart},get"data-overflow-y-end"(){return t.overflowEdges().yEnd}},v,{ref:[e.ref,e=>{let n=e;t.setViewportElement(n),i(n)}],get onScroll(){return D(e.onScroll,h)},get onWheel(){return D(e.onWheel,m)},get onPointerMove(){return D(e.onPointerMove,m)},get onPointerEnter(){return D(e.onPointerEnter,m)},get onKeyDown(){return D(e.onKeyDown,m)},baseClass:j,baseStyle:{overflow:`scroll`}}))}})}var[G,K]=C(`ScrollAreaScrollbar`);function q(e){let t=F(),n=A(),r=()=>e.orientation??`vertical`,i=()=>r()===`vertical`,o=()=>!!e.keepMounted,[l,d]=g(null),f=()=>!t.hasMeasuredScrollbar()&&!o(),m=()=>i()?t.hiddenState().y:t.hiddenState().x,h=()=>o()||!m(),v=()=>i()?t.scrollingY():t.scrollingX();c(()=>({el:l(),isVertical:i(),rendered:h()}),({el:e,isVertical:n,rendered:r})=>{if(e&&r)return n?t.setScrollbarYElement(e):t.setScrollbarXElement(e),()=>{t.resetPointerDrag(),n&&t.getScrollbarYElement()===e?t.setScrollbarYElement(null):!n&&t.getScrollbarXElement()===e&&t.setScrollbarXElement(null)}}),c(()=>({el:l(),rendered:h(),isVertical:i(),dir:n()}),({el:e,rendered:n,isVertical:r,dir:i})=>{if(!n||!e)return;let a=e=>{let n=t.getViewportElement();if(!n||e.ctrlKey)return;let a=!r,o=a?`scrollLeft`:`scrollTop`,s=a?e.deltaX:e.deltaY;if(s===0)return;let c=a?n.scrollWidth-n.clientWidth:n.scrollHeight-n.clientHeight,l=a&&i===`rtl`?-c:0,u=a&&i===`rtl`?0:c,d=n[o];d<=l&&s<0||d>=u&&s>0||(e.preventDefault(),n[o]=Math.min(u,Math.max(l,d+s)),t.handleScroll({x:n.scrollLeft,y:n.scrollTop}))};return e.addEventListener(`wheel`,a,{passive:!1}),()=>{e.removeEventListener(`wheel`,a)}});function y(e){if(e.button!==0)return;let r=s(i),a=E(e),o=r?t.getThumbYElement():t.getThumbXElement();if(o&&re(o,a))return;let c=t.getViewportElement();if(!c)return;let l=r?t.getScrollbarYElement():t.getScrollbarXElement();if(!o||!l)return;let u=r?`y`:`x`,d=N(o,`margin`,u),f=N(l,`padding`,u),p=r?o.offsetHeight:o.offsetWidth,m=l.getBoundingClientRect(),h=r?e.clientY-m.top-p/2-f+d/2:e.clientX-m.left-p/2-f+d/2,g=r?c.scrollHeight:c.scrollWidth,_=r?c.clientHeight:c.clientWidth,v=(r?l.offsetHeight:l.offsetWidth)-p-f-d;if(v<=0)return;let y=h/v,b=g-_,x=s(n);t.disableViewportSnap(),r?c.scrollTop=y*b:c.scrollLeft=x===`rtl`?-(1-y)*b:y*b,t.handleScroll({x:c.scrollLeft,y:c.scrollTop}),t.handlePointerDown(e)}let b=x(t.viewportState,{get scrolling(){return v()},get hovering(){return t.hovering()},get orientation(){return r()}}),C=()=>{let e=i(),n=t.thumbSize();return{position:`absolute`,"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`,visibility:f()?`hidden`:void 0,...e?{top:0,bottom:`var(${oe})`,"inset-inline-end":0,[B]:`${n.height}px`}:{"inset-inline-start":0,"inset-inline-end":`var(${se})`,bottom:0,[V]:`${n.width}px`}}},w=_(e,`ref`,`orientation`,`keepMounted`,`onPointerDown`,`onMouseDown`,`onPointerUp`,`onPointerCancel`);return a(()=>a(()=>!!h())()?u(G,{value:{orientation:r},get children(){return u(S,p({defaultTag:`div`,state:b,get"data-id"(){return`${t.rootId()}-scrollbar`},"aria-hidden":`true`,get"data-orientation"(){return r()},get"data-hovering"(){return t.hovering()},get"data-scrolling"(){return v()},get"data-has-overflow-x"(){return!t.hiddenState().x},get"data-has-overflow-y"(){return!t.hiddenState().y},get"data-overflow-x-start"(){return t.overflowEdges().xStart},get"data-overflow-x-end"(){return t.overflowEdges().xEnd},get"data-overflow-y-start"(){return t.overflowEdges().yStart},get"data-overflow-y-end"(){return t.overflowEdges().yEnd}},w,{ref:[e.ref,e=>{d(e)}],get onPointerDown(){return D(e.onPointerDown,y)},get onMouseDown(){return D(e.onMouseDown,e=>{e.preventDefault()})},get onPointerUp(){return D(e.onPointerUp,t.handlePointerUp)},get onPointerCancel(){return D(e.onPointerCancel,t.handlePointerUp)},get baseStyle(){return C()}}))}}):void 0)}function J(e){let{computeThumbPosition:t}=me(),n=F(),[r,i]=g(null),a=s(n.hasMeasuredScrollbar);c(()=>r(),e=>{if(typeof ResizeObserver>`u`||!e)return;let n=!1,r=new ResizeObserver(()=>{!n&&(n=!0,!a)||t()});return r.observe(e),()=>{r.disconnect()}});let o=_(e,`ref`);return u(S,p({defaultTag:`div`,get state(){return n.viewportState},role:`presentation`,get"data-scrolling"(){return n.scrollingX()||n.scrollingY()},get"data-has-overflow-x"(){return!n.hiddenState().x},get"data-has-overflow-y"(){return!n.hiddenState().y},get"data-overflow-x-start"(){return n.overflowEdges().xStart},get"data-overflow-x-end"(){return n.overflowEdges().xEnd},get"data-overflow-y-start"(){return n.overflowEdges().yStart},get"data-overflow-y-end"(){return n.overflowEdges().yEnd}},o,{ref:[e.ref,e=>{i(e)}],baseClass:M,baseStyle:{"min-width":`100%`,display:`table`}}))}function Y(e){let t=F(),n=K(),r=null,i=()=>n.orientation()===`vertical`,a=()=>i()?t.scrollingY():t.scrollingX();c(i,e=>{if(r)return e?t.setThumbYElement(r):t.setThumbXElement(r),()=>{e&&t.getThumbYElement()===r?t.setThumbYElement(null):!e&&t.getThumbXElement()===r&&t.setThumbXElement(null)}}),d(()=>{r&&=(t.getThumbYElement()===r&&t.setThumbYElement(null),t.getThumbXElement()===r&&t.setThumbXElement(null),null)});let o={get scrolling(){return a()},get orientation(){return n.orientation()}},l=()=>({visibility:t.hasMeasuredScrollbar()?void 0:`hidden`,...i()?{height:`var(${B})`}:{width:`var(${V})`}}),f=_(e,`ref`,`onPointerDown`,`onPointerMove`,`onPointerUp`,`onPointerCancel`);return u(S,p({defaultTag:`div`,state:o,get"data-orientation"(){return n.orientation()},get"data-scrolling"(){return a()}},f,{ref:[e.ref,e=>{r=e,s(i)?t.setThumbYElement(r):t.setThumbXElement(r)}],get onPointerDown(){return D(e.onPointerDown,t.handlePointerDown)},get onPointerMove(){return D(e.onPointerMove,t.handlePointerMove)},get onPointerUp(){return D(e.onPointerUp,t.handlePointerUp)},get onPointerCancel(){return D(e.onPointerCancel,t.handlePointerUp)},get baseStyle(){return l()}}))}function be(e){let t=F(),n=null,r=()=>!t.hiddenState().corner;c(r,e=>{!e&&n&&t.getCornerElement()===n&&t.setCornerElement(null)}),d(()=>{n&&t.getCornerElement()===n&&t.setCornerElement(null)});let i=()=>{let e=t.cornerSize();return{position:`absolute`,bottom:0,"inset-inline-end":0,width:`${e.width}px`,height:`${e.height}px`}},o=_(e,`ref`);return a(()=>a(()=>!!r())()?u(S,p({defaultTag:`div`,"aria-hidden":`true`},o,{ref:[e.ref,e=>{n=e,t.setCornerElement(n)}],get baseStyle(){return i()}})):void 0)}var xe=y(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),Se=y(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function X(){return u(z,{class:`h-[8.5rem] w-96 max-w-[calc(100vw-8rem)] bg-white dark:bg-neutral-950`,get children(){return[u(W,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return u(J,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[f(xe),f(Se)]}})}}),u(q,{class:`m-px flex w-4 justify-center bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return u(Y,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var Ce=y(`<ul class="m-0 grid list-none grid-cols-[repeat(10,6.25rem)] grid-rows-[repeat(10,6.25rem)] gap-3 p-0">`),Z=y(`<li class="flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 text-sm font-bold text-neutral-600 dark:text-neutral-400">`),we=Array.from({length:100},(e,t)=>t+1);function Te(){return u(z,{class:`h-80 w-80 max-w-[calc(100vw-8rem)]`,get children(){return[u(W,{class:`h-full border border-neutral-950 dark:border-white focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return u(J,{class:`pt-3 pr-6 pb-6 pl-3`,get children(){var e=f(Ce);return v(e,u(l,{each:we,children:e=>(()=>{var t=f(Z);return v(t,e),t})()})),e}})}}),u(q,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,get children(){return u(Y,{class:`w-full bg-neutral-950 dark:bg-white`})}}),u(q,{class:`relative m-px flex bg-black/12 dark:bg-white/12 opacity-0 transition-opacity pointer-events-none data-[orientation=vertical]:w-4 data-[orientation=horizontal]:h-4 data-[hovering]:pointer-events-auto data-[hovering]:opacity-100 data-[scrolling]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0`,orientation:`horizontal`,get children(){return u(Y,{class:`w-full bg-neutral-950 dark:bg-white`})}}),u(be,{})]}})}var Ee=y(`<p>Vernacular architecture is building done outside any academic tradition, and without professional guidance. It is not a particular architectural movement or style, but rather a broad category, encompassing a wide range and variety of building types, with differing methods of construction, from around the world, both historical and extant and classical and modern. Vernacular architecture constitutes 95% of the world&apos;s built environment, as estimated in 1995 by Amos Rapoport, as measured against the small percentage of new buildings every year designed by architects and built by engineers.`),De=y(`<p>This type of architecture usually serves immediate, local needs, is constrained by the materials available in its particular region and reflects local traditions and cultural practices. The study of vernacular architecture does not examine formally schooled architects, but instead that of the design skills and tradition of local builders, who were rarely given any attribution for the work. More recently, vernacular architecture has been examined by designers and the building industry in an effort to be more energy conscious with contemporary design and construction—part of a broader interest in sustainable design.`);function Oe(){return u(z,{class:`h-48 w-96 max-w-[calc(100vw-8rem)] bg-neutral-100 dark:bg-neutral-800 has-[>_:first-child:focus-visible]:outline-2 has-[>_:first-child:focus-visible]:outline-offset-0 has-[>_:first-child:focus-visible]:outline-neutral-950 dark:has-[>_:first-child:focus-visible]:outline-white`,get children(){return[u(W,{class:`h-full bg-neutral-100 dark:bg-neutral-800 outline-none mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%_-_min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat`,get children(){return u(J,{class:`flex flex-col gap-4 py-2 pr-5 pl-3 text-sm leading-[1.375rem] text-neutral-950 dark:text-white`,get children(){return[f(Ee),f(De)]}})}}),u(q,{class:`m-px flex w-4 justify-center bg-black/8 dark:bg-white/12 opacity-0 transition-opacity duration-150 pointer-events-none data-[hovering]:opacity-100 data-[hovering]:pointer-events-auto data-[scrolling]:opacity-100 data-[scrolling]:duration-0 data-[scrolling]:pointer-events-auto`,get children(){return u(Y,{class:`w-full bg-neutral-950 dark:bg-white`})}})]}})}var Q=b(`# Scroll Area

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
`,[`Root`,`Viewport`,`Scrollbar`,`Content`,`Thumb`,`Corner`]);function ke(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||$(`Demo`,!0),o||$(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(X,{}),title:`ScrollArea.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[e(a.strong,{children:[`Wrap the content in `,n(a.code,{children:`<ScrollArea.Content>`})]}),`: This part updates the scrollbars when the content changes size, and keeps scrolling fast in Safari when the scroll area contains many elements.`]}),`
`]}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`both-scrollbars`,children:`Both scrollbars`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`<ScrollArea.Corner>`}),` to prevent the scrollbars from intersecting.`]}),`
`,n(s,{preview:n(Te,{}),title:`ScrollAreaBoth.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,n(a.h3,{id:`gradient-scroll-fade`,children:`Gradient scroll fade`}),`
`,n(a.p,{children:`Use the viewport overflow CSS variables to drive a CSS mask, which gradually increases the fade as the user scrolls away from the edges.`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Viewport</span><span class="__shiki_1zt9fc"> {</span></span>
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
`,e(a.p,{children:[`For SSR, both `,n(a.code,{children:`var()`}),` calls need a fallback so the mask is visible before the overflow CSS variables hydrate. Without one, the whole `,n(a.code,{children:`mask-image`}),` value is invalid until then.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-start, 0px);</span></span>
<span class="line"><span class="__shiki_1zt9fc">var(--scroll-area-overflow-y-end, 40px);</span></span></code></pre>`,lang:`css`,code:`var(--scroll-area-overflow-y-start, 0px);
var(--scroll-area-overflow-y-end, 40px);`,title:`SSR fallback`}),`
`,e(a.p,{children:[`When the fade is applied to `,n(a.code,{children:`<ScrollArea.Viewport>`}),` itself, the variables can be used directly. However, inheritance to children is disabled, so they must explicitly opt-in using the `,n(a.code,{children:`inherit`}),` keyword.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Child</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-start</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_2c9pt5">  --scroll-area-overflow-y-end</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">inherit</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Child {
  --scroll-area-overflow-y-start: inherit;
  --scroll-area-overflow-y-end: inherit;
}`,title:`Child element opt-in`}),`
`,n(s,{preview:n(Oe,{}),title:`ScrollAreaScrollFade.tsx`,code:`import { ScrollArea } from '@subf/ui/scroll-area'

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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ScrollArea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/scroll-area'</span></span>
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
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n(Q.Root,{}),`
`,n(a.h3,{id:`viewport`,children:`Viewport`}),`
`,n(Q.Viewport,{}),`
`,n(a.h3,{id:`content`,children:`Content`}),`
`,n(Q.Content,{}),`
`,n(a.h3,{id:`scrollbar`,children:`Scrollbar`}),`
`,n(Q.Scrollbar,{}),`
`,n(a.h3,{id:`thumb`,children:`Thumb`}),`
`,n(Q.Thumb,{}),`
`,n(a.h3,{id:`corner`,children:`Corner`}),`
`,n(Q.Corner,{})]})}function Ae(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(ke,e)})):ke(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var je=e=>n(Ae,Object.assign({frontmatter:Ne,headings:Pe,routePath:`/components/scroll-area`,path:`components/scroll-area/index`},e)),Me={info:{title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`},metadata:{title:`Scroll Area — @subf/ui`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,meta:[{property:`og:title`,content:`Scroll Area — @subf/ui`},{property:`og:description`,content:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`},{property:`og:url`,content:`https://ui.subf.dev/components/scroll-area`},{name:`twitter:title`,content:`Scroll Area — @subf/ui`},{name:`twitter:description`,content:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/scroll-area`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/scroll-area`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/scroll-area.md`}]}},Ne={title:`Scroll Area`,description:`A native scroll container with custom scrollbars, overflow hooks, and CSP-aware style injection.`,section:`Components`,package:`@subf/ui/scroll-area`,baseUi:`https://base-ui.com/react/components/scroll-area`},Pe=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Both scrollbars`,slug:`both-scrollbars`},{depth:3,text:`Gradient scroll fade`,slug:`gradient-scroll-fade`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Content`,slug:`content`},{depth:3,text:`Scrollbar`,slug:`scrollbar`},{depth:3,text:`Thumb`,slug:`thumb`},{depth:3,text:`Corner`,slug:`corner`}];export{je as default,Ne as frontmatter,Pe as headings,Me as route};