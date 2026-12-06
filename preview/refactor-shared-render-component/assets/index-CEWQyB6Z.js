import{$ as e,D as t,En as n,I as r,L as i,N as a,O as o,Ot as s,P as c,V as l,X as u,Y as d,a as f,at as p,h as m,j as h,k as g,m as _,ot as v,q as y,st as b,tt as x,z as S}from"./base-DkqqqTY3.js";import{i as C,n as w,r as T,t as E}from"./mdx-CNRsa41O.js";import{t as D}from"./createTypes-CDp_WRWC.js";import{t as O}from"./create-context-provider-dViKbuMc.js";import{n as k,t as A}from"./event-details-bAch4_7V.js";import{t as j}from"./event-listener-DF01zb1S.js";import{o as ee,r as te,s as M,t as N}from"./form-reset-CqQt0Ike.js";import{a as ne,i as re}from"./labelable-provider-B8LYTUox.js";import{i as P,t as F}from"./render-C4vmXNBA.js";import{n as ie,t as ae}from"./button-behavior-B7VzTS-w.js";import{t as I}from"./events-DBoLG75p.js";import{t as oe}from"./timeout-manager--tQO-Oak.js";var L={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`};function R(e){if(e!=null)return typeof e==`string`?e:Array.isArray(e)?e.map(String).join(`,`):String(e)}var z=200,B=new Map,se;function V(e,t){if(e===void 0&&t===void 0)return se??=new Intl.NumberFormat,se;let n=JSON.stringify({locale:R(e),options:t}),r=B.get(n);if(r)return r;let i=new Intl.NumberFormat(e,t);if(B.size>=z){let e=B.keys().next().value;e!==void 0&&B.delete(e)}return B.set(n,i),i}function ce(e,t,n){return e==null?``:V(t,n).format(e)}function le(e,t=-(2**53-1),n=2**53-1){return Math.min(Math.max(e,t),n)}var ue=`零〇一二三四五六七八九`,de=/[٠-٩۰-۹０-９]/,fe=[`%`,`٪`,`％`,`﹪`],pe=[`‰`,`؉`],me=/[%٪％﹪]/,he=/[‰؉]/,ge=/[٠-٩۰-۹]/,H=/[零〇一二三四五六七八九]/,U=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function _e(e){return U.test(e)}var ve=[`.`,`,`,`．`,`，`,`٫`,`٬`],ye=/\p{Zs}/u,be=/\p{Cf}/u,xe=/\p{Cf}/gu,Se=[`+`,`＋`,`﹢`],Ce=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function we(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var W=/[-−－‒–—﹣]/gu,G=/[+＋﹢]/gu,K=/[-−－‒–—﹣]/,Te=/[+＋﹢]/,q=[1111111.1,11111.1],J=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function Y(e,t,n){let r=V(t,n);return e.flatMap(e=>r.formatToParts(e))}function Ee(e,t){return Y(q,e,t)}function De(e,t){return Y([...q,...J],e,t)}function Oe(e,t){let n=Ee(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:ke(e,t?.numberingSystem)}}function ke(e,t){return V(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function Ae(e,t){return Array.from(V(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function X(e,t,n){let r=e.replaceAll(xe,``).trim(),i=t;i===void 0&&(ge.test(r)?i=`ar`:H.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=Oe(i,n),c=Ae(i,n);r=r.replaceAll(W,`-`).replaceAll(G,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),De(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(xe,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=ue.indexOf(e);return t===-1?n===-1?de.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(ke(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return he.test(r)?p=we(p,-3):n?.style===`unit`&&n.unit===`percent`||!me.test(r)&&n?.style!==`percent`||(p=we(p,-2)),Number.isFinite(p)?p:null}var je=1e-10,Me=1e-10;function Ne(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function Pe(e,t){if(!Number.isFinite(e))return e;if(!Ne(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),Me)?t:e}let n=V(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=X(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function Fe(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*je*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Ie(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=Fe(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=le(l,n,r)),t==null&&!Ne(a))return l;let u=Pe(l,a);return c?le(u,n,r):u}var[Le,Z]=O(`NumberFieldRoot`),Re=S(`<input type=number aria-hidden=true tabindex=-1>`),ze={position:`fixed`,top:`-1px`,left:0,width:`1px`,height:`1px`,margin:`-1px`,padding:0,border:0,overflow:`hidden`,"clip-path":`inset(50%)`,"white-space":`nowrap`,"pointer-events":`none`};function Be(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/iPhone|iPad|iPod/i.test(e)?!0:(navigator.platform??``)===`MacIntel`&&typeof navigator.maxTouchPoints==`number`&&navigator.maxTouchPoints>1}function Ve(e){let t=e.activeElement;for(;t&&`shadowRoot`in t&&t.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function He(n){let r=ee(!0),f=te(),h=()=>!!(r.disabled()||n.disabled),x=()=>!!n.readOnly,S=()=>!!n.required,C=()=>n.name,w=()=>r.name()??n.name,T=()=>n.form,E=()=>n.min,D=()=>n.max,O=()=>n.smallStep??.1,M=()=>n.step??1,re=()=>M()===`any`?1:M(),ie=()=>n.largeStep??10,ae=()=>!!n.allowWheelScrub,I=()=>!!n.snapOnStep,oe=()=>!!n.allowOutOfRange,R=()=>n.locale,z=()=>n.format,B=()=>E()??-(2**53-1),se=()=>D()??2**53-1,V=()=>E()??0,le=ne({id:()=>n.id}),[ue,de]=e(!1),[me,he]=e(s(()=>n.defaultValue??null)),ge=()=>n.value!==void 0,H=()=>ge()?n.value??null:me(),U={current:null},[_e,be]=e(null),[xe,we]=e(null),W={current:null},G={current:s(H)},K={current:s(z)},Te={current:!1},q={current:!0},J={current:null};d(()=>H(),e=>{G.current=e,r.setFilled(e!==null)}),d(()=>z(),e=>{K.current=e});let[Y,Ee]=e(s(()=>ce(H(),R(),z()))),ke=()=>Be()?B()>=0?`decimal`:`text`:`numeric`,X=(e,t)=>{Te.current=!1,n.onValueCommitted?.(e,t)},je=u(()=>{let e=R(),t=z(),n=t?.style,r=De(e,t),i=new Set(ve),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??Oe(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),ye.test(e.value)&&i.add(` `));a(Ae(e,t));let s=n===`percent`||n===`unit`&&t?.unit===`percent`,c=n===`percent`||n===`unit`&&t?.unit===`permille`;return s&&a(fe),c&&a(pe),a(Se),(B()<0||oe())&&(a(Ce),t?.currencySign===`accounting`&&a([`(`,`)`])),i}),Me=()=>s(je),Ne=e=>e?.altKey?s(O):e?.shiftKey?s(ie):s(re),Pe=(e,t)=>{let i=t.event,a=t.direction,o=t.reason.startsWith(`input-`)||t.reason===L.none,c=!s(oe)||!o,l=Ie(e,a?Ne(i)*a:void 0,s(B),s(se),s(V),K.current,s(I),i?.altKey??!1,c),u=s(H),d=l!==u||o&&(e!==u||q.current===!1);if(d){if(n.onValueChange?.(l,t),t.isCanceled)return!1;s(ge)||(he(l),G.current=l),r.setDirty(l!==s(r.validityData).initialValue),Te.current=!0}if(J.current=l,q.current){let e=s(ge)?s(H):l;Ee(ce(e,s(R),s(z)))}return d},Fe=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??G.current;return typeof a==`number`?Pe(a+e*t,A(i,r,void 0,{direction:t})):Pe(0,A(i,r))};d(()=>[H(),R(),z()],([e,t,n])=>{if(!q.current)return;let r=ce(e,t,n);r!==s(Y)&&Ee(r)}),N(xe,e=>{if(s(ge)){let e=s(Y),t=s(H)===null?``:String(s(H));U.current&&(U.current.value=e),W.current&&(W.current.value=t),queueMicrotask(()=>{if(U.current&&(U.current.value=s(Y)),W.current){let e=s(H);W.current.value=e===null?``:String(e)}});return}let t=s(()=>n.defaultValue??null),i=A(L.none,e);n.onValueChange?.(t,i),i.isCanceled?e.preventDefault():(q.current=!0,he(t),G.current=t,J.current=t,Ee(ce(t,s(R),s(z))),r.setDirty(t!==s(r.validityData).initialValue),r.setFilled(t!==null),f.clearErrors(s(w)))});let Z=()=>{let e=U.current;if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};d(()=>[_e(),h(),x(),ae()],([e,t,n,r])=>!e||t||n||!r?void 0:j(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||Ve(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),q.current=!0;let a=Ne(t);Fe(a,{direction:i>0?-1:1,event:t,reason:L.wheel})&&X(J.current,k(L.wheel,t))},{passive:!1}));let He=e=>{W.current=e,r.validation.inputRef.current=e,we(e)};b(()=>{W.current&&r.validation.inputRef.current===W.current&&(r.validation.inputRef.current=null),W.current=null});let Q=()=>({...r.state(),disabled:h(),readOnly:x(),required:S(),value:H(),inputValue:Y(),scrubbing:ue()}),Ue={inputRef:U,setInputElement:be,focusInput:Z,minWithDefault:B,maxWithDefault:se,disabled:h,readOnly:x,id:le,form:T,setValue:Pe,incrementValue:Fe,getStepAmount:Ne,allowInputSyncRef:q,formatOptionsRef:K,valueRef:G,lastChangedValueRef:J,hasPendingCommitRef:Te,name:w,nameProp:C,inputMode:ke,getAllowedNonNumericKeys:Me,min:E,max:D,setInputValue:Ee,locale:R,setIsScrubbing:de,state:Q,onValueCommitted:X},We=e=>{if(e.defaultPrevented||s(h)||s(x))return;let t=e.currentTarget.valueAsNumber,n=Number.isNaN(t)?null:t,i=A(L.none,e);Pe(n,i),f.clearErrors(s(w)),r.validation.change(J.current??n)},Ge=v(n,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`render`,`class`,`style`,`children`);return y(Le,{value:Ue,get children(){return[y(F,p({defaultTag:`div`,get render(){return n.render},get state(){return P(Q,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},get"data-scrubbing"(){return ue()?``:void 0},get"data-disabled"(){return h()?``:void 0},get"data-readonly"(){return x()?``:void 0},get"data-required"(){return S()?``:void 0},get"data-valid"(){return Q().valid===!0?``:void 0},get"data-invalid"(){return Q().valid===!1?``:void 0},get"data-touched"(){return Q().touched?``:void 0},get"data-dirty"(){return Q().dirty?``:void 0},get"data-filled"(){return Q().filled?``:void 0},get"data-focused"(){return Q().focused?``:void 0}},Ge,{get class(){return t(()=>typeof n.class==`function`)()?n.class(Q()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(Q()):n.style},get children(){return n.children}})),(()=>{var e=m(Re);return e.addEventListener(`change`,We),e.addEventListener(`focus`,()=>Z()),g(()=>[n.inputRef,He],e),_(()=>({e:T(),t:w(),a:H()??``,o:E(),i:D(),n:M(),s:h(),h:x(),r:S(),d:o(ze),l:l()}),({e:t,t:n,a:r,o,i:s,n:l,s:u,h:d,r:f,d:p,l:m},h)=>{t!==h?.e&&a(e,`form`,t),n!==h?.t&&a(e,`name`,n),r===h?.a&&m||c(e,`value`,r),o!==h?.o&&a(e,`min`,o),s!==h?.i&&a(e,`max`,s),l!==h?.n&&a(e,`step`,l),u!==h?.s&&a(e,`disabled`,u),d!==h?.h&&a(e,`readonly`,d),f!==h?.r&&a(e,`required`,f),i(e,p,h?.d)}),e})()]}})}function Q(e){let{state:n}=Z(),r=v(e,`render`,`class`,`style`);return y(F,p({defaultTag:`div`,get render(){return e.render},get state(){return P(n,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},role:`group`,get"data-scrubbing"(){return n().scrubbing?``:void 0},get"data-disabled"(){return n().disabled?``:void 0},get"data-readonly"(){return n().readOnly?``:void 0},get"data-required"(){return n().required?``:void 0},get"data-valid"(){return n().valid===!0?``:void 0},get"data-invalid"(){return n().valid===!1?``:void 0},get"data-touched"(){return n().touched?``:void 0},get"data-dirty"(){return n().dirty?``:void 0},get"data-filled"(){return n().filled?``:void 0},get"data-focused"(){return n().focused?``:void 0}},r,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n()):e.style}}))}function Ue(e){let t=e.initialDelayMs??400,r=e.repeatIntervalMs??60,i,a,o=!1,s,c=()=>{u()};function l(){s&&=(s.removeEventListener(`pointerup`,c,!0),s.removeEventListener(`pointercancel`,c,!0),s.removeEventListener(`mouseup`,c,!0),s.removeEventListener(`blur`,c),void 0)}function u(){o=!1,i!==void 0&&(clearTimeout(i),i=void 0),a!==void 0&&(clearInterval(a),a=void 0),l()}function d(n){if(n&&n.button!==0||e.isDisabled?.())return;u(),o=!0;let l=n?.view??(typeof window<`u`?window:void 0);l&&(s=l,l.addEventListener(`pointerup`,c,!0),l.addEventListener(`pointercancel`,c,!0),l.addEventListener(`mouseup`,c,!0),l.addEventListener(`blur`,c)),e.onStep(),!o||e.isDisabled?.()?u():i=setTimeout(()=>{i=void 0,!o||e.isDisabled?.()?u():(e.onStep(),!o||e.isDisabled?.()?u():a=setInterval(()=>{!o||e.isDisabled?.()?u():e.onStep()},r))},t)}return n()&&b(u),{start:d,stop:u,isActive:()=>o}}var We={"-webkit-user-select":`none`,"user-select":`none`};function Ge(e){return e===`touch`||e===`pen`}function Ke(e,n){let r=Z(),i=()=>{let e=r.state().value;return e==null?!1:n?e>=r.maxWithDefault():e<=r.minWithDefault()},a=()=>!!(e.disabled||r.state().disabled||i()),o=()=>r.state().readOnly,c=()=>ie(e.nativeButton,e.render),l=n?L.incrementPress:L.decrementPress,u=ae({disabled:()=>a()||o(),focusableWhenDisabled:()=>!0,nativeButton:c,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),f,m=!1,h,g=!1,_=!1,x,S=()=>{x!==void 0&&(clearInterval(x),x=void 0)},C=()=>{let e=f,t=r.getStepAmount(e);r.incrementValue(t,{direction:n?1:-1,event:e,reason:l})};function w(e){let t=!r.allowInputSyncRef.current;if(r.allowInputSyncRef.current=!0,!t){r.lastChangedValueRef.current=r.valueRef.current;return}let n=X(s(()=>r.state().inputValue),s(r.locale),r.formatOptionsRef.current);if(n!==null){let t=A(l,e);r.setValue(n,t),t.isCanceled||(r.valueRef.current=n)}}let T=Ue({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>s(a)||s(o),onStep:C}),E=()=>{h&&=(h.removeEventListener(`pointerup`,O,!0),h.removeEventListener(`pointercancel`,O,!0),void 0)},D=()=>{g=!1,_=!1,S(),E(),T.stop()},O=e=>{D();let t=r.lastChangedValueRef.current??r.valueRef.current;r.onValueCommitted(t,k(l,e))};d(()=>!!(e.disabled||r.state().disabled||o()),e=>{e&&g&&D()}),b(D);let j=e=>{if(e.defaultPrevented||s(o)||e.button!==0||s(a))return;if(Ge(e.pointerType)){m=!1;return}w(e),r.lastChangedValueRef.current=null,r.focusInput(),f=e,m=!0,g=!0,_=!1,S();let t=e.currentTarget.ownerDocument?.defaultView??window;E(),h=t,t.addEventListener(`pointerup`,O,!0),t.addEventListener(`pointercancel`,O,!0),T.start(e)},ee=()=>{g&&(_=!0,S(),T.stop())},te=()=>{g&&_&&!s(a)&&!s(o)&&(_=!1,S(),x=setInterval(()=>{!g||_||s(a)||s(o)?S():C()},60))},M=e=>{let t=m;m=!1;let i=s(a)||s(o);if(e.defaultPrevented||i||t)return;w(e);let c=r.getStepAmount(e),u=r.valueRef.current;r.incrementValue(c,{direction:n?1:-1,event:e,reason:l});let d=r.lastChangedValueRef.current??r.valueRef.current;d!==u&&r.onValueCommitted(d,k(l,e))},N=()=>({...r.state(),disabled:a()}),ne=()=>{let t=typeof e.style==`function`?e.style(N()):e.style;return typeof t==`string`?`user-select:none;-webkit-user-select:none;${t}`:{...We,...t}},re=v(e,`render`,`class`,`style`,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return y(F,p({defaultTag:`button`,get render(){return e.render},get state(){return P(N,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},get type(){return u.type()},get role(){return u.role()},get disabled(){return t(()=>!!c())()?a()||o():void 0},get"aria-disabled"(){return u.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(n?`Increase`:`Decrease`)},get"aria-controls"(){return r.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return N().scrubbing?``:void 0},get"data-disabled"(){return a()?``:void 0},get"data-readonly"(){return o()?``:void 0},get"data-required"(){return N().required?``:void 0},get"data-valid"(){return N().valid===!0?``:void 0},get"data-invalid"(){return N().valid===!1?``:void 0},get"data-touched"(){return N().touched?``:void 0},get"data-dirty"(){return N().dirty?``:void 0},get"data-filled"(){return N().filled?``:void 0},get"data-focused"(){return N().focused?``:void 0}},re,{get class(){return t(()=>typeof e.class==`function`)()?e.class(N()):e.class},get style(){return ne()},get onPointerDown(){return I(e.onPointerDown,j)},get onMouseLeave(){return I(e.onMouseLeave,ee)},get onMouseEnter(){return I(e.onMouseEnter,te)},get onClick(){return I(e.onClick,M)},get onKeyDown(){return I(e.onKeyDown,u.handleKeyDown)},get onKeyUp(){return I(e.onKeyUp,u.handleKeyUp)}}))}function qe(e){return Ke(e,!0)}function Je(e){return Ke(e,!1)}var Ye=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function Xe(e){return typeof e==`string`?e:void 0}function Ze(n){let r=Z(),i=ee(!0),a=te(),o=re(),[c,l]=e(null),u=Symbol(`number-field-input`),f=M(r.disabled,c),m={current:!1},h={current:null};d(()=>({enabled:!r.disabled(),id:r.id(),name:r.nameProp(),value:r.state().value}),({enabled:e,id:t,name:n,value:a})=>{e?i.registerFieldControl(u,{controlRef:r.inputRef,id:t,name:n,value:a}):i.registerFieldControl(u,void 0)}),b(()=>{i.registerFieldControl(u,void 0),r.inputRef.current===s(c)&&(r.inputRef.current=null,r.setInputElement(null))}),d(()=>[r.state().inputValue,c()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),h.current!==void 0&&h.current!==null)){let e=h.current;h.current=null;try{t.setSelectionRange(e,e)}catch{}}});let g=s(()=>r.state().value);d(()=>r.state().value,e=>{Object.is(e,g)||(g=e,a.clearErrors(s(r.name)),m.current&&!i.shouldValidateOnChange()?m.current=!1:i.validation.change(e))});let _=e=>{r.inputRef.current=e,r.setInputElement(e),l(e),e.value=s(()=>r.state().inputValue)},x=e=>{e.defaultPrevented||s(()=>r.state().disabled)||f(!0)},S=e=>{let t=s(r.state);if(e.defaultPrevented||t.disabled||(i.setTouched(!0),f(!1),t.readOnly))return;let n=!r.allowInputSyncRef.current,a=r.hasPendingCommitRef.current;r.allowInputSyncRef.current=!0;let o=t.inputValue,c=t.value,l=s(r.locale);if(o.trim()===``){let t=A(L.inputClear,e);if(r.setValue(null,t),t.isCanceled)return;s(i.validationMode)===`onBlur`&&i.validation.commit(null),(n||a||c!==null)&&r.onValueCommitted(null,k(L.inputClear,e));return}let u=r.formatOptionsRef.current,d=n?X(o,l,u):c;if(n&&d===null)return;d!==null&&Ne(u)&&(d=Pe(d,u));let p=k(L.inputBlur,e),h=c!==d&&!Number.isNaN(d),g=n||h||a,_=d;if(h){let t=A(L.inputBlur,e);if(m.current=!0,r.setValue(d,t),t.isCanceled){m.current=!1;return}_=r.lastChangedValueRef.current,_===c&&(m.current=!1)}s(i.validationMode)===`onBlur`&&i.validation.commit(_),g&&r.onValueCommitted(_,p);let v=ce(_,l,u);o!==v&&r.setInputValue(v)},C=e=>{if(e.defaultPrevented)return;let t=e.currentTarget.value,n=s(()=>r.state().inputValue);if(t.trim()===``){r.allowInputSyncRef.current=!1,r.setInputValue(t),r.setValue(null,A(L.inputClear,e));return}let i=r.getAllowedNonNumericKeys();if(!Array.from(t).every(e=>_e(e)||K.test(e)||i.has(e)||be.test(e))){e.currentTarget.value=n;return}r.allowInputSyncRef.current=!1;let a=X(t,s(r.locale),r.formatOptionsRef.current);r.setInputValue(t),a!==null&&r.setValue(a,A(L.inputChange,e))},w=e=>{C(e)},T=e=>{e.currentTarget.value!==s(()=>r.state().inputValue)&&C(e)},E=e=>{let t=s(r.state);if(e.defaultPrevented||t.readOnly||t.disabled)return;let n=!r.allowInputSyncRef.current,i=r.getAllowedNonNumericKeys(),a=i.has(e.key),o=s(r.locale),{decimal:c,currency:l,percentSign:u}=Oe(o,r.formatOptionsRef.current),d=t.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[K,W],[Te,G]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(i).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);a=!K.test(d)&&!Te.test(d)||m||t}for(let t of[c,l,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);a=e===-1||m||n}let _=Ye.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||a||_e(e.key)||_)return;let y=s(r.min),b=s(r.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=n?X(d,o,r.formatOptionsRef.current):null,C=r.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=k(L.keyboard,e),T=!1;(v||x!==null)&&(r.allowInputSyncRef.current=!0),v?(n||(r.lastChangedValueRef.current=r.valueRef.current),T=r.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:L.keyboard})):x!==null&&(T=r.setValue(x,A(L.keyboard,e))),T&&r.onValueCommitted(r.lastChangedValueRef.current,w)},D=e=>{let t=s(r.state);if(e.defaultPrevented||t.readOnly||t.disabled)return;let n;try{n=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let i=e.currentTarget,a=i.selectionStart??t.inputValue.length,o=i.selectionEnd??t.inputValue.length,c=t.inputValue.slice(0,a)+n+t.inputValue.slice(o),l=X(c,s(r.locale),r.formatOptionsRef.current);l!==null&&(r.allowInputSyncRef.current=!1,h.current=a+n.length,r.setValue(l,A(L.inputPaste,e)),r.setInputValue(c))},O=()=>Xe(n[`aria-describedby`]),j=()=>i.validation.getValidationProps(r.state().disabled,{"aria-invalid":n[`aria-invalid`],"aria-describedby":o.getAriaDescribedBy(O())}),N=()=>{let e=j()[`aria-invalid`];return e===void 0?n[`aria-invalid`]===void 0?!r.state().disabled&&i.invalid()?`true`:void 0:n[`aria-invalid`]:e===!0?`true`:e},ne=()=>{let e=j()[`aria-describedby`];return typeof e==`string`&&e?e:o.getAriaDescribedBy(O())},ie=v(n,`render`,`class`,`style`,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return y(F,p({defaultTag:`input`,get render(){return n.render},get state(){return P(r.state,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},get id(){return n.id??r.id()},get form(){return n.form??r.form()},get required(){return n.required??r.state().required},get disabled(){return n.disabled??r.state().disabled},get readonly(){return n.readonly??r.state().readOnly},get inputmode(){return n.inputmode??r.inputMode()},get value(){return r.state().inputValue},get type(){return n.type??`text`},get autocomplete(){return n.autocomplete??`off`},get autocorrect(){return n.autocorrect??`off`},get spellcheck(){return n.spellcheck??`false`},get"aria-roledescription"(){return n[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return N()},get"aria-labelledby"(){return n[`aria-labelledby`]??o.labelId()},get"aria-describedby"(){return ne()},get"data-scrubbing"(){return r.state().scrubbing?``:void 0},get"data-disabled"(){return r.state().disabled?``:void 0},get"data-readonly"(){return r.state().readOnly?``:void 0},get"data-required"(){return r.state().required?``:void 0},get"data-valid"(){return r.state().valid===!0?``:void 0},get"data-invalid"(){return r.state().valid===!1?``:void 0},get"data-touched"(){return r.state().touched?``:void 0},get"data-dirty"(){return r.state().dirty?``:void 0},get"data-filled"(){return r.state().filled?``:void 0},get"data-focused"(){return r.state().focused?``:void 0}},ie,{ref:[n.ref,_],get class(){return t(()=>typeof n.class==`function`)()?n.class(r.state()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(r.state()):n.style},get onFocus(){return I(n.onFocus,x)},get onBlur(){return I(n.onBlur,S)},get onInput(){return I(n.onInput,w)},get onChange(){return I(n.onChange,T)},get onKeyDown(){return I(n.onKeyDown,E)},get onPaste(){return I(n.onPaste,D)}}))}function Qe(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[$e,et]=O(`NumberFieldScrubArea`),tt={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function nt(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/Gecko\/\d/i.test(e)&&!/like Gecko/i.test(e)}function rt(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg|OPR|jsdom/i.test(e)}function it(e){if(typeof e.composedPath==`function`){let t=e.composedPath();if(t.length>0)return t[0]??null}return e.target}function at(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var ot=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,st=e=>{e.touches.length===1&&e.preventDefault()};function ct(n){let r=Z(),i=()=>n.direction??`horizontal`,a=()=>n.pixelSensitivity??2,o=()=>n.teleportDistance,[c,l]=e(null),u={current:null},f={current:null},m={current:!1},h={current:!1},g={current:null},_={current:!1},x={current:{x:0,y:0}},S=oe(),C=oe(),[w,T]=e(!1),[E,D]=e(!1),[O,A]=e(!1);function ee({movementX:e,movementY:t}){let n=f.current,r=u.current;if(!n||!r)return;let i=Qe(s(o),r),a=x.current,c={x:ot(Math.round(a.x+e),n.offsetWidth/2,i.left,i.right),y:ot(Math.round(a.y+t),n.offsetHeight/2,i.top,i.bottom)};x.current=c,at(n,c.x,c.y)}function te(e,{clientX:t,clientY:n}){A(e),r.setIsScrubbing(e);let i=f.current;if(!i||!e)return;let a={x:t-i.offsetWidth/2,y:n-i.offsetHeight/2};x.current=a,at(i,a.x,a.y)}d(()=>[O(),r.disabled(),r.readOnly()],([e,t,n])=>{if(!r.inputRef.current||t||n||!e)return;let o=0,c=e=>{let t=()=>{try{(u.current?.ownerDocument??document).exitPointerLock?.()}catch{}finally{m.current=!1,te(!1,e),r.onValueCommitted(r.lastChangedValueRef.current??r.valueRef.current,k(L.scrub,e));let t=g.current,n=r.inputRef.current;if(!h.current&&t!=null&&n){let e=(n.ownerDocument?.defaultView??window).MouseEvent;C.start(0,()=>{_.current||t.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}h.current=!1,g.current=null}};nt()?S.start(20,t):t()},l=e=>{if(!m.current)return;e.preventDefault(),ee(e);let{movementX:t,movementY:n}=e,c=s(i),l=s(a);if(o+=c===`vertical`?n:t,Math.abs(o)>=l){o=0,h.current=!0;let i=(c===`vertical`?-n:t)*r.getStepAmount(e);i!==0&&(r.allowInputSyncRef.current=!0,r.incrementValue(Math.abs(i),{direction:i>=0?1:-1,event:e,reason:L.scrub}))}},d=r.inputRef.current.ownerDocument?.defaultView??window,f=j(d,`pointerup`,c,!0),p=j(d,`pointermove`,l,!0);return()=>{S.clear(),f(),p()}}),b(()=>{if(m.current){m.current=!1,r.setIsScrubbing(!1);try{(u.current?.ownerDocument??document).exitPointerLock?.()}catch{}}}),d(()=>[c(),r.disabled(),r.readOnly()],([e,t,n])=>{if(!(!e||t||n))return j(e,`touchstart`,st,{passive:!1})}),d(()=>c(),e=>{if(e)return j(e,`click`,()=>{_.current=!0},!0)});let M=e=>{u.current=e,l(e)},N=async e=>{let t=s(r.state);if(e.defaultPrevented||t.readOnly||e.button||t.disabled)return;let n=e.pointerType===`touch`;if(T(n),e.pointerType===`mouse`&&(e.preventDefault(),r.focusInput()),m.current=!0,h.current=!1,_.current=!1,C.clear(),g.current=it(e),te(!0,e),!n&&!rt())try{let e=u.current?.ownerDocument??document;typeof e.body?.requestPointerLock==`function`?(await e.body.requestPointerLock(),D(!1)):D(!0)}catch{D(!0)}finally{m.current&&te(!0,e)}},ne=()=>{let e=typeof n.style==`function`?n.style(r.state()):n.style;return typeof e==`string`?`touch-action:none;-webkit-user-select:none;user-select:none;${e}`:{...tt,...e}},re=v(n,`render`,`class`,`style`,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`);return y($e,{value:{isScrubbing:O,isTouchInput:w,isPointerLockDenied:E,scrubAreaCursorRef:f},get children(){return y(F,p({defaultTag:`span`,get render(){return n.render},get state(){return P(r.state,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},role:`presentation`,get"data-scrubbing"(){return r.state().scrubbing?``:void 0},get"data-disabled"(){return r.state().disabled?``:void 0},get"data-readonly"(){return r.state().readOnly?``:void 0},get"data-required"(){return r.state().required?``:void 0},get"data-valid"(){return r.state().valid===!0?``:void 0},get"data-invalid"(){return r.state().valid===!1?``:void 0},get"data-touched"(){return r.state().touched?``:void 0},get"data-dirty"(){return r.state().dirty?``:void 0},get"data-filled"(){return r.state().filled?``:void 0},get"data-focused"(){return r.state().focused?``:void 0}},re,{ref:[n.ref,M],get class(){return t(()=>typeof n.class==`function`)()?n.class(r.state()):n.class},get style(){return ne()},get onPointerDown(){return I(n.onPointerDown,e=>{N(e)})}}))}})}var lt={position:`fixed`,top:0,left:0,"pointer-events":`none`};function ut(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent??``;return/AppleWebKit/i.test(e)&&!/Chrome|Chromium|Edg|OPR|jsdom/i.test(e)}function dt(e){let{state:n}=Z(),{isScrubbing:r,isTouchInput:i,isPointerLockDenied:a,scrubAreaCursorRef:o}=et(),s=()=>r()&&!ut()&&!i()&&!a(),c=e=>{o.current=e};b(()=>{o.current=null});let l=()=>{let t=typeof e.style==`function`?e.style(n()):e.style;return typeof t==`string`?`position:fixed;top:0;left:0;pointer-events:none;${t}`:{...lt,...t}},u=v(e,`render`,`class`,`style`,`ref`);return t(()=>t(()=>!!s())()?y(f,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return y(F,p({defaultTag:`span`,get render(){return e.render},get state(){return P(n,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`value`,`inputValue`,`required`,`readOnly`,`scrubbing`])},role:`presentation`,get"data-scrubbing"(){return n().scrubbing?``:void 0},get"data-disabled"(){return n().disabled?``:void 0},get"data-readonly"(){return n().readOnly?``:void 0},get"data-required"(){return n().required?``:void 0},get"data-valid"(){return n().valid===!0?``:void 0},get"data-invalid"(){return n().valid===!1?``:void 0},get"data-touched"(){return n().touched?``:void 0},get"data-dirty"(){return n().dirty?``:void 0},get"data-filled"(){return n().filled?``:void 0},get"data-focused"(){return n().focused?``:void 0}},u,{ref:[e.ref,c],get class(){return t(()=>typeof e.class==`function`)()?e.class(n()):e.class},get style(){return l()}}))}}):void 0)}var ft=S(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),pt=S(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),mt=S(`<svg><path d="M1.5 8h13M8 14.5v-13">`),ht=S(`<svg><path d="M1.5 8h13">`),gt=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function _t(){let e=x();return y(He,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[y(ct,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=m(ft);return a(t,`for`,e),t})(),y(dt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return y(vt,{})}})]}}),y(Q,{class:`flex h-8`,get children(){return[y(Je,{class:`${gt} border-r-0`,get children(){return y(bt,{})}}),y(Ze,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),y(qe,{class:`${gt} border-l-0`,get children(){return y(yt,{})}})]}})]}})}function vt(e){var t=m(pt);return r(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),h(),t}function yt(e){var t=m(mt);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}function bt(e){var t=m(ht);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}var $=D(`# Number Field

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
`,[`Root`,`Group`,`Increment`,`Decrement`,`Input`,`ScrubArea`,`ScrubAreaCursor`]);function xt(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},C(),e.components),{CodeBlock:n,Demo:r}=t;return r||Ct(`Demo`,!0),n||Ct(`CodeBlock`,!0),T(E,{children:[w(r,{preview:w(_t,{}),title:`NumberField.tsx`,children:w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,w(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,T(t.ul,{children:[`
`,T(t.li,{children:[w(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,w(t.code,{children:`<label>`}),` element or the `,w(t.code,{children:`Field`}),` component. See the `,w(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,w(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,w(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,w(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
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
`,w(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,w(t.h3,{id:`root`,children:`Root`}),`
`,w($.Root,{}),`
`,w(t.h3,{id:`scrub-area`,children:`ScrubArea`}),`
`,w($.ScrubArea,{}),`
`,w(t.h3,{id:`scrub-area-cursor`,children:`ScrubAreaCursor`}),`
`,w($.ScrubAreaCursor,{}),`
`,w(t.h3,{id:`group`,children:`Group`}),`
`,w($.Group,{}),`
`,w(t.h3,{id:`decrement`,children:`Decrement`}),`
`,w($.Decrement,{}),`
`,w(t.h3,{id:`input`,children:`Input`}),`
`,w($.Input,{}),`
`,w(t.h3,{id:`increment`,children:`Increment`}),`
`,w($.Increment,{})]})}function St(e={}){let{wrapper:t}=Object.assign({},C(),e.components);return t?w(t,Object.assign({},e,{children:w(xt,e)})):xt(e)}function Ct(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var wt=e=>{let t=C();return y(t.DocPage,{routePath:`/components/number-field`,title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,packagePath:`@subf/ui/number-field`,baseUiHref:`https://base-ui.com/react/components/number-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`ScrubArea`,slug:`scrub-area`},{depth:3,text:`ScrubAreaCursor`,slug:`scrub-area-cursor`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Decrement`,slug:`decrement`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Increment`,slug:`increment`}],get children(){return y(St,e)}})},Tt={},Et={title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,package:`@subf/ui/number-field`,baseUi:`https://base-ui.com/react/components/number-field`};export{wt as default,Et as frontmatter,Tt as route};