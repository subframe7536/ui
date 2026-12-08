import{a as e,o as t,s as n,t as r}from"./mdx-components-DCenHc-_.js";import{$ as i,D as a,En as o,I as s,N as c,Ot as l,X as u,Y as d,a as f,at as p,h as m,j as h,ot as g,q as _,st as v,tt as y,z as b}from"./base-CrKWo1QU.js";import{t as x}from"./createTypes-mhEMhQYv.js";import{r as S,t as C}from"./number-format-Ck3pEbDd.js";import{a as w,s as T,t as E}from"./render-DsG7Ouuf.js";import{t as D}from"./create-context-provider-D5HaCQHY.js";import{n as O,t as k}from"./event-details-bAch4_7V.js";import{t as A}from"./event-listener-DF01zb1S.js";import{d as j,g as M,h as N,l as P,s as F,t as ee,u as I,v as L}from"./form-reset-D0qsfVsB.js";import{t as te}from"./hidden-input-CGYNb01t.js";import{c as ne,d as re,h as ie,p as ae,r as oe}from"./dom-DifoZGze.js";import{t as se}from"./button-behavior-DyeY-BSl.js";import{t as R}from"./events-CQz-kK_J.js";import{t as ce}from"./timeout-manager-0nbn2lnw.js";var z={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`},le=`零〇一二三四五六七八九`,B=/[٠-٩۰-۹０-９]/,ue=[`%`,`٪`,`％`,`﹪`],de=[`‰`,`؉`],V=/[%٪％﹪]/,H=/[‰؉]/,fe=/[٠-٩۰-۹]/,pe=/[零〇一二三四五六七八九]/,me=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function U(e){return me.test(e)}var he=[`.`,`,`,`．`,`，`,`٫`,`٬`],ge=/\p{Zs}/u,W=/\p{Cf}/u,_e=/\p{Cf}/gu,ve=[`+`,`＋`,`﹢`],ye=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function G(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var K=/[-−－‒–—﹣]/gu,q=/[+＋﹢]/gu,J=/[-−－‒–—﹣]/,be=/[+＋﹢]/,xe=[1111111.1,11111.1],Se=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function Ce(e,t,n){let r=S(t,n);return e.flatMap(e=>r.formatToParts(e))}function we(e,t){return Ce(xe,e,t)}function Te(e,t){return Ce([...xe,...Se],e,t)}function Ee(e,t){let n=we(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:Y(e,t?.numberingSystem)}}function Y(e,t){return S(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function De(e,t){return Array.from(S(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function X(e,t,n){let r=e.replaceAll(_e,``).trim(),i=t;i===void 0&&(fe.test(r)?i=`ar`:pe.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=Ee(i,n),c=De(i,n);r=r.replaceAll(K,`-`).replaceAll(q,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),Te(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(_e,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=le.indexOf(e);return t===-1?n===-1?B.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(Y(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return H.test(r)?p=G(p,-3):n?.style===`unit`&&n.unit===`percent`||!V.test(r)&&n?.style!==`percent`||(p=G(p,-2)),Number.isFinite(p)?p:null}var Oe=1e-10,ke=1e-10;function Z(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function Ae(e,t){if(!Number.isFinite(e))return e;if(!Z(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),ke)?t:e}let n=S(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=X(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function je(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*Oe*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Me(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=je(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=w(l,n,r)),t==null&&!Z(a))return l;let u=Ae(l,a);return c?w(u,n,r):u}var[Ne,Q]=D(`NumberFieldRoot`),Pe={position:`fixed`,top:`-1px`,left:0,"pointer-events":`none`};function Fe(e){let t=P(!0),n=L(),r=()=>!!(t.disabled()||e.disabled),a=()=>!!e.readOnly,o=()=>!!e.required,s=()=>e.name,c=()=>t.name()??e.name,f=()=>e.form,m=()=>e.min,h=()=>e.max,y=()=>e.smallStep??.1,b=()=>e.step??1,x=()=>b()===`any`?1:b(),S=()=>e.largeStep??10,w=()=>!!e.allowWheelScrub,D=()=>!!e.snapOnStep,j=()=>!!e.allowOutOfRange,N=()=>e.locale,F=()=>e.format,I=()=>m()??-(2**53-1),ne=()=>h()??2**53-1,re=()=>m()??0,ie=M({id:()=>e.id}),[se,R]=i(!1,{ownedWrite:!0}),[ce,le]=i(l(()=>e.defaultValue??null)),B=()=>e.value!==void 0,V=()=>B()?e.value??null:ce(),[H,fe]=i(null,{ownedWrite:!0}),[pe,me]=i(null),U={current:null},W={current:l(V)},_e={current:!1},G={current:!0},K={current:null};d(()=>V(),e=>{W.current=e,t.setFilled(e!==null)});let[q,J]=i(l(()=>C(V(),N(),F()))),be=()=>ae()?I()>=0?`decimal`:`text`:`numeric`,xe=(t,n)=>{_e.current=!1,e.onValueCommitted?.(t,n)},Se=u(()=>{let e=N(),t=F(),n=t?.style,r=Te(e,t),i=new Set(he),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??Ee(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),ge.test(e.value)&&i.add(` `));a(De(e,t));let s=n===`percent`||n===`unit`&&t?.unit===`percent`,c=n===`percent`||n===`unit`&&t?.unit===`permille`;return s&&a(ue),c&&a(de),a(ve),(I()<0||j())&&(a(ye),t?.currencySign===`accounting`&&a([`(`,`)`])),i}),Ce=()=>l(Se),we=e=>e?.altKey?l(y):e?.shiftKey?l(S):l(x),Y=(n,r)=>{let i=r.event,a=r.direction,o=r.reason.startsWith(`input-`)||r.reason===z.none,s=!l(j)||!o,c=Me(n,a?we(i)*a:void 0,l(I),l(ne),l(re),l(F),l(D),i?.altKey??!1,s),u=l(V),d=c!==u||o&&(n!==u||G.current===!1);if(d){if(e.onValueChange?.(c,r),r.isCanceled)return!1;l(B)?W.current=l(V):(le(c),W.current=c),t.setDirty(c!==l(t.validityData).initialValue),_e.current=!0}if(K.current=c,G.current){let e=l(B)?l(V):c;J(C(e,l(N),l(F)))}return d},X=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??W.current;return typeof a==`number`?Y(a+e*t,k(i,r,void 0,{direction:t})):Y(0,k(i,r))};d(()=>[V(),N(),F()],([e,t,n])=>{if(!G.current)return;let r=C(e,t,n);r!==l(q)&&J(r)}),ee(pe,r=>{if(l(B)){let e=l(q),t=l(V)===null?``:String(l(V)),n=l(H);n&&(n.value=e),U.current&&(U.current.value=t),queueMicrotask(()=>{let e=l(H);if(e&&(e.value=l(q)),U.current){let e=l(V);U.current.value=e===null?``:String(e)}});return}let i=l(()=>e.defaultValue??null),a=k(z.none,r);e.onValueChange?.(i,a),a.isCanceled?r.preventDefault():(G.current=!0,le(i),W.current=i,K.current=i,J(C(i,l(N),l(F))),t.setDirty(i!==l(t.validityData).initialValue),t.setFilled(i!==null),n.clearErrors(l(c)))});let Oe=()=>{let e=l(H);if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};d(()=>[H(),r(),a(),w()],([e,t,n,r])=>!e||t||n||!r?void 0:A(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||oe(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),G.current=!0;let a=we(t);X(a,{direction:i>0?-1:1,event:t,reason:z.wheel})&&xe(K.current,O(z.wheel,t))},{passive:!1}));let ke=e=>{U.current=e,t.validation.inputRef.current=e,me(e)};v(()=>{U.current&&t.validation.inputRef.current===U.current&&(t.validation.inputRef.current=null),U.current=null});let Z=T(t.state,{get disabled(){return r()},get readOnly(){return a()},get required(){return o()},get value(){return V()},get inputValue(){return q()},get scrubbing(){return se()}}),Ae={inputElement:H,setInputElement:fe,focusInput:Oe,minWithDefault:I,maxWithDefault:ne,id:ie,form:f,setValue:Y,incrementValue:X,getStepAmount:we,allowInputSyncRef:G,lastChangedValueRef:K,hasPendingCommitRef:_e,name:c,nameProp:s,inputMode:be,getAllowedNonNumericKeys:Ce,min:m,max:h,setInputValue:J,locale:N,format:F,setIsScrubbing:R,state:Z,onValueCommitted:xe},je=e=>{if(e.defaultPrevented||l(r)||l(a))return;let i=e.currentTarget.valueAsNumber,o=Number.isNaN(i)?null:i,s=k(z.none,e);Y(o,s),n.clearErrors(l(c)),t.validation.change(K.current??o)},Q=g(e,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`children`);return _(Ne,{value:Ae,get children(){return[_(E,p({defaultTag:`div`,state:Z,get"data-scrubbing"(){return se()},get"data-disabled"(){return r()},get"data-readonly"(){return a()},get"data-required"(){return o()},get"data-valid"(){return Z.valid===!0},get"data-invalid"(){return Z.valid===!1},get"data-touched"(){return Z.touched},get"data-dirty"(){return Z.dirty},get"data-filled"(){return Z.filled},get"data-focused"(){return Z.focused}},Q,{get children(){return e.children}})),_(te,{ref:[e.inputRef,ke],type:`number`,get form(){return f()},get name(){return c()},get value(){return V()??``},get min(){return m()},get max(){return h()},get step(){return b()},get disabled(){return r()},get readonly(){return a()},get required(){return o()},"aria-hidden":`true`,tabindex:-1,style:Pe,onFocus:()=>Oe(),onChange:je})]}})}function Ie(e){let{state:t}=Q();return _(E,p({defaultTag:`div`,state:t,role:`group`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},e))}var Le={status:`idle`};function Re(e){e.preventDefault()}function ze(e){let t=e.initialDelayMs??400,n=e.repeatIntervalMs??60,r=Le,i=()=>{c()};function a(e){return e?(e.addEventListener(`pointerup`,i,!0),e.addEventListener(`pointercancel`,i,!0),e.addEventListener(`mouseup`,i,!0),e.addEventListener(`blur`,i),e.addEventListener(`contextmenu`,Re,!0),()=>{e.removeEventListener(`pointerup`,i,!0),e.removeEventListener(`pointercancel`,i,!0),e.removeEventListener(`mouseup`,i,!0),e.removeEventListener(`blur`,i),e.removeEventListener(`contextmenu`,Re,!0)}):()=>{}}function s(){try{e.onStep()}catch(e){throw c(),e}}function c(){let e=r;switch(r=Le,e.status){case`idle`:return;case`starting`:e.releaseListeners();return;case`delaying`:clearTimeout(e.delayTimer),e.releaseListeners();return;case`repeating`:clearInterval(e.repeatTimer),e.releaseListeners()}}function l(i){if(i&&i.button!==0||e.isDisabled?.())return;c();let o=a(i?.view??(typeof window<`u`?window:void 0));r={status:`starting`,releaseListeners:o},s(),r.status!==`starting`||e.isDisabled?.()?c():r={status:`delaying`,delayTimer:setTimeout(()=>{if(r.status!==`delaying`||e.isDisabled?.()){c();return}let{releaseListeners:t}=r;r={status:`starting`,releaseListeners:t},s(),r.status!==`starting`||e.isDisabled?.()?c():r={status:`repeating`,repeatTimer:setInterval(()=>{r.status!==`repeating`||e.isDisabled?.()?c():s()},n),releaseListeners:t}},t),releaseListeners:o}}return o()&&v(c),{start:l,stop:c,isActive:()=>r.status!==`idle`}}var Be={"-webkit-user-select":`none`,"user-select":`none`};function Ve(e){return e===`touch`||e===`pen`}function He(e,t){let n=Q(),r=()=>{let e=n.state.value;return e==null?!1:t?e>=n.maxWithDefault():e<=n.minWithDefault()},i=()=>!!(e.disabled||n.state.disabled||r()),o=()=>n.state.readOnly,s=()=>e.nativeButton??!0,c=t?z.incrementPress:z.decrementPress,u=se({disabled:()=>i()||o(),focusableWhenDisabled:()=>!0,nativeButton:s,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),f,m=null,h=!1,y,b=!1,x=!1,S,C=()=>{S!==void 0&&(clearInterval(S),S=void 0)},w=()=>{let e=f,r=m??void 0;m=null;let i=n.getStepAmount(e);n.incrementValue(i,{direction:t?1:-1,currentValue:r,event:e,reason:c})};function D(e){let t=!n.allowInputSyncRef.current;if(n.allowInputSyncRef.current=!0,!t)return n.lastChangedValueRef.current=l(()=>n.state.value),null;let r=X(l(()=>n.state.inputValue),l(n.locale),l(n.format));if(r!==null){let t=k(c,e);if(n.setValue(r,t),!t.isCanceled)return r}return null}let A=ze({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>l(i)||l(o),onStep:w}),j=()=>{y&&=(y.removeEventListener(`pointerup`,N,!0),y.removeEventListener(`pointercancel`,N,!0),void 0)},M=()=>{b=!1,x=!1,C(),j(),A.stop()},N=e=>{M();let t=n.lastChangedValueRef.current??l(()=>n.state.value);n.onValueCommitted(t,O(c,e))};d(()=>!!(e.disabled||n.state.disabled||o()),e=>{e&&b&&M()}),v(M);let P=e=>{if(e.defaultPrevented||l(o)||e.button!==0||l(i))return;if(Ve(e.pointerType)){h=!1;return}m=D(e),n.lastChangedValueRef.current=null,n.focusInput(),f=e,h=!0,b=!0,x=!1,C();let t=e.currentTarget.ownerDocument?.defaultView??window;j(),y=t,t.addEventListener(`pointerup`,N,!0),t.addEventListener(`pointercancel`,N,!0),A.start(e)},F=()=>{b&&(x=!0,C(),A.stop())},ee=()=>{b&&x&&!l(i)&&!l(o)&&(x=!1,C(),S=setInterval(()=>{!b||x||l(i)||l(o)?C():w()},60))},I=e=>{let r=h;h=!1;let a=l(i)||l(o);if(e.defaultPrevented||a||r)return;let s=D(e),u=n.getStepAmount(e),d=l(()=>n.state.value);n.incrementValue(u,{direction:t?1:-1,currentValue:s??void 0,event:e,reason:c});let f=n.lastChangedValueRef.current??l(()=>n.state.value);f!==d&&n.onValueCommitted(f,O(c,e))},L=T(n.state,{get disabled(){return i()}}),te=g(e,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return _(E,p({defaultTag:`button`,state:L,get type(){return u.type()},get role(){return u.role()},get disabled(){return a(()=>!!s())()?i()||o():void 0},get"aria-disabled"(){return u.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(t?`Increase`:`Decrease`)},get"aria-controls"(){return n.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return L.scrubbing},get"data-disabled"(){return i()},get"data-readonly"(){return o()},get"data-required"(){return L.required},get"data-valid"(){return L.valid===!0},get"data-invalid"(){return L.valid===!1},get"data-touched"(){return L.touched},get"data-dirty"(){return L.dirty},get"data-filled"(){return L.filled},get"data-focused"(){return L.focused}},te,{baseStyle:Be,get onPointerDown(){return R(e.onPointerDown,P)},get onMouseLeave(){return R(e.onMouseLeave,F)},get onMouseEnter(){return R(e.onMouseEnter,ee)},get onClick(){return R(e.onClick,I)},get onKeyDown(){return R(e.onKeyDown,u.handleKeyDown)},get onKeyUp(){return R(e.onKeyUp,u.handleKeyUp)}}))}function Ue(e){return He(e,!0)}function We(e){return He(e,!1)}var Ge=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function Ke(e){let t=Q(),n=P(!0),r=L(),a=N(),[o,s]=i(null),c=j(()=>t.state.disabled,o),u={current:!1},f={current:null};I({field:n,enabled:()=>!t.state.disabled,id:t.id,name:t.nameProp,value:()=>t.state.value,controlRef:{get current(){return l(o)}},onCleanup(){l(t.inputElement)===l(o)&&t.setInputElement(null)}}),d(()=>[t.state.inputValue,o()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),f.current!==void 0&&f.current!==null)){let e=f.current;f.current=null;try{t.setSelectionRange(e,e)}catch{}}});let m=l(()=>t.state.value);d(()=>t.state.value,e=>{Object.is(e,m)||(m=e,r.clearErrors(l(t.name)),u.current&&!n.shouldValidateOnChange()?u.current=!1:n.validation.change(e))});let h=e=>{t.setInputElement(e),s(e),e.value=l(()=>t.state.inputValue)},v=e=>{e.defaultPrevented||l(()=>t.state.disabled)||c(!0)},y=e=>{let r=t.state;if(e.defaultPrevented||r.disabled||(n.setTouched(!0),c(!1),r.readOnly))return;let i=!t.allowInputSyncRef.current,a=t.hasPendingCommitRef.current;t.allowInputSyncRef.current=!0;let o=r.inputValue,s=r.value,d=l(t.locale);if(o.trim()===``){let r=k(z.inputClear,e);if(t.setValue(null,r),r.isCanceled)return;l(n.validationMode)===`onBlur`&&n.validation.commit(null),(i||a||s!==null)&&t.onValueCommitted(null,O(z.inputClear,e));return}let f=l(t.format),p=i?X(o,d,f):s;if(i&&p===null)return;p!==null&&Z(f)&&(p=Ae(p,f));let m=O(z.inputBlur,e),h=s!==p&&!Number.isNaN(p),g=i||h||a,_=p;if(h){let n=k(z.inputBlur,e);if(u.current=!0,t.setValue(p,n),n.isCanceled){u.current=!1;return}_=t.lastChangedValueRef.current,_===s&&(u.current=!1)}l(n.validationMode)===`onBlur`&&n.validation.commit(_),g&&t.onValueCommitted(_,m);let v=C(_,d,f);o!==v&&t.setInputValue(v)},b=e=>{if(e.defaultPrevented)return;let n=e.currentTarget.value,r=l(()=>t.state.inputValue);if(n.trim()===``){t.allowInputSyncRef.current=!1,t.setInputValue(n),t.setValue(null,k(z.inputClear,e));return}let i=t.getAllowedNonNumericKeys();if(!Array.from(n).every(e=>U(e)||J.test(e)||i.has(e)||W.test(e))){e.currentTarget.value=r;return}t.allowInputSyncRef.current=!1;let a=X(n,l(t.locale),l(t.format));t.setInputValue(n),a!==null&&t.setValue(a,k(z.inputChange,e))},x=e=>{b(e)},S=e=>{e.currentTarget.value!==l(()=>t.state.inputValue)&&b(e)},w=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r=!t.allowInputSyncRef.current,i=t.getAllowedNonNumericKeys(),a=i.has(e.key),o=l(t.locale),{decimal:s,currency:c,percentSign:u}=Ee(o,l(t.format)),d=n.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[J,K],[be,q]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(i).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);a=!J.test(d)&&!be.test(d)||m||t}for(let t of[s,c,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);a=e===-1||m||n}let _=Ge.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||a||U(e.key)||_)return;let y=l(t.min),b=l(t.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=r?X(d,o,l(t.format)):null,C=t.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=O(z.keyboard,e),T=!1;(v||x!==null)&&(t.allowInputSyncRef.current=!0),v?(r||(t.lastChangedValueRef.current=l(()=>t.state.value)),T=t.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:z.keyboard})):x!==null&&(T=t.setValue(x,k(z.keyboard,e))),T&&t.onValueCommitted(t.lastChangedValueRef.current,w)},T=e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||n.disabled)return;let r;try{r=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let i=e.currentTarget,a=i.selectionStart??n.inputValue.length,o=i.selectionEnd??n.inputValue.length,s=n.inputValue.slice(0,a)+r+n.inputValue.slice(o),c=X(s,l(t.locale),l(t.format));c!==null&&(t.allowInputSyncRef.current=!1,f.current=a+r.length,t.setValue(c,k(z.inputPaste,e)),t.setInputValue(s))},{ariaInvalid:D,ariaDescribedBy:A}=F({validation:n.validation,disabled:()=>t.state.disabled,stateInvalid:()=>!!n.invalid(),externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:a.getAriaDescribedBy}),M=g(e,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return _(E,p({defaultTag:`input`,get state(){return t.state},get id(){return e.id??t.id()},get form(){return e.form??t.form()},get required(){return e.required??t.state.required},get disabled(){return e.disabled??t.state.disabled},get readonly(){return e.readonly??t.state.readOnly},get inputmode(){return e.inputmode??t.inputMode()},get value(){return t.state.inputValue},get type(){return e.type??`text`},get autocomplete(){return e.autocomplete??`off`},get autocorrect(){return e.autocorrect??`off`},get spellcheck(){return e.spellcheck??`false`},get"aria-roledescription"(){return e[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return D()},get"aria-labelledby"(){return e[`aria-labelledby`]??a.labelId()},get"aria-describedby"(){return A()},get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},M,{ref:[e.ref,h],get onFocus(){return R(e.onFocus,v)},get onBlur(){return R(e.onBlur,y)},get onInput(){return R(e.onInput,x)},get onChange(){return R(e.onChange,S)},get onKeyDown(){return R(e.onKeyDown,w)},get onPaste(){return R(e.onPaste,T)}}))}function qe(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[Je,Ye]=D(`NumberFieldScrubArea`),Xe={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function Ze(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var Qe=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,$e=e=>{e.touches.length===1&&e.preventDefault()};function et(e){let t=Q(),n=()=>e.direction??`horizontal`,r=()=>e.pixelSensitivity??2,a=()=>e.teleportDistance,[o,s]=i(null),c={current:null},u={current:null},f={current:!1},m={current:!1},h={current:null},y={current:!1},b={current:{x:0,y:0}},x=ce(),S=ce(),[C,w]=i(!1),[T,D]=i(!1),[k,j]=i(!1);function M({movementX:e,movementY:t}){let n=u.current,r=c.current;if(!n||!r)return;let i=qe(l(a),r),o=b.current,s={x:Qe(Math.round(o.x+e),n.offsetWidth/2,i.left,i.right),y:Qe(Math.round(o.y+t),n.offsetHeight/2,i.top,i.bottom)};b.current=s,Ze(n,s.x,s.y)}function N(e,{clientX:n,clientY:r}){j(e),t.setIsScrubbing(e);let i=u.current;if(!i||!e)return;let a={x:n-i.offsetWidth/2,y:r-i.offsetHeight/2};b.current=a,Ze(i,a.x,a.y)}let P=!1;v(()=>{P=!0}),d(()=>[k(),t.state.disabled,t.state.readOnly],([e,i,a])=>{if(i||a||!e)return;let s=0,u=e=>{let n=()=>{try{(c.current?.ownerDocument??document).exitPointerLock?.()}catch{}finally{f.current=!1,N(!1,e),t.onValueCommitted(t.lastChangedValueRef.current??l(()=>t.state.value),O(z.scrub,e));let n=h.current,r=l(t.inputElement);if(!m.current&&n!=null&&r){let e=(r.ownerDocument?.defaultView??window).MouseEvent;S.start(0,()=>{y.current||n.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}m.current=!1,h.current=null}};re()?x.start(20,n):n()},d=e=>{if(!f.current)return;e.preventDefault(),M(e);let{movementX:i,movementY:a}=e,o=l(n),c=l(r);if(s+=o===`vertical`?a:i,Math.abs(s)>=c){s=0,m.current=!0;let n=(o===`vertical`?-a:i)*t.getStepAmount(e);n!==0&&(t.allowInputSyncRef.current=!0,t.incrementValue(Math.abs(n),{direction:n>=0?1:-1,event:e,reason:z.scrub}))}},p=(t.inputElement()??o())?.ownerDocument?.defaultView??window,g=A(p,`pointerup`,u,!0),_=A(p,`pointermove`,d,!0);return()=>{x.clear(),g(),_()}}),v(()=>{if(f.current){f.current=!1,t.setIsScrubbing(!1);try{(c.current?.ownerDocument??document).exitPointerLock?.()}catch{}}}),d(()=>[o(),t.state.disabled,t.state.readOnly],([e,t,n])=>{if(!(!e||t||n))return A(e,`touchstart`,$e,{passive:!1})}),d(()=>o(),e=>{if(e)return A(e,`click`,()=>{y.current=!0},!0)});let F=e=>{c.current=e,s(e)},ee=async e=>{let n=t.state;if(e.defaultPrevented||n.readOnly||e.button||n.disabled)return;let r=e.pointerType===`touch`;if(w(r),e.pointerType===`mouse`&&(e.preventDefault(),t.focusInput()),f.current=!0,m.current=!1,y.current=!1,S.clear(),h.current=ne(e),N(!0,e),!r&&!ie())try{let e=c.current?.ownerDocument??document;if(typeof e.body?.requestPointerLock==`function`){if(await e.body.requestPointerLock(),P||!f.current){e.exitPointerLock?.();return}D(!1)}else P||D(!0)}catch{P||D(!0)}finally{!P&&f.current&&N(!0,e)}},I=g(e,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`);return _(Je,{value:{isScrubbing:k,isTouchInput:C,isPointerLockDenied:T,scrubAreaCursorRef:u},get children(){return _(E,p({defaultTag:`span`,get state(){return t.state},role:`presentation`,get"data-scrubbing"(){return t.state.scrubbing},get"data-disabled"(){return t.state.disabled},get"data-readonly"(){return t.state.readOnly},get"data-required"(){return t.state.required},get"data-valid"(){return t.state.valid===!0},get"data-invalid"(){return t.state.valid===!1},get"data-touched"(){return t.state.touched},get"data-dirty"(){return t.state.dirty},get"data-filled"(){return t.state.filled},get"data-focused"(){return t.state.focused}},I,{ref:[e.ref,F],baseStyle:Xe,get onPointerDown(){return R(e.onPointerDown,e=>{ee(e)})}}))}})}var tt={position:`fixed`,top:0,left:0,"pointer-events":`none`};function nt(e){let{state:t}=Q(),{isScrubbing:n,isTouchInput:r,isPointerLockDenied:i,scrubAreaCursorRef:o}=Ye(),s=()=>n()&&!ie()&&!r()&&!i(),c=e=>{o.current=e};d(s,e=>{e||(o.current=null)}),v(()=>{o.current=null});let l=g(e,`ref`);return a(()=>a(()=>!!s())()?_(f,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return _(E,p({defaultTag:`span`,state:t,role:`presentation`,get"data-scrubbing"(){return t.scrubbing},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},l,{ref:[e.ref,c],baseStyle:tt}))}}):void 0)}var rt=b(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),it=b(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),at=b(`<svg><path d="M1.5 8h13M8 14.5v-13">`),ot=b(`<svg><path d="M1.5 8h13">`),st=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function ct(){let e=y();return _(Fe,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[_(et,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=m(rt);return c(t,`for`,e),t})(),_(nt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return _(lt,{})}})]}}),_(Ie,{class:`flex h-8`,get children(){return[_(We,{class:`${st} border-r-0`,get children(){return _(dt,{})}}),_(Ke,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),_(Ue,{class:`${st} border-l-0`,get children(){return _(ut,{})}})]}})]}})}function lt(e){var t=m(it);return s(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),h(),t}function ut(e){var t=m(at);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}function dt(e){var t=m(ot);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),h(),t}var $=x(`# Number Field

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
`,[`Root`,`Group`,`Increment`,`Decrement`,`Input`,`ScrubArea`,`ScrubAreaCursor`]);function ft(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||mt(`Demo`,!0),o||mt(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(ct,{}),title:`NumberField.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,t(a.code,{children:`<label>`}),` element or the `,t(a.code,{children:`Field`}),` component. See the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`scrub-area`,children:`ScrubArea`}),`
`,t($.ScrubArea,{}),`
`,t(a.h3,{id:`scrub-area-cursor`,children:`ScrubAreaCursor`}),`
`,t($.ScrubAreaCursor,{}),`
`,t(a.h3,{id:`group`,children:`Group`}),`
`,t($.Group,{}),`
`,t(a.h3,{id:`decrement`,children:`Decrement`}),`
`,t($.Decrement,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t($.Input,{}),`
`,t(a.h3,{id:`increment`,children:`Increment`}),`
`,t($.Increment,{})]})}function pt(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(ft,e)})):ft(e)}function mt(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ht=e=>t(pt,Object.assign({frontmatter:_t,headings:vt,routePath:`/components/number-field`,path:`components/number-field/index`},e)),gt={info:{title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`},metadata:{title:`Number Field — @subf/ui`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,links:[{rel:`alternate`,href:`/preview/docs-llms-txt/components/number-field.md`}]}},_t={title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,package:`@subf/ui/number-field`,baseUi:`https://base-ui.com/react/components/number-field`},vt=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`ScrubArea`,slug:`scrub-area`},{depth:3,text:`ScrubAreaCursor`,slug:`scrub-area-cursor`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Decrement`,slug:`decrement`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Increment`,slug:`increment`}];export{ht as default,_t as frontmatter,vt as headings,gt as route};