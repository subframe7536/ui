import{c as e,o as t,s as n,t as r}from"./mdx-components-DhAyenjs.js";import{$ as i,D as a,I as o,N as s,Nt as c,Q as l,X as u,a as d,at as f,ft as p,h as m,j as h,jn as g,lt as _,pt as v,rt as y,ut as b,z as x}from"./base-C12oLAEZ.js";import{t as S}from"./createTypes-BV0LMTuF.js";import{$t as C,Ar as w,At as T,Cr as E,Et as D,Gt as O,Ir as k,Jn as A,Mt as j,N as ee,Or as M,Ot as te,Qn as N,Ut as P,Vt as F,Wt as ne,Xt as re,Yn as ie,Zt as ae,_r as oe,er as se,fr as I,gr as L,hr as R,ir as ce,nr as le}from"./DocsLayout-CS8dMxlM.js";var z={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`},ue=`零〇一二三四五六七八九`,B=/[٠-٩۰-۹０-９]/,de=[`%`,`٪`,`％`,`﹪`],fe=[`‰`,`؉`],V=/[%٪％﹪]/,H=/[‰؉]/,pe=/[٠-٩۰-۹]/,me=/[零〇一二三四五六七八九]/,he=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function U(e){return he.test(e)}var ge=[`.`,`,`,`．`,`，`,`٫`,`٬`],_e=/\p{Zs}/u,ve=/\p{Cf}/u,W=/\p{Cf}/gu,ye=[`+`,`＋`,`﹢`],be=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function G(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var K=/[-−－‒–—﹣]/gu,xe=/[+＋﹢]/gu,q=/[-−－‒–—﹣]/,J=/[+＋﹢]/,Se=[1111111.1,11111.1],Ce=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function we(e,t,n){let r=j(t,n);return e.flatMap(e=>r.formatToParts(e))}function Te(e,t){return we(Se,e,t)}function Ee(e,t){return we([...Se,...Ce],e,t)}function De(e,t){let n=Te(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:Oe(e,t?.numberingSystem)}}function Oe(e,t){return j(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function ke(e,t){return Array.from(j(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function Y(e,t,n){let r=e.replaceAll(W,``).trim(),i=t;i===void 0&&(pe.test(r)?i=`ar`:me.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=De(i,n),c=ke(i,n);r=r.replaceAll(K,`-`).replaceAll(xe,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),Ee(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(W,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=ue.indexOf(e);return t===-1?n===-1?B.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(Oe(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return H.test(r)?p=G(p,-3):n?.style===`unit`&&n.unit===`percent`||!V.test(r)&&n?.style!==`percent`||(p=G(p,-2)),Number.isFinite(p)?p:null}var Ae=1e-10,X=1e-10;function Z(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function je(e,t){if(!Number.isFinite(e))return e;if(!Z(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),X)?t:e}let n=j(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=Y(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function Me(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*Ae*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Ne(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=Me(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=M(l,n,r)),t==null&&!Z(a))return l;let u=je(l,a);return c?M(u,n,r):u}var[Pe,Q]=k(`NumberFieldRoot`),Fe={position:`fixed`,top:`-1px`,left:0,"pointer-events":`none`};function Ie(e){let t=P(!0),n=C(),r=()=>!!(t.disabled()||e.disabled),a=()=>!!e.readOnly,o=()=>!!e.required,s=()=>e.name,d=()=>t.name()??e.name,f=()=>e.form,m=()=>e.min,h=()=>e.max,g=()=>e.smallStep??.1,x=()=>e.step??1,S=()=>x()===`any`?1:x(),O=()=>e.largeStep??10,k=()=>!!e.allowWheelScrub,j=()=>!!e.snapOnStep,ee=()=>!!e.allowOutOfRange,M=()=>e.locale,N=()=>e.format,F=()=>m()??-(2**53-1),ne=()=>h()??2**53-1,re=()=>m()??0,ie=ae({id:()=>e.id}),[oe,I]=y(!1,{ownedWrite:!0}),[le,ue]=y(c(()=>e.defaultValue??null)),B=()=>e.value!==void 0,V=()=>B()?e.value??null:le(),[H,pe]=y(null,{ownedWrite:!0}),[me,he]=y(null),U=null,ve=c(()=>e.defaultValue??null),W=!1,G=!0,K=null,xe=()=>c(B)?c(V):ve;t.hasProvider&&l(()=>V(),e=>{t.setFilled(e!==null)});let[q,J]=y(e=>{let t=V(),n=M(),r=N();return!G&&e!==void 0?e:T(t,n,r)}),[Se,Ce]=y(!1);v(()=>{se()&&Ce(!0)});let we=()=>Se()?F()>=0?`decimal`:`text`:`numeric`,Te=(t,n)=>{W=!1,e.onValueCommitted?.(t,n)},Oe=i(()=>{let e=M(),t=N(),n=t?.style,r=Ee(e,t),i=new Set(ge),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??De(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),_e.test(e.value)&&i.add(` `));a(ke(e,t));let s=n===`percent`||n===`unit`&&t?.unit===`percent`,c=n===`percent`||n===`unit`&&t?.unit===`permille`;return s&&a(de),c&&a(fe),a(ye),(F()<0||ee())&&(a(be),t?.currencySign===`accounting`&&a([`(`,`)`])),i}),Y=()=>c(Oe),Ae=e=>e?.altKey?c(g):e?.shiftKey?c(O):c(S),X=(n,r)=>{let i=r.event,a=r.direction,o=r.reason.startsWith(`input-`)||r.reason===z.none,s=!c(ee)||!o,l=Ne(n,a?Ae(i)*a:void 0,c(F),c(ne),c(re),c(N),c(j),i?.altKey??!1,s),u=c(V),d=l!==u||o&&(n!==u||G===!1);if(d){if(e.onValueChange?.(l,r),r.isCanceled)return!1;c(B)||(ue(l),ve=l),t.setDirty(l!==c(t.validityData).initialValue),W=!0}if(K=l,G){let e=c(B)?c(V):l;J(T(e,c(M),c(N)))}return d},Z=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??xe();return typeof a==`number`?X(a+e*t,R(i,r,void 0,{direction:t})):X(0,R(i,r))};l(()=>[B(),V(),q(),H(),me()],([e,t,n,r,i])=>{if(!e)return;r&&r.defaultValue!==n&&(r.defaultValue=n);let a=t===null?``:String(t);i&&i.defaultValue!==a&&(i.defaultValue=a)}),te(me,r=>{if(c(B)){let e=c(q),t=c(V)===null?``:String(c(V)),n=c(H);n&&(n.defaultValue=e,n.value=e),U&&(U.defaultValue=t,U.value=t),queueMicrotask(()=>{let e=c(H);if(e&&(e.value=c(q)),U){let e=c(V);U.value=e===null?``:String(e)}});return}let i=c(()=>e.defaultValue??null),a=R(z.none,r);e.onValueChange?.(i,a),a.isCanceled?r.preventDefault():(G=!0,ue(i),ve=i,K=i,J(T(i,c(M),c(N))),t.setDirty(i!==c(t.validityData).initialValue),t.setFilled(i!==null),n.clearErrors(c(d)))});let je=()=>{let e=c(H);if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};l(()=>[H(),r(),a(),k()],([e,t,n,r])=>!e||t||n||!r?void 0:ce(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||A(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),G=!0;let a=Ae(t);Z(a,{direction:i>0?-1:1,event:t,reason:z.wheel})&&Te(K,L(z.wheel,t))},{passive:!1}));let Me=e=>{U=e,t.validation.setInputElement(e),he(e)};p(()=>{U&&t.validation.getInputElement()===U&&t.validation.setInputElement(null),U=null});let Q=w(t.state,{get disabled(){return r()},get readOnly(){return a()},get required(){return o()},get value(){return V()},get inputValue(){return q()},get scrubbing(){return oe()}}),Ie={inputElement:H,setInputElement:pe,focusInput:je,minWithDefault:F,maxWithDefault:ne,id:ie,form:f,setValue:X,incrementValue:Z,getStepAmount:Ae,getAllowInputSync:()=>G,setAllowInputSync:e=>{G=e},getLastChangedValue:()=>K,setLastChangedValue:e=>{K=e},getHasPendingCommit:()=>W,name:d,nameProp:s,inputMode:we,getAllowedNonNumericKeys:Y,min:m,max:h,setInputValue:J,locale:M,format:N,setIsScrubbing:I,state:Q,onValueCommitted:Te},Le=e=>{if(e.defaultPrevented||c(r)||c(a))return;let i=e.currentTarget.valueAsNumber,o=Number.isNaN(i)?null:i,s=R(z.none,e);X(o,s),n.clearErrors(c(d)),t.validation.change(K??o)},Re=b(e,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`children`);return u(Pe,{value:Ie,get children(){return[u(E,_({defaultTag:`div`,state:Q,get"data-scrubbing"(){return oe()},get"data-disabled"(){return r()},get"data-readonly"(){return a()},get"data-required"(){return o()},get"data-valid"(){return Q.valid===!0},get"data-invalid"(){return Q.valid===!1},get"data-touched"(){return Q.touched},get"data-dirty"(){return Q.dirty},get"data-filled"(){return Q.filled},get"data-focused"(){return Q.focused}},Re,{get children(){return e.children}})),u(D,{ref:[e.inputRef,Me],type:`number`,get form(){return f()},get name(){return d()},get value(){return V()??``},get min(){return m()},get max(){return h()},get step(){return x()},get disabled(){return r()},get readonly(){return a()},get required(){return o()},"aria-hidden":`true`,tabindex:-1,style:Fe,onFocus:()=>je(),onChange:Le})]}})}function Le(e){let{state:t}=Q();return u(E,_({defaultTag:`div`,state:t,role:`group`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},e))}var Re={status:`idle`};function ze(e){e.preventDefault()}function Be(e){let t=e.initialDelayMs??400,n=e.repeatIntervalMs??60,r=Re,i=()=>{s()};function a(e){return e?(e.addEventListener(`pointerup`,i,!0),e.addEventListener(`pointercancel`,i,!0),e.addEventListener(`mouseup`,i,!0),e.addEventListener(`blur`,i),e.addEventListener(`contextmenu`,ze,!0),()=>{e.removeEventListener(`pointerup`,i,!0),e.removeEventListener(`pointercancel`,i,!0),e.removeEventListener(`mouseup`,i,!0),e.removeEventListener(`blur`,i),e.removeEventListener(`contextmenu`,ze,!0)}):()=>{}}function o(){try{e.onStep()}catch(e){throw s(),e}}function s(){let e=r;switch(r=Re,e.status){case`idle`:return;case`starting`:e.releaseListeners();return;case`delaying`:clearTimeout(e.delayTimer),e.releaseListeners();return;case`repeating`:clearInterval(e.repeatTimer),e.releaseListeners()}}function c(i){if(i&&i.button!==0||e.isDisabled?.())return;s();let c=a(i?.view??(typeof window<`u`?window:void 0));r={status:`starting`,releaseListeners:c},o(),r.status!==`starting`||e.isDisabled?.()?s():r={status:`delaying`,delayTimer:setTimeout(()=>{if(r.status!==`delaying`||e.isDisabled?.()){s();return}let{releaseListeners:t}=r;r={status:`starting`,releaseListeners:t},o(),r.status!==`starting`||e.isDisabled?.()?s():r={status:`repeating`,repeatTimer:setInterval(()=>{r.status!==`repeating`||e.isDisabled?.()?s():o()},n),releaseListeners:t}},t),releaseListeners:c}}return g()&&p(s),{start:c,stop:s,isActive:()=>r.status!==`idle`}}var Ve={"-webkit-user-select":`none`,"user-select":`none`};function He(e){return e===`touch`||e===`pen`}function Ue(e,t){let n=Q(),r=()=>{let e=n.state.value;return e==null?!1:t?e>=n.maxWithDefault():e<=n.minWithDefault()},i=()=>!!(e.disabled||n.state.disabled||r()),o=()=>n.state.readOnly,s=()=>e.nativeButton??!0,d=t?z.incrementPress:z.decrementPress,f=oe({disabled:()=>i()||o(),focusableWhenDisabled:()=>!0,nativeButton:s,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),m,h=null,g=!1,v,y=!1,x=!1,S,C=()=>{S!==void 0&&(clearInterval(S),S=void 0)},T=()=>{let e=m,r=h??void 0;h=null;let i=n.getStepAmount(e);n.incrementValue(i,{direction:t?1:-1,currentValue:r,event:e,reason:d})};function D(e){let t=!n.getAllowInputSync();if(n.setAllowInputSync(!0),!t)return n.setLastChangedValue(c(()=>n.state.value)),null;let r=Y(c(()=>n.state.inputValue),c(n.locale),c(n.format));if(r!==null){let t=R(d,e);if(n.setValue(r,t),!t.isCanceled)return r}return null}let O=Be({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>c(i)||c(o),onStep:T}),k=()=>{v&&=(v.removeEventListener(`pointerup`,j,!0),v.removeEventListener(`pointercancel`,j,!0),void 0)},A=()=>{y=!1,x=!1,C(),k(),O.stop()},j=e=>{A();let t=n.getLastChangedValue()??c(()=>n.state.value);n.onValueCommitted(t,L(d,e))};l(()=>!!(e.disabled||n.state.disabled||o()),e=>{e&&y&&A()}),p(A);let ee=e=>{if(e.defaultPrevented||c(o)||e.button!==0||c(i))return;if(He(e.pointerType)){g=!1;return}h=D(e),n.setLastChangedValue(null),n.focusInput(),m=e,g=!0,y=!0,x=!1,C();let t=e.currentTarget.ownerDocument?.defaultView??window;k(),v=t,t.addEventListener(`pointerup`,j,!0),t.addEventListener(`pointercancel`,j,!0),O.start(e)},M=()=>{y&&(x=!0,C(),O.stop())},te=()=>{y&&x&&!c(i)&&!c(o)&&(x=!1,C(),S=setInterval(()=>{!y||x||c(i)||c(o)?C():T()},60))},N=e=>{let r=g;g=!1;let a=c(i)||c(o);if(e.defaultPrevented||a||r)return;let s=D(e),l=n.getStepAmount(e),u=c(()=>n.state.value);n.incrementValue(l,{direction:t?1:-1,currentValue:s??void 0,event:e,reason:d});let f=n.getLastChangedValue()??c(()=>n.state.value);f!==u&&n.onValueCommitted(f,L(d,e))},P=w(n.state,{get disabled(){return i()}}),F=b(e,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return u(E,_({defaultTag:`button`,state:P,get type(){return f.type()},get role(){return f.role()},get disabled(){return a(()=>!!s())()?i()||o():void 0},get"aria-disabled"(){return f.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(t?`Increase`:`Decrease`)},get"aria-controls"(){return n.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return P.scrubbing},get"data-disabled"(){return i()},get"data-readonly"(){return o()},get"data-required"(){return P.required},get"data-valid"(){return P.valid===!0},get"data-invalid"(){return P.valid===!1},get"data-touched"(){return P.touched},get"data-dirty"(){return P.dirty},get"data-filled"(){return P.filled},get"data-focused"(){return P.focused}},F,{baseStyle:Ve,get onPointerDown(){return I(e.onPointerDown,ee)},get onMouseLeave(){return I(e.onMouseLeave,M)},get onMouseEnter(){return I(e.onMouseEnter,te)},get onClick(){return I(e.onClick,N)},get onKeyDown(){return I(e.onKeyDown,f.handleKeyDown)},get onKeyUp(){return I(e.onKeyUp,f.handleKeyUp)}}))}function We(e){return Ue(e,!0)}function Ge(e){return Ue(e,!1)}var Ke=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function qe(e){let t=Q(),n=P(!0),r=C(),i=re(),[a,o]=y(null),s=O(()=>t.state.disabled,a),d=!1,f=null;ne({field:n,enabled:()=>!t.state.disabled,id:t.id,name:t.nameProp,value:()=>t.state.value,getControlElement:()=>c(a),onCleanup(){c(t.inputElement)===c(a)&&t.setInputElement(null)}}),l(()=>[t.state.inputValue,a()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),f!==null)){let e=f;f=null;try{t.setSelectionRange(e,e)}catch{}}}),(n.hasProvider||r.hasProvider)&&l(()=>t.state.value,e=>{r.clearErrors(c(t.name)),d&&!n.shouldValidateOnChange()?d=!1:n.validation.change(e)},{defer:!0});let p=e=>{t.setInputElement(e),o(e),e.value=c(()=>t.state.inputValue)},m=e=>{e.defaultPrevented||c(()=>t.state.disabled)||s(!0)},h=e=>{let r=t.state;if(e.defaultPrevented||r.disabled||(n.setTouched(!0),s(!1),r.readOnly))return;let i=!t.getAllowInputSync(),a=t.getHasPendingCommit();t.setAllowInputSync(!0);let o=r.inputValue,l=r.value,u=c(t.locale);if(o.trim()===``){let r=R(z.inputClear,e);if(t.setValue(null,r),r.isCanceled)return;c(n.validationMode)===`onBlur`&&n.validation.commit(null),(i||a||l!==null)&&t.onValueCommitted(null,L(z.inputClear,e));return}let f=c(t.format),p=i?Y(o,u,f):l;if(i&&p===null)return;p!==null&&Z(f)&&(p=je(p,f));let m=L(z.inputBlur,e),h=l!==p&&!Number.isNaN(p),g=i||h||a,_=p;if(h){let n=R(z.inputBlur,e);if(d=!0,t.setValue(p,n),n.isCanceled){d=!1;return}_=t.getLastChangedValue(),_===l&&(d=!1)}c(n.validationMode)===`onBlur`&&n.validation.commit(_),g&&t.onValueCommitted(_,m);let v=T(_,u,f);o!==v&&t.setInputValue(v)},g=e=>{if(e.defaultPrevented)return;let n=e.currentTarget.value,r=c(()=>t.state.inputValue);if(n.trim()===``){t.setAllowInputSync(!1),t.setInputValue(n),t.setValue(null,R(z.inputClear,e));return}let i=t.getAllowedNonNumericKeys();if(!Array.from(n).every(e=>U(e)||q.test(e)||i.has(e)||ve.test(e))){e.currentTarget.value=r;return}t.setAllowInputSync(!1);let a=Y(n,c(t.locale),c(t.format));t.setInputValue(n),a!==null&&t.setValue(a,R(z.inputChange,e))},v=e=>{g(e)},x=e=>{e.currentTarget.value!==c(()=>t.state.inputValue)&&g(e)},S=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r=!t.getAllowInputSync(),i=t.getAllowedNonNumericKeys(),a=i.has(e.key),o=c(t.locale),{decimal:s,currency:l,percentSign:u}=De(o,c(t.format)),d=n.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[q,K],[J,xe]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(i).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);a=!q.test(d)&&!J.test(d)||m||t}for(let t of[s,l,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);a=e===-1||m||n}let _=Ke.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||a||U(e.key)||_)return;let y=c(t.min),b=c(t.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=r?Y(d,o,c(t.format)):null,C=t.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=L(z.keyboard,e),T=!1;(v||x!==null)&&t.setAllowInputSync(!0),v?(r||t.setLastChangedValue(c(()=>t.state.value)),T=t.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:z.keyboard})):x!==null&&(T=t.setValue(x,R(z.keyboard,e))),T&&t.onValueCommitted(t.getLastChangedValue(),w)},w=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r;try{r=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let i=e.currentTarget,a=i.selectionStart??n.inputValue.length,o=i.selectionEnd??n.inputValue.length,s=n.inputValue.slice(0,a)+r+n.inputValue.slice(o),l=Y(s,c(t.locale),c(t.format));l!==null&&(t.setAllowInputSync(!1),f=a+r.length,t.setValue(l,R(z.inputPaste,e)),t.setInputValue(s))},{ariaInvalid:D,ariaDescribedBy:k}=F({validation:n.validation,disabled:()=>t.state.disabled,stateInvalid:()=>!!n.invalid(),externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:i.getAriaDescribedBy}),A=b(e,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return u(E,_({defaultTag:`input`,get state(){return t.state},get id(){return e.id??t.id()},get form(){return e.form??t.form()},get required(){return e.required??t.state.required},get disabled(){return e.disabled??t.state.disabled},get readonly(){return e.readonly??t.state.readOnly},get inputmode(){return e.inputmode??t.inputMode()},get value(){return t.state.inputValue},get type(){return e.type??`text`},get autocomplete(){return e.autocomplete??`off`},get autocorrect(){return e.autocorrect??`off`},get spellcheck(){return e.spellcheck??`false`},get"aria-roledescription"(){return e[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return D()},get"aria-labelledby"(){return e[`aria-labelledby`]??i.labelId()},get"aria-describedby"(){return k()},get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},A,{ref:[e.ref,p],get onFocus(){return I(e.onFocus,m)},get onBlur(){return I(e.onBlur,h)},get onInput(){return I(e.onInput,v)},get onChange(){return I(e.onChange,x)},get onKeyDown(){return I(e.onKeyDown,S)},get onPaste(){return I(e.onPaste,w)}}))}function Je(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[Ye,Xe]=k(`NumberFieldScrubArea`),Ze={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function Qe(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var $e=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,et=e=>{e.touches.length===1&&e.preventDefault()};function tt(e){let t=Q(),n=()=>e.direction??`horizontal`,r=()=>e.pixelSensitivity??2,i=()=>e.teleportDistance,[a,o]=y(null),s=null,d=null,f=!1,m=!1,h=null,g=!1,v={x:0,y:0},x=ee(),S=ee(),[C,w]=y(!1),[T,D]=y(!1),[O,k]=y(!1);function A({movementX:e,movementY:t}){let n=d,r=s;if(!n||!r)return;let a=Je(c(i),r),o=v,l={x:$e(Math.round(o.x+e),n.offsetWidth/2,a.left,a.right),y:$e(Math.round(o.y+t),n.offsetHeight/2,a.top,a.bottom)};v=l,Qe(n,l.x,l.y)}function j(e,{clientX:n,clientY:r}){k(e),t.setIsScrubbing(e);let i=d;if(!i||!e)return;let a={x:n-i.offsetWidth/2,y:r-i.offsetHeight/2};v=a,Qe(i,a.x,a.y)}let M=!1;p(()=>{M=!0}),l(()=>[O(),t.state.disabled,t.state.readOnly],([e,i,o])=>{if(i||o||!e)return;let l=0,u=e=>{let n=()=>{try{(s?.ownerDocument??document).exitPointerLock?.()}catch{}finally{f=!1,j(!1,e),t.onValueCommitted(t.getLastChangedValue()??c(()=>t.state.value),L(z.scrub,e));let n=h,r=c(t.inputElement);if(!m&&n!==null&&r){let e=(r.ownerDocument?.defaultView??window).MouseEvent;S.start(0,()=>{g||n.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}m=!1,h=null}};N()?x.start(20,n):n()},d=e=>{if(!f)return;e.preventDefault(),A(e);let{movementX:i,movementY:a}=e,o=c(n),s=c(r);if(l+=o===`vertical`?a:i,Math.abs(l)>=s){l=0,m=!0;let n=(o===`vertical`?-a:i)*t.getStepAmount(e);n!==0&&(t.setAllowInputSync(!0),t.incrementValue(Math.abs(n),{direction:n>=0?1:-1,event:e,reason:z.scrub}))}},p=(t.inputElement()??a())?.ownerDocument?.defaultView??window,_=ce(p,`pointerup`,u,!0),v=ce(p,`pointermove`,d,!0);return()=>{x.clear(),_(),v()}}),p(()=>{if(f){f=!1,t.setIsScrubbing(!1);try{(s?.ownerDocument??document).exitPointerLock?.()}catch{}}}),l(()=>[a(),t.state.disabled,t.state.readOnly],([e,t,n])=>{if(!(!e||t||n))return ce(e,`touchstart`,et,{passive:!1})}),l(()=>a(),e=>{if(e)return ce(e,`click`,()=>{g=!0},!0)});let te=e=>{s=e,o(e)},P=async e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||e.button||n.disabled)return;let r=e.pointerType===`touch`;if(w(r),e.pointerType===`mouse`&&(e.preventDefault(),t.focusInput()),f=!0,m=!1,g=!1,S.clear(),h=ie(e),j(!0,e),!r&&!le())try{let e=s?.ownerDocument??document;if(typeof e.body?.requestPointerLock==`function`){if(await e.body.requestPointerLock(),M||!f){e.exitPointerLock?.();return}D(!1)}else M||D(!0)}catch{M||D(!0)}finally{!M&&f&&j(!0,e)}},F=b(e,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`);return u(Ye,{value:{isScrubbing:O,isTouchInput:C,isPointerLockDenied:T,setScrubAreaCursorElement:e=>{d=e}},get children(){return u(E,_({defaultTag:`span`,get state(){return t.state},role:`presentation`,get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},F,{ref:[e.ref,te],baseStyle:Ze,get onPointerDown(){return I(e.onPointerDown,e=>{P(e)})}}))}})}var nt={position:`fixed`,top:0,left:0,"pointer-events":`none`};function rt(e){let{state:t}=Q(),{isScrubbing:n,isTouchInput:r,isPointerLockDenied:i,setScrubAreaCursorElement:o}=Xe(),s=()=>n()&&!le()&&!r()&&!i(),c=e=>{o(e)};l(s,e=>{e||o(null)}),p(()=>{o(null)});let f=b(e,`ref`);return a(()=>a(()=>!!s())()?u(d,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return u(E,_({defaultTag:`span`,state:t,role:`presentation`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},f,{ref:[e.ref,c],baseStyle:nt}))}}):void 0)}var it=x(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),at=x(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),ot=x(`<svg><path d="M1.5 8h13M8 14.5v-13">`),st=x(`<svg><path d="M1.5 8h13">`),ct=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function lt(){let e=f();return u(Ie,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[u(tt,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=m(it);return s(t,`for`,e),t})(),u(rt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return u(ut,{})}})]}}),u(Le,{class:`flex h-8`,get children(){return[u(Ge,{class:[ct,`border-r-0`],get children(){return u(ft,{})}}),u(qe,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),u(We,{class:[ct,`border-l-0`],get children(){return u(dt,{})}})]}})]}})}function ut(e){var t=m(at);return o(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),h(),t}function dt(e){var t=m(ot);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}function ft(e){var t=m(st);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}var $=S(`# Number Field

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldIncrementState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldDecrementState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldInputState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldScrubAreaState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, NumberFieldScrubAreaCursorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
`,[`Root`,`Group`,`Increment`,`Decrement`,`Input`,`ScrubArea`,`ScrubAreaCursor`]);function pt(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||ht(`Demo`,!0),o||ht(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(lt,{}),title:`NumberField.tsx`,code:`import type { JSX } from '@solidjs/web'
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
        <NumberField.Decrement class={[stepperClasses, 'border-r-0']}>
          <MinusIcon />
        </NumberField.Decrement>
        <NumberField.Input class="h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white" />
        <NumberField.Increment class={[stepperClasses, 'border-l-0']}>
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Decrement</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[stepperClasses, </span><span class="__shiki_141hbl">'border-r-0'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">MinusIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Decrement</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Input</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Increment</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[stepperClasses, </span><span class="__shiki_141hbl">'border-l-0'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,n(a.code,{children:`<label>`}),` element or the `,n(a.code,{children:`Field`}),` component. See the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { NumberField } from '@subf/ui/number-field'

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
)`,title:`Anatomy`}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`scrub-area`,children:`ScrubArea`}),`
`,n($.ScrubArea,{}),`
`,n(a.h3,{id:`scrub-area-cursor`,children:`ScrubAreaCursor`}),`
`,n($.ScrubAreaCursor,{}),`
`,n(a.h3,{id:`group`,children:`Group`}),`
`,n($.Group,{}),`
`,n(a.h3,{id:`decrement`,children:`Decrement`}),`
`,n($.Decrement,{}),`
`,n(a.h3,{id:`input`,children:`Input`}),`
`,n($.Input,{}),`
`,n(a.h3,{id:`increment`,children:`Increment`}),`
`,n($.Increment,{})]})}function mt(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(pt,e)})):pt(e)}function ht(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var gt=e=>n(mt,Object.assign({frontmatter:vt,headings:yt,routePath:`/components/number-field`,path:`components/number-field/index`},e)),_t={info:{title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`},metadata:{title:`Number Field — @subf/ui`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,meta:[{property:`og:title`,content:`Number Field — @subf/ui`},{property:`og:description`,content:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`},{property:`og:url`,content:`https://ui.subf.dev/components/number-field`},{name:`twitter:title`,content:`Number Field — @subf/ui`},{name:`twitter:description`,content:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/number-field`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/number-field`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/number-field.md`}]}},vt={title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,package:`@subf/ui/number-field`,baseUi:`https://base-ui.com/react/components/number-field`},yt=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`ScrubArea`,slug:`scrub-area`},{depth:3,text:`ScrubAreaCursor`,slug:`scrub-area-cursor`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Decrement`,slug:`decrement`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Increment`,slug:`increment`}];export{gt as default,vt as frontmatter,yt as headings,_t as route};