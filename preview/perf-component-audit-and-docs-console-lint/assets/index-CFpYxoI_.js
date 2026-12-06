import{$ as e,D as t,En as n,I as r,L as i,N as a,O as o,Ot as s,P as c,V as l,X as u,Y as d,a as f,at as p,h as m,j as h,k as g,m as _,ot as v,p as y,q as b,st as x,tt as S,z as C}from"./base-CXRWd3Ml.js";import{i as w,n as T,r as E,t as D}from"./mdx-C4gIv_Dy.js";import{t as O}from"./createTypes-BHhFqR_o.js";import{t as k}from"./create-context-provider-Cumc36KT.js";import{n as A,t as j}from"./event-details-bAch4_7V.js";import{t as M}from"./event-listener-DF01zb1S.js";import{o as N,r as P,s as F,t as ee}from"./form-reset-COBT_DAs.js";import{a as I,i as te}from"./labelable-provider-E8PTtjEq.js";import{n as L,t as ne}from"./button-behavior-B7VzTS-w.js";import{t as R}from"./events-B7pKbK4J.js";import{t as z}from"./timeout-manager-qGWwBWNY.js";var B={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`};function re(e){if(e!=null)return typeof e==`string`?e:Array.isArray(e)?e.map(String).join(`,`):String(e)}var ie=200,V=new Map,H;function U(e,t){if(e===void 0&&t===void 0)return H??=new Intl.NumberFormat,H;let n=JSON.stringify({locale:re(e),options:t}),r=V.get(n);if(r)return r;let i=new Intl.NumberFormat(e,t);if(V.size>=ie){let e=V.keys().next().value;e!==void 0&&V.delete(e)}return V.set(n,i),i}function ae(e,t,n){return e==null?``:U(t,n).format(e)}function oe(e,t=-(2**53-1),n=2**53-1){return Math.min(Math.max(e,t),n)}var se=`零〇一二三四五六七八九`,ce=/[٠-٩۰-۹０-９]/,le=[`%`,`٪`,`％`,`﹪`],ue=[`‰`,`؉`],de=/[%٪％﹪]/,fe=/[‰؉]/,pe=/[٠-٩۰-۹]/,me=/[零〇一二三四五六七八九]/,he=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function W(e){return he.test(e)}var ge=[`.`,`,`,`．`,`，`,`٫`,`٬`],_e=/\p{Zs}/u,G=/\p{Cf}/u,ve=/\p{Cf}/gu,ye=[`+`,`＋`,`﹢`],be=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function xe(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var Se=/[-−－‒–—﹣]/gu,Ce=/[+＋﹢]/gu,K=/[-−－‒–—﹣]/,q=/[+＋﹢]/,we=[1111111.1,11111.1],Te=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function J(e,t,n){let r=U(t,n);return e.flatMap(e=>r.formatToParts(e))}function Y(e,t){return J(we,e,t)}function Ee(e,t){return J([...we,...Te],e,t)}function De(e,t){let n=Y(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:Oe(e,t?.numberingSystem)}}function Oe(e,t){return U(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function ke(e,t){return Array.from(U(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function X(e,t,n){let r=e.replaceAll(ve,``).trim(),i=t;i===void 0&&(pe.test(r)?i=`ar`:me.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=De(i,n),c=ke(i,n);r=r.replaceAll(Se,`-`).replaceAll(Ce,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),Ee(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(ve,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=se.indexOf(e);return t===-1?n===-1?ce.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(Oe(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return fe.test(r)?p=xe(p,-3):n?.style===`unit`&&n.unit===`percent`||!de.test(r)&&n?.style!==`percent`||(p=xe(p,-2)),Number.isFinite(p)?p:null}var Ae=1e-10,je=1e-10;function Me(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function Ne(e,t){if(!Number.isFinite(e))return e;if(!Me(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),je)?t:e}let n=U(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=X(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function Pe(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*Ae*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Fe(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=Pe(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=oe(l,n,r)),t==null&&!Me(a))return l;let u=Ne(l,a);return c?oe(u,n,r):u}var[Ie,Z]=k(`NumberFieldRoot`),Le=C(`<div>`),Re=C(`<input type=number aria-hidden=true tabindex=-1>`),ze={position:`fixed`,top:`-1px`,left:0,width:`1px`,height:`1px`,margin:`-1px`,padding:0,border:0,overflow:`hidden`,"clip-path":`inset(50%)`,"white-space":`nowrap`,"pointer-events":`none`};function Be(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/iPhone|iPad|iPod/i.test(e)?!0:(navigator.platform??``)===`MacIntel`&&typeof navigator.maxTouchPoints==`number`&&navigator.maxTouchPoints>1}function Ve(e){let t=e.activeElement;for(;t&&`shadowRoot`in t&&t.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function He(n){let f=N(!0),S=P(),C=()=>!!(f.disabled()||n.disabled),w=()=>!!n.readOnly,T=()=>!!n.required,E=()=>n.name,D=()=>f.name()??n.name,O=()=>n.form,k=()=>n.min,F=()=>n.max,te=()=>n.smallStep??.1,L=()=>n.step??1,ne=()=>L()===`any`?1:L(),R=()=>n.largeStep??10,z=()=>!!n.allowWheelScrub,re=()=>!!n.snapOnStep,ie=()=>!!n.allowOutOfRange,V=()=>n.locale,H=()=>n.format,U=()=>k()??-(2**53-1),oe=()=>F()??2**53-1,se=()=>k()??0,ce=I({id:()=>n.id}),[de,fe]=e(!1),[pe,me]=e(s(()=>n.defaultValue??null)),he=()=>n.value!==void 0,W=u(()=>he()?n.value??null:pe()),G={current:null},[ve,xe]=e(null),[Se,Ce]=e(null),K={current:null},q={current:s(W)},we={current:s(H)},Te={current:!1},J={current:!0},Y={current:null};d(()=>W(),e=>{q.current=e,f.setFilled(e!==null)}),d(()=>H(),e=>{we.current=e});let[Oe,X]=e(s(()=>ae(W(),V(),H()))),Ae=u(()=>Be()?U()>=0?`decimal`:`text`:`numeric`),je=(e,t)=>{Te.current=!1,n.onValueCommitted?.(e,t)},Me=()=>{let e=s(V),t=s(H),n=t?.style,r=Ee(e,t),i=new Set(ge),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??De(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),_e.test(e.value)&&i.add(` `));a(ke(e,t));let c=n===`percent`||n===`unit`&&t?.unit===`percent`,l=n===`percent`||n===`unit`&&t?.unit===`permille`;return c&&a(le),l&&a(ue),a(ye),(s(U)<0||s(ie))&&(a(be),t?.currencySign===`accounting`&&a([`(`,`)`])),i},Ne=e=>e?.altKey?s(te):e?.shiftKey?s(R):s(ne),Pe=(e,t)=>{let r=t.event,i=t.direction,a=t.reason.startsWith(`input-`)||t.reason===B.none,o=!s(ie)||!a,c=Fe(e,i?Ne(r)*i:void 0,s(U),s(oe),s(se),we.current,s(re),r?.altKey??!1,o),l=s(W),u=c!==l||a&&(e!==l||J.current===!1);if(u){if(n.onValueChange?.(c,t),t.isCanceled)return!1;s(he)||(me(c),q.current=c),f.setDirty(c!==s(f.validityData).initialValue),Te.current=!0}if(Y.current=c,J.current){let e=s(he)?s(W):c;X(ae(e,s(V),s(H)))}return u},Z=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??q.current;return typeof a==`number`?Pe(a+e*t,j(i,r,void 0,{direction:t})):Pe(0,j(i,r))};d(()=>[W(),V(),H()],([e,t,n])=>{if(!J.current)return;let r=ae(e,t,n);r!==s(Oe)&&X(r)}),ee(Se,e=>{if(s(he)){let e=s(Oe),t=s(W)===null?``:String(s(W));G.current&&(G.current.value=e),K.current&&(K.current.value=t),queueMicrotask(()=>{if(G.current&&(G.current.value=s(Oe)),K.current){let e=s(W);K.current.value=e===null?``:String(e)}});return}let t=s(()=>n.defaultValue??null),r=j(B.none,e);n.onValueChange?.(t,r),r.isCanceled?e.preventDefault():(J.current=!0,me(t),q.current=t,Y.current=t,X(ae(t,s(V),s(H))),f.setDirty(t!==s(f.validityData).initialValue),f.setFilled(t!==null),S.clearErrors(s(D)))});let He=()=>{let e=G.current;if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};d(()=>[ve(),C(),w(),z()],([e,t,n,r])=>!e||t||n||!r?void 0:M(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||Ve(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),J.current=!0;let a=Ne(t);Z(a,{direction:i>0?-1:1,event:t,reason:B.wheel})&&je(Y.current,A(B.wheel,t))},{passive:!1}));let Ue=e=>{K.current=e,f.validation.inputRef.current=e,Ce(e)};x(()=>{K.current&&f.validation.inputRef.current===K.current&&(f.validation.inputRef.current=null),K.current=null});let Q=()=>({...f.state(),disabled:C(),readOnly:w(),required:T(),value:W(),inputValue:Oe(),scrubbing:de()}),We={inputRef:G,setInputElement:xe,focusInput:He,minWithDefault:U,maxWithDefault:oe,disabled:C,id:ce,form:O,setValue:Pe,incrementValue:Z,getStepAmount:Ne,allowInputSyncRef:J,formatOptionsRef:we,valueRef:q,lastChangedValueRef:Y,hasPendingCommitRef:Te,name:D,nameProp:E,inputMode:Ae,getAllowedNonNumericKeys:Me,min:k,max:F,setInputValue:X,locale:V,setIsScrubbing:fe,state:Q,onValueCommitted:je},Ge=e=>{if(e.defaultPrevented||s(C)||s(w))return;let t=e.currentTarget.valueAsNumber,n=Number.isNaN(t)?null:t,r=j(B.none,e);Pe(n,r),S.clearErrors(s(D)),f.validation.change(Y.current??n)},Ke=v(n,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`render`,`class`,`style`,`children`),qe=e=>{if(typeof n.render==`function`)return s(()=>n.render(e,Q()));if(typeof n.render==`string`){let t=y(()=>n.render);return b(t,e)}var t=m(Le);return r(t,e,!1),h(),t};return b(Ie,{value:We,get children(){return[b(qe,p({get"data-scrubbing"(){return de()?``:void 0},get"data-disabled"(){return C()?``:void 0},get"data-readonly"(){return w()?``:void 0},get"data-required"(){return T()?``:void 0},get"data-valid"(){return Q().valid===!0?``:void 0},get"data-invalid"(){return Q().valid===!1?``:void 0},get"data-touched"(){return Q().touched?``:void 0},get"data-dirty"(){return Q().dirty?``:void 0},get"data-filled"(){return Q().filled?``:void 0},get"data-focused"(){return Q().focused?``:void 0}},Ke,{get class(){return t(()=>typeof n.class==`function`)()?n.class(Q()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(Q()):n.style},get children(){return n.children}})),(()=>{var e=m(Re);return e.addEventListener(`change`,Ge),e.addEventListener(`focus`,()=>He()),g(()=>[n.inputRef,Ue],e),_(()=>({e:O(),t:D(),a:W()??``,o:k(),i:F(),n:L(),s:C(),h:w(),r:T(),d:o(ze),l:l()}),({e:t,t:n,a:r,o,i:s,n:l,s:u,h:d,r:f,d:p,l:m},h)=>{t!==h?.e&&a(e,`form`,t),n!==h?.t&&a(e,`name`,n),r===h?.a&&m||c(e,`value`,r),o!==h?.o&&a(e,`min`,o),s!==h?.i&&a(e,`max`,s),l!==h?.n&&a(e,`step`,l),u!==h?.s&&a(e,`disabled`,u),d!==h?.h&&a(e,`readonly`,d),f!==h?.r&&a(e,`required`,f),i(e,p,h?.d)}),e})()]}})}var Ue=C(`<div>`);function Q(e){let{state:n}=Z(),i=v(e,`render`,`class`,`style`);return b(t=>{if(typeof e.render==`function`)return s(()=>e.render(t,n()));if(typeof e.render==`string`){let n=y(()=>e.render);return b(n,t)}var i=m(Ue);return r(i,t,!1),h(),i},p({role:`group`,get"data-scrubbing"(){return n().scrubbing?``:void 0},get"data-disabled"(){return n().disabled?``:void 0},get"data-readonly"(){return n().readOnly?``:void 0},get"data-required"(){return n().required?``:void 0},get"data-valid"(){return n().valid===!0?``:void 0},get"data-invalid"(){return n().valid===!1?``:void 0},get"data-touched"(){return n().touched?``:void 0},get"data-dirty"(){return n().dirty?``:void 0},get"data-filled"(){return n().filled?``:void 0},get"data-focused"(){return n().focused?``:void 0}},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n()):e.style}}))}function We(e){let t=e.initialDelayMs??400,r=e.repeatIntervalMs??60,i,a,o=!1,s,c=()=>{u()};function l(){s&&=(s.removeEventListener(`pointerup`,c,!0),s.removeEventListener(`pointercancel`,c,!0),s.removeEventListener(`mouseup`,c,!0),s.removeEventListener(`blur`,c),void 0)}function u(){o=!1,i!==void 0&&(clearTimeout(i),i=void 0),a!==void 0&&(clearInterval(a),a=void 0),l()}function d(n){if(n&&n.button!==0||e.isDisabled?.())return;u(),o=!0;let l=n?.view??(typeof window<`u`?window:void 0);l&&(s=l,l.addEventListener(`pointerup`,c,!0),l.addEventListener(`pointercancel`,c,!0),l.addEventListener(`mouseup`,c,!0),l.addEventListener(`blur`,c)),e.onStep(),!o||e.isDisabled?.()?u():i=setTimeout(()=>{i=void 0,!o||e.isDisabled?.()?u():(e.onStep(),!o||e.isDisabled?.()?u():a=setInterval(()=>{!o||e.isDisabled?.()?u():e.onStep()},r))},t)}return n()&&x(u),{start:d,stop:u,isActive:()=>o}}var Ge=C(`<button>`),Ke={"-webkit-user-select":`none`,"user-select":`none`};function qe(e){return e===`touch`||e===`pen`}function Je(e,n){let i=Z(),a=()=>{let e=i.state().value;return e==null?!1:n?e>=i.maxWithDefault():e<=i.minWithDefault()},o=()=>!!(e.disabled||i.state().disabled||a()),c=()=>i.state().readOnly,l=()=>L(e.nativeButton,e.render),u=n?B.incrementPress:B.decrementPress,f=ne({disabled:()=>o()||c(),focusableWhenDisabled:()=>!0,nativeButton:l,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),g,_=!1,S,C=!1,w=!1,T,E=()=>{T!==void 0&&(clearInterval(T),T=void 0)},D=()=>{let e=g,t=i.getStepAmount(e);i.incrementValue(t,{direction:n?1:-1,event:e,reason:u})};function O(e){let t=!i.allowInputSyncRef.current;if(i.allowInputSyncRef.current=!0,!t){i.lastChangedValueRef.current=i.valueRef.current;return}let n=X(s(()=>i.state().inputValue),s(i.locale),i.formatOptionsRef.current);if(n!==null){let t=j(u,e);i.setValue(n,t),t.isCanceled||(i.valueRef.current=n)}}let k=We({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>s(o)||s(c),onStep:D}),M=()=>{S&&=(S.removeEventListener(`pointerup`,P,!0),S.removeEventListener(`pointercancel`,P,!0),void 0)},N=()=>{C=!1,w=!1,E(),M(),k.stop()},P=e=>{N();let t=i.lastChangedValueRef.current??i.valueRef.current;i.onValueCommitted(t,A(u,e))};d(()=>!!(e.disabled||i.state().disabled||c()),e=>{e&&C&&N()}),x(N);let F=e=>{if(e.defaultPrevented||s(c)||e.button!==0||s(o))return;if(qe(e.pointerType)){_=!1;return}O(e),i.lastChangedValueRef.current=null,i.focusInput(),g=e,_=!0,C=!0,w=!1,E();let t=e.currentTarget.ownerDocument?.defaultView??window;M(),S=t,t.addEventListener(`pointerup`,P,!0),t.addEventListener(`pointercancel`,P,!0),k.start(e)},ee=()=>{C&&(w=!0,E(),k.stop())},I=()=>{C&&w&&!s(o)&&!s(c)&&(w=!1,E(),T=setInterval(()=>{!C||w||s(o)||s(c)?E():D()},60))},te=e=>{let t=_;_=!1;let r=s(o)||s(c);if(e.defaultPrevented||r||t)return;O(e);let a=i.getStepAmount(e),l=i.valueRef.current;i.incrementValue(a,{direction:n?1:-1,event:e,reason:u});let d=i.lastChangedValueRef.current??i.valueRef.current;d!==l&&i.onValueCommitted(d,A(u,e))},z=()=>({...i.state(),disabled:o()}),re=()=>{let t=typeof e.style==`function`?e.style(z()):e.style;return typeof t==`string`?`user-select:none;-webkit-user-select:none;${t}`:{...Ke,...t}},ie=v(e,`render`,`class`,`style`,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return b(t=>{if(typeof e.render==`function`)return s(()=>e.render(t,z()));if(typeof e.render==`string`){let n=y(()=>e.render);return b(n,t)}var n=m(Ge);return r(n,t,!1),h(),n},p({get type(){return f.type()},get role(){return f.role()},get disabled(){return t(()=>!!l())()?o()||c():void 0},get"aria-disabled"(){return f.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(n?`Increase`:`Decrease`)},get"aria-controls"(){return i.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return z().scrubbing?``:void 0},get"data-disabled"(){return o()?``:void 0},get"data-readonly"(){return c()?``:void 0},get"data-required"(){return z().required?``:void 0},get"data-valid"(){return z().valid===!0?``:void 0},get"data-invalid"(){return z().valid===!1?``:void 0},get"data-touched"(){return z().touched?``:void 0},get"data-dirty"(){return z().dirty?``:void 0},get"data-filled"(){return z().filled?``:void 0},get"data-focused"(){return z().focused?``:void 0}},ie,{get class(){return t(()=>typeof e.class==`function`)()?e.class(z()):e.class},get style(){return re()},get onPointerDown(){return R(e.onPointerDown,F)},get onMouseLeave(){return R(e.onMouseLeave,ee)},get onMouseEnter(){return R(e.onMouseEnter,I)},get onClick(){return R(e.onClick,te)},get onKeyDown(){return R(e.onKeyDown,f.handleKeyDown)},get onKeyUp(){return R(e.onKeyUp,f.handleKeyUp)}}))}function Ye(e){return Je(e,!0)}function Xe(e){return Je(e,!1)}var Ze=C(`<input>`),Qe=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function $e(e){return typeof e==`string`?e:void 0}function et(n){let i=Z(),a=N(!0),o=P(),c=te(),[l,u]=e(null),f=Symbol(`number-field-input`),g=F(i.disabled,l),_={current:!1},S={current:null};d(()=>({enabled:!i.disabled(),id:i.id(),name:i.nameProp(),value:i.state().value}),({enabled:e,id:t,name:n,value:r})=>{e?a.registerFieldControl(f,{controlRef:i.inputRef,id:t,name:n,value:r}):a.registerFieldControl(f,void 0)}),x(()=>{a.registerFieldControl(f,void 0),i.inputRef.current===s(l)&&(i.inputRef.current=null,i.setInputElement(null))}),d(()=>[i.state().inputValue,l()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),S.current!==void 0&&S.current!==null)){let e=S.current;S.current=null;try{t.setSelectionRange(e,e)}catch{}}});let C=s(()=>i.state().value);d(()=>i.state().value,e=>{Object.is(e,C)||(C=e,o.clearErrors(s(i.name)),_.current&&!a.shouldValidateOnChange()?_.current=!1:a.validation.change(e))});let w=e=>{i.inputRef.current=e,i.setInputElement(e),u(e),e.value=s(()=>i.state().inputValue)},T=e=>{e.defaultPrevented||s(()=>i.state().disabled)||g(!0)},E=e=>{let t=s(i.state);if(e.defaultPrevented||t.disabled||(a.setTouched(!0),g(!1),t.readOnly))return;let n=!i.allowInputSyncRef.current,r=i.hasPendingCommitRef.current;i.allowInputSyncRef.current=!0;let o=t.inputValue,c=t.value,l=s(i.locale);if(o.trim()===``){let t=j(B.inputClear,e);if(i.setValue(null,t),t.isCanceled)return;s(a.validationMode)===`onBlur`&&a.validation.commit(null),(n||r||c!==null)&&i.onValueCommitted(null,A(B.inputClear,e));return}let u=i.formatOptionsRef.current,d=n?X(o,l,u):c;if(n&&d===null)return;d!==null&&Me(u)&&(d=Ne(d,u));let f=A(B.inputBlur,e),p=c!==d&&!Number.isNaN(d),m=n||p||r,h=d;if(p){let t=j(B.inputBlur,e);if(_.current=!0,i.setValue(d,t),t.isCanceled){_.current=!1;return}h=i.lastChangedValueRef.current,h===c&&(_.current=!1)}s(a.validationMode)===`onBlur`&&a.validation.commit(h),m&&i.onValueCommitted(h,f);let v=ae(h,l,u);o!==v&&i.setInputValue(v)},D=e=>{if(e.defaultPrevented)return;let t=e.currentTarget.value,n=s(()=>i.state().inputValue);if(t.trim()===``){i.allowInputSyncRef.current=!1,i.setInputValue(t),i.setValue(null,j(B.inputClear,e));return}let r=i.getAllowedNonNumericKeys();if(!Array.from(t).every(e=>W(e)||K.test(e)||r.has(e)||G.test(e))){e.currentTarget.value=n;return}i.allowInputSyncRef.current=!1;let a=X(t,s(i.locale),i.formatOptionsRef.current);i.setInputValue(t),a!==null&&i.setValue(a,j(B.inputChange,e))},O=e=>{D(e)},k=e=>{e.currentTarget.value!==s(()=>i.state().inputValue)&&D(e)},M=e=>{let t=s(i.state);if(e.defaultPrevented||t.readOnly||t.disabled)return;let n=!i.allowInputSyncRef.current,r=i.getAllowedNonNumericKeys(),a=r.has(e.key),o=s(i.locale),{decimal:c,currency:l,percentSign:u}=De(o,i.formatOptionsRef.current),d=t.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[K,Se],[q,Ce]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(r).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);a=!K.test(d)&&!q.test(d)||m||t}for(let t of[c,l,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);a=e===-1||m||n}let _=Qe.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||a||W(e.key)||_)return;let y=s(i.min),b=s(i.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=n?X(d,o,i.formatOptionsRef.current):null,C=i.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=A(B.keyboard,e),T=!1;(v||x!==null)&&(i.allowInputSyncRef.current=!0),v?(n||(i.lastChangedValueRef.current=i.valueRef.current),T=i.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:B.keyboard})):x!==null&&(T=i.setValue(x,j(B.keyboard,e))),T&&i.onValueCommitted(i.lastChangedValueRef.current,w)},ee=e=>{let t=s(i.state);if(e.defaultPrevented||t.readOnly||t.disabled)return;let n;try{n=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let r=e.currentTarget,a=r.selectionStart??t.inputValue.length,o=r.selectionEnd??t.inputValue.length,c=t.inputValue.slice(0,a)+n+t.inputValue.slice(o),l=X(c,s(i.locale),i.formatOptionsRef.current);l!==null&&(i.allowInputSyncRef.current=!1,S.current=a+n.length,i.setValue(l,j(B.inputPaste,e)),i.setInputValue(c))},I=()=>$e(n[`aria-describedby`]),L=()=>a.validation.getValidationProps(i.state().disabled,{"aria-invalid":n[`aria-invalid`],"aria-describedby":c.getAriaDescribedBy(I())}),ne=()=>{let e=L()[`aria-invalid`];return e===void 0?n[`aria-invalid`]===void 0?!i.state().disabled&&a.invalid()?`true`:void 0:n[`aria-invalid`]:e===!0?`true`:e},z=()=>{let e=L()[`aria-describedby`];return typeof e==`string`&&e?e:c.getAriaDescribedBy(I())},re=v(n,`render`,`class`,`style`,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return b(e=>{if(typeof n.render==`function`)return s(()=>n.render(e,i.state()));if(typeof n.render==`string`){let t=y(()=>n.render);return b(t,e)}var t=m(Ze);return r(t,e,!1),h(),t},p({get id(){return n.id??i.id()},get form(){return n.form??i.form()},get required(){return n.required??i.state().required},get disabled(){return n.disabled??i.state().disabled},get readonly(){return n.readonly??i.state().readOnly},get inputmode(){return n.inputmode??i.inputMode()},get value(){return i.state().inputValue},get type(){return n.type??`text`},get autocomplete(){return n.autocomplete??`off`},get autocorrect(){return n.autocorrect??`off`},get spellcheck(){return n.spellcheck??`false`},get"aria-roledescription"(){return n[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return ne()},get"aria-labelledby"(){return n[`aria-labelledby`]??c.labelId()},get"aria-describedby"(){return z()},get"data-scrubbing"(){return i.state().scrubbing?``:void 0},get"data-disabled"(){return i.state().disabled?``:void 0},get"data-readonly"(){return i.state().readOnly?``:void 0},get"data-required"(){return i.state().required?``:void 0},get"data-valid"(){return i.state().valid===!0?``:void 0},get"data-invalid"(){return i.state().valid===!1?``:void 0},get"data-touched"(){return i.state().touched?``:void 0},get"data-dirty"(){return i.state().dirty?``:void 0},get"data-filled"(){return i.state().filled?``:void 0},get"data-focused"(){return i.state().focused?``:void 0}},re,{ref:[n.ref,w],get class(){return t(()=>typeof n.class==`function`)()?n.class(i.state()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(i.state()):n.style},get onFocus(){return R(n.onFocus,T)},get onBlur(){return R(n.onBlur,E)},get onInput(){return R(n.onInput,O)},get onChange(){return R(n.onChange,k)},get onKeyDown(){return R(n.onKeyDown,M)},get onPaste(){return R(n.onPaste,ee)}}))}function tt(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[nt,rt]=k(`NumberFieldScrubArea`),it=C(`<span>`),at={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function ot(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/Gecko\/\d/i.test(e)&&!/like Gecko/i.test(e)}function st(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg|OPR|jsdom/i.test(e)}function ct(e){if(typeof e.composedPath==`function`){let t=e.composedPath();if(t.length>0)return t[0]??null}return e.target}function lt(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var ut=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,dt=e=>{e.touches.length===1&&e.preventDefault()};function ft(n){let i=Z(),a=()=>n.direction??`horizontal`,o=()=>n.pixelSensitivity??2,c=()=>n.teleportDistance,[l,u]=e(null),f={current:null},g={current:null},_={current:!1},S={current:!1},C={current:null},w={current:!1},T={current:{x:0,y:0}},E=z(),D=z(),[O,k]=e(!1),[j,N]=e(!1),[P,F]=e(!1);function ee({movementX:e,movementY:t}){let n=g.current,r=f.current;if(!n||!r)return;let i=tt(s(c),r),a=T.current,o={x:ut(Math.round(a.x+e),n.offsetWidth/2,i.left,i.right),y:ut(Math.round(a.y+t),n.offsetHeight/2,i.top,i.bottom)};T.current=o,lt(n,o.x,o.y)}function I(e,{clientX:t,clientY:n}){F(e),i.setIsScrubbing(e);let r=g.current;if(!r||!e)return;let a={x:t-r.offsetWidth/2,y:n-r.offsetHeight/2};T.current=a,lt(r,a.x,a.y)}d(()=>[P(),i.state().disabled,i.state().readOnly],([e,t,n])=>{if(!i.inputRef.current||t||n||!e)return;let r=0,c=e=>{let t=()=>{try{(f.current?.ownerDocument??document).exitPointerLock?.()}catch{}finally{_.current=!1,I(!1,e),i.onValueCommitted(i.lastChangedValueRef.current??i.valueRef.current,A(B.scrub,e));let t=C.current,n=i.inputRef.current;if(!S.current&&t!=null&&n){let e=(n.ownerDocument?.defaultView??window).MouseEvent;D.start(0,()=>{w.current||t.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}S.current=!1,C.current=null}};ot()?E.start(20,t):t()},l=e=>{if(!_.current)return;e.preventDefault(),ee(e);let{movementX:t,movementY:n}=e,c=s(a),l=s(o);if(r+=c===`vertical`?n:t,Math.abs(r)>=l){r=0,S.current=!0;let a=(c===`vertical`?-n:t)*i.getStepAmount(e);a!==0&&(i.allowInputSyncRef.current=!0,i.incrementValue(Math.abs(a),{direction:a>=0?1:-1,event:e,reason:B.scrub}))}},u=i.inputRef.current.ownerDocument?.defaultView??window,d=M(u,`pointerup`,c,!0),p=M(u,`pointermove`,l,!0);return()=>{E.clear(),d(),p()}}),x(()=>{if(_.current){_.current=!1,i.setIsScrubbing(!1);try{(f.current?.ownerDocument??document).exitPointerLock?.()}catch{}}}),d(()=>[l(),i.state().disabled,i.state().readOnly],([e,t,n])=>{if(!(!e||t||n))return M(e,`touchstart`,dt,{passive:!1})}),d(()=>l(),e=>{if(e)return M(e,`click`,()=>{w.current=!0},!0)});let te=e=>{f.current=e,u(e)},L=async e=>{let t=s(i.state);if(e.defaultPrevented||t.readOnly||e.button||t.disabled)return;let n=e.pointerType===`touch`;if(k(n),e.pointerType===`mouse`&&(e.preventDefault(),i.focusInput()),_.current=!0,S.current=!1,w.current=!1,D.clear(),C.current=ct(e),I(!0,e),!n&&!st())try{let e=f.current?.ownerDocument??document;typeof e.body?.requestPointerLock==`function`?(await e.body.requestPointerLock(),N(!1)):N(!0)}catch{N(!0)}finally{_.current&&I(!0,e)}},ne=()=>{let e=typeof n.style==`function`?n.style(i.state()):n.style;return typeof e==`string`?`touch-action:none;-webkit-user-select:none;user-select:none;${e}`:{...at,...e}},re=v(n,`render`,`class`,`style`,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`),ie=e=>{if(typeof n.render==`function`)return s(()=>n.render(e,i.state()));if(typeof n.render==`string`){let t=y(()=>n.render);return b(t,e)}var t=m(it);return r(t,e,!1),h(),t};return b(nt,{value:{isScrubbing:P,isTouchInput:O,isPointerLockDenied:j,scrubAreaCursorRef:g},get children(){return b(ie,p({role:`presentation`,get"data-scrubbing"(){return i.state().scrubbing?``:void 0},get"data-disabled"(){return i.state().disabled?``:void 0},get"data-readonly"(){return i.state().readOnly?``:void 0},get"data-required"(){return i.state().required?``:void 0},get"data-valid"(){return i.state().valid===!0?``:void 0},get"data-invalid"(){return i.state().valid===!1?``:void 0},get"data-touched"(){return i.state().touched?``:void 0},get"data-dirty"(){return i.state().dirty?``:void 0},get"data-filled"(){return i.state().filled?``:void 0},get"data-focused"(){return i.state().focused?``:void 0}},re,{ref:[n.ref,te],get class(){return t(()=>typeof n.class==`function`)()?n.class(i.state()):n.class},get style(){return ne()},get onPointerDown(){return R(n.onPointerDown,e=>{L(e)})}}))}})}var pt=C(`<span>`),mt={position:`fixed`,top:0,left:0,"pointer-events":`none`};function ht(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg|OPR|jsdom/i.test(e)}function gt(e){let{state:n}=Z(),{isScrubbing:i,isTouchInput:a,isPointerLockDenied:o,scrubAreaCursorRef:c}=rt(),l=()=>i()&&!ht()&&!a()&&!o(),u=e=>{c.current=e};x(()=>{c.current=null});let d=()=>{let t=typeof e.style==`function`?e.style(n()):e.style;return typeof t==`string`?`position:fixed;top:0;left:0;pointer-events:none;${t}`:{...mt,...t}},g=v(e,`render`,`class`,`style`,`ref`),_=t=>{if(typeof e.render==`function`)return s(()=>e.render(t,n()));if(typeof e.render==`string`){let n=y(()=>e.render);return b(n,t)}var i=m(pt);return r(i,t,!1),h(),i};return t(()=>t(()=>!!l())()?b(f,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return b(_,p({role:`presentation`,get"data-scrubbing"(){return n().scrubbing?``:void 0},get"data-disabled"(){return n().disabled?``:void 0},get"data-readonly"(){return n().readOnly?``:void 0},get"data-required"(){return n().required?``:void 0},get"data-valid"(){return n().valid===!0?``:void 0},get"data-invalid"(){return n().valid===!1?``:void 0},get"data-touched"(){return n().touched?``:void 0},get"data-dirty"(){return n().dirty?``:void 0},get"data-filled"(){return n().filled?``:void 0},get"data-focused"(){return n().focused?``:void 0}},g,{ref:[e.ref,u],get class(){return t(()=>typeof e.class==`function`)()?e.class(n()):e.class},get style(){return d()}}))}}):void 0)}var _t=C(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),vt=C(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),yt=C(`<svg><path d="M1.5 8h13M8 14.5v-13">`),bt=C(`<svg><path d="M1.5 8h13">`),xt=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function St(){let e=S();return b(He,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[b(ft,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=m(_t);return a(t,`for`,e),t})(),b(gt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return b(Ct,{})}})]}}),b(Q,{class:`flex h-8`,get children(){return[b(Xe,{class:`${xt} border-r-0`,get children(){return b(Tt,{})}}),b(et,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),b(Ye,{class:`${xt} border-l-0`,get children(){return b(wt,{})}})]}})]}})}function Ct(e){var t=m(vt);return r(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),h(),t}function wt(e){var t=m(yt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}function Tt(e){var t=m(bt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}var $=O(`# Number Field

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the number field and manages its state.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| id | \`string\` | - | The id of the input element. |
| min | \`number\` | - | The minimum value of the input element. |
| max | \`number\` | - | The maximum value of the input element. |
| allowOutOfRange | \`boolean\` | \`false\` | When true, direct text entry may be outside the \`min\`/\`max\` range without clamping, so native range underflow/overflow validation can occur. Step-based interactions (keyboard arrows, buttons, wheel, scrub) still clamp. |
| smallStep | \`number\` | \`0.1\` | The small step value of the input element when incrementing while the alt key is held. Snaps to multiples of this value when \`snapOnStep\` is enabled. |
| step | \`number \\| 'any'\` | \`1\` | Amount to increment and decrement with the buttons and arrow keys, or to scrub with pointer movement in the scrub area. To always enable step validation on form submission, specify the \`min\` prop explicitly in conjunction with this prop. Specify \`step="any"\` to always disable step validation; interactive stepping then uses a base amount of \`1\`, while the alt and shift keys still step by \`smallStep\` and \`largeStep\`. |
| largeStep | \`number\` | \`10\` | The large step value of the input element when incrementing while the shift key is held. Snaps to multiples of this value when \`snapOnStep\` is enabled. |
| required | \`boolean\` | \`false\` | Whether the user must enter a value before submitting a form. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| readOnly | \`boolean\` | \`false\` | Whether the user should be unable to change the field value. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| form | \`string\` | - | Identifies the form that owns the hidden input. Useful when the number field is rendered outside the form. |
| value | \`number \\| null\` | - | The raw numeric value of the field. |
| defaultValue | \`number\` | - | The uncontrolled value of the field when it's initially rendered. To render a controlled number field, use the \`value\` prop instead. |
| allowWheelScrub | \`boolean\` | \`false\` | Whether to allow the user to scrub the input value with the mouse wheel while focused and hovering over the input. |
| snapOnStep | \`boolean\` | \`false\` | Whether the value should snap to the nearest step when incrementing or decrementing. |
| format | \`Intl.NumberFormatOptions\` | - | Options to format the input value. |
| onValueChange | \`((value: number \\| null, eventDetails: NumberFieldRoot.ChangeEventDetails) => void)\` | - | Callback fired when the number value changes. The \`eventDetails.reason\` indicates what triggered the change: - \`'input-change'\` for parseable typing or programmatic text updates - \`'input-clear'\` when the field becomes empty - \`'input-blur'\` when formatting (and clamping, if enabled) occurs on blur - \`'input-paste'\` for paste interactions - \`'keyboard'\` for arrow-key/Home/End stepping (typing digits uses \`'input-change'\`/\`'input-clear'\`) - \`'increment-press'\` / \`'decrement-press'\` for button presses on the increment and decrement controls - \`'wheel'\` for wheel-based scrubbing - \`'scrub'\` for scrub area drags |
| onValueCommitted | \`((value: number \\| null, eventDetails: NumberFieldRoot.CommitEventDetails) => void)\` | - | Callback function that is fired when the value is committed. It runs later than \`onValueChange\`, when: - The input is blurred after typing a value. - The pointer is released after scrubbing or pressing the increment/decrement buttons. It runs simultaneously with \`onValueChange\` when interacting with the keyboard or the mouse wheel. **Warning**: This is a generic event not a change event. |
| locale | \`Intl.LocalesArgument\` | - | The locale of the input element. Defaults to the user's runtime locale. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden input element. |
| class | \`ClassValue \\| ((state: NumberFieldRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### Group

Groups the input with the increment and decrement buttons.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NumberFieldGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Group Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### Increment

A stepper button that increases the field value when clicked.
Renders a \`<button>\` element.

**Increment Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| class | \`ClassValue \\| ((state: NumberFieldIncrementState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldIncrementState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldIncrementState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Increment Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### Decrement

A stepper button that decreases the field value when clicked.
Renders a \`<button>\` element.

**Decrement Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| class | \`ClassValue \\| ((state: NumberFieldDecrementState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldDecrementState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldDecrementState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Decrement Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### Input

The native input control in the number field.
Renders an \`<input>\` element.

**Input Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| aria-roledescription | \`JSX.AriaAttributes['aria-roledescription']\` | \`'Number field'\` | A user-friendly description of the input's role for assistive tech. This is a role description, not an accessible name — use \`Field.Label\` or \`aria-label\` to name the control. |
| class | \`ClassValue \\| ((state: NumberFieldInputState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldInputState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldInputState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### ScrubArea

An interactive area where the user can click and drag to change the field value.
Renders a \`<span>\` element.

**ScrubArea Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| direction | \`'horizontal' \\| 'vertical'\` | \`'horizontal'\` | Cursor movement direction in the scrub area. |
| pixelSensitivity | \`number\` | \`2\` | Determines how many pixels the cursor must move before the value changes. A higher value will make scrubbing less sensitive. |
| teleportDistance | \`number\` | - | If specified, determines the distance that the cursor may move from the center of the scrub area before it will loop back around. |
| class | \`ClassValue \\| ((state: NumberFieldScrubAreaState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldScrubAreaState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldScrubAreaState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ScrubArea Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |

### ScrubAreaCursor

A custom element to display instead of the native cursor while using the scrub area.
Renders a \`<span>\` element.

This component uses the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API), which may prompt the browser to display a related notification. It is disabled
in Safari to avoid a layout shift that this notification causes there.

**ScrubAreaCursor Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: NumberFieldScrubAreaCursorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: NumberFieldScrubAreaCursorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, NumberFieldScrubAreaCursorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ScrubAreaCursor Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-scrubbing | - | Present while scrubbing. |
| data-disabled | - | Present when the number field is disabled. |
| data-readonly | - | Present when the number field is readonly. |
| data-required | - | Present when the number field is required. |
| data-valid | - | Present when the number field is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the number field is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the number field has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the number field's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the number field is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the number field is focused (when wrapped in Field.Root). |
`,[`Root`,`Group`,`Increment`,`Decrement`,`Input`,`ScrubArea`,`ScrubAreaCursor`]);function Et(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},w(),e.components),{CodeBlock:n,Demo:r}=t;return r||Ot(`Demo`,!0),n||Ot(`CodeBlock`,!0),E(D,{children:[T(r,{preview:T(St,{}),title:`NumberField.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> stepperClasses</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NumberFieldBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.ScrubArea</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-ew-resize font-bold select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Amount</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.ScrubAreaCursor</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"drop-shadow-[0_1px_1px_#0008] filter"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">CursorGrowIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NumberField.ScrubAreaCursor</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NumberField.ScrubArea</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Decrement</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">stepperClasses</span><span class="__shiki_141hbl">} border-r-0\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">MinusIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Decrement</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Input</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Increment</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">stepperClasses</span><span class="__shiki_141hbl">} border-l-0\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Increment</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CursorGrowIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"26"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"black"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"white"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PlusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 8h13M8 14.5v-13"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> MinusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 8h13"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { NumberField } from '@subf/ui/number-field'
import { createUniqueId } from 'solid-js'

const stepperClasses =
  'flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

export function NumberFieldBasicDemo() {
  const id = createUniqueId()
  return (
    <NumberField.Root id={id} defaultValue={100} class="flex flex-col items-start gap-1">
      <NumberField.ScrubArea class="cursor-ew-resize font-bold select-none">
        <label for={id} class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">
          Amount
        </label>
        <NumberField.ScrubAreaCursor class="drop-shadow-[0_1px_1px_#0008] filter">
          <CursorGrowIcon />
        </NumberField.ScrubAreaCursor>
      </NumberField.ScrubArea>

      <NumberField.Group class="flex h-8">
        <NumberField.Decrement class={\`\${stepperClasses} border-r-0\`}>
          <MinusIcon />
        </NumberField.Decrement>
        <NumberField.Input class="h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white" />
        <NumberField.Increment class={\`\${stepperClasses} border-l-0\`}>
          <PlusIcon />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}

function CursorGrowIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 24 14"
      fill="black"
      stroke="white"
      class="block"
      {...props}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  )
}

function PlusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="M1.5 8h13M8 14.5v-13" />
    </svg>
  )
}

function MinusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="M1.5 8h13" />
    </svg>
  )
}`,lang:`tsx`,title:`NumberField.tsx`})}),`
`,T(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,E(t.ul,{children:[`
`,E(t.li,{children:[T(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,T(t.code,{children:`<label>`}),` element or the `,T(t.code,{children:`Field`}),` component. See the `,T(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,T(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,T(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NumberField.ScrubArea</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.ScrubAreaCursor</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NumberField.ScrubArea</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.Decrement</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.Increment</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { NumberField } from '@subf/ui/number-field'

export default () => (
  <NumberField.Root>
    <NumberField.ScrubArea>
      <NumberField.ScrubAreaCursor />
    </NumberField.ScrubArea>
    <NumberField.Group>
      <NumberField.Decrement />
      <NumberField.Input />
      <NumberField.Increment />
    </NumberField.Group>
  </NumberField.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,T(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,T(t.h3,{id:`root`,children:`Root`}),`
`,T($.Root,{}),`
`,T(t.h3,{id:`scrub-area`,children:`ScrubArea`}),`
`,T($.ScrubArea,{}),`
`,T(t.h3,{id:`scrub-area-cursor`,children:`ScrubAreaCursor`}),`
`,T($.ScrubAreaCursor,{}),`
`,T(t.h3,{id:`group`,children:`Group`}),`
`,T($.Group,{}),`
`,T(t.h3,{id:`decrement`,children:`Decrement`}),`
`,T($.Decrement,{}),`
`,T(t.h3,{id:`input`,children:`Input`}),`
`,T($.Input,{}),`
`,T(t.h3,{id:`increment`,children:`Increment`}),`
`,T($.Increment,{})]})}function Dt(e={}){let{wrapper:t}=Object.assign({},w(),e.components);return t?T(t,Object.assign({},e,{children:T(Et,e)})):Et(e)}function Ot(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var kt=e=>{let t=w();return b(t.DocPage,{routePath:`/components/number-field`,title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,packagePath:`@subf/ui/number-field`,baseUiHref:`https://base-ui.com/react/components/number-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`ScrubArea`,slug:`scrub-area`},{depth:3,text:`ScrubAreaCursor`,slug:`scrub-area-cursor`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Decrement`,slug:`decrement`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Increment`,slug:`increment`}],get children(){return b(Dt,e)}})},At={},jt={title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,package:`@subf/ui/number-field`,baseUi:`https://base-ui.com/react/components/number-field`};export{kt as default,jt as frontmatter,At as route};