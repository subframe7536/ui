import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";import{$ as i,D as a,F as o,M as s,N as c,Nt as l,Q as u,U as d,X as f,d as p,ft as m,g as h,h as g,j as _,lt as v,m as y,rt as b,ut as x,w as S,z as C}from"./base-B0YxeLTE.js";import{t as w}from"./createTypes-D8OVmqlY.js";import{$ as ee,Ut as T,ar as E,dr as D,er as O,rr as te,un as k,w as ne,wr as A}from"./DocsLayout-Bu6D8_qZ.js";var[re,j]=A(`CarouselRoot`),ie=`--carousel-index`,ae=`--carousel-count`,oe=`--carousel-step`,se=`--carousel-progress`;function ce(e,t){return typeof e!=`number`||!Number.isFinite(e)?t:Math.max(0,Math.trunc(e))}function le(e,t){return typeof e!=`number`||!Number.isFinite(e)||e<1?t:Math.trunc(e)}function ue(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName;return t===`INPUT`||t===`TEXTAREA`||t===`SELECT`||e.isContentEditable}function de(){return typeof window>`u`||typeof window.matchMedia!=`function`?!1:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function M(e){let t=ee(),n=()=>e.orientation??`horizontal`,r=()=>!!e.loop,a=()=>e.align??`start`,o=i(()=>le(e.step,1)),s=()=>e.draggable??!0,c=()=>!!e.disabled,d=i(()=>le(e.autoplayInterval,4e3)),p=()=>e.pauseOnHover??!0,h=()=>e.pauseOnFocus??!0,g=T(),_=i(()=>g.items().length),[y,S]=b(de());if(typeof window<`u`&&typeof window.matchMedia==`function`){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=e=>{S(e.matches)};typeof e.addEventListener==`function`?(e.addEventListener(`change`,t),m(()=>e.removeEventListener(`change`,t))):typeof e.addListener==`function`&&(e.addListener(t),m(()=>e.removeListener(t)))}let[C,w]=k({value:()=>e.index===void 0?void 0:ce(e.index,0),defaultValue:()=>ce(e.defaultIndex,0),onChange:(t,n)=>{e.onIndexChange?.(t,n)}}),E=i(()=>{let e=_();return e<=0?C():Math.min(Math.max(0,C()),e-1)}),[A,j]=b(!1),[M,fe]=b(!1),[pe,N]=b(!1),[P,F]=b(l(()=>!!e.autoplay&&!y())),[me,I]=b(new Set),[L,he]=b({progress:0,canScrollPrev:!1,canScrollNext:!1,hasMeasured:!1}),R=null,z,B=!1,V,H=ne();m(()=>{V?.(),V=void 0});let U=!1;u(()=>!!e.autoplay,e=>{U?e?l(y)||F(!0):F(!1):U=!0}),u(()=>y(),e=>{e&&F(!1)});let W=i(()=>{if(_()<=1)return!1;if(r())return!0;let e=L();return e.hasMeasured?E()>0||e.canScrollPrev:E()>0}),G=i(()=>{let e=_();if(e<=1)return!1;if(r())return!0;let t=L();return t.hasMeasured?E()<e-1&&t.canScrollNext:E()<e-1}),K=i(()=>{let e=L();if(e.hasMeasured)return e.progress;let t=_();return t<=1?0:Math.min(1,Math.max(0,E()/(t-1)))}),ge=e=>{let t=_();if(t<=0)return 0;let n=Math.trunc(e);return r()?(n%t+t)%t:Math.min(Math.max(0,n),t-1)},_e=l(E),q=(e,t,n,r,i,a=!0)=>{if(c()&&t!==`imperative-action`||_()<=0)return!1;let o=ge(e);if(o===E())return!1;let s=te(t,n,r),l=w(o,s);return l&&(_e=o,a&&z?.(o,i)),l},J=(e,t,n,r,i)=>q(e,t??`imperative-action`,n,r,i,!0),Y=(e,t,n,i)=>{let a=_();if(a<=1)return!1;let s=o(),c=E();return!r()&&c>=a-1?!1:q(c+s,e??`imperative-action`,t,n,i,!0)},X=(e,t,n,i)=>{if(_()<=1)return!1;let a=o(),s=E();return!r()&&s<=0?!1:q(s-a,e??`imperative-action`,t,n,i,!0)},ve=(e,t,n)=>{if(c())return z?.(E(),{instant:!0}),!1;let r=q(e,t,n,void 0,void 0,!1);return!r&&e!==E()&&z?.(E(),{instant:!1}),r},Z=()=>{N(!1),F(!0)},Q=()=>{F(!1),H.clear()},ye=()=>{c()||(P()?Q():Z())};u(()=>E(),e=>{e!==_e&&(_e=e,z?.(e))});function be(){l(c)||!Y(`autoplay`)&&!l(r)&&F(!1)}u(()=>({isDisabled:c(),isPlaying:P(),pausedByHover:p()&&M(),pausedByFocus:h()&&pe(),isDragging:A(),interval:d(),currentIndex:E(),total:_(),canAdvance:r()||G()}),({isDisabled:e,isPlaying:t,pausedByHover:n,pausedByFocus:r,isDragging:i,interval:a,total:o,canAdvance:s})=>{H.clear(),e||!t||n||r||i||o<=1||!s||H.start(a,be)});let xe={scrollTo(e,t){J(e,`imperative-action`,void 0,void 0,t)},scrollNext(e){Y(`imperative-action`,void 0,void 0,e)},scrollPrev(e){X(`imperative-action`,void 0,void 0,e)},play:Z,pause:Q};u(()=>e.actionsRef,e=>{typeof e==`function`&&e(xe)});let Se=e=>{if(B=!1,c()||e.defaultPrevented||ue(e.target))return;let r=n()===`horizontal`,i=t()===`rtl`,a=e.target instanceof Element?e.target:void 0;if(r){if(e.key===`ArrowRight`){e.preventDefault(),i?X(`keyboard`,e,a):Y(`keyboard`,e,a);return}if(e.key===`ArrowLeft`){e.preventDefault(),i?Y(`keyboard`,e,a):X(`keyboard`,e,a);return}}else{if(e.key===`ArrowDown`){e.preventDefault(),Y(`keyboard`,e,a);return}if(e.key===`ArrowUp`){e.preventDefault(),X(`keyboard`,e,a);return}}e.key===`Home`?(e.preventDefault(),J(0,`keyboard`,e,a)):e.key===`End`&&(e.preventDefault(),J(Math.max(0,_()-1),`keyboard`,e,a))},Ce=()=>{B=!0,V?.();let e=R?.ownerDocument.defaultView;if(!e)return;let t=()=>{B=!1,V?.(),V=void 0};e.addEventListener(`pointerup`,t,{once:!0}),e.addEventListener(`pointercancel`,t,{once:!0}),V=()=>{e.removeEventListener(`pointerup`,t),e.removeEventListener(`pointercancel`,t)}},we=e=>{`pointerType`in e&&e.pointerType===`touch`||fe(!0)},Te=e=>{`pointerType`in e&&e.pointerType===`touch`||fe(!1)},Ee=()=>{B||N(!0)},De=e=>{let t=e.relatedTarget;R&&t instanceof Node&&R.contains(t)||N(!1)},Oe=i(()=>{let e=new Map,t=g.items();for(let n=0;n<t.length;n+=1)e.set(t[n],n);return e}),ke={index:E,count:_,orientation:n,loop:r,align:a,step:o,draggable:s,disabled:c,playing:P,dragging:A,setDragging:j,canScrollPrev:W,canScrollNext:G,progress:K,prefersReducedMotion:y,slides:g.items,registerSlide:g.registerItem,getSlideIndex:e=>Oe().get(e)??-1,isSlideInView:e=>{let t=me();return t.size>0?t.has(e):e===E()},setInViewIndices:I,setScrollMetrics:e=>{he({...e,hasMeasured:!0})},registerScrollToSlide:e=>{z=e},scrollTo:J,scrollNext:Y,scrollPrev:X,syncIndexFromScroll:ve,play:Z,pause:Q,toggleAutoplay:ye},Ae={get index(){return E()},get count(){return _()},get step(){return o()},get orientation(){return n()},get disabled(){return c()},get canScrollPrev(){return W()},get canScrollNext(){return G()},get dragging(){return A()},get playing(){return P()},get progress(){return K()}},je=()=>({[ie]:String(E()),[ae]:String(_()),[oe]:String(o()),[se]:String(K())}),Me=x(e,`index`,`defaultIndex`,`onIndexChange`,`orientation`,`loop`,`align`,`step`,`draggable`,`disabled`,`autoplay`,`autoplayInterval`,`pauseOnHover`,`pauseOnFocus`,`actionsRef`,`ref`,`onKeyDown`,`onMouseEnter`,`onMouseLeave`,`onPointerDown`,`onPointerEnter`,`onPointerLeave`,`onFocusIn`,`onFocusOut`);return f(re,{value:ke,get children(){return f(D,v({defaultTag:`div`,state:Ae,get baseStyle(){return je()},role:`region`,"aria-roledescription":`carousel`,get"data-orientation"(){return n()},get"data-disabled"(){return c()?``:void 0},get"data-dragging"(){return A()?``:void 0},get"data-playing"(){return P()?``:void 0},get"data-can-scroll-prev"(){return W()?``:void 0},get"data-can-scroll-next"(){return G()?``:void 0},ref:[e.ref,e=>{R=e}],get onKeyDown(){return O(e.onKeyDown,Se)},get onPointerDown(){return O(e.onPointerDown,Ce)},get onMouseEnter(){return O(e.onMouseEnter,we)},get onMouseLeave(){return O(e.onMouseLeave,Te)},get onPointerEnter(){return O(e.onPointerEnter,we)},get onPointerLeave(){return O(e.onPointerLeave,Te)},get onFocusIn(){return O(e.onFocusIn,Ee)},get onFocusOut(){return O(e.onFocusOut,De)}},Me))}})}var fe=150,pe=500,N=4,P=.3,F=20,me=50,I=1;function L(e,t,n){return Math.min(n,Math.max(t,e))}function he(e){return e instanceof Element&&!!e.closest(`button, a[href], input, textarea, select, [contenteditable="true"], [role="button"]`)}function R(e,t,n,r,i){let a=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n===`horizontal`){let t=Math.max(0,e.scrollWidth-e.clientWidth);if(i){let n=a.right-o.right+Math.abs(e.scrollLeft),i=n;return r===`center`?i=n-(a.width-o.width)/2:r===`end`&&(i=n-(a.width-o.width)),-L(i,0,t)}let n=o.left-a.left+e.scrollLeft,s=n;return r===`center`?s=n-(a.width-o.width)/2:r===`end`&&(s=n-(a.width-o.width)),L(s,0,t)}let s=Math.max(0,e.scrollHeight-e.clientHeight),c=o.top-a.top+e.scrollTop,l=c;return r===`center`?l=c-(a.height-o.height)/2:r===`end`&&(l=c-(a.height-o.height)),L(l,0,s)}function z(e,t,n,r,i){if(n===`horizontal`){if(r===`center`){let n=e.left+e.width/2,r=t.left+t.width/2;return Math.abs(r-n)}return Math.abs(r===`end`?i?t.left-e.left:t.right-e.right:i?t.right-e.right:t.left-e.left)}if(r===`center`){let n=e.top+e.height/2,r=t.top+t.height/2;return Math.abs(r-n)}return Math.abs(r===`end`?t.bottom-e.bottom:t.top-e.top)}function B(e){let t=j(),n=ee(),[r,i]=b(null),a=null,o=ne(),s=ne(),c=!1,d=null,p=!1,h=!1,g=null,_=0,y=0,S=0,C=0,w=0,T=!1,E;function te(e){let r=l(t.slides);if(r.length===0)return null;let i=e.getBoundingClientRect();if(i.width===0&&i.height===0)return null;let a=l(t.orientation),o=l(t.align),s=a===`horizontal`&&l(n)===`rtl`,c=-1,u=1/0;for(let e=0;e<r.length;e+=1){let t=l(r[e].element);if(!t)continue;let n=z(i,t.getBoundingClientRect(),a,o,s);n<u&&(u=n,c=e)}return c>=0?c:null}function k(e=a){if(!e)return;let r=l(t.orientation)===`horizontal`,i=r&&l(n)===`rtl`,o=r?e.clientWidth:e.clientHeight,s=r?e.scrollWidth:e.scrollHeight,c=Math.max(0,s-o);if(c>0){let n=L(r?i?Math.abs(e.scrollLeft):e.scrollLeft:e.scrollTop,0,c);t.setScrollMetrics({progress:L(n/c,0,1),canScrollPrev:n>I,canScrollNext:n<c-I})}let u=e.getBoundingClientRect();if(u.width>0||u.height>0){let e=l(t.slides),n=new Set;for(let t=0;t<e.length;t+=1){let i=l(e[t].element);if(!i)continue;let a=i.getBoundingClientRect();(r?a.right>u.left+I&&a.left<u.right-I:a.bottom>u.top+I&&a.top<u.bottom-I)&&n.add(t)}t.setInViewIndices(n)}}function A(e,r){let i=a;if(!i)return;let s=l(t.slides),u=s[e]?l(s[e].element):void 0;if(!u)return;let f=l(t.orientation),p=R(i,u,f,l(t.align),f===`horizontal`&&l(n)===`rtl`),m=!!r?.instant||l(t.prefersReducedMotion);c=!0,d=p,o.start(pe,()=>{c=!1,d=null,k(i)}),typeof i.scrollTo==`function`?i.scrollTo({[f===`horizontal`?`left`:`top`]:p,behavior:m?`instant`:`smooth`}):f===`horizontal`?i.scrollLeft=p:i.scrollTop=p,k(i)}function re(e,n=!1){let r=a;if(!r||l(t.dragging))return;if(k(r),c){if(n&&d!==null){let e=l(t.orientation)===`horizontal`?r.scrollLeft:r.scrollTop;if(Math.abs(e-d)>2)return}c=!1,d=null;return}let i=te(r),o=p?`pointer`:`scroll`;p=!1,i!==null&&i!==l(t.index)&&t.syncIndexFromScroll(i,o,e)}function ie(e){k(),l(t.dragging)||o.start(fe,()=>{re(e)})}function ae(e,r,i){let a=l(t.index),o=te(e),s=l(t.count);if(s<=1)return a;let c=l(t.orientation)===`horizontal`,u=c&&l(n)===`rtl`?r>0:r<0,d=l(t.step),f=l(t.loop),p=e=>{let t=C+e;return f?(t%s+s)%s:L(t,0,s-1)};if(o!==null&&o!==C){if(d<=1)return o;let e=o-C;if(u?e>0:e<0){let t=Math.max(1,Math.round(Math.abs(e)/d));return p((u?1:-1)*t*d)}return o}let m=c?e.clientWidth:e.clientHeight,h=Math.min(me,m>0?m*.15:me),g=Math.abs(r),_=g/Math.max(1,i);return g>=h||_>=P&&g>=F?p((u?1:-1)*d):o??a}function oe(e){E?.(),E=void 0;let n=a;if(n&&g!==null)try{n.hasPointerCapture?.(g)&&n.releasePointerCapture(g)}catch{}let r=T,i=w,o=Date.now()-S;if(g=null,T=!1,w=0,n&&(n.style.scrollBehavior=``,n.style.userSelect=``),r&&n){h=!0,s.start(0,()=>{h=!1}),p=!0;let r=ae(n,i,o);t.setDragging(!1),r===l(t.index)?A(l(t.index)):t.syncIndexFromScroll(r,`pointer`,e)&&A(r),p=!1}else t.setDragging(!1)}function se(e){if(!t.draggable()||t.disabled()||e.button!==0||e.pointerType===`touch`||he(e.target))return;let n=a;if(!n)return;let r=t.orientation()===`horizontal`;g=e.pointerId,_=r?e.clientX:e.clientY,y=r?n.scrollLeft:n.scrollTop,S=Date.now(),C=l(t.index),w=0,T=!1,h=!1,s.clear();let i=n.ownerDocument.defaultView;if(!i)return;let u=e=>{if(e.pointerId!==g)return;let i=(r?e.clientX:e.clientY)-_;if(w=i,!T&&Math.abs(i)>=N){T=!0,c=!1,d=null,o.clear(),n.style.scrollSnapType=`none`,n.style.scrollBehavior=`auto`,n.style.userSelect=`none`,t.setDragging(!0);try{n.setPointerCapture?.(e.pointerId)}catch{}}T&&(e.preventDefault(),r?n.scrollLeft=y-i:n.scrollTop=y-i,k(n))},f=e=>{e.pointerId===g&&oe(e)};i.addEventListener(`pointermove`,u),i.addEventListener(`pointerup`,f),i.addEventListener(`pointercancel`,f),E=()=>{i.removeEventListener(`pointermove`,u),i.removeEventListener(`pointerup`,f),i.removeEventListener(`pointercancel`,f)}}function ce(e){t.draggable()&&!t.disabled()&&e.preventDefault()}function le(e){h&&(h=!1,s.clear(),e.preventDefault(),e.stopPropagation())}u(()=>t.disabled()||!t.draggable(),e=>{e&&g!==null&&oe()}),t.registerScrollToSlide(A),m(()=>{E?.(),E=void 0,t.registerScrollToSlide(void 0)});function ue(e){o.clear(),re(e,!0)}u(()=>r(),e=>{if(!e)return;e.addEventListener(`scrollend`,ue);let t;return typeof ResizeObserver<`u`&&(t=new ResizeObserver(()=>{k(e)}),t.observe(e)),k(e),()=>{e.removeEventListener(`scrollend`,ue),t?.disconnect()}}),u(()=>({el:r(),slidesCount:t.count(),orientation:t.orientation(),dir:n()}),({el:e})=>{k(e)});let de={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get draggable(){return t.draggable()&&!t.disabled()},get dragging(){return t.dragging()},get canScrollPrev(){return t.canScrollPrev()},get canScrollNext(){return t.canScrollNext()},get progress(){return t.progress()}},M=()=>{let e=t.orientation()===`horizontal`,n=t.disabled(),r=t.dragging();return{"overflow-x":n?`hidden`:e?`auto`:`hidden`,"overflow-y":n||e?`hidden`:`auto`,"scroll-snap-type":r?`none`:e?`x mandatory`:`y mandatory`,...r?{"user-select":`none`}:{}}},B=x(e,`ref`,`onScroll`,`onPointerDown`,`onDragStart`,`onClick`);return f(D,v({defaultTag:`div`,state:de,get baseStyle(){return M()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-draggable"(){return t.draggable()&&!t.disabled()?``:void 0},get"data-dragging"(){return t.dragging()?``:void 0},get"data-can-scroll-prev"(){return t.canScrollPrev()?``:void 0},get"data-can-scroll-next"(){return t.canScrollNext()?``:void 0},ref:[e.ref,e=>{a=e,i(e)}],get onScroll(){return O(e.onScroll,ie)},get onPointerDown(){return O(e.onPointerDown,se)},get onDragStart(){return O(e.onDragStart,ce)},get onClick(){return O(e.onClick,le)}},B))}function V(e){let t=j(),n={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get dragging(){return t.dragging()}},r=()=>({display:`flex`,"flex-direction":t.orientation()===`horizontal`?`row`:`column`});return f(D,v({defaultTag:`div`,state:n,get baseStyle(){return r()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-dragging"(){return t.dragging()?``:void 0}},e))}function H(e){let t=j(),[n,r]=b(null),o={element:()=>n()??void 0};u(()=>n(),e=>{if(e)return t.registerSlide(o)});let s=i(()=>t.getSlideIndex(o)),c=()=>{let e=s();return e>=0&&e===t.index()},l=()=>{let e=s();return e>=0&&t.isSlideInView(e)},d=()=>{if(e[`aria-label`]!==void 0)return e[`aria-label`];let n=s(),r=t.count();if(n>=0&&r>0)return`${n+1} of ${r}`},p={get index(){return s()},get active(){return c()},get inView(){return l()},get disabled(){return t.disabled()},get orientation(){return t.orientation()}},m=()=>({"scroll-snap-align":t.align(),"flex-shrink":0}),h=x(e,`ref`,`aria-label`);return f(D,v({defaultTag:`div`,state:p,get baseStyle(){return m()},role:`group`,"aria-roledescription":`slide`,get"aria-label"(){return d()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0},get"data-active"(){return c()?``:void 0},get"data-in-view"(){return l()?``:void 0},get"data-index"(){return a(()=>s()>=0)()?s():void 0},ref:[e.ref,e=>{r(e)}]},h))}function U(e){let t=j(),n=()=>!!e.disabled||t.disabled()||!t.loop()&&!t.canScrollPrev(),r=E({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.scrollPrev(`trigger-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()},get orientation(){return t.orientation()}},o=x(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(D,v({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},o,{onClick:t=>{n()?t.preventDefault():O(e.onClick,i)(t)},onKeyDown:t=>{n()?r.handleKeyDown(t):O(e.onKeyDown,r.handleKeyDown)(t)},onKeyUp:t=>{n()||O(e.onKeyUp,r.handleKeyUp)(t)}}))}function W(e){let t=j(),n=()=>!!e.disabled||t.disabled()||!t.loop()&&!t.canScrollNext(),r=E({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.scrollNext(`trigger-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()},get orientation(){return t.orientation()}},o=x(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(D,v({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},o,{onClick:t=>{n()?t.preventDefault():O(e.onClick,i)(t)},onKeyDown:t=>{n()?r.handleKeyDown(t):O(e.onKeyDown,r.handleKeyDown)(t)},onKeyUp:t=>{n()||O(e.onKeyUp,r.handleKeyUp)(t)}}))}function G(e){let t=j(),n={get orientation(){return t.orientation()},get disabled(){return t.disabled()},get index(){return t.index()},get count(){return t.count()}},r=x(e,`aria-label`);return f(D,v({defaultTag:`div`,state:n,role:`group`,get"aria-label"(){return e[`aria-label`]??`Choose a slide to display`},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return t.disabled()?``:void 0}},r))}function K(e){let t=j(),n=()=>!!e.disabled||t.disabled(),r=()=>e.index===t.index(),i=E({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),a=n=>{let r=e.index;i.handleClick(n,e=>{t.scrollTo(r,`indicator-press`,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},o={get active(){return r()},get index(){return e.index},get disabled(){return n()},get orientation(){return t.orientation()}},s=x(e,`index`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(D,v({defaultTag:`button`,state:o,get type(){return i.type()},get role(){return i.role()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-current"(){return r()?`true`:void 0},get"data-active"(){return r()?``:void 0},get"data-index"(){return e.index},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i.dataDisabled()},get tabindex(){return i.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():O(e.onClick,a)(t)},onKeyDown:t=>{n()?i.handleKeyDown(t):O(e.onKeyDown,i.handleKeyDown)(t)},onKeyUp:t=>{n()||O(e.onKeyUp,i.handleKeyUp)(t)}}))}function ge(e){let t=j(),n=()=>!!e.disabled||t.disabled(),r=()=>t.playing(),i=E({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),a=e=>{i.handleClick(e,()=>{t.toggleAutoplay()})},o={get playing(){return r()},get disabled(){return n()},get orientation(){return t.orientation()}},s=x(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return f(D,v({defaultTag:`button`,state:o,get type(){return i.type()},get role(){return i.role()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-pressed"(){return r()?`true`:`false`},get"data-playing"(){return r()?``:void 0},get"data-orientation"(){return t.orientation()},get"data-disabled"(){return i.dataDisabled()},get tabindex(){return i.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():O(e.onClick,a)(t)},onKeyDown:t=>{n()?i.handleKeyDown(t):O(e.onKeyDown,i.handleKeyDown)(t)},onKeyUp:t=>{n()||O(e.onKeyUp,i.handleKeyUp)(t)}}))}var _e=C(`<div class="h-1 w-full bg-neutral-200 dark:bg-neutral-800"><div class="h-full origin-left scale-x-(--carousel-progress) bg-neutral-950 dark:bg-white">`),q=C(`<span class=in-data-[playing]:hidden>Play`),J=C(`<span class="hidden in-data-[playing]:inline">Pause`),Y=C(`<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),X=C(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400"><!$><!/> / <!$><!/>`),ve=C(`<span class="text-base font-medium text-neutral-950 dark:text-white">`),Z=[`Slide 1`,`Slide 2`,`Slide 3`,`Slide 4`],Q=`inline-flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white px-2.5 text-xs font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function ye(){return f(M,{"aria-label":`Autoplay showcase`,loop:!0,autoplay:!0,autoplayInterval:3e3,class:`w-full max-w-md space-y-3`,get children(){return[f(B,{class:`cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(V,{get children(){return f(d,{each:Z,children:(e,t)=>f(H,{class:`flex h-36 w-full flex-col items-center justify-center gap-1 p-6 select-none`,get children(){return[(()=>{var e=g(X),n=e.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling.nextSibling,[o,c]=h(a.nextSibling);return S(e,()=>t()+1,r,i),S(e,s(()=>Z.length),o,c),e})(),(()=>{var t=g(ve);return S(t,e),t})()]}})})}})}}),g(_e),(()=>{var e=g(Y),t=e.firstChild,n=t.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling,[o,s]=h(a.nextSibling),c=t.nextSibling,[l,u]=h(c.nextSibling);return S(t,f(U,{"aria-label":`Previous slide`,class:Q,children:`Prev`}),r,i),S(t,f(W,{"aria-label":`Next slide`,class:Q,children:`Next`}),o,s),S(e,f(ge,{class:Q,get children(){return[g(q),g(J)]}}),l,u),e})()]}})}var be=C(`<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),xe=C(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">`),Se=C(`<span class="text-lg font-medium text-neutral-950 dark:text-white">`),Ce=C(`<span class="text-sm text-neutral-600 dark:text-neutral-300">`),we=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Te=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),Ee=[{id:`01`,title:`Scroll Snap`,subtitle:`Native CSS scroll-snap alignment`},{id:`02`,title:`Keyboard Ready`,subtitle:`Arrow keys, Home/End, and RTL`},{id:`03`,title:`Pointer Drag`,subtitle:`Drag smoothly with mouse or pen`},{id:`04`,title:`Zero Dependencies`,subtitle:`Pure headless SolidJS 2.0 primitive`}],De=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function Oe(){return f(M,{"aria-label":`Feature highlights`,class:`w-full max-w-md space-y-3`,get children(){return[f(B,{class:`cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(V,{get children(){return f(d,{each:Ee,children:e=>f(H,{class:`flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none`,get children(){return[(()=>{var t=g(xe);return S(t,s(()=>e.id)),t})(),(()=>{var t=g(Se);return S(t,s(()=>e.title)),t})(),(()=>{var t=g(Ce);return S(t,s(()=>e.subtitle)),t})()]}})})}})}}),(()=>{var e=g(be),t=e.firstChild,n=t.firstChild,[r,i]=h(n.nextSibling),a=r.nextSibling,[o,s]=h(a.nextSibling),c=t.nextSibling,[l,u]=h(c.nextSibling);return S(t,f(U,{"aria-label":`Previous slide`,class:De,get children(){return f(ke,{})}}),r,i),S(t,f(W,{"aria-label":`Next slide`,class:De,get children(){return f(Ae,{})}}),o,s),S(e,f(G,{class:`flex items-center gap-1.5`,get children(){return f(d,{each:Ee,children:(e,t)=>f(K,{get index(){return t()},get"aria-label"(){return`Go to slide ${t()+1}`},class:`h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white`})})}}),l,u),e})()]}})}function ke(){return g(we)}function Ae(){return g(Te)}var je=C(`<span aria-hidden=true class="pointer-events-none absolute top-0 bottom-0 z-1 rounded-none bg-neutral-950 transition-[left,right] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-white">`),Me=C(`<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-1.5"><!$><!/><!$><!/></div><!$><!/>`),Ne=C(`<div class="w-full max-w-md space-y-3"><div class="flex flex-wrap items-center justify-between gap-2 text-xs"><div class="flex items-center gap-1.5"><span class="text-neutral-600 dark:text-neutral-400">Step</span><!$><!/></div><button type=button class="inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200"></button></div><!$><!/>`),Pe=C(`<button type=button class="inline-flex h-7 items-center justify-center rounded-none border border-neutral-950 bg-white px-2 text-xs font-normal text-neutral-950 select-none hover:not-data-[active]:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 data-[active]:text-white data-[active]:hover:bg-neutral-800 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[active]:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white dark:data-[active]:text-neutral-950 dark:data-[active]:hover:bg-neutral-200">`),Fe=C(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">`),Ie=C(`<span class="text-lg font-medium text-neutral-950 dark:text-white">`),Le=C(`<span class="text-sm text-neutral-600 dark:text-neutral-300">`),Re=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),ze=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),Be=[{id:`01`,title:`Overview`,subtitle:`Configure how many slides move per step`},{id:`02`,title:`Multi-step`,subtitle:`Jump across multiple slides in one motion`},{id:`03`,title:`Scroll Snap`,subtitle:`Smooth native CSS scroll-snap alignment`},{id:`04`,title:`Draggable`,subtitle:`Toggle pointer dragging on or off anytime`},{id:`05`,title:`Stretch Indicator`,subtitle:`Active indicator stretches and retracts across steps`},{id:`06`,title:`Accessible`,subtitle:`Full keyboard, ARIA, and reduced-motion support`}],Ve=[1,2,3],He=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function Ue(){let[e,t]=b(2),[n,r]=b(!0),[i,a]=b(0),[l,u]=b(`forward`),p=e=>{let t=i();e!==t&&(u(e>t?`forward`:`backward`),a(e))};var m=g(Ne),v=m.firstChild,x=v.firstChild,C=x.firstChild.nextSibling,[w,ee]=h(C.nextSibling),T=x.nextSibling,E=v.nextSibling,[D,O]=h(E.nextSibling);return S(x,f(d,{each:Ve,children:n=>(()=>{var r=g(Pe);return r._$$click=()=>t(n),S(r,n),y(()=>({e:e()===n?`true`:`false`,t:e()===n?``:void 0}),({e,t},n)=>{e!==n?.e&&c(r,`aria-pressed`,e),t!==n?.t&&c(r,`data-active`,t)}),_(),r})()}),w,ee),T._$$click=()=>r(e=>!e),S(T,()=>n()?`Draggable: On`:`Draggable: Off`),S(m,f(M,{"aria-label":`Multi-step slides`,get step(){return e()},get draggable(){return n()},onIndexChange:p,class:`space-y-3`,get children(){return[f(B,{class:`border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[draggable]:cursor-grab data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(V,{get children(){return f(d,{each:Be,children:e=>f(H,{class:`flex h-44 w-full flex-col items-center justify-center gap-1 p-6 text-center select-none`,get children(){return[(()=>{var t=g(Fe);return S(t,s(()=>e.id)),t})(),(()=>{var t=g(Ie);return S(t,s(()=>e.title)),t})(),(()=>{var t=g(Le);return S(t,s(()=>e.subtitle)),t})()]}})})}})}}),(()=>{var e=g(Me),t=e.firstChild,n=t.firstChild,[r,a]=h(n.nextSibling),s=r.nextSibling,[c,u]=h(s.nextSibling),p=t.nextSibling,[m,_]=h(p.nextSibling);return S(t,f(U,{"aria-label":`Previous slides`,class:He,get children(){return f(We,{})}}),r,a),S(t,f(W,{"aria-label":`Next slides`,class:He,get children(){return f(Ge,{})}}),c,u),S(e,f(G,{class:`relative inline-flex items-center gap-1.5`,get children(){return[f(d,{each:Be,children:(e,t)=>f(K,{get index(){return t()},get"aria-label"(){return`Go to slide ${t()+1}: ${e.title}`},class:`h-2.5 w-2.5 shrink-0 cursor-pointer rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white`})}),(()=>{var e=g(je);return y(()=>({e:`${i()}rem`,t:`${Be.length-1-i()}rem`,a:l()===`forward`?`110ms, 0ms`:`0ms, 110ms`}),({e:t,t:n,a:r},i)=>{t!==i?.e&&o(e,`left`,t),n!==i?.t&&o(e,`right`,n),r!==i?.a&&o(e,`transition-delay`,r)}),e})()]}}),m,_),e})()]}}),D,O),y(()=>({e:n()?`true`:`false`,t:n()?``:void 0}),({e,t},n)=>{e!==n?.e&&c(T,`aria-pressed`,e),t!==n?.t&&c(T,`data-active`,t)}),_(),m}function We(){return g(Re)}function Ge(){return g(ze)}p([`click`]);var Ke=C(`<div class="flex flex-col items-center gap-2"><!$><!/><!$><!/><!$><!/>`),qe=C(`<span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">Chapter <!$><!/>`),Je=C(`<span class="text-base font-medium text-neutral-950 dark:text-white">`),Ye=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 10 8 5.5l4.5 4.5">`),Xe=C(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M3.5 6 8 10.5 12.5 6">`),Ze=[`Overview`,`Architecture`,`Accessibility`,`Customization`],Qe=`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-400 data-[disabled]:text-neutral-400 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[disabled]:border-neutral-600 dark:data-[disabled]:text-neutral-600`;function $e(){return f(M,{"aria-label":`Vertical chapters`,orientation:`vertical`,class:`flex w-full max-w-md items-center gap-3`,get children(){return[f(B,{class:`h-40 flex-1 cursor-grab border border-neutral-950 bg-neutral-50 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing dark:border-white dark:bg-neutral-900`,get children(){return f(V,{class:`h-full`,get children(){return f(d,{each:Ze,children:(e,t)=>f(H,{class:`flex h-40 w-full flex-col items-center justify-center gap-1 p-6 select-none`,get children(){return[(()=>{var e=g(qe),n=e.firstChild.nextSibling,[r,i]=h(n.nextSibling);return S(e,()=>t()+1,r,i),e})(),(()=>{var t=g(Je);return S(t,e),t})()]}})})}})}}),(()=>{var e=g(Ke),t=e.firstChild,[n,r]=h(t.nextSibling),i=n.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling,[c,l]=h(s.nextSibling);return S(e,f(U,{"aria-label":`Previous slide`,class:Qe,get children(){return f(et,{})}}),n,r),S(e,f(G,{class:`flex flex-col items-center gap-1.5`,get children(){return f(d,{each:Ze,children:(e,t)=>f(K,{get index(){return t()},get"aria-label"(){return`Go to chapter ${t()+1}`},class:`h-2.5 w-2.5 rounded-none border border-neutral-950 bg-white transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[active]:bg-neutral-950 dark:border-white dark:bg-neutral-950 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[active]:bg-white`})})}}),a,o),S(e,f(W,{"aria-label":`Next slide`,class:Qe,get children(){return f(tt,{})}}),c,l),e})()]}})}function et(){return g(Ye)}function tt(){return g(Xe)}var $=w("# Carousel\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the carousel and manages slide navigation, scroll state,\nkeyboard interaction, and optional autoplay.\nRenders a `<div>` element with `role=\"region\"` and `aria-roledescription=\"carousel\"`.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| index | `number` | - | The controlled zero-based index of the active slide. |\n| defaultIndex | `number` | `0` | The uncontrolled initial zero-based index of the active slide. |\n| onIndexChange | `((index: number, eventDetails: CarouselRootChangeEventDetails) => void)` | - | Event handler called when the active slide index changes. |\n| orientation | `Orientation` | `'horizontal'` | The layout and scrolling orientation of the carousel. |\n| loop | `boolean` | `false` | Whether navigation wraps around at the start and end of the carousel. |\n| align | `CarouselAlign` | `'start'` | How slides align within the viewport when snapped. |\n| step | `number` | `1` | The number of slides to advance or retreat per navigation step. |\n| draggable | `boolean` | `true` | Whether pointer dragging on the viewport scrolls the carousel. |\n| disabled | `boolean` | `false` | Whether the carousel should ignore user interaction. |\n| autoplay | `boolean` | `false` | Whether the carousel automatically advances slides on an interval. Disabled by default when `prefers-reduced-motion: reduce` is active. |\n| autoplayInterval | `number` | `4000` | Time in milliseconds between automatic slide advances when `autoplay` is active. |\n| pauseOnHover | `boolean` | `true` | Whether hovering over the carousel pauses autoplay. |\n| pauseOnFocus | `boolean` | `true` | Whether focus inside the carousel pauses autoplay. |\n| actionsRef | `((actions: CarouselRootActions) => void)` | - | A ref to imperative actions for controlling the carousel programmatically. |\n| class | `ClassValue \\| ((state: CarouselRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n| data-playing | - | Present when autoplay is active. |\n| data-can-scroll-prev | - | Present when the carousel can scroll to a previous slide. |\n| data-can-scroll-next | - | Present when the carousel can scroll to a next slide. |\n\n**Root CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --carousel-index | number | The zero-based index of the currently active slide. |\n| --carousel-count | number | The total number of registered slides in the carousel. |\n| --carousel-step | number | The number of slides moved per navigation step. |\n| --carousel-progress | number | The normalized scroll progress between `0` and `1`. |\n\n### Viewport\n\nThe scrollable viewport container that applies CSS Scroll Snap and tracks scroll progress,\nslide visibility, RTL scroll offsets, and optional pointer-drag scrolling.\nRenders a `<div>` element.\n\n**Viewport Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselViewportState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselViewportState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselViewportState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Viewport Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-draggable | - | Present when pointer dragging is enabled on the viewport. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n| data-can-scroll-prev | - | Present when the carousel can scroll to a previous slide. |\n| data-can-scroll-next | - | Present when the carousel can scroll to a next slide. |\n\n### Track\n\nContainer holding the carousel slides along the active orientation axis.\nRenders a `<div>` element.\n\n**Track Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselTrackState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselTrackState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselTrackState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Track Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-dragging | - | Present while the user is dragging the carousel viewport with a pointer. |\n\n### Item\n\nAn individual slide inside `Carousel.Track`.\nRenders a `<div>` element with `role=\"group\"` and `aria-roledescription=\"slide\"`.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n| data-active | - | Present when this slide is the currently active slide. |\n| data-in-view | - | Present when this slide is currently visible inside the viewport. |\n| data-index | - | The zero-based index of this slide within the carousel. |\n\n### Previous\n\nA button that navigates to the previous slide.\nAutomatically disabled when the carousel is disabled, or when `loop` is `false`\nand the carousel cannot scroll further backward.\nRenders a `<button>` element.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the previous slide button is disabled. |\n\n### Next\n\nA button that navigates to the next slide.\nAutomatically disabled when the carousel is disabled, or when `loop` is `false`\nand the carousel cannot scroll further forward.\nRenders a `<button>` element.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the next slide button is disabled. |\n\n### IndicatorGroup\n\nContainer grouping `Carousel.Indicator` pagination controls.\nRenders a `<div>` element with `role=\"group\"`.\n\n**IndicatorGroup Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: CarouselIndicatorGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselIndicatorGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselIndicatorGroupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**IndicatorGroup Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-disabled | - | Present when the carousel is disabled. |\n\n### Indicator\n\nA pagination dot button that navigates directly to the slide at `index`.\nRenders a `<button>` element.\n\n**Indicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| index* | `number` | - | The zero-based index of the slide this indicator activates. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselIndicatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Indicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-active | - | Present when the indicator corresponds to the currently active slide. |\n| data-index | - | The zero-based slide index targeted by this indicator. |\n| data-disabled | - | Present when the indicator button is disabled. |\n\n### AutoplayTrigger\n\nA toggle button that starts or pauses carousel autoplay.\nRenders a `<button>` element with `aria-pressed`.\n\n**AutoplayTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: CarouselAutoplayTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: CarouselAutoplayTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, CarouselAutoplayTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**AutoplayTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | - | Indicates the orientation of the carousel (`'horizontal'` or `'vertical'`). |\n| data-playing | - | Present when autoplay is active. |\n| data-disabled | - | Present when the autoplay trigger button is disabled. |\n",[`Root`,`Viewport`,`Track`,`Item`,`Previous`,`Next`,`IndicatorGroup`,`Indicator`,`AutoplayTrigger`]);function nt(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||it(`Demo`,!0),o||it(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Carousel is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(Oe,{}),title:`Carousel.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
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
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Label the carousel region`}),`: `,t(a.code,{children:`Carousel.Root`}),` renders a `,t(a.code,{children:`<div>`}),` with `,t(a.code,{children:`role="region"`}),` and `,t(a.code,{children:`aria-roledescription="carousel"`}),`. Always provide an `,t(a.code,{children:`aria-label`}),` or `,t(a.code,{children:`aria-labelledby`}),` so assistive technologies can identify the carousel landmark.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Native CSS Scroll Snap`}),`: `,t(a.code,{children:`Carousel.Viewport`}),` sets functional `,t(a.code,{children:`overflow`}),` and `,t(a.code,{children:`scroll-snap-type`}),` styles while `,t(a.code,{children:`Carousel.Item`}),` sets `,t(a.code,{children:`scroll-snap-align`}),`. Size slides with CSS (`,t(a.code,{children:`w-full`}),`, `,t(a.code,{children:`w-1/2`}),`, etc.) to show one or multiple slides per viewport.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Reduced motion`}),`: When `,t(a.code,{children:`prefers-reduced-motion: reduce`}),` is active, autoplay is disabled by default and programmatic navigation uses instant scrolling instead of smooth scrolling.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Keyboard & RTL`}),`: Arrow keys (`,t(a.code,{children:`ArrowLeft`}),`/`,t(a.code,{children:`ArrowRight`}),` in horizontal mode, `,t(a.code,{children:`ArrowUp`}),`/`,t(a.code,{children:`ArrowDown`}),` in vertical mode) and `,t(a.code,{children:`Home`}),`/`,t(a.code,{children:`End`}),` navigate slides, automatically flipping horizontal arrow direction inside `,t(a.code,{children:`<DirectionProvider direction="rtl">`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Carousel.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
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
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`multi-step-and-draggable`,children:`Multi-step and draggable`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`step`}),` to advance multiple slides per navigation or drag gesture, and toggle `,t(a.code,{children:`draggable`}),` to enable or disable pointer dragging. Combine `,t(a.code,{children:`onIndexChange`}),` with CSS transitions to animate the active indicator across steps.`]}),`
`,t(s,{preview:t(Ue,{}),title:`CarouselStep.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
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
`,t(a.h3,{id:`autoplay-and-progress`,children:`Autoplay and progress`}),`
`,n(a.p,{children:[`Enable `,t(a.code,{children:`autoplay`}),` and `,t(a.code,{children:`loop`}),` with `,t(a.code,{children:`Carousel.AutoplayTrigger`}),` to let users play or pause automatic slide progression. Use `,t(a.code,{children:`--carousel-progress`}),` (`,t(a.code,{children:`0`}),` to `,t(a.code,{children:`1`}),`) to drive a progress indicator.`]}),`
`,t(s,{preview:t(ye,{}),title:`CarouselAutoplay.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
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
`,t(a.h3,{id:`vertical-orientation`,children:`Vertical orientation`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`orientation="vertical"`}),` to scroll slides vertically with `,t(a.code,{children:`ArrowUp`}),` and `,t(a.code,{children:`ArrowDown`}),` keyboard support.`]}),`
`,t(s,{preview:t($e,{}),title:`CarouselVertical.tsx`,code:`import { Carousel } from '@subf/ui/carousel'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Carousel } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/carousel'</span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`viewport`,children:`Viewport`}),`
`,t($.Viewport,{}),`
`,t(a.h3,{id:`track`,children:`Track`}),`
`,t($.Track,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`previous`,children:`Previous`}),`
`,t($.Previous,{}),`
`,t(a.h3,{id:`next`,children:`Next`}),`
`,t($.Next,{}),`
`,t(a.h3,{id:`indicator-group`,children:`IndicatorGroup`}),`
`,t($.IndicatorGroup,{}),`
`,t(a.h3,{id:`indicator`,children:`Indicator`}),`
`,t($.Indicator,{}),`
`,t(a.h3,{id:`autoplay-trigger`,children:`AutoplayTrigger`}),`
`,t($.AutoplayTrigger,{})]})}function rt(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(nt,e)})):nt(e)}function it(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var at=e=>t(rt,Object.assign({frontmatter:st,headings:ct,routePath:`/components/carousel`,path:`components/carousel/index`},e)),ot={info:{title:`Carousel`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,section:`Components`},metadata:{title:`Carousel — @subf/ui`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,meta:[{property:`og:title`,content:`Carousel — @subf/ui`},{property:`og:description`,content:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`},{property:`og:url`,content:`https://ui.subf.dev/components/carousel`},{name:`twitter:title`,content:`Carousel — @subf/ui`},{name:`twitter:description`,content:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/carousel`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/carousel`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/components/carousel.md`}]}},st={title:`Carousel`,description:`A headless carousel primitive built on native CSS Scroll Snap with keyboard navigation, pointer drag, and autoplay.`,section:`Components`,package:`@subf/ui/carousel`},ct=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Multi-step and draggable`,slug:`multi-step-and-draggable`},{depth:3,text:`Autoplay and progress`,slug:`autoplay-and-progress`},{depth:3,text:`Vertical orientation`,slug:`vertical-orientation`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Track`,slug:`track`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`},{depth:3,text:`IndicatorGroup`,slug:`indicator-group`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`AutoplayTrigger`,slug:`autoplay-trigger`}];export{at as default,st as frontmatter,ct as headings,ot as route};