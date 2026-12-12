import{c as e,o as t,s as n,t as r}from"./mdx-components-BbH3qtJV.js";import{$ as i,D as a,F as o,M as s,N as c,Nt as l,Q as u,U as d,X as f,d as p,ft as m,g as h,h as g,j as _,lt as v,m as y,pt as b,rt as x,ut as S,w as C,z as w}from"./base-C12oLAEZ.js";import{t as T}from"./createTypes-CSe1Q0b4.js";import{Cr as E,Ir as D,N as O,Sn as ee,_r as k,fr as A,hr as te,mr as j,tn as ne,ut as re}from"./DocsLayout-D_V3thOv.js";var[ie,M]=D(`CarouselRoot`),ae=`--carousel-index`,oe=`--carousel-count`,se=`--carousel-step`,ce=`--carousel-progress`;function le(e,t){return`${e+1} of ${t}`}function N(e,t){return typeof e!=`number`||!Number.isFinite(e)?t:Math.max(0,Math.trunc(e))}function ue(e,t){return typeof e!=`number`||!Number.isFinite(e)||e<1?t:Math.trunc(e)}function de(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName;return t===`INPUT`||t===`TEXTAREA`||t===`SELECT`||e.isContentEditable}function P(e){let t=re(),n=()=>e.orientation??`horizontal`,r=()=>!!e.loop,a=()=>e.align??`start`,o=i(()=>ue(e.step,1)),s=()=>e.draggable??!0,c=()=>!!e.disabled,d=i(()=>ue(e.autoplayInterval,4e3)),p=()=>e.pauseOnHover??!0,h=()=>e.pauseOnFocus??!0,g=ne(),_=i(()=>g.items().length),[y,C]=x(!1);b(()=>{if(typeof window>`u`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`);C(e.matches);let t=e=>{C(e.matches)};if(typeof e.addEventListener==`function`)return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t);if(typeof e.addListener==`function`)return e.addListener(t),()=>e.removeListener(t)});let[w,T]=ee({value:()=>e.index===void 0?void 0:N(e.index,0),defaultValue:()=>N(e.defaultIndex,0),onChange:(t,n)=>{e.onIndexChange?.(t,n)}}),D=i(()=>{let e=_();return e<=0?w():Math.min(Math.max(0,w()),e-1)}),[k,j]=x(()=>(c(),s(),!1)),[M,P]=x(!1),[fe,F]=x(!1),[I,L]=x(()=>!!e.autoplay&&!y()),[pe,me]=x(new Set),[R,z]=x({progress:0,canScrollPrev:!1,canScrollNext:!1,hasMeasured:!1}),B=null,V,H=!1,U,W=O();m(()=>{U?.(),U=void 0});let G=i(()=>{if(_()<=1)return!1;if(r())return!0;let e=R();return e.hasMeasured?D()>0||e.canScrollPrev:D()>0}),K=i(()=>{let e=_();if(e<=1)return!1;if(r())return!0;let t=R();return t.hasMeasured?D()<e-1&&t.canScrollNext:D()<e-1}),q=i(()=>{let e=R();if(e.hasMeasured)return e.progress;let t=_();return t<=1?0:Math.min(1,Math.max(0,D()/(t-1)))}),he=e=>{let t=_();if(t<=0)return 0;let n=Math.trunc(e);return r()?(n%t+t)%t:Math.min(Math.max(0,n),t-1)},J=l(D),Y=(e,t,n,r,i,a=!0)=>{if(c()&&t!==`imperative-action`||_()<=0)return!1;let o=he(e);if(o===D())return!1;let s=te(t,n,r),l=T(o,s);return l&&(J=o,a&&V?.(o,i)),l},X=(e,t,n,r,i)=>Y(e,t??`imperative-action`,n,r,i,!0),Z=(e,t,n,i)=>{let a=_();if(a<=1)return!1;let s=o(),c=D();return!r()&&c>=a-1?!1:Y(c+s,e??`imperative-action`,t,n,i,!0)},Q=(e,t,n,i)=>{if(_()<=1)return!1;let a=o(),s=D();return!r()&&s<=0?!1:Y(s-a,e??`imperative-action`,t,n,i,!0)},ge=(e,t,n)=>{if(c())return V?.(D(),{instant:!0}),!1;let r=Y(e,t,n,void 0,void 0,!1);return!r&&e!==D()&&V?.(D(),{instant:!1}),r},_e=()=>{F(!1),L(!0)},ve=()=>{L(!1),W.clear()},ye=()=>{c()||(I()?ve():_e())};u(()=>D(),e=>{e!==J&&(J=e,V?.(e))});function be(){l(c)||!Z(`autoplay`)&&!l(r)&&L(!1)}u(()=>({isDisabled:c(),isPlaying:I(),pausedByHover:p()&&M(),pausedByFocus:h()&&fe(),isDragging:k(),interval:d(),currentIndex:D(),total:_(),canAdvance:r()||K()}),({isDisabled:e,isPlaying:t,pausedByHover:n,pausedByFocus:r,isDragging:i,interval:a,total:o,canAdvance:s})=>{W.clear(),e||!t||n||r||i||o<=1||!s||W.start(a,be)});let xe={scrollTo(e,t){X(e,`imperative-action`,void 0,void 0,t)},scrollNext(e){Z(`imperative-action`,void 0,void 0,e)},scrollPrev(e){Q(`imperative-action`,void 0,void 0,e)},play:_e,pause:ve};u(()=>e.actionsRef,e=>{typeof e==`function`&&e(xe)});let Se=e=>{if(H=!1,c()||e.defaultPrevented||de(e.target))return;let r=n()===`horizontal`,i=t()===`rtl`,a=e.target instanceof Element?e.target:void 0;if(r){if(e.key===`ArrowRight`){e.preventDefault(),i?Q(`keyboard`,e,a):Z(`keyboard`,e,a);return}if(e.key===`ArrowLeft`){e.preventDefault(),i?Z(`keyboard`,e,a):Q(`keyboard`,e,a);return}}else{if(e.key===`ArrowDown`){e.preventDefault(),Z(`keyboard`,e,a);return}if(e.key===`ArrowUp`){e.preventDefault(),Q(`keyboard`,e,a);return}}e.key===`Home`?(e.preventDefault(),X(0,`keyboard`,e,a)):e.key===`End`&&(e.preventDefault(),X(Math.max(0,_()-1),`keyboard`,e,a))},Ce=()=>{H=!0,U?.();let e=B?.ownerDocument.defaultView;if(!e)return;let t=()=>{H=!1,U?.(),U=void 0};e.addEventListener(`pointerup`,t,{once:!0}),e.addEventListener(`pointercancel`,t,{once:!0}),U=()=>{e.removeEventListener(`pointerup`,t),e.removeEventListener(`pointercancel`,t)}},we=e=>{`pointerType`in e&&e.pointerType===`touch`||P(!0)},Te=e=>{`pointerType`in e&&e.pointerType===`touch`||P(!1)},Ee=()=>{H||F(!0)},De=e=>{let t=e.relatedTarget;B&&t instanceof Node&&B.contains(t)||F(!1)},Oe=i(()=>{let e=new Map,t=g.items();for(let n=0;n<t.length;n+=1)e.set(t[n],n);return e}),ke={index:D,count:_,orientation:n,loop:r,align:a,step:o,draggable:s,disabled:c,playing:I,dragging:k,setDragging:j,canScrollPrev:G,canScrollNext:K,progress:q,prefersReducedMotion:y,slides:g.items,registerSlide:g.registerItem,getSlideIndex:e=>Oe().get(e)??-1,isSlideInView:e=>{let t=pe();return t.size>0?t.has(e):e===D()},getItemAriaLabel:(t,n)=>(e.getItemAriaLabel??le)(t,n),setInViewIndices:me,setScrollMetrics:e=>{z({...e,hasMeasured:!0})},registerScrollToSlide:e=>{V=e},scrollTo:X,scrollNext:Z,scrollPrev:Q,syncIndexFromScroll:ge,play:_e,pause:ve,toggleAutoplay:ye},Ae={get index(){return D()},get count(){return _()},get step(){return o()},get orientation(){return n()},get disabled(){return c()},get canScrollPrev(){return G()},get canScrollNext(){return K()},get dragging(){return k()},get playing(){return I()},get progress(){return q()}},je=()=>({[ae]:String(D()),[oe]:String(_()),[se]:String(o()),[ce]:String(q())}),Me=S(e,`index`,`defaultIndex`,`onIndexChange`,`orientation`,`loop`,`align`,`step`,`draggable`,`disabled`,`autoplay`,`autoplayInterval`,`pauseOnHover`,`pauseOnFocus`,`actionsRef`,`getItemAriaLabel`,`ref`,`onKeyDown`,`onMouseEnter`,`onMouseLeave`,`onPointerDown`,`onPointerEnter`,`onPointerLeave`,`onFocusIn`,`onFocusOut`);return f(ie,{value:ke,get children(){return f(E,v({defaultTag:`div`,state:Ae,get baseStyle(){return je()},role:`region`,"aria-roledescription":`carousel`,get"data-orientation"(){return n()},get"data-disabled"(){return c()?``:void 0},get"data-dragging"(){return k()?``:void 0},get"data-playing"(){return I()?``:void 0},get"data-can-scroll-prev"(){return G()?``:void 0},get"data-can-scroll-next"(){return K()?``:void 0},ref:[e.ref,e=>{B=e}],get onKeyDown(){return A(e.onKeyDown,Se)},get onPointerDown(){return A(e.onPointerDown,Ce)},get onMouseEnter(){return A(e.onMouseEnter,we)},get onMouseLeave(){return A(e.onMouseLeave,Te)},get onPointerEnter(){return A(e.onPointerEnter,we)},get onPointerLeave(){return A(e.onPointerLeave,Te)},get onFocusIn(){return A(e.onFocusIn,Ee)},get onFocusOut(){return A(e.onFocusOut,De)}},Me))}})}var fe=150,F=500,I=4,L=.3,pe=20,me=50,R=1;function z(e,t,n){return Math.min(n,Math.max(t,e))}function B(e){return e instanceof Element&&!!e.closest(`button, a[href], input, textarea, select, [contenteditable="true"], [role="button"]`)}function V(e,t,n,r,i){let a=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n===`horizontal`){let t=Math.max(0,e.scrollWidth-e.clientWidth);if(i){let n=a.right-o.right+Math.abs(e.scrollLeft),i=n;return r===`center`?i=n-(a.width-o.width)/2:r===`end`&&(i=n-(a.width-o.width)),-z(i,0,t)}let n=o.left-a.left+e.scrollLeft,s=n;return r===`center`?s=n-(a.width-o.width)/2:r===`end`&&(s=n-(a.width-o.width)),z(s,0,t)}let s=Math.max(0,e.scrollHeight-e.clientHeight),c=o.top-a.top+e.scrollTop,l=c;return r===`center`?l=c-(a.height-o.height)/2:r===`end`&&(l=c-(a.height-o.height)),z(l,0,s)}function H(e,t,n,r,i){if(n===`horizontal`){if(r===`center`){let n=e.left+e.width/2,r=t.left+t.width/2;return Math.abs(r-n)}return Math.abs(r===`end`?i?t.left-e.left:t.right-e.right:i?t.right-e.right:t.left-e.left)}if(r===`center`){let n=e.top+e.height/2,r=t.top+t.height/2;return Math.abs(r-n)}return Math.abs(r===`end`?t.bottom-e.bottom:t.top-e.top)}function U(e){let t=M(),n=re(),[r,i]=x(null),a=null,o=O(),s=O(),c=!1,d=null,p=!1,h=!1,g=null,_=0,y=0,b=0,C=0,w=0,T=!1,D;function ee(e){let r=l(t.slides);if(r.length===0)return null;let i=e.getBoundingClientRect();if(i.width===0&&i.height===0)return null;let a=l(t.orientation),o=l(t.align),s=a===`horizontal`&&l(n)===`rtl`,c=-1,u=1/0;for(let e=0;e<r.length;e+=1){let t=l(r[e].element);if(!t)continue;let n=H(i,t.getBoundingClientRect(),a,o,s);n<u&&(u=n,c=e)}return c>=0?c:null}function k(e=a){if(!e)return;let r=l(t.orientation)===`horizontal`,i=r&&l(n)===`rtl`,o=r?e.clientWidth:e.clientHeight,s=r?e.scrollWidth:e.scrollHeight,c=Math.max(0,s-o);if(c>0){let n=z(r?i?Math.abs(e.scrollLeft):e.scrollLeft:e.scrollTop,0,c);t.setScrollMetrics({progress:z(n/c,0,1),canScrollPrev:n>R,canScrollNext:n<c-R})}let u=e.getBoundingClientRect();if(u.width>0||u.height>0){let e=l(t.slides),n=new Set;for(let t=0;t<e.length;t+=1){let i=l(e[t].element);if(!i)continue;let a=i.getBoundingClientRect();(r?a.right>u.left+R&&a.left<u.right-R:a.bottom>u.top+R&&a.top<u.bottom-R)&&n.add(t)}t.setInViewIndices(n)}}function te(e,r){let i=a;if(!i)return;let s=l(t.slides),u=s[e]?l(s[e].element):void 0;if(!u)return;let f=l(t.orientation),p=V(i,u,f,l(t.align),f===`horizontal`&&l(n)===`rtl`),m=!!r?.instant||l(t.prefersReducedMotion);c=!0,d=p,o.start(F,()=>{c=!1,d=null,k(i)}),typeof i.scrollTo==`function`?i.scrollTo({[f===`horizontal`?`left`:`top`]:p,behavior:m?`instant`:`smooth`}):f===`horizontal`?i.scrollLeft=p:i.scrollTop=p,k(i)}function j(e,n=!1){let r=a;if(!r||l(t.dragging))return;if(k(r),c){if(n&&d!==null){let e=l(t.orientation)===`horizontal`?r.scrollLeft:r.scrollTop;if(Math.abs(e-d)>2)return}c=!1,d=null;return}let i=ee(r),o=p?`pointer`:`scroll`;p=!1,i!==null&&i!==l(t.index)&&t.syncIndexFromScroll(i,o,e)}function ne(e){k(),l(t.dragging)||o.start(fe,()=>{j(e)})}function ie(e,r,i){let a=l(t.index),o=ee(e),s=l(t.count);if(s<=1)return a;let c=l(t.orientation)===`horizontal`,u=c&&l(n)===`rtl`?r>0:r<0,d=l(t.step),f=l(t.loop),p=e=>{let t=C+e;return f?(t%s+s)%s:z(t,0,s-1)};if(o!==null&&o!==C){if(d<=1)return o;let e=o-C;if(u?e>0:e<0){let t=Math.max(1,Math.round(Math.abs(e)/d));return p((u?1:-1)*t*d)}return o}let m=c?e.clientWidth:e.clientHeight,h=Math.min(me,m>0?m*.15:me),g=Math.abs(r),_=g/Math.max(1,i);return g>=h||_>=L&&g>=pe?p((u?1:-1)*d):o??a}function ae(){D?.(),D=void 0;let e=a;if(e&&g!==null)try{e.hasPointerCapture?.(g)&&e.releasePointerCapture(g)}catch{}g=null,T=!1,w=0,e&&(e.style.scrollBehavior=``,e.style.userSelect=``,e.style.scrollSnapType=``)}function oe(e){D?.(),D=void 0;let n=a;if(n&&g!==null)try{n.hasPointerCapture?.(g)&&n.releasePointerCapture(g)}catch{}let r=T,i=w,o=Date.now()-b;if(g=null,T=!1,w=0,n&&(n.style.scrollBehavior=``,n.style.userSelect=``),r&&n){h=!0,s.start(0,()=>{h=!1}),p=!0;let r=ie(n,i,o);t.setDragging(!1),r===l(t.index)?te(l(t.index)):t.syncIndexFromScroll(r,`pointer`,e)&&te(r),p=!1}else t.setDragging(!1)}function se(e){if(!t.draggable()||t.disabled()||e.button!==0||e.pointerType===`touch`||B(e.target))return;let n=a;if(!n)return;let r=t.orientation()===`horizontal`;g=e.pointerId,_=r?e.clientX:e.clientY,y=r?n.scrollLeft:n.scrollTop,b=Date.now(),C=l(t.index),w=0,T=!1,h=!1,s.clear();let i=n.ownerDocument.defaultView;if(!i)return;let u=e=>{if(e.pointerId!==g)return;let i=(r?e.clientX:e.clientY)-_;if(w=i,!T&&Math.abs(i)>=I){T=!0,c=!1,d=null,o.clear(),n.style.scrollSnapType=`none`,n.style.scrollBehavior=`auto`,n.style.userSelect=`none`,t.setDragging(!0);try{n.setPointerCapture?.(e.pointerId)}catch{}}T&&(e.preventDefault(),r?n.scrollLeft=y-i:n.scrollTop=y-i,k(n))},f=e=>{e.pointerId===g&&oe(e)};i.addEventListener(`pointermove`,u),i.addEventListener(`pointerup`,f),i.addEventListener(`pointercancel`,f),D=()=>{i.removeEventListener(`pointermove`,u),i.removeEventListener(`pointerup`,f),i.removeEventListener(`pointercancel`,f)}}function ce(e){t.draggable()&&!t.disabled()&&e.preventDefault()}function le(e){h&&(h=!1,s.clear(),e.preventDefault(),e.stopPropagation())}u(()=>t.disabled()||!t.draggable(),e=>{e&&g!==null&&ae()}),t.registerScrollToSlide(te),m(()=>{D?.(),D=void 0,t.registerScrollToSlide(void 0)});function N(e){o.clear(),j(e,!0)}u(()=>r(),e=>{if(!e)return;e.addEventListener(`scrollend`,N);let t;typeof ResizeObserver<`u`&&(t=new ResizeObserver(()=>{k(e)}),t.observe(e));let n=!1;return queueMicrotask(()=>{n||k(e)}),()=>{n=!0,e.removeEventListener(`scrollend`,N),t?.disconnect()}}),u(()=>({el:r(),slidesCount:t.count(),orientation:t.orientation(),dir:n()}),({el:e})=>{let t=!1;return queueMicrotask(()=>{t||k(e)}),()=>{t=!0}});let ue={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get draggable(){return t.draggable()&&!t.disabled()},get dragging(){return t.dragging()},get canScrollPrev(){return t.canScrollPrev()},get canScrollNext(){return t.canScrollNext()},get progress(){return t.progress()}},de=()=>{let e=t.orientation()===`horizontal`,n=t.disabled(),r=t.dragging();return{"overflow-x":n?`hidden`:e?`auto`:`hidden`,"overflow-y":n||e?`hidden`:`auto`,"scroll-snap-type":r?`none`:e?`x mandatory`:`y mandatory`,...r?{"user-select":`none`}:{}}},P=S(e,`ref`,`onScroll`,`onPointerDown`,`onDragStart`,`onClick`);return f(E,v({defaultTag:`div`,state:ue,get baseStyle(){return de()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-draggable"(){return t.draggable()&&!t.disabled()?``:void 0},get"data-dragging"(){return t.dragging()?``:void 0},get"data-can-scroll-prev"(){return t.canScrollPrev()?``:void 0},get"data-can-scroll-next"(){return t.canScrollNext()?``:void 0},ref:[e.ref,e=>{a=e,i(e)}],get onScroll(){return A(e.onScroll,ne)},get onPointerDown(){return A(e.onPointerDown,se)},get onDragStart(){return A(e.onDragStart,ce)},get onClick(){return A(e.onClick,le)}},P))}function W(e){let t=M(),n={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get dragging(){return t.dragging()}},r=()=>({display:`flex`,"flex-direction":t.orientation()===`horizontal`?`row`:`column`});return f(E,v({defaultTag:`div`,state:n,get baseStyle(){return r()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-dragging"(){return t.dragging()?``:void 0}},e))}function G(e){let t=M(),[n,r]=x(null),o={element:()=>n()??void 0};u(()=>n(),e=>{if(e)return t.registerSlide(o)});let s=i(()=>t.getSlideIndex(o)),c=()=>{let e=s();return e>=0&&e===t.index()},l=()=>{let e=s();return e>=0&&t.isSlideInView(e)},d=()=>{if(e[`aria-label`]!==void 0)return e[`aria-label`];let n=s(),r=t.count();if(n>=0&&r>0)return t.getItemAriaLabel(n,r)},p={get index(){return s()},get active(){return c()},get inView(){return l()},get disabled(){return t.disabled()},get orientation(){return t.orientation()}},m=()=>({"scroll-snap-align":t.align(),"flex-shrink":0}),h=S(e,`ref`,`aria-label`);return f(E,v({defaultTag:`div`,state:p,get baseStyle(){return m()},role:`group`,"aria-roledescription":`slide`,get"aria-label"(){return d()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-active"(){return c()?``:void 0},get"data-in-view"(){return l()?``:void 0},get"data-index"(){return a(()=>s()>=0)()?s():void 0},ref:[e.ref,e=>{r(e)}]},h))}function K(e){let t=M(),n=()=>!!e.disabled||t.disabled()||!t.loop()&&!t.canScrollPrev(),r=k({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.scrollPrev(`trigger-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()},get orientation(){return t.orientation()}},o=S(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(E,v({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},o,{onClick:t=>{n()?t.preventDefault():j(t,e.onClick,i)},onKeyDown:t=>{n()?r.handleKeyDown(t):j(t,e.onKeyDown,r.handleKeyDown)},onKeyUp:t=>{n()||j(t,e.onKeyUp,r.handleKeyUp)}}))}function q(e){let t=M(),n=()=>!!e.disabled||t.disabled()||!t.loop()&&!t.canScrollNext(),r=k({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.scrollNext(`trigger-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()},get orientation(){return t.orientation()}},o=S(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(E,v({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},o,{onClick:t=>{n()?t.preventDefault():j(t,e.onClick,i)},onKeyDown:t=>{n()?r.handleKeyDown(t):j(t,e.onKeyDown,r.handleKeyDown)},onKeyUp:t=>{n()||j(t,e.onKeyUp,r.handleKeyUp)}}))}function he(e){let t=M(),n={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get index(){return t.index()},get count(){return t.count()}},r=S(e,`aria-label`);return f(E,v({defaultTag:`div`,state:n,role:`group`,get"aria-label"(){return e[`aria-label`]??`Choose a slide to display`},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0}},r))}function J(e){let t=M(),n=()=>!!e.disabled||t.disabled(),r=()=>e.index===t.index(),i=k({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),a=n=>{let r=e.index;i.handleClick(n,e=>{t.scrollTo(r,`indicator-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},o={get active(){return r()},get index(){return e.index},get disabled(){return n()},get orientation(){return t.orientation()}},s=S(e,`index`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(E,v({defaultTag:`button`,state:o,get type(){return i.type()},get role(){return i.role()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-current"(){return r()?`true`:void 0},get"data-active"(){return r()?``:void 0},get"data-index"(){return e.index},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i.dataDisabled()},get tabindex(){return i.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():j(t,e.onClick,a)},onKeyDown:t=>{n()?i.handleKeyDown(t):j(t,e.onKeyDown,i.handleKeyDown)},onKeyUp:t=>{n()||j(t,e.onKeyUp,i.handleKeyUp)}}))}function Y(e){let t=M(),n=()=>!!e.disabled||t.disabled(),r=()=>t.playing(),i=k({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),a=e=>{i.handleClick(e,()=>{t.toggleAutoplay()})},o={get playing(){return r()},get disabled(){return n()},get orientation(){return t.orientation()}},s=S(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(E,v({defaultTag:`button`,state:o,get type(){return i.type()},get role(){return i.role()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-pressed"(){return r()?`true`:`false`},get"data-playing"(){return r()?``:void 0},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i.dataDisabled()},get tabindex(){return i.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():j(t,e.onClick,a)},onKeyDown:t=>{n()?i.handleKeyDown(t):j(t,e.onKeyDown,i.handleKeyDown)},onKeyUp:t=>{n()||j(t,e.onKeyUp,i.handleKeyUp)}}))}var X=w(`<div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800"><div class="h-full origin-left scale-x-(--carousel-progress) bg-neutral-950 dark:bg-white">`),Z=w(`<span class=in-data-[playing]:hidden>Play`),Q=w(`<span class="hidden in-data-[playing]:inline">Pause`),ge=w(`<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),_e=w(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400"><!$><!/> / <!$><!/>`),ve=w(`<span class="text-base font-medium text-neutral-950 dark:text-white">`),ye=[`Slide 1`,`Slide 2`,`Slide 3`,`Slide 4`],be=`inline-flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function xe(){return f(P,{"aria-label":`Autoplay showcase`,loop:!0,autoplay:!0,autoplayInterval:3e3,class:`w-full max-w-md space-y-3`,get children(){return[f(U,{class:`cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(W,{get children(){return f(d,{each:ye,children:(e,t)=>f(G,{class:`flex h-36 w-full flex-col items-center justify-center gap-1 p-6 select-none`,get children(){return[(()=>{var e=g(_e),n=e.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling.nextSibling,[o,c]=h(a.nextSibling);return C(e,()=>t()+1,r,i),C(e,s(()=>ye.length),o,c),e})(),(()=>{var t=g(ve);return C(t,e),t})()]}})})}})}}),g(X),(()=>{var e=g(ge),t=e.firstChild,n=t.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling,[o,s]=h(a.nextSibling),c=t.nextSibling,[l,u]=h(c.nextSibling);return C(t,f(K,{"aria-label":`Previous slide`,class:be,children:`Prev`}),r,i),C(t,f(q,{"aria-label":`Next slide`,class:be,children:`Next`}),o,s),C(e,f(Y,{class:be,get children(){return[g(Z),g(Q)]}}),l,u),e})()]}})}var Se=w(`<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),Ce=w(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">`),we=w(`<span class="text-lg font-medium text-neutral-950 dark:text-white">`),Te=w(`<span class="text-sm text-neutral-600 dark:text-neutral-300">`),Ee=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),De=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),Oe=[{id:`01`,title:`Scroll Snap`,subtitle:`Native CSS scroll-snap alignment`},{id:`02`,title:`Keyboard Ready`,subtitle:`Arrow keys, Home/End, and RTL`},{id:`03`,title:`Pointer Drag`,subtitle:`Drag smoothly with mouse or pen`},{id:`04`,title:`Zero Dependencies`,subtitle:`Pure headless SolidJS 2.0 primitive`}],ke=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function Ae(){return f(P,{"aria-label":`Feature highlights`,class:`w-full max-w-md space-y-3`,get children(){return[f(U,{class:`cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(W,{get children(){return f(d,{each:Oe,children:e=>f(G,{class:`flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none`,get children(){return[(()=>{var t=g(Ce);return C(t,s(()=>e.id)),t})(),(()=>{var t=g(we);return C(t,s(()=>e.title)),t})(),(()=>{var t=g(Te);return C(t,s(()=>e.subtitle)),t})()]}})})}})}}),(()=>{var e=g(Se),t=e.firstChild,n=t.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling,[o,s]=h(a.nextSibling),c=t.nextSibling,[l,u]=h(c.nextSibling);return C(t,f(K,{"aria-label":`Previous slide`,class:ke,get children(){return f(je,{})}}),r,i),C(t,f(q,{"aria-label":`Next slide`,class:ke,get children(){return f(Me,{})}}),o,s),C(e,f(he,{class:`flex items-center gap-1.5`,get children(){return f(d,{each:Oe,children:(e,t)=>f(J,{get index(){return t()},get"aria-label"(){return`Go to slide ${t()+1}`},class:`h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white`})})}}),l,u),e})()]}})}function je(){return g(Ee)}function Me(){return g(De)}var Ne=w(`<span aria-hidden=true class="pointer-events-none absolute top-0 bottom-0 z-1 rounded-none bg-neutral-950 transition-[left,right] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-white">`),Pe=w(`<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),Fe=w(`<div class="w-full max-w-md space-y-3"><div class="flex flex-wrap items-center justify-between gap-2 text-xs"><div class="flex items-center gap-1.5"><span class="text-neutral-600 dark:text-neutral-400">Step</span><!$><!/></div><button type=button class="inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200"></button></div><!$><!/>`),Ie=w(`<button type=button class="inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200">`),Le=w(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">`),Re=w(`<span class="text-lg font-medium text-neutral-950 dark:text-white">`),ze=w(`<span class="text-sm text-neutral-600 dark:text-neutral-300">`),Be=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Ve=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),He=[{id:`01`,title:`Overview`,subtitle:`Configure how many slides move per step`},{id:`02`,title:`Multi-step`,subtitle:`Jump across multiple slides in one motion`},{id:`03`,title:`Scroll Snap`,subtitle:`Smooth native CSS scroll-snap alignment`},{id:`04`,title:`Draggable`,subtitle:`Toggle pointer dragging on or off anytime`},{id:`05`,title:`Stretch Indicator`,subtitle:`Active indicator stretches and retracts across steps`},{id:`06`,title:`Accessible`,subtitle:`Full keyboard, ARIA, and reduced-motion support`}],Ue=[1,2,3],We=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function Ge(){let[e,t]=x(2),[n,r]=x(!0),[i,a]=x(0),[l,u]=x(`forward`),p=e=>{let t=i();e!==t&&(u(e>t?`forward`:`backward`),a(e))};var m=g(Fe),v=m.firstChild,b=v.firstChild,S=b.firstChild.nextSibling,[w,T]=h(S.nextSibling),E=b.nextSibling,D=v.nextSibling,[O,ee]=h(D.nextSibling);return C(b,f(d,{each:Ue,children:n=>(()=>{var r=g(Ie);return r._$$click=()=>t(n),C(r,n),y(()=>({e:e()===n?`true`:`false`,t:e()===n?``:void 0}),({e,t},n)=>{e!==n?.e&&c(r,`aria-pressed`,e),t!==n?.t&&c(r,`data-active`,t)}),_(),r})()}),w,T),E._$$click=()=>r(e=>!e),C(E,()=>n()?`Draggable: On`:`Draggable: Off`),C(m,f(P,{"aria-label":`Multi-step slides`,get step(){return e()},get draggable(){return n()},onIndexChange:p,class:`space-y-3`,get children(){return[f(U,{class:`border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[draggable]:cursor-grab data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(W,{get children(){return f(d,{each:He,children:e=>f(G,{class:`flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none`,get children(){return[(()=>{var t=g(Le);return C(t,s(()=>e.id)),t})(),(()=>{var t=g(Re);return C(t,s(()=>e.title)),t})(),(()=>{var t=g(ze);return C(t,s(()=>e.subtitle)),t})()]}})})}})}}),(()=>{var e=g(Pe),t=e.firstChild,n=t.firstChild,[r,a]=h(n.nextSibling),s=r.nextSibling,[c,u]=h(s.nextSibling),p=t.nextSibling,[m,_]=h(p.nextSibling);return C(t,f(K,{"aria-label":`Previous slides`,class:We,get children(){return f(Ke,{})}}),r,a),C(t,f(q,{"aria-label":`Next slides`,class:We,get children(){return f(qe,{})}}),c,u),C(e,f(he,{class:`relative inline-flex items-center gap-1.5`,get children(){return[f(d,{each:He,children:(e,t)=>f(J,{get index(){return t()},get"aria-label"(){return`Go to slide ${t()+1}: ${e.title}`},class:`h-2.5 w-2.5 shrink-0 cursor-pointer rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white`})}),(()=>{var e=g(Ne);return y(()=>({e:`${i()}rem`,t:`${He.length-1-i()}rem`,a:l()===`forward`?`110ms, 0ms`:`0ms, 110ms`}),({e:t,t:n,a:r},i)=>{t!==i?.e&&o(e,`left`,t),n!==i?.t&&o(e,`right`,n),r!==i?.a&&o(e,`transition-delay`,r)}),e})()]}}),m,_),e})()]}}),O,ee),y(()=>({e:n()?`true`:`false`,t:n()?``:void 0}),({e,t},n)=>{e!==n?.e&&c(E,`aria-pressed`,e),t!==n?.t&&c(E,`data-active`,t)}),_(),m}function Ke(){return g(Be)}function qe(){return g(Ve)}p([`click`]);var Je=w(`<div class="flex flex-col items-center gap-2"><!$><!/><!$><!/><!$><!/>`),Ye=w(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">Chapter <!$><!/>`),Xe=w(`<span class="text-base font-medium text-neutral-950 dark:text-white">`),Ze=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 10 8 5.5l4.5 4.5">`),Qe=w(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 6 8 10.5 12.5 6">`),$e=[`Overview`,`Architecture`,`Accessibility`,`Customization`],et=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function tt(){return f(P,{"aria-label":`Vertical chapters`,orientation:`vertical`,class:`flex w-full max-w-md items-center gap-3`,get children(){return[f(U,{class:`h-40 flex-1 cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(W,{class:`h-full`,get children(){return f(d,{each:$e,children:(e,t)=>f(G,{class:`flex h-40 w-full flex-col items-center justify-center gap-1 p-6 select-none`,get children(){return[(()=>{var e=g(Ye),n=e.firstChild.nextSibling,[r,i]=h(n.nextSibling);return C(e,()=>t()+1,r,i),e})(),(()=>{var t=g(Xe);return C(t,e),t})()]}})})}})}}),(()=>{var e=g(Je),t=e.firstChild,[n,r]=h(t.nextSibling),i=n.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling,[c,l]=h(s.nextSibling);return C(e,f(K,{"aria-label":`Previous slide`,class:et,get children(){return f(nt,{})}}),n,r),C(e,f(he,{class:`flex flex-col items-center gap-1.5`,get children(){return f(d,{each:$e,children:(e,t)=>f(J,{get index(){return t()},get"aria-label"(){return`Go to chapter ${t()+1}`},class:`h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white`})})}}),a,o),C(e,f(q,{"aria-label":`Next slide`,class:et,get children(){return f(rt,{})}}),c,l),e})()]}})}function nt(){return g(Ze)}function rt(){return g(Qe)}var $=T("# Carousel\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the carousel and manages slide navigation, scroll state,\nkeyboard interaction, and optional autoplay.\nRenders a `<div>` element with `role=\"region\"` and `aria-roledescription=\"carousel\"`.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| index | `number` | - | The controlled zero-based index of the active slide. |\n| defaultIndex | `number` | `0` | The uncontrolled initial zero-based index of the active slide. |\n| onIndexChange | `((index: number, eventDetails: CarouselRootChangeEventDetails) => void)` | - | Event handler called when the active slide index changes. |\n| orientation | `Orientation` | `'horizontal'` | The layout and scrolling orientation of the carousel. |\n| loop | `boolean` | `false` | Whether navigation wraps around at the start and end of the carousel. |\n| align | `CarouselAlign` | `'start'` | How slides align within the viewport when snapped. |\n| step | `number` | `1` | The number of slides to advance or retreat per navigation step. |\n| draggable | `boolean` | `true` | Whether pointer dragging on the viewport scrolls the carousel. |\n| disabled | `boolean` | `false` | Whether the carousel should ignore user interaction. |\n| autoplay | `boolean` | `false` | Whether the carousel automatically advances slides on an interval. Disabled by default when `prefers-reduced-motion: reduce` is active. |\n| autoplayInterval | `number` | `4000` | Time in milliseconds between automatic slide advances when `autoplay` is active. |\n| pauseOnHover | `boolean` | `true` | Whether hovering over the carousel pauses autoplay. |\n| pauseOnFocus | `boolean` | `true` | Whether focus inside the carousel pauses autoplay. |\n| actionsRef | `((actions: CarouselRootActions) => void)` | - | A ref to imperative actions for controlling the carousel programmatically. |\n| getItemAriaLabel | `((index: number, count: number) => string)` | `(index, count) => `${index + 1} of ${count}`` | Accepts a function which returns a string value that provides a user-friendly name for each slide, such as a localized \"Slide 2 of 5\". Receives the 0-based slide index and the slide count. An `aria-label` on an individual `Carousel.Item` takes precedence. |\n| class | `ClassValue \\| ((state: CarouselRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n| data-playing | - | Present when autoplay is active. |\n| data-can-scroll-prev | - | Present when the carousel can scroll to a previous slide. |\n| data-can-scroll-next | - | Present when the carousel can scroll to a next slide. |\n\n**Root CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --carousel-index | number | The zero-based index of the currently active slide. |\n| --carousel-count | number | The total number of registered slides in the carousel. |\n| --carousel-step | number | The number of slides moved per navigation step. |\n| --carousel-progress | number | The normalized scroll progress between `0` and `1`. |\n\n### Viewport\n\nThe scrollable viewport container that applies CSS Scroll Snap and tracks scroll progress,\nslide visibility, RTL scroll offsets, and optional pointer-drag scrolling.\nRenders a `<div>` element.\n\n**Viewport Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselViewportState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselViewportState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselViewportState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Viewport Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-draggable | - | Present when pointer dragging is enabled on the viewport. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n| data-can-scroll-prev | - | Present when the carousel can scroll to a previous slide. |\n| data-can-scroll-next | - | Present when the carousel can scroll to a next slide. |\n\n### Track\n\nContainer holding the carousel slides along the active orientation axis.\nRenders a `<div>` element.\n\n**Track Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselTrackState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselTrackState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselTrackState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Track Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n\n### Item\n\nAn individual slide inside `Carousel.Track`.\nRenders a `<div>` element with `role=\"group\"` and `aria-roledescription=\"slide\"`.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-active | - | Present when this slide is the currently active slide. |\n| data-in-view | - | Present when this slide is currently visible inside the viewport. |\n| data-index | - | The zero-based index of this slide within the carousel. |\n\n### Previous\n\nA button that navigates to the previous slide.\nAutomatically disabled when the carousel is disabled, or when `loop` is `false`\nand the carousel cannot scroll further backward.\nRenders a `<button>` element.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the previous slide button is disabled. |\n\n### Next\n\nA button that navigates to the next slide.\nAutomatically disabled when the carousel is disabled, or when `loop` is `false`\nand the carousel cannot scroll further forward.\nRenders a `<button>` element.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the next slide button is disabled. |\n\n### IndicatorGroup\n\nContainer grouping `Carousel.Indicator` pagination controls.\nRenders a `<div>` element with `role=\"group\"`.\n\n**IndicatorGroup Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselIndicatorGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselIndicatorGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselIndicatorGroupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**IndicatorGroup Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n\n### Indicator\n\nA pagination dot button that navigates directly to the slide at `index`.\nRenders a `<button>` element.\n\n**Indicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| index* | `number` | - | The zero-based index of the slide this indicator activates. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselIndicatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Indicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-active | - | Present when the indicator corresponds to the currently active slide. |\n| data-index | - | The zero-based slide index targeted by this indicator. |\n| data-disabled | - | Present when the indicator button is disabled. |\n\n### AutoplayTrigger\n\nA toggle button that starts or pauses carousel autoplay.\nRenders a `<button>` element with `aria-pressed`.\n\n**AutoplayTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselAutoplayTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselAutoplayTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselAutoplayTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**AutoplayTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-playing | - | Present when autoplay is active. |\n| data-disabled | - | Present when the autoplay trigger button is disabled. |\n",[`Root`,`Viewport`,`Track`,`Item`,`Previous`,`Next`,`IndicatorGroup`,`Indicator`,`AutoplayTrigger`]);function it(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||ot(`Demo`,!0),o||ot(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Carousel is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(Ae,{}),title:`Carousel.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
import { For } from 'solid-js'

const SLIDES = [
  { id: '01', title: 'Scroll Snap', subtitle: 'Native CSS scroll-snap alignment' },
  { id: '02', title: 'Keyboard Ready', subtitle: 'Arrow keys, Home/End, and RTL' },
  { id: '03', title: 'Pointer Drag', subtitle: 'Drag smoothly with mouse or pen' },
  { id: '04', title: 'Zero Dependencies', subtitle: 'Pure headless SolidJS 2.0 primitive' },
]

const TRIGGER_CLASS =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

export function CarouselBasicDemo() {
  return (
    <Carousel.Root aria-label="Feature highlights" class="w-full max-w-md space-y-3">
      <Carousel.Viewport class="cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900">
        <Carousel.Track>
          <For each={SLIDES}>
            {(slide) => (
              <Carousel.Item class="flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none">
                <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {slide.id}
                </span>
                <span class="text-lg font-medium text-neutral-950 dark:text-white">
                  {slide.title}
                </span>
                <span class="text-sm text-neutral-600 dark:text-neutral-300">{slide.subtitle}</span>
              </Carousel.Item>
            )}
          </For>
        </Carousel.Track>
      </Carousel.Viewport>

      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-1.5">
          <Carousel.Previous aria-label="Previous slide" class={TRIGGER_CLASS}>
            <ChevronLeftIcon />
          </Carousel.Previous>
          <Carousel.Next aria-label="Next slide" class={TRIGGER_CLASS}>
            <ChevronRightIcon />
          </Carousel.Next>
        </div>

        <Carousel.IndicatorGroup class="flex items-center gap-1.5">
          <For each={SLIDES}>
            {(_, idx) => (
              <Carousel.Indicator
                index={idx()}
                aria-label={\`Go to slide \${idx() + 1}\`}
                class="h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white"
              />
            )}
          </For>
        </Carousel.IndicatorGroup>
      </div>
    </Carousel.Root>
  )
}

function ChevronLeftIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLIDES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'01'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Scroll Snap'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Native CSS scroll-snap alignment'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'02'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Keyboard Ready'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Arrow keys, Home/End, and RTL'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'03'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Pointer Drag'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Drag smoothly with mouse or pen'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'04'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Zero Dependencies'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Pure headless SolidJS 2.0 primitive'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TRIGGER_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CarouselBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Feature highlights"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md space-y-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&#x26;::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">slide</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">slide.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-lg font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">slide.title</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">slide.subtitle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-between gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Previous slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Next slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Carousel.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Go to slide \${</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_141hbl">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Label the carousel region`}),`: `,n(a.code,{children:`Carousel.Root`}),` renders a `,n(a.code,{children:`<div>`}),` with `,n(a.code,{children:`role="region"`}),` and `,n(a.code,{children:`aria-roledescription="carousel"`}),`. Always provide an `,n(a.code,{children:`aria-label`}),` or `,n(a.code,{children:`aria-labelledby`}),` so assistive technologies can identify the carousel landmark.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Native CSS Scroll Snap`}),`: `,n(a.code,{children:`Carousel.Viewport`}),` sets functional `,n(a.code,{children:`overflow`}),` and `,n(a.code,{children:`scroll-snap-type`}),` styles while `,n(a.code,{children:`Carousel.Item`}),` sets `,n(a.code,{children:`scroll-snap-align`}),`. Size slides with CSS (`,n(a.code,{children:`w-full`}),`, `,n(a.code,{children:`w-1/2`}),`, etc.) to show one or multiple slides per viewport.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Reduced motion`}),`: When `,n(a.code,{children:`prefers-reduced-motion: reduce`}),` is active, autoplay is disabled by default and programmatic navigation uses instant scrolling instead of smooth scrolling.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Keyboard & RTL`}),`: Arrow keys (`,n(a.code,{children:`ArrowLeft`}),`/`,n(a.code,{children:`ArrowRight`}),` in horizontal mode, `,n(a.code,{children:`ArrowUp`}),`/`,n(a.code,{children:`ArrowDown`}),` in vertical mode) and `,n(a.code,{children:`Home`}),`/`,n(a.code,{children:`End`}),` navigate slides, automatically flipping horizontal arrow direction inside `,n(a.code,{children:`<DirectionProvider direction="rtl">`}),`.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and compose them inside `,n(a.code,{children:`Carousel.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Featured"</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">>Slide 1&#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">>Slide 2&#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Indicator</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Go to slide 1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Indicator</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Go to slide 2"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.AutoplayTrigger</span><span class="__shiki_1zt9fc">>Toggle autoplay&#x3C;/</span><span class="__shiki_xbrvme">Carousel.AutoplayTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Carousel } from '@subf/ui/carousel'

export default () => (
  <Carousel.Root aria-label="Featured">
    <Carousel.Viewport>
      <Carousel.Track>
        <Carousel.Item>Slide 1</Carousel.Item>
        <Carousel.Item>Slide 2</Carousel.Item>
      </Carousel.Track>
    </Carousel.Viewport>
    <Carousel.Previous>Previous</Carousel.Previous>
    <Carousel.Next>Next</Carousel.Next>
    <Carousel.IndicatorGroup>
      <Carousel.Indicator index={0} aria-label="Go to slide 1" />
      <Carousel.Indicator index={1} aria-label="Go to slide 2" />
    </Carousel.IndicatorGroup>
    <Carousel.AutoplayTrigger>Toggle autoplay</Carousel.AutoplayTrigger>
  </Carousel.Root>
)`,title:`Anatomy`}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`multi-step-and-draggable`,children:`Multi-step and draggable`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`step`}),` to advance multiple slides per navigation or drag gesture, and toggle `,n(a.code,{children:`draggable`}),` to enable or disable pointer dragging. Combine `,n(a.code,{children:`onIndexChange`}),` with CSS transitions to animate the active indicator across steps.`]}),`
`,n(s,{preview:n(Ge,{}),title:`CarouselStep.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
import { For, createSignal } from 'solid-js'

const SLIDES = [
  { id: '01', title: 'Overview', subtitle: 'Configure how many slides move per step' },
  { id: '02', title: 'Multi-step', subtitle: 'Jump across multiple slides in one motion' },
  { id: '03', title: 'Scroll Snap', subtitle: 'Smooth native CSS scroll-snap alignment' },
  { id: '04', title: 'Draggable', subtitle: 'Toggle pointer dragging on or off anytime' },
  {
    id: '05',
    title: 'Stretch Indicator',
    subtitle: 'Active indicator stretches and retracts across steps',
  },
  { id: '06', title: 'Accessible', subtitle: 'Full keyboard, ARIA, and reduced-motion support' },
]

const STEP_OPTIONS = [1, 2, 3] as const

const TRIGGER_CLASS =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

const CONTROL_BUTTON_CLASS =
  'inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200'

export function CarouselStepDemo() {
  const [step, setStep] = createSignal<number>(2)
  const [draggable, setDraggable] = createSignal(true)
  const [activeIndex, setActiveIndex] = createSignal(0)
  const [direction, setDirection] = createSignal<'forward' | 'backward'>('forward')

  const handleIndexChange = (nextIndex: number) => {
    const prev = activeIndex()
    if (nextIndex !== prev) {
      setDirection(nextIndex > prev ? 'forward' : 'backward')
      setActiveIndex(nextIndex)
    }
  }

  return (
    <div class="w-full max-w-md space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-1.5">
          <span class="text-neutral-600 dark:text-neutral-400">Step</span>
          <For each={STEP_OPTIONS}>
            {(value) => (
              <button
                type="button"
                class={CONTROL_BUTTON_CLASS}
                aria-pressed={step() === value ? 'true' : 'false'}
                data-active={step() === value ? '' : undefined}
                onClick={() => setStep(value)}
              >
                {value}
              </button>
            )}
          </For>
        </div>

        <button
          type="button"
          class={CONTROL_BUTTON_CLASS}
          aria-pressed={draggable() ? 'true' : 'false'}
          data-active={draggable() ? '' : undefined}
          onClick={() => setDraggable((prev) => !prev)}
        >
          {draggable() ? 'Draggable: On' : 'Draggable: Off'}
        </button>
      </div>

      <Carousel.Root
        aria-label="Multi-step slides"
        step={step()}
        draggable={draggable()}
        onIndexChange={handleIndexChange}
        class="space-y-3"
      >
        <Carousel.Viewport class="border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[draggable]:cursor-grab data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900">
          <Carousel.Track>
            <For each={SLIDES}>
              {(slide) => (
                <Carousel.Item class="flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none">
                  <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {slide.id}
                  </span>
                  <span class="text-lg font-medium text-neutral-950 dark:text-white">
                    {slide.title}
                  </span>
                  <span class="text-sm text-neutral-600 dark:text-neutral-300">
                    {slide.subtitle}
                  </span>
                </Carousel.Item>
              )}
            </For>
          </Carousel.Track>
        </Carousel.Viewport>

        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-1.5">
            <Carousel.Previous aria-label="Previous slides" class={TRIGGER_CLASS}>
              <ChevronLeftIcon />
            </Carousel.Previous>
            <Carousel.Next aria-label="Next slides" class={TRIGGER_CLASS}>
              <ChevronRightIcon />
            </Carousel.Next>
          </div>

          <Carousel.IndicatorGroup class="relative inline-flex items-center gap-1.5">
            <For each={SLIDES}>
              {(slide, idx) => (
                <Carousel.Indicator
                  index={idx()}
                  aria-label={\`Go to slide \${idx() + 1}: \${slide.title}\`}
                  class="h-2.5 w-2.5 shrink-0 cursor-pointer rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
                />
              )}
            </For>
            <span
              aria-hidden="true"
              class="pointer-events-none absolute top-0 bottom-0 z-1 rounded-none bg-neutral-950 transition-[left,right] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-white"
              style={{
                left: \`\${activeIndex()}rem\`,
                right: \`\${SLIDES.length - 1 - activeIndex()}rem\`,
                'transition-delay': direction() === 'forward' ? '110ms, 0ms' : '0ms, 110ms',
              }}
            />
          </Carousel.IndicatorGroup>
        </div>
      </Carousel.Root>
    </div>
  )
}

function ChevronLeftIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLIDES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'01'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Overview'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Configure how many slides move per step'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'02'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Multi-step'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Jump across multiple slides in one motion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'03'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Scroll Snap'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Smooth native CSS scroll-snap alignment'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'04'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Draggable'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Toggle pointer dragging on or off anytime'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'05'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Stretch Indicator'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    subtitle: </span><span class="__shiki_141hbl">'Active indicator stretches and retracts across steps'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'06'</span><span class="__shiki_1zt9fc">, title: </span><span class="__shiki_141hbl">'Accessible'</span><span class="__shiki_1zt9fc">, subtitle: </span><span class="__shiki_141hbl">'Full keyboard, ARIA, and reduced-motion support'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> STEP_OPTIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TRIGGER_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CONTROL_BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CarouselStepDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">step</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStep</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">number</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">draggable</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDraggable</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">activeIndex</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setActiveIndex</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">direction</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDirection</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_141hbl">'forward'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'backward'</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'forward'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleIndexChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">nextIndex</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> prev</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> activeIndex</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (nextIndex </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1zt9fc"> prev) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      setDirection</span><span class="__shiki_1zt9fc">(nextIndex </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1zt9fc"> prev </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'forward'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'backward'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">      setActiveIndex</span><span class="__shiki_1zt9fc">(nextIndex)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md space-y-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-between gap-2 text-xs"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">>Step&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">STEP_OPTIONS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">                type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CONTROL_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-pressed</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'true'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'false'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                data-active</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setStep</span><span class="__shiki_1zt9fc">(value)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CONTROL_BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-pressed</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">draggable</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'true'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'false'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          data-active</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">draggable</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDraggable</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">prev</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">prev)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_27bdsv">draggable</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Draggable: On'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Draggable: Off'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Multi-step slides"</span></span>
<span class="line"><span class="__shiki_29s5v0">        step</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">step</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        draggable</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">draggable</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onIndexChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleIndexChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"space-y-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&#x26;::-webkit-scrollbar]:hidden data-[draggable]:cursor-grab data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">slide</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">slide.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-lg font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">slide.title</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">slide.subtitle</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-between gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Previous slides"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Next slides"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative inline-flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">slide</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Carousel.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                  index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Go to slide \${</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_141hbl">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}: \${</span><span class="__shiki_1zt9fc">slide</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">title</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-2.5 w-2.5 shrink-0 cursor-pointer rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pointer-events-none absolute top-0 bottom-0 z-1 rounded-none bg-neutral-950 transition-[left,right] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                left: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_27bdsv">activeIndex</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">}rem\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                right: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_27bdsv"> activeIndex</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">}rem\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">                'transition-delay'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_27bdsv">direction</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'forward'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> '110ms, 0ms'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> '0ms, 110ms'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`autoplay-and-progress`,children:`Autoplay and progress`}),`
`,e(a.p,{children:[`Enable `,n(a.code,{children:`autoplay`}),` and `,n(a.code,{children:`loop`}),` with `,n(a.code,{children:`Carousel.AutoplayTrigger`}),` to let users play or pause automatic slide progression. Use `,n(a.code,{children:`--carousel-progress`}),` (`,n(a.code,{children:`0`}),` to `,n(a.code,{children:`1`}),`) to drive a progress indicator.`]}),`
`,n(s,{preview:n(xe,{}),title:`CarouselAutoplay.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
import { For } from 'solid-js'

const SLIDES = ['Slide 1', 'Slide 2', 'Slide 3', 'Slide 4']

const BUTTON_CLASS =
  'inline-flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

export function CarouselAutoplayDemo() {
  return (
    <Carousel.Root
      aria-label="Autoplay showcase"
      loop
      autoplay
      autoplayInterval={3000}
      class="w-full max-w-md space-y-3"
    >
      <Carousel.Viewport class="cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900">
        <Carousel.Track>
          <For each={SLIDES}>
            {(label, idx) => (
              <Carousel.Item class="flex h-36 w-full flex-col items-center justify-center gap-1 p-6 select-none">
                <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {idx() + 1} / {SLIDES.length}
                </span>
                <span class="text-base font-medium text-neutral-950 dark:text-white">{label}</span>
              </Carousel.Item>
            )}
          </For>
        </Carousel.Track>
      </Carousel.Viewport>

      <div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800">
        <div class="h-full origin-left scale-x-(--carousel-progress) bg-neutral-950 dark:bg-white" />
      </div>

      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5">
          <Carousel.Previous aria-label="Previous slide" class={BUTTON_CLASS}>
            Prev
          </Carousel.Previous>
          <Carousel.Next aria-label="Next slide" class={BUTTON_CLASS}>
            Next
          </Carousel.Next>
        </div>

        <Carousel.AutoplayTrigger class={BUTTON_CLASS}>
          <span class="in-data-[playing]:hidden">Play</span>
          <span class="hidden in-data-[playing]:inline">Pause</span>
        </Carousel.AutoplayTrigger>
      </div>
    </Carousel.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLIDES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Slide 1'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Slide 2'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Slide 3'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Slide 4'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CarouselAutoplayDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Autoplay showcase"</span></span>
<span class="line"><span class="__shiki_29s5v0">      loop</span></span>
<span class="line"><span class="__shiki_29s5v0">      autoplay</span></span>
<span class="line"><span class="__shiki_29s5v0">      autoplayInterval</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3000</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md space-y-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&#x26;::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-36 w-full flex-col items-center justify-center gap-1 p-6 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> / </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLIDES</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full origin-left scale-x-(--carousel-progress) bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-between gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Previous slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Prev</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Next slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Next</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.AutoplayTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"in-data-[playing]:hidden"</span><span class="__shiki_1zt9fc">>Play&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"hidden in-data-[playing]:inline"</span><span class="__shiki_1zt9fc">>Pause&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.AutoplayTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`vertical-orientation`,children:`Vertical orientation`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`orientation="vertical"`}),` to scroll slides vertically with `,n(a.code,{children:`ArrowUp`}),` and `,n(a.code,{children:`ArrowDown`}),` keyboard support.`]}),`
`,n(s,{preview:n(tt,{}),title:`CarouselVertical.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
import { For } from 'solid-js'

const ITEMS = ['Overview', 'Architecture', 'Accessibility', 'Customization']

const TRIGGER_CLASS =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'

export function CarouselVerticalDemo() {
  return (
    <Carousel.Root
      aria-label="Vertical chapters"
      orientation="vertical"
      class="flex w-full max-w-md items-center gap-3"
    >
      <Carousel.Viewport class="h-40 flex-1 cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900">
        <Carousel.Track class="h-full">
          <For each={ITEMS}>
            {(title, idx) => (
              <Carousel.Item class="flex h-40 w-full flex-col items-center justify-center gap-1 p-6 select-none">
                <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Chapter {idx() + 1}
                </span>
                <span class="text-base font-medium text-neutral-950 dark:text-white">{title}</span>
              </Carousel.Item>
            )}
          </For>
        </Carousel.Track>
      </Carousel.Viewport>

      <div class="flex flex-col items-center gap-2">
        <Carousel.Previous aria-label="Previous slide" class={TRIGGER_CLASS}>
          <ChevronUpIcon />
        </Carousel.Previous>

        <Carousel.IndicatorGroup class="flex flex-col items-center gap-1.5">
          <For each={ITEMS}>
            {(_, idx) => (
              <Carousel.Indicator
                index={idx()}
                aria-label={\`Go to chapter \${idx() + 1}\`}
                class="h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white"
              />
            )}
          </For>
        </Carousel.IndicatorGroup>

        <Carousel.Next aria-label="Next slide" class={TRIGGER_CLASS}>
          <ChevronDownIcon />
        </Carousel.Next>
      </div>
    </Carousel.Root>
  )
}

function ChevronUpIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M3.5 10 8 5.5l4.5 4.5" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M3.5 6 8 10.5 12.5 6" />
    </svg>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Overview'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Architecture'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Accessibility'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Customization'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> TRIGGER_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CarouselVerticalDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Carousel.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Vertical chapters"</span></span>
<span class="line"><span class="__shiki_29s5v0">      orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-md items-center gap-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-40 flex-1 cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&#x26;::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">title</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-40 w-full flex-col items-center justify-center gap-1 p-6 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Chapter </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-base font-medium text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Previous slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronUpIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">idx</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Carousel.Indicator</span></span>
<span class="line"><span class="__shiki_29s5v0">                index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Go to chapter \${</span><span class="__shiki_27bdsv">idx</span><span class="__shiki_141hbl">() </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.IndicatorGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Next slide"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TRIGGER_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Carousel.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronUpIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 10 8 5.5l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronDownIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M3.5 6 8 10.5 12.5 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`viewport`,children:`Viewport`}),`
`,n($.Viewport,{}),`
`,n(a.h3,{id:`track`,children:`Track`}),`
`,n($.Track,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`previous`,children:`Previous`}),`
`,n($.Previous,{}),`
`,n(a.h3,{id:`next`,children:`Next`}),`
`,n($.Next,{}),`
`,n(a.h3,{id:`indicator-group`,children:`IndicatorGroup`}),`
`,n($.IndicatorGroup,{}),`
`,n(a.h3,{id:`indicator`,children:`Indicator`}),`
`,n($.Indicator,{}),`
`,n(a.h3,{id:`autoplay-trigger`,children:`AutoplayTrigger`}),`
`,n($.AutoplayTrigger,{})]})}function at(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(it,e)})):it(e)}function ot(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var st=e=>n(at,Object.assign({frontmatter:lt,headings:ut,routePath:`/components/carousel`,path:`components/carousel/index`},e)),ct={info:{title:`Carousel`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,section:`Components`},metadata:{title:`Carousel — @subf/ui`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,meta:[{property:`og:title`,content:`Carousel — @subf/ui`},{property:`og:description`,content:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`},{property:`og:url`,content:`https://ui.subf.dev/components/carousel`},{name:`twitter:title`,content:`Carousel — @subf/ui`},{name:`twitter:description`,content:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/carousel`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/carousel`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/carousel.md`}]}},lt={title:`Carousel`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,section:`Components`,package:`@subf/ui/carousel`},ut=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Multi-step and draggable`,slug:`multi-step-and-draggable`},{depth:3,text:`Autoplay and progress`,slug:`autoplay-and-progress`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Track`,slug:`track`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`},{depth:3,text:`IndicatorGroup`,slug:`indicator-group`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`AutoplayTrigger`,slug:`autoplay-trigger`}];export{st as default,lt as frontmatter,ut as headings,ct as route};