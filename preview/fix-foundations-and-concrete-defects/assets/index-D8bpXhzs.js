import{c as e,o as t,s as n,t as r}from"./mdx-components-Dc4nTqzr.js";import{$ as i,D as a,I as o,N as s,Nt as c,Q as l,X as u,a as d,at as f,ft as p,h as m,j as h,jn as g,lt as _,pt as v,rt as y,ut as b,z as x}from"./base-C12oLAEZ.js";import{t as S}from"./createTypes-BHaCko1q.js";import{$n as C,$t as w,Ar as T,At as E,Cr as D,Et as O,Gt as k,Ir as A,Jn as j,Mt as M,N,Or as P,Ot as ee,Ut as F,Vt as I,Wt as te,Xt as ne,Zn as re,Zt as ie,_r as ae,fr as L,gr as R,hr as z,ir as B,qn as oe,tr as se}from"./DocsLayout-9_IF-qXW.js";var V={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`},ce=`零〇一二三四五六七八九`,H=/[٠-٩۰-۹０-９]/,le=[`%`,`٪`,`％`,`﹪`],ue=[`‰`,`؉`],U=/[%٪％﹪]/,W=/[‰؉]/,de=/[٠-٩۰-۹]/,fe=/[零〇一二三四五六七八九]/,pe=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function G(e){return pe.test(e)}var me=[`.`,`,`,`．`,`，`,`٫`,`٬`],he=/\p{Zs}/u,ge=/\p{Cf}/u,K=/\p{Cf}/gu,_e=[`+`,`＋`,`﹢`],ve=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function q(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var J=/[-−－‒–—﹣]/gu,ye=/[+＋﹢]/gu,Y=/[-−－‒–—﹣]/,X=/[+＋﹢]/,be=[1111111.1,11111.1],xe=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function Se(e,t,n){let r=M(t,n);return e.flatMap(e=>r.formatToParts(e))}function Ce(e,t){return Se(be,e,t)}function we(e,t){return Se([...be,...xe],e,t)}function Te(e,t){let n=Ce(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:Ee(e,t?.numberingSystem)}}function Ee(e,t){return M(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function De(e,t){return Array.from(M(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function Z(e,t,n){let r=e.replaceAll(K,``).trim(),i=t;i===void 0&&(de.test(r)?i=`ar`:fe.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=Te(i,n),c=De(i,n);r=r.replaceAll(J,`-`).replaceAll(ye,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),we(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(K,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=ce.indexOf(e);return t===-1?n===-1?H.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(Ee(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return W.test(r)?p=q(p,-3):n?.style===`unit`&&n.unit===`percent`||!U.test(r)&&n?.style!==`percent`||(p=q(p,-2)),Number.isFinite(p)?p:null}var Oe=1e-10,ke=1e-10;function Ae(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function je(e,t){if(!Number.isFinite(e))return e;if(!Ae(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),ke)?t:e}let n=M(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=Z(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function Me(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*Oe*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Ne(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=Me(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=P(l,n,r)),t==null&&!Ae(a))return l;let u=je(l,a);return c?P(u,n,r):u}var[Pe,Q]=A(`NumberFieldRoot`),Fe={position:`fixed`,top:`-1px`,left:0,"pointer-events":`none`};function Ie(e){let t=F(!0),n=w(),r=()=>!!(t.disabled()||e.disabled),a=()=>!!e.readOnly,o=()=>!!e.required,s=()=>e.name,d=()=>t.name()??e.name,f=()=>e.form,m=()=>e.min,h=()=>e.max,g=()=>e.smallStep??.1,x=()=>e.step??1,S=()=>x()===`any`?1:x(),k=()=>e.largeStep??10,A=()=>!!e.allowWheelScrub,j=()=>!!e.snapOnStep,M=()=>!!e.allowOutOfRange,N=()=>e.locale,P=()=>e.format,I=()=>m()??-(2**53-1),te=()=>h()??2**53-1,ne=()=>m()??0,re=ie({id:()=>e.id}),[ae,L]=y(!1,{ownedWrite:!0}),[se,ce]=y(c(()=>e.defaultValue??null)),H=()=>e.value!==void 0,U=()=>H()?e.value??null:se(),[W,de]=y(null,{ownedWrite:!0}),[fe,pe]=y(null),G=null,ge=c(()=>e.defaultValue??null),K=!1,q=!0,J=null,ye=()=>c(H)?c(U):ge;t.hasProvider&&l(()=>U(),e=>{t.setFilled(e!==null)});let[Y,X]=y(e=>{let t=U(),n=N(),r=P();return!q&&e!==void 0?e:E(t,n,r)}),[be,xe]=y(!1);v(()=>{C()&&xe(!0)});let Se=()=>be()?I()>=0?`decimal`:`text`:`numeric`,Ce=(t,n)=>{K=!1,e.onValueCommitted?.(t,n)},Ee=i(()=>{let e=N(),t=P(),n=t?.style,r=we(e,t),i=new Set(me),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??Te(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),he.test(e.value)&&i.add(` `));a(De(e,t));let s=n===`percent`||n===`unit`&&t?.unit===`percent`,c=n===`percent`||n===`unit`&&t?.unit===`permille`;return s&&a(le),c&&a(ue),a(_e),(I()<0||M())&&(a(ve),t?.currencySign===`accounting`&&a([`(`,`)`])),i}),Z=()=>c(Ee),Oe=e=>e?.altKey?c(g):e?.shiftKey?c(k):c(S),ke=(n,r)=>{let i=r.event,a=r.direction,o=r.reason.startsWith(`input-`)||r.reason===V.none,s=!c(M)||!o,l=Ne(n,a?Oe(i)*a:void 0,c(I),c(te),c(ne),c(P),c(j),i?.altKey??!1,s),u=c(U),d=l!==u||o&&(n!==u||q===!1);if(d){if(e.onValueChange?.(l,r),r.isCanceled)return!1;c(H)||(ce(l),ge=l),t.setDirty(l!==c(t.validityData).initialValue),K=!0}if(J=l,q){let e=c(H)?c(U):l;X(E(e,c(N),c(P)))}return d},Ae=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??ye();return typeof a==`number`?ke(a+e*t,z(i,r,void 0,{direction:t})):ke(0,z(i,r))};l(()=>[H(),U(),Y(),W(),fe()],([e,t,n,r,i])=>{if(!e)return;r&&r.defaultValue!==n&&(r.defaultValue=n);let a=t===null?``:String(t);i&&i.defaultValue!==a&&(i.defaultValue=a)}),ee(fe,r=>{if(c(H)){let e=c(Y),t=c(U)===null?``:String(c(U)),n=c(W);n&&(n.defaultValue=e,n.value=e),G&&(G.defaultValue=t,G.value=t),queueMicrotask(()=>{let e=c(W);if(e&&(e.value=c(Y)),G){let e=c(U);G.value=e===null?``:String(e)}});return}let i=c(()=>e.defaultValue??null),a=z(V.none,r);e.onValueChange?.(i,a),a.isCanceled?r.preventDefault():(q=!0,ce(i),ge=i,J=i,X(E(i,c(N),c(P))),t.setDirty(i!==c(t.validityData).initialValue),t.setFilled(i!==null),n.clearErrors(c(d)))});let je=()=>{let e=c(W);if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};l(()=>[W(),r(),a(),A()],([e,t,n,r])=>!e||t||n||!r?void 0:B(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||oe(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),q=!0;let a=Oe(t);Ae(a,{direction:i>0?-1:1,event:t,reason:V.wheel})&&Ce(J,R(V.wheel,t))},{passive:!1}));let Me=e=>{G=e,t.validation.setInputElement(e),pe(e)};p(()=>{G&&t.validation.getInputElement()===G&&t.validation.setInputElement(null),G=null});let Q=T(t.state,{get disabled(){return r()},get readOnly(){return a()},get required(){return o()},get value(){return U()},get inputValue(){return Y()},get scrubbing(){return ae()}}),Ie={inputElement:W,setInputElement:de,focusInput:je,minWithDefault:I,maxWithDefault:te,id:re,form:f,setValue:ke,incrementValue:Ae,getStepAmount:Oe,getAllowInputSync:()=>q,setAllowInputSync:e=>{q=e},getLastChangedValue:()=>J,setLastChangedValue:e=>{J=e},getHasPendingCommit:()=>K,name:d,nameProp:s,inputMode:Se,getAllowedNonNumericKeys:Z,min:m,max:h,setInputValue:X,locale:N,format:P,setIsScrubbing:L,state:Q,onValueCommitted:Ce},Le=e=>{if(e.defaultPrevented||c(r)||c(a))return;let i=e.currentTarget.valueAsNumber,o=Number.isNaN(i)?null:i,s=z(V.none,e);ke(o,s),n.clearErrors(c(d)),t.validation.change(J??o)},Re=b(e,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`children`);return u(Pe,{value:Ie,get children(){return[u(D,_({defaultTag:`div`,state:Q,get"data-scrubbing"(){return ae()},get"data-disabled"(){return r()},get"data-readonly"(){return a()},get"data-required"(){return o()},get"data-valid"(){return Q.valid===!0},get"data-invalid"(){return Q.valid===!1},get"data-touched"(){return Q.touched},get"data-dirty"(){return Q.dirty},get"data-filled"(){return Q.filled},get"data-focused"(){return Q.focused}},Re,{get children(){return e.children}})),u(O,{ref:[e.inputRef,Me],type:`number`,get form(){return f()},get name(){return d()},get value(){return U()??``},get min(){return m()},get max(){return h()},get step(){return x()},get disabled(){return r()},get readonly(){return a()},get required(){return o()},"aria-hidden":`true`,tabindex:-1,style:Fe,onFocus:()=>je(),onChange:Le})]}})}function Le(e){let{state:t}=Q();return u(D,_({defaultTag:`div`,state:t,role:`group`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},e))}var Re={status:`idle`};function ze(e){e.preventDefault()}function Be(e){let t=e.initialDelayMs??400,n=e.repeatIntervalMs??60,r=Re,i=()=>{s()};function a(e){return e?(e.addEventListener(`pointerup`,i,!0),e.addEventListener(`pointercancel`,i,!0),e.addEventListener(`mouseup`,i,!0),e.addEventListener(`blur`,i),e.addEventListener(`contextmenu`,ze,!0),()=>{e.removeEventListener(`pointerup`,i,!0),e.removeEventListener(`pointercancel`,i,!0),e.removeEventListener(`mouseup`,i,!0),e.removeEventListener(`blur`,i),e.removeEventListener(`contextmenu`,ze,!0)}):()=>{}}function o(){try{e.onStep()}catch(e){throw s(),e}}function s(){let e=r;switch(r=Re,e.status){case`idle`:return;case`starting`:e.releaseListeners();return;case`delaying`:clearTimeout(e.delayTimer),e.releaseListeners();return;case`repeating`:clearInterval(e.repeatTimer),e.releaseListeners()}}function c(i){if(i&&i.button!==0||e.isDisabled?.())return;s();let c=a(i?.view??(typeof window<`u`?window:void 0));r={status:`starting`,releaseListeners:c},o(),r.status!==`starting`||e.isDisabled?.()?s():r={status:`delaying`,delayTimer:setTimeout(()=>{if(r.status!==`delaying`||e.isDisabled?.()){s();return}let{releaseListeners:t}=r;r={status:`starting`,releaseListeners:t},o(),r.status!==`starting`||e.isDisabled?.()?s():r={status:`repeating`,repeatTimer:setInterval(()=>{r.status!==`repeating`||e.isDisabled?.()?s():o()},n),releaseListeners:t}},t),releaseListeners:c}}return g()&&p(s),{start:c,stop:s,isActive:()=>r.status!==`idle`}}var Ve={"-webkit-user-select":`none`,"user-select":`none`};function He(e){return e===`touch`||e===`pen`}function Ue(e,t){let n=Q(),r=()=>{let e=n.state.value;return e==null?!1:t?e>=n.maxWithDefault():e<=n.minWithDefault()},i=()=>!!(e.disabled||n.state.disabled||r()),o=()=>n.state.readOnly,s=()=>e.nativeButton??!0,d=t?V.incrementPress:V.decrementPress,f=ae({disabled:()=>i()||o(),focusableWhenDisabled:()=>!0,nativeButton:s,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),m,h=null,g=!1,v,y=!1,x=!1,S,C=()=>{S!==void 0&&(clearInterval(S),S=void 0)},w=()=>{let e=m,r=h??void 0;h=null;let i=n.getStepAmount(e);n.incrementValue(i,{direction:t?1:-1,currentValue:r,event:e,reason:d})};function E(e){let t=!n.getAllowInputSync();if(n.setAllowInputSync(!0),!t)return n.setLastChangedValue(c(()=>n.state.value)),null;let r=Z(c(()=>n.state.inputValue),c(n.locale),c(n.format));if(r!==null){let t=z(d,e);if(n.setValue(r,t),!t.isCanceled)return r}return null}let O=Be({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>c(i)||c(o),onStep:w}),k=()=>{v&&=(v.removeEventListener(`pointerup`,j,!0),v.removeEventListener(`pointercancel`,j,!0),void 0)},A=()=>{y=!1,x=!1,C(),k(),O.stop()},j=e=>{A();let t=n.getLastChangedValue()??c(()=>n.state.value);n.onValueCommitted(t,R(d,e))};l(()=>!!(e.disabled||n.state.disabled||o()),e=>{e&&y&&A()}),p(A);let M=e=>{if(e.defaultPrevented||c(o)||e.button!==0||c(i))return;if(He(e.pointerType)){g=!1;return}h=E(e),n.setLastChangedValue(null),n.focusInput(),m=e,g=!0,y=!0,x=!1,C();let t=e.currentTarget.ownerDocument?.defaultView??window;k(),v=t,t.addEventListener(`pointerup`,j,!0),t.addEventListener(`pointercancel`,j,!0),O.start(e)},N=()=>{y&&(x=!0,C(),O.stop())},P=()=>{y&&x&&!c(i)&&!c(o)&&(x=!1,C(),S=setInterval(()=>{!y||x||c(i)||c(o)?C():w()},60))},ee=e=>{let r=g;g=!1;let a=c(i)||c(o);if(e.defaultPrevented||a||r)return;let s=E(e),l=n.getStepAmount(e),u=c(()=>n.state.value);n.incrementValue(l,{direction:t?1:-1,currentValue:s??void 0,event:e,reason:d});let f=n.getLastChangedValue()??c(()=>n.state.value);f!==u&&n.onValueCommitted(f,R(d,e))},F=T(n.state,{get disabled(){return i()}}),I=b(e,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return u(D,_({defaultTag:`button`,state:F,get type(){return f.type()},get role(){return f.role()},get disabled(){return a(()=>!!s())()?i()||o():void 0},get"aria-disabled"(){return f.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(t?`Increase`:`Decrease`)},get"aria-controls"(){return n.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return F.scrubbing},get"data-disabled"(){return i()},get"data-readonly"(){return o()},get"data-required"(){return F.required},get"data-valid"(){return F.valid===!0},get"data-invalid"(){return F.valid===!1},get"data-touched"(){return F.touched},get"data-dirty"(){return F.dirty},get"data-filled"(){return F.filled},get"data-focused"(){return F.focused}},I,{baseStyle:Ve,get onPointerDown(){return L(e.onPointerDown,M)},get onMouseLeave(){return L(e.onMouseLeave,N)},get onMouseEnter(){return L(e.onMouseEnter,P)},get onClick(){return L(e.onClick,ee)},get onKeyDown(){return L(e.onKeyDown,f.handleKeyDown)},get onKeyUp(){return L(e.onKeyUp,f.handleKeyUp)}}))}function We(e){return Ue(e,!0)}function Ge(e){return Ue(e,!1)}var Ke=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function qe(e){let t=Q(),n=F(!0),r=w(),i=ne(),[a,o]=y(null),s=k(()=>t.state.disabled,a),d=!1,f=null;te({field:n,enabled:()=>!t.state.disabled,id:t.id,name:t.nameProp,value:()=>t.state.value,getControlElement:()=>c(a),onCleanup(){c(t.inputElement)===c(a)&&t.setInputElement(null)}}),l(()=>[t.state.inputValue,a()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),f!==null)){let e=f;f=null;try{t.setSelectionRange(e,e)}catch{}}}),(n.hasProvider||r.hasProvider)&&l(()=>t.state.value,e=>{r.clearErrors(c(t.name)),d&&!n.shouldValidateOnChange()?d=!1:n.validation.change(e)},{defer:!0});let p=e=>{t.setInputElement(e),o(e),e.value=c(()=>t.state.inputValue)},m=e=>{e.defaultPrevented||c(()=>t.state.disabled)||s(!0)},h=e=>{let r=t.state;if(e.defaultPrevented||r.disabled||(n.setTouched(!0),s(!1),r.readOnly))return;let i=!t.getAllowInputSync(),a=t.getHasPendingCommit();t.setAllowInputSync(!0);let o=r.inputValue,l=r.value,u=c(t.locale);if(o.trim()===``){let r=z(V.inputClear,e);if(t.setValue(null,r),r.isCanceled)return;c(n.validationMode)===`onBlur`&&n.validation.commit(null),(i||a||l!==null)&&t.onValueCommitted(null,R(V.inputClear,e));return}let f=c(t.format),p=i?Z(o,u,f):l;if(i&&p===null)return;p!==null&&Ae(f)&&(p=je(p,f));let m=R(V.inputBlur,e),h=l!==p&&!Number.isNaN(p),g=i||h||a,_=p;if(h){let n=z(V.inputBlur,e);if(d=!0,t.setValue(p,n),n.isCanceled){d=!1;return}_=t.getLastChangedValue(),_===l&&(d=!1)}c(n.validationMode)===`onBlur`&&n.validation.commit(_),g&&t.onValueCommitted(_,m);let v=E(_,u,f);o!==v&&t.setInputValue(v)},g=e=>{if(e.defaultPrevented)return;let n=e.currentTarget.value,r=c(()=>t.state.inputValue);if(n.trim()===``){t.setAllowInputSync(!1),t.setInputValue(n),t.setValue(null,z(V.inputClear,e));return}let i=t.getAllowedNonNumericKeys();if(!Array.from(n).every(e=>G(e)||Y.test(e)||i.has(e)||ge.test(e))){e.currentTarget.value=r;return}t.setAllowInputSync(!1);let a=Z(n,c(t.locale),c(t.format));t.setInputValue(n),a!==null&&t.setValue(a,z(V.inputChange,e))},v=e=>{g(e)},x=e=>{e.currentTarget.value!==c(()=>t.state.inputValue)&&g(e)},S=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r=!t.getAllowInputSync(),i=t.getAllowedNonNumericKeys(),a=i.has(e.key),o=c(t.locale),{decimal:s,currency:l,percentSign:u}=Te(o,c(t.format)),d=n.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[Y,J],[X,ye]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(i).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);a=!Y.test(d)&&!X.test(d)||m||t}for(let t of[s,l,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);a=e===-1||m||n}let _=Ke.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||a||G(e.key)||_)return;let y=c(t.min),b=c(t.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=r?Z(d,o,c(t.format)):null,C=t.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=R(V.keyboard,e),T=!1;(v||x!==null)&&t.setAllowInputSync(!0),v?(r||t.setLastChangedValue(c(()=>t.state.value)),T=t.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:V.keyboard})):x!==null&&(T=t.setValue(x,z(V.keyboard,e))),T&&t.onValueCommitted(t.getLastChangedValue(),w)},C=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r;try{r=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let i=e.currentTarget,a=i.selectionStart??n.inputValue.length,o=i.selectionEnd??n.inputValue.length,s=n.inputValue.slice(0,a)+r+n.inputValue.slice(o),l=Z(s,c(t.locale),c(t.format));l!==null&&(t.setAllowInputSync(!1),f=a+r.length,t.setValue(l,z(V.inputPaste,e)),t.setInputValue(s))},{ariaInvalid:T,ariaDescribedBy:O}=I({validation:n.validation,disabled:()=>t.state.disabled,stateInvalid:()=>!!n.invalid(),externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:i.getAriaDescribedBy}),A=b(e,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return u(D,_({defaultTag:`input`,get state(){return t.state},get id(){return e.id??t.id()},get form(){return e.form??t.form()},get required(){return e.required??t.state.required},get disabled(){return e.disabled??t.state.disabled},get readonly(){return e.readonly??t.state.readOnly},get inputmode(){return e.inputmode??t.inputMode()},get value(){return t.state.inputValue},get type(){return e.type??`text`},get autocomplete(){return e.autocomplete??`off`},get autocorrect(){return e.autocorrect??`off`},get spellcheck(){return e.spellcheck??`false`},get"aria-roledescription"(){return e[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return T()},get"aria-labelledby"(){return e[`aria-labelledby`]??i.labelId()},get"aria-describedby"(){return O()},get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},A,{ref:[e.ref,p],get onFocus(){return L(e.onFocus,m)},get onBlur(){return L(e.onBlur,h)},get onInput(){return L(e.onInput,v)},get onChange(){return L(e.onChange,x)},get onKeyDown(){return L(e.onKeyDown,S)},get onPaste(){return L(e.onPaste,C)}}))}function Je(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[Ye,Xe]=A(`NumberFieldScrubArea`),Ze={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function Qe(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var $e=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,et=e=>{e.touches.length===1&&e.preventDefault()};function tt(e){let t=Q(),n=()=>e.direction??`horizontal`,r=()=>e.pixelSensitivity??2,i=()=>e.teleportDistance,[a,o]=y(null),s=null,d=null,f=!1,m=!1,h=null,g=!1,v={x:0,y:0},x=N(),S=N(),[C,w]=y(!1),[T,E]=y(!1),[O,k]=y(!1);function A({movementX:e,movementY:t}){let n=d,r=s;if(!n||!r)return;let a=Je(c(i),r),o=v,l={x:$e(Math.round(o.x+e),n.offsetWidth/2,a.left,a.right),y:$e(Math.round(o.y+t),n.offsetHeight/2,a.top,a.bottom)};v=l,Qe(n,l.x,l.y)}function M(e,{clientX:n,clientY:r}){k(e),t.setIsScrubbing(e);let i=d;if(!i||!e)return;let a={x:n-i.offsetWidth/2,y:r-i.offsetHeight/2};v=a,Qe(i,a.x,a.y)}let P=!1;p(()=>{P=!0}),l(()=>[O(),t.state.disabled,t.state.readOnly],([e,i,o])=>{if(i||o||!e)return;let l=0,u=e=>{let n=()=>{try{(s?.ownerDocument??document).exitPointerLock?.()}catch{}finally{f=!1,M(!1,e),t.onValueCommitted(t.getLastChangedValue()??c(()=>t.state.value),R(V.scrub,e));let n=h,r=c(t.inputElement);if(!m&&n!==null&&r){let e=(r.ownerDocument?.defaultView??window).MouseEvent;S.start(0,()=>{g||n.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}m=!1,h=null}};re()?x.start(20,n):n()},d=e=>{if(!f)return;e.preventDefault(),A(e);let{movementX:i,movementY:a}=e,o=c(n),s=c(r);if(l+=o===`vertical`?a:i,Math.abs(l)>=s){l=0,m=!0;let n=(o===`vertical`?-a:i)*t.getStepAmount(e);n!==0&&(t.setAllowInputSync(!0),t.incrementValue(Math.abs(n),{direction:n>=0?1:-1,event:e,reason:V.scrub}))}},p=(t.inputElement()??a())?.ownerDocument?.defaultView??window,_=B(p,`pointerup`,u,!0),v=B(p,`pointermove`,d,!0);return()=>{x.clear(),_(),v()}}),p(()=>{if(f){f=!1,t.setIsScrubbing(!1);try{(s?.ownerDocument??document).exitPointerLock?.()}catch{}}}),l(()=>[a(),t.state.disabled,t.state.readOnly],([e,t,n])=>{if(!(!e||t||n))return B(e,`touchstart`,et,{passive:!1})}),l(()=>a(),e=>{if(e)return B(e,`click`,()=>{g=!0},!0)});let ee=e=>{s=e,o(e)},F=async e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||e.button||n.disabled)return;let r=e.pointerType===`touch`;if(w(r),e.pointerType===`mouse`&&(e.preventDefault(),t.focusInput()),f=!0,m=!1,g=!1,S.clear(),h=j(e),M(!0,e),!r&&!se())try{let e=s?.ownerDocument??document;if(typeof e.body?.requestPointerLock==`function`){if(await e.body.requestPointerLock(),P||!f){e.exitPointerLock?.();return}E(!1)}else P||E(!0)}catch{P||E(!0)}finally{!P&&f&&M(!0,e)}},I=b(e,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`);return u(Ye,{value:{isScrubbing:O,isTouchInput:C,isPointerLockDenied:T,setScrubAreaCursorElement:e=>{d=e}},get children(){return u(D,_({defaultTag:`span`,get state(){return t.state},role:`presentation`,get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},I,{ref:[e.ref,ee],baseStyle:Ze,get onPointerDown(){return L(e.onPointerDown,e=>{F(e)})}}))}})}var nt={position:`fixed`,top:0,left:0,"pointer-events":`none`};function rt(e){let{state:t}=Q(),{isScrubbing:n,isTouchInput:r,isPointerLockDenied:i,setScrubAreaCursorElement:o}=Xe(),s=()=>n()&&!se()&&!r()&&!i(),c=e=>{o(e)};l(s,e=>{e||o(null)}),p(()=>{o(null)});let f=b(e,`ref`);return a(()=>a(()=>!!s())()?u(d,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return u(D,_({defaultTag:`span`,state:t,role:`presentation`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},f,{ref:[e.ref,c],baseStyle:nt}))}}):void 0)}var it=x(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),at=x(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),ot=x(`<svg><path d="M1.5 8h13M8 14.5v-13">`),st=x(`<svg><path d="M1.5 8h13">`),ct=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function lt(){let e=f();return u(Ie,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[u(tt,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=m(it);return s(t,`for`,e),t})(),u(rt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return u(ut,{})}})]}}),u(Le,{class:`flex h-8`,get children(){return[u(Ge,{class:[ct,`border-r-0`],get children(){return u(ft,{})}}),u(qe,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),u(We,{class:[ct,`border-l-0`],get children(){return u(dt,{})}})]}})]}})}function ut(e){var t=m(at);return o(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),h(),t}function dt(e){var t=m(ot);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}function ft(e){var t=m(st);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}var $=S(`# Number Field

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