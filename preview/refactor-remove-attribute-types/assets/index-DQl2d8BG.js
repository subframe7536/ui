import{$ as e,D as t,En as n,I as r,N as i,Ot as a,X as o,Y as s,a as c,at as l,h as u,j as d,ot as f,q as p,st as m,tt as h,z as g}from"./base-B47FTTmd.js";import{i as _,n as v,r as y,t as b}from"./mdx-B4mN24d5.js";import{t as x}from"./createTypes-BCRAg8cw.js";import{r as S,t as C}from"./number-format-Bc6_GdSM.js";import{a as w,s as T,t as E}from"./render-B2Oj0fJs.js";import{t as D}from"./create-context-provider-nNkGrks_.js";import{n as O,t as k}from"./event-details-bAch4_7V.js";import{t as A}from"./event-listener-DF01zb1S.js";import{d as j,g as M,h as N,l as ee,s as P,t as te,u as F,v as I}from"./form-reset-BNh7-Qt3.js";import{t as ne}from"./hidden-input-BKu3eZ9i.js";import{f as re,m as ie,r as ae,s as oe,u as se}from"./dom-wUIm21jS.js";import{n as ce,t as le}from"./button-behavior-B7VzTS-w.js";import{t as L}from"./events-BSuDMjNG.js";import{t as ue}from"./timeout-manager-B5vCJ0Ga.js";var R={inputChange:`input-change`,inputClear:`input-clear`,inputBlur:`input-blur`,inputPaste:`input-paste`,keyboard:`keyboard`,incrementPress:`increment-press`,decrementPress:`decrement-press`,wheel:`wheel`,scrub:`scrub`,none:`none`},z=`零〇一二三四五六七八九`,B=/[٠-٩۰-۹０-９]/,de=[`%`,`٪`,`％`,`﹪`],fe=[`‰`,`؉`],V=/[%٪％﹪]/,pe=/[‰؉]/,me=/[٠-٩۰-۹]/,he=/[零〇一二三四五六七八九]/,H=/[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;function U(e){return H.test(e)}var ge=[`.`,`,`,`．`,`，`,`٫`,`٬`],_e=/\p{Zs}/u,ve=/\p{Cf}/u,W=/\p{Cf}/gu,ye=[`+`,`＋`,`﹢`],be=[`-`,`−`,`－`,`‒`,`–`,`—`,`﹣`];function G(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var K=/[-−－‒–—﹣]/gu,q=/[+＋﹢]/gu,xe=/[-−－‒–—﹣]/,Se=/[+＋﹢]/,Ce=[1111111.1,11111.1],we=[0,1,2,3,5,6,7,11,21,100,.02,1.01,1.5,1.49,1e6];function J(e,t,n){let r=S(t,n);return e.flatMap(e=>r.formatToParts(e))}function Y(e,t){return J(Ce,e,t)}function Te(e,t){return J([...Ce,...we],e,t)}function Ee(e,t){let n=Y(e,t),r={};return n.forEach(e=>{r[e.type]=e.value}),{...r,decimal:De(e,t?.numberingSystem)}}function De(e,t){return S(e,{numberingSystem:t,useGrouping:!1}).formatToParts(.1).find(e=>e.type===`decimal`)?.value??`.`}function Oe(e,t){return Array.from(S(e,{numberingSystem:t?.numberingSystem,useGrouping:!1}).format(9876543210)).reverse()}function X(e,t,n){let r=e.replaceAll(W,``).trim(),i=t;i===void 0&&(me.test(r)?i=`ar`:he.test(r)&&(i=`zh`));let{group:a,decimal:o,exponentSeparator:s}=Ee(i,n),c=Oe(i,n);r=r.replaceAll(K,`-`).replaceAll(q,`+`);let l=!1,u=(e,t)=>(t!==`+`&&(l=!0),``);r=r.replace(/^\s*([+-])/,u),Te(i,n).filter(e=>e.type===`currency`||e.type===`unit`).map(e=>e.value.replaceAll(W,``)).sort((e,t)=>t.length-e.length).forEach(e=>{r=r.replaceAll(e,``)});let d=e=>e.replaceAll(/[\p{Nd}零〇一二三四五六七八九]/gu,e=>{let t=c.indexOf(e),n=z.indexOf(e);return t===-1?n===-1?B.test(e)?String((e.codePointAt(0)??0)%16):e:String(Math.max(n-1,0)):String(t)});if(r=d(r),s&&(r=r.replaceAll(d(s),`e`)),r=r.replace(/(?<![\p{L}\p{M}])([+-])\s*$/u,u),n?.currencySign===`accounting`&&(r=r.replace(/^\s*(\()/,u)),a){let e=a;/\p{Zs}/u.test(a)?e=/\p{Zs}/gu:/['’]/.test(a)&&(e=/['’]/g),r=r.replaceAll(e,``)}r=r.replaceAll(/\.(?![，٬%٪％﹪‰؉]*\d)/g,``);let f=r.replaceAll(o,`.`).replaceAll(De(i),`.`).replaceAll(/[．٫]/g,`.`).replaceAll(/[，٬%٪％﹪‰؉]/g,``).trim();if(f=f.replaceAll(/\.(?=[^.]*\.)/g,``),/^[-+]?Infinity$/i.test(r)||r.includes(`∞`))return null;let p=Number.parseFloat((l?`-`:``)+f);return pe.test(r)?p=G(p,-3):n?.style===`unit`&&n.unit===`percent`||!V.test(r)&&n?.style!==`percent`||(p=G(p,-2)),Number.isFinite(p)?p:null}var ke=1e-10,Z=1e-10;function Ae(e){return e?.maximumFractionDigits!==void 0&&e?.maximumFractionDigits!==null||e?.minimumFractionDigits!==void 0&&e?.minimumFractionDigits!==null||e?.maximumSignificantDigits!==void 0&&e?.maximumSignificantDigits!==null||e?.minimumSignificantDigits!==void 0&&e?.minimumSignificantDigits!==null||e?.roundingIncrement!==void 0&&e?.roundingIncrement!==null||e?.roundingMode!==void 0&&e?.roundingMode!==null||e?.roundingPriority!==void 0&&e?.roundingPriority!==null}function je(e,t){if(!Number.isFinite(e))return e;if(!Ae(t)){let t=Number.parseFloat(e.toPrecision(15));return Math.abs(t-e)<=Math.min(2**-52*Math.max(1,Math.abs(e)),Z)?t:e}let n=S(`en-US`,{...t,signDisplay:`auto`,currencySign:`standard`,notation:t.notation===`compact`?`standard`:t.notation,useGrouping:!1}),r=n.format(e),i=X(r,`en-US`,t);return i===null?e:n.format(i)===r?i:e}function Me(e,t,n,r){let i=Math.abs(n),a=Math.sign(n),o=i*ke*a,s=e-t+o;return r?t+Math.round(s/n)*n:t+(a>0?Math.floor(s/i):Math.ceil(s/i))*i}function Ne(e,t,n,r,i,a,o,s,c){if(e===null)return e;let l=e;if(t!=null&&o&&t!==0&&(l=Me(l,s||n===-(2**53-1)?i:n,t,s)),c&&(l=w(l,n,r)),t==null&&!Ae(a))return l;let u=je(l,a);return c?w(u,n,r):u}var[Pe,Q]=D(`NumberFieldRoot`),Fe={position:`fixed`,top:`-1px`,left:0,"pointer-events":`none`};function Ie(t){let n=ee(!0),r=I(),i=()=>!!(n.disabled()||t.disabled),c=()=>!!t.readOnly,u=()=>!!t.required,d=()=>t.name,h=()=>n.name()??t.name,g=()=>t.form,_=()=>t.min,v=()=>t.max,y=()=>t.smallStep??.1,b=()=>t.step??1,x=()=>b()===`any`?1:b(),S=()=>t.largeStep??10,w=()=>!!t.allowWheelScrub,D=()=>!!t.snapOnStep,j=()=>!!t.allowOutOfRange,N=()=>t.locale,P=()=>t.format,F=()=>_()??-(2**53-1),ie=()=>v()??2**53-1,oe=()=>_()??0,se=M({id:()=>t.id}),[ce,le]=e(!1),[L,ue]=e(a(()=>t.defaultValue??null)),z=()=>t.value!==void 0,B=()=>z()?t.value??null:L(),[V,pe]=e(null),[me,he]=e(null),H={current:null},U={current:a(B)},ve={current:!1},W={current:!0},G={current:null};s(()=>B(),e=>{U.current=e,n.setFilled(e!==null)});let[K,q]=e(a(()=>C(B(),N(),P()))),xe=()=>re()?F()>=0?`decimal`:`text`:`numeric`,Se=(e,n)=>{ve.current=!1,t.onValueCommitted?.(e,n)},Ce=o(()=>{let e=N(),t=P(),n=t?.style,r=Te(e,t),i=new Set(ge),a=e=>{for(let t of e)i.add(t)},o=r.find(e=>e.type===`decimal`)?.value??Ee(e,t).decimal;i.add(o);for(let e of r)e.type!==`integer`&&e.type!==`fraction`&&e.type!==`exponentInteger`&&e.type!==`compact`&&(a(Array.from(e.value)),_e.test(e.value)&&i.add(` `));a(Oe(e,t));let s=n===`percent`||n===`unit`&&t?.unit===`percent`,c=n===`percent`||n===`unit`&&t?.unit===`permille`;return s&&a(de),c&&a(fe),a(ye),(F()<0||j())&&(a(be),t?.currencySign===`accounting`&&a([`(`,`)`])),i}),we=()=>a(Ce),J=e=>e?.altKey?a(y):e?.shiftKey?a(S):a(x),Y=(e,r)=>{let i=r.event,o=r.direction,s=r.reason.startsWith(`input-`)||r.reason===R.none,c=!a(j)||!s,l=Ne(e,o?J(i)*o:void 0,a(F),a(ie),a(oe),a(P),a(D),i?.altKey??!1,c),u=a(B),d=l!==u||s&&(e!==u||W.current===!1);if(d){if(t.onValueChange?.(l,r),r.isCanceled)return!1;a(z)||(ue(l),U.current=l),n.setDirty(l!==a(n.validityData).initialValue),ve.current=!0}if(G.current=l,W.current){let e=a(z)?a(B):l;q(C(e,a(N),a(P)))}return d},De=(e,{direction:t,currentValue:n,event:r,reason:i})=>{let a=n??U.current;return typeof a==`number`?Y(a+e*t,k(i,r,void 0,{direction:t})):Y(0,k(i,r))};s(()=>[B(),N(),P()],([e,t,n])=>{if(!W.current)return;let r=C(e,t,n);r!==a(K)&&q(r)}),te(me,e=>{if(a(z)){let e=a(K),t=a(B)===null?``:String(a(B)),n=a(V);n&&(n.value=e),H.current&&(H.current.value=t),queueMicrotask(()=>{let e=a(V);if(e&&(e.value=a(K)),H.current){let e=a(B);H.current.value=e===null?``:String(e)}});return}let i=a(()=>t.defaultValue??null),o=k(R.none,e);t.onValueChange?.(i,o),o.isCanceled?e.preventDefault():(W.current=!0,ue(i),U.current=i,G.current=i,q(C(i,a(N),a(P))),n.setDirty(i!==a(n.validityData).initialValue),n.setFilled(i!==null),r.clearErrors(a(h)))});let X=()=>{let e=a(V);if(!e)return;let t=e.value.length;try{e.setSelectionRange(t,t)}catch{}e.focus()};s(()=>[V(),i(),c(),w()],([e,t,n,r])=>!e||t||n||!r?void 0:A(e,`wheel`,t=>{let n=e.ownerDocument??document;if(t.ctrlKey||ae(n)!==e)return;let r=Math.abs(t.deltaX)>Math.abs(t.deltaY),i=t.shiftKey&&r?t.deltaX:t.deltaY;if(i===0||!t.shiftKey&&r)return;t.preventDefault(),W.current=!0;let a=J(t);De(a,{direction:i>0?-1:1,event:t,reason:R.wheel})&&Se(G.current,O(R.wheel,t))},{passive:!1}));let ke=e=>{H.current=e,n.validation.inputRef.current=e,he(e)};m(()=>{H.current&&n.validation.inputRef.current===H.current&&(n.validation.inputRef.current=null),H.current=null});let Z=T(n.state,{get disabled(){return i()},get readOnly(){return c()},get required(){return u()},get value(){return B()},get inputValue(){return K()},get scrubbing(){return ce()}}),Ae={inputElement:V,setInputElement:pe,focusInput:X,minWithDefault:F,maxWithDefault:ie,id:se,form:g,setValue:Y,incrementValue:De,getStepAmount:J,allowInputSyncRef:W,lastChangedValueRef:G,hasPendingCommitRef:ve,name:h,nameProp:d,inputMode:xe,getAllowedNonNumericKeys:we,min:_,max:v,setInputValue:q,locale:N,format:P,setIsScrubbing:le,state:Z,onValueCommitted:Se},je=e=>{if(e.defaultPrevented||a(i)||a(c))return;let t=e.currentTarget.valueAsNumber,o=Number.isNaN(t)?null:t,s=k(R.none,e);Y(o,s),r.clearErrors(a(h)),n.validation.change(G.current??o)},Me=f(t,`id`,`min`,`max`,`smallStep`,`step`,`largeStep`,`required`,`disabled`,`readOnly`,`form`,`name`,`defaultValue`,`value`,`onValueChange`,`onValueCommitted`,`allowWheelScrub`,`snapOnStep`,`allowOutOfRange`,`format`,`locale`,`inputRef`,`children`);return p(Pe,{value:Ae,get children(){return[p(E,l({defaultTag:`div`,state:Z,get"data-scrubbing"(){return ce()?``:void 0},get"data-disabled"(){return i()?``:void 0},get"data-readonly"(){return c()?``:void 0},get"data-required"(){return u()?``:void 0},get"data-valid"(){return Z.valid===!0?``:void 0},get"data-invalid"(){return Z.valid===!1?``:void 0},get"data-touched"(){return Z.touched?``:void 0},get"data-dirty"(){return Z.dirty?``:void 0},get"data-filled"(){return Z.filled?``:void 0},get"data-focused"(){return Z.focused?``:void 0}},Me,{get children(){return t.children}})),p(ne,{ref:[t.inputRef,ke],type:`number`,get form(){return g()},get name(){return h()},get value(){return B()??``},get min(){return _()},get max(){return v()},get step(){return b()},get disabled(){return i()},get readonly(){return c()},get required(){return u()},"aria-hidden":`true`,tabindex:-1,style:Fe,onFocus:()=>X(),onChange:je})]}})}function Le(e){let{state:t}=Q();return p(E,l({defaultTag:`div`,state:t,role:`group`,get"data-scrubbing"(){return t.scrubbing?``:void 0},get"data-disabled"(){return t.disabled?``:void 0},get"data-readonly"(){return t.readOnly?``:void 0},get"data-required"(){return t.required?``:void 0},get"data-valid"(){return t.valid===!0?``:void 0},get"data-invalid"(){return t.valid===!1?``:void 0},get"data-touched"(){return t.touched?``:void 0},get"data-dirty"(){return t.dirty?``:void 0},get"data-filled"(){return t.filled?``:void 0},get"data-focused"(){return t.focused?``:void 0}},e))}function Re(e){let t=e.initialDelayMs??400,r=e.repeatIntervalMs??60,i,a,o=!1,s,c=()=>{u()};function l(){s&&=(s.removeEventListener(`pointerup`,c,!0),s.removeEventListener(`pointercancel`,c,!0),s.removeEventListener(`mouseup`,c,!0),s.removeEventListener(`blur`,c),void 0)}function u(){o=!1,i!==void 0&&(clearTimeout(i),i=void 0),a!==void 0&&(clearInterval(a),a=void 0),l()}function d(n){if(n&&n.button!==0||e.isDisabled?.())return;u(),o=!0;let l=n?.view??(typeof window<`u`?window:void 0);l&&(s=l,l.addEventListener(`pointerup`,c,!0),l.addEventListener(`pointercancel`,c,!0),l.addEventListener(`mouseup`,c,!0),l.addEventListener(`blur`,c)),e.onStep(),!o||e.isDisabled?.()?u():i=setTimeout(()=>{i=void 0,!o||e.isDisabled?.()?u():(e.onStep(),!o||e.isDisabled?.()?u():a=setInterval(()=>{!o||e.isDisabled?.()?u():e.onStep()},r))},t)}return n()&&m(u),{start:d,stop:u,isActive:()=>o}}var ze={"-webkit-user-select":`none`,"user-select":`none`};function Be(e){return e===`touch`||e===`pen`}function Ve(e,n){let r=Q(),i=()=>{let e=r.state.value;return e==null?!1:n?e>=r.maxWithDefault():e<=r.minWithDefault()},o=()=>!!(e.disabled||r.state.disabled||i()),c=()=>r.state.readOnly,u=()=>ce(e.nativeButton,e.render),d=n?R.incrementPress:R.decrementPress,h=le({disabled:()=>o()||c(),focusableWhenDisabled:()=>!0,nativeButton:u,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type??`button`}),g,_=null,v=!1,y,b=!1,x=!1,S,C=()=>{S!==void 0&&(clearInterval(S),S=void 0)},w=()=>{let e=g,t=_??void 0;_=null;let i=r.getStepAmount(e);r.incrementValue(i,{direction:n?1:-1,currentValue:t,event:e,reason:d})};function D(e){let t=!r.allowInputSyncRef.current;if(r.allowInputSyncRef.current=!0,!t)return r.lastChangedValueRef.current=a(()=>r.state.value),null;let n=X(a(()=>r.state.inputValue),a(r.locale),a(r.format));if(n!==null){let t=k(d,e);if(r.setValue(n,t),!t.isCanceled)return n}return null}let A=Re({initialDelayMs:400,repeatIntervalMs:60,isDisabled:()=>a(o)||a(c),onStep:w}),j=()=>{y&&=(y.removeEventListener(`pointerup`,N,!0),y.removeEventListener(`pointercancel`,N,!0),void 0)},M=()=>{b=!1,x=!1,C(),j(),A.stop()},N=e=>{M();let t=r.lastChangedValueRef.current??a(()=>r.state.value);r.onValueCommitted(t,O(d,e))};s(()=>!!(e.disabled||r.state.disabled||c()),e=>{e&&b&&M()}),m(M);let ee=e=>{if(e.defaultPrevented||a(c)||e.button!==0||a(o))return;if(Be(e.pointerType)){v=!1;return}_=D(e),r.lastChangedValueRef.current=null,r.focusInput(),g=e,v=!0,b=!0,x=!1,C();let t=e.currentTarget.ownerDocument?.defaultView??window;j(),y=t,t.addEventListener(`pointerup`,N,!0),t.addEventListener(`pointercancel`,N,!0),A.start(e)},P=()=>{b&&(x=!0,C(),A.stop())},te=()=>{b&&x&&!a(o)&&!a(c)&&(x=!1,C(),S=setInterval(()=>{!b||x||a(o)||a(c)?C():w()},60))},F=e=>{let t=v;v=!1;let i=a(o)||a(c);if(e.defaultPrevented||i||t)return;let s=D(e),l=r.getStepAmount(e),u=a(()=>r.state.value);r.incrementValue(l,{direction:n?1:-1,currentValue:s??void 0,event:e,reason:d});let f=r.lastChangedValueRef.current??a(()=>r.state.value);f!==u&&r.onValueCommitted(f,O(d,e))},I=T(r.state,{get disabled(){return o()}}),ne=f(e,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onPointerDown`,`onMouseLeave`,`onMouseEnter`,`onKeyDown`,`onKeyUp`);return p(E,l({defaultTag:`button`,state:I,get type(){return h.type()},get role(){return h.role()},get disabled(){return t(()=>!!u())()?o()||c():void 0},get"aria-disabled"(){return h.ariaDisabled()},get"aria-label"(){return e[`aria-label`]??(n?`Increase`:`Decrease`)},get"aria-controls"(){return r.id()},get tabindex(){return e.tabindex??-1},get"data-scrubbing"(){return I.scrubbing?``:void 0},get"data-disabled"(){return o()?``:void 0},get"data-readonly"(){return c()?``:void 0},get"data-required"(){return I.required?``:void 0},get"data-valid"(){return I.valid===!0?``:void 0},get"data-invalid"(){return I.valid===!1?``:void 0},get"data-touched"(){return I.touched?``:void 0},get"data-dirty"(){return I.dirty?``:void 0},get"data-filled"(){return I.filled?``:void 0},get"data-focused"(){return I.focused?``:void 0}},ne,{baseStyle:ze,get onPointerDown(){return L(e.onPointerDown,ee)},get onMouseLeave(){return L(e.onMouseLeave,P)},get onMouseEnter(){return L(e.onMouseEnter,te)},get onClick(){return L(e.onClick,F)},get onKeyDown(){return L(e.onKeyDown,h.handleKeyDown)},get onKeyUp(){return L(e.onKeyUp,h.handleKeyUp)}}))}function He(e){return Ve(e,!0)}function Ue(e){return Ve(e,!1)}var We=new Set([`Backspace`,`Delete`,`ArrowLeft`,`ArrowRight`,`Tab`,`Enter`,`Escape`]);function Ge(t){let n=Q(),r=ee(!0),i=I(),o=N(),[c,u]=e(null),d=j(()=>n.state.disabled,c),m={current:!1},h={current:null};F({field:r,enabled:()=>!n.state.disabled,id:n.id,name:n.nameProp,value:()=>n.state.value,controlRef:{get current(){return a(c)}},onCleanup(){a(n.inputElement)===a(c)&&n.setInputElement(null)}}),s(()=>[n.state.inputValue,c()],([e,t])=>{if(t&&(t.value!==e&&(t.value=e),h.current!==void 0&&h.current!==null)){let e=h.current;h.current=null;try{t.setSelectionRange(e,e)}catch{}}});let g=a(()=>n.state.value);s(()=>n.state.value,e=>{Object.is(e,g)||(g=e,i.clearErrors(a(n.name)),m.current&&!r.shouldValidateOnChange()?m.current=!1:r.validation.change(e))});let _=e=>{n.setInputElement(e),u(e),e.value=a(()=>n.state.inputValue)},v=e=>{e.defaultPrevented||a(()=>n.state.disabled)||d(!0)},y=e=>{let t=n.state;if(e.defaultPrevented||t.disabled||(r.setTouched(!0),d(!1),t.readOnly))return;let i=!n.allowInputSyncRef.current,o=n.hasPendingCommitRef.current;n.allowInputSyncRef.current=!0;let s=t.inputValue,c=t.value,l=a(n.locale);if(s.trim()===``){let t=k(R.inputClear,e);if(n.setValue(null,t),t.isCanceled)return;a(r.validationMode)===`onBlur`&&r.validation.commit(null),(i||o||c!==null)&&n.onValueCommitted(null,O(R.inputClear,e));return}let u=a(n.format),f=i?X(s,l,u):c;if(i&&f===null)return;f!==null&&Ae(u)&&(f=je(f,u));let p=O(R.inputBlur,e),h=c!==f&&!Number.isNaN(f),g=i||h||o,_=f;if(h){let t=k(R.inputBlur,e);if(m.current=!0,n.setValue(f,t),t.isCanceled){m.current=!1;return}_=n.lastChangedValueRef.current,_===c&&(m.current=!1)}a(r.validationMode)===`onBlur`&&r.validation.commit(_),g&&n.onValueCommitted(_,p);let v=C(_,l,u);s!==v&&n.setInputValue(v)},b=e=>{if(e.defaultPrevented)return;let t=e.currentTarget.value,r=a(()=>n.state.inputValue);if(t.trim()===``){n.allowInputSyncRef.current=!1,n.setInputValue(t),n.setValue(null,k(R.inputClear,e));return}let i=n.getAllowedNonNumericKeys();if(!Array.from(t).every(e=>U(e)||xe.test(e)||i.has(e)||ve.test(e))){e.currentTarget.value=r;return}n.allowInputSyncRef.current=!1;let o=X(t,a(n.locale),a(n.format));n.setInputValue(t),o!==null&&n.setValue(o,k(R.inputChange,e))},x=e=>{b(e)},S=e=>{e.currentTarget.value!==a(()=>n.state.inputValue)&&b(e)},w=e=>{let t=n.state;if(e.defaultPrevented||t.readOnly||t.disabled)return;let r=!n.allowInputSyncRef.current,i=n.getAllowedNonNumericKeys(),o=i.has(e.key),s=a(n.locale),{decimal:c,currency:l,percentSign:u}=Ee(s,a(n.format)),d=t.inputValue,f=e.currentTarget.selectionStart,p=e.currentTarget.selectionEnd,m=f===0&&p===d.length,h=e=>f!=null&&p!=null&&e>=f&&e<p,g=[[xe,K],[Se,q]];for(let[t,n]of g)if(t.test(e.key)&&Array.from(i).some(e=>t.test(e))){let e=d.search(n),t=e!==-1&&h(e);o=!xe.test(d)&&!Se.test(d)||m||t}for(let t of[c,l,u])if(t&&e.key===t){let e=d.indexOf(t),n=h(e);o=e===-1||m||n}let _=We.has(e.key),v=e.key===`ArrowUp`||e.key===`ArrowDown`;if(e.which===229||e.altKey&&!v||e.ctrlKey||e.metaKey||o||U(e.key)||_)return;let y=a(n.min),b=a(n.max),x=null;if(e.key===`Home`&&y!=null?x=y:e.key===`End`&&b!=null&&(x=b),e.key.length>1&&!v&&x===null)return;let S=r?X(d,s,a(n.format)):null,C=n.getStepAmount(e);e.preventDefault(),e.stopPropagation();let w=O(R.keyboard,e),T=!1;(v||x!==null)&&(n.allowInputSyncRef.current=!0),v?(r||(n.lastChangedValueRef.current=a(()=>n.state.value)),T=n.incrementValue(C,{direction:e.key===`ArrowUp`?1:-1,currentValue:S,event:e,reason:R.keyboard})):x!==null&&(T=n.setValue(x,k(R.keyboard,e))),T&&n.onValueCommitted(n.lastChangedValueRef.current,w)},T=e=>{let t=n.state;if(e.defaultPrevented||t.readOnly||t.disabled)return;let r;try{r=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault();let i=e.currentTarget,o=i.selectionStart??t.inputValue.length,s=i.selectionEnd??t.inputValue.length,c=t.inputValue.slice(0,o)+r+t.inputValue.slice(s),l=X(c,a(n.locale),a(n.format));l!==null&&(n.allowInputSyncRef.current=!1,h.current=o+r.length,n.setValue(l,k(R.inputPaste,e)),n.setInputValue(c))},{ariaInvalid:D,ariaDescribedBy:A}=P({validation:r.validation,disabled:()=>n.state.disabled,stateInvalid:()=>!!r.invalid(),externalAriaInvalid:()=>t[`aria-invalid`],externalAriaDescribedBy:()=>t[`aria-describedby`],getAriaDescribedBy:o.getAriaDescribedBy}),M=f(t,`ref`,`id`,`form`,`required`,`disabled`,`readonly`,`inputmode`,`value`,`type`,`autocomplete`,`autocorrect`,`spellcheck`,`aria-roledescription`,`aria-invalid`,`aria-labelledby`,`aria-describedby`,`onFocus`,`onBlur`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return p(E,l({defaultTag:`input`,get state(){return n.state},get id(){return t.id??n.id()},get form(){return t.form??n.form()},get required(){return t.required??n.state.required},get disabled(){return t.disabled??n.state.disabled},get readonly(){return t.readonly??n.state.readOnly},get inputmode(){return t.inputmode??n.inputMode()},get value(){return n.state.inputValue},get type(){return t.type??`text`},get autocomplete(){return t.autocomplete??`off`},get autocorrect(){return t.autocorrect??`off`},get spellcheck(){return t.spellcheck??`false`},get"aria-roledescription"(){return t[`aria-roledescription`]??`Number field`},get"aria-invalid"(){return D()},get"aria-labelledby"(){return t[`aria-labelledby`]??o.labelId()},get"aria-describedby"(){return A()},get"data-scrubbing"(){return n.state.scrubbing?``:void 0},get"data-disabled"(){return n.state.disabled?``:void 0},get"data-readonly"(){return n.state.readOnly?``:void 0},get"data-required"(){return n.state.required?``:void 0},get"data-valid"(){return n.state.valid===!0?``:void 0},get"data-invalid"(){return n.state.valid===!1?``:void 0},get"data-touched"(){return n.state.touched?``:void 0},get"data-dirty"(){return n.state.dirty?``:void 0},get"data-filled"(){return n.state.filled?``:void 0},get"data-focused"(){return n.state.focused?``:void 0}},M,{ref:[t.ref,_],get onFocus(){return L(t.onFocus,v)},get onBlur(){return L(t.onBlur,y)},get onInput(){return L(t.onInput,x)},get onChange(){return L(t.onChange,S)},get onKeyDown(){return L(t.onKeyDown,w)},get onPaste(){return L(t.onPaste,T)}}))}function Ke(e,t){let n=t.ownerDocument?.defaultView??window;if(e!=null){let n=t.getBoundingClientRect();return{left:n.left-e/2,top:n.top-e/2,right:n.right+e/2,bottom:n.bottom+e/2}}let r=n.visualViewport;return r?{left:r.offsetLeft,top:r.offsetTop,right:r.offsetLeft+r.width,bottom:r.offsetTop+r.height}:{left:0,top:0,right:n.document.documentElement.clientWidth,bottom:n.document.documentElement.clientHeight}}var[qe,Je]=D(`NumberFieldScrubArea`),Ye={"touch-action":`none`,"-webkit-user-select":`none`,"user-select":`none`};function Xe(e,t,n){let r=(e.ownerDocument?.defaultView??window).visualViewport?.scale??1;e.style.transform=`translate3d(${t}px,${n}px,0) scale(${1/r})`}var Ze=(e,t,n,r)=>e+t<n?r-t:e+t>r?n-t:e,Qe=e=>{e.touches.length===1&&e.preventDefault()};function $e(t){let n=Q(),r=()=>t.direction??`horizontal`,i=()=>t.pixelSensitivity??2,o=()=>t.teleportDistance,[c,u]=e(null),d={current:null},h={current:null},g={current:!1},_={current:!1},v={current:null},y={current:!1},b={current:{x:0,y:0}},x=ue(),S=ue(),[C,w]=e(!1),[T,D]=e(!1),[k,j]=e(!1);function M({movementX:e,movementY:t}){let n=h.current,r=d.current;if(!n||!r)return;let i=Ke(a(o),r),s=b.current,c={x:Ze(Math.round(s.x+e),n.offsetWidth/2,i.left,i.right),y:Ze(Math.round(s.y+t),n.offsetHeight/2,i.top,i.bottom)};b.current=c,Xe(n,c.x,c.y)}function N(e,{clientX:t,clientY:r}){j(e),n.setIsScrubbing(e);let i=h.current;if(!i||!e)return;let a={x:t-i.offsetWidth/2,y:r-i.offsetHeight/2};b.current=a,Xe(i,a.x,a.y)}s(()=>[k(),n.state.disabled,n.state.readOnly],([e,t,o])=>{let s=a(n.inputElement);if(!s||t||o||!e)return;let c=0,l=e=>{let t=()=>{try{(d.current?.ownerDocument??document).exitPointerLock?.()}catch{}finally{g.current=!1,N(!1,e),n.onValueCommitted(n.lastChangedValueRef.current??a(()=>n.state.value),O(R.scrub,e));let t=v.current,r=a(n.inputElement);if(!_.current&&t!=null&&r){let e=(r.ownerDocument?.defaultView??window).MouseEvent;S.start(0,()=>{y.current||t.dispatchEvent(new e(`click`,{bubbles:!0,cancelable:!0}))})}_.current=!1,v.current=null}};se()?x.start(20,t):t()},u=e=>{if(!g.current)return;e.preventDefault(),M(e);let{movementX:t,movementY:o}=e,s=a(r),l=a(i);if(c+=s===`vertical`?o:t,Math.abs(c)>=l){c=0,_.current=!0;let r=(s===`vertical`?-o:t)*n.getStepAmount(e);r!==0&&(n.allowInputSyncRef.current=!0,n.incrementValue(Math.abs(r),{direction:r>=0?1:-1,event:e,reason:R.scrub}))}},f=s.ownerDocument?.defaultView??window,p=A(f,`pointerup`,l,!0),m=A(f,`pointermove`,u,!0);return()=>{x.clear(),p(),m()}}),m(()=>{if(g.current){g.current=!1,n.setIsScrubbing(!1);try{(d.current?.ownerDocument??document).exitPointerLock?.()}catch{}}}),s(()=>[c(),n.state.disabled,n.state.readOnly],([e,t,n])=>{if(!(!e||t||n))return A(e,`touchstart`,Qe,{passive:!1})}),s(()=>c(),e=>{if(e)return A(e,`click`,()=>{y.current=!0},!0)});let ee=e=>{d.current=e,u(e)},P=async e=>{let t=n.state;if(e.defaultPrevented||t.readOnly||e.button||t.disabled)return;let r=e.pointerType===`touch`;if(w(r),e.pointerType===`mouse`&&(e.preventDefault(),n.focusInput()),g.current=!0,_.current=!1,y.current=!1,S.clear(),v.current=oe(e),N(!0,e),!r&&!ie())try{let e=d.current?.ownerDocument??document;typeof e.body?.requestPointerLock==`function`?(await e.body.requestPointerLock(),D(!1)):D(!0)}catch{D(!0)}finally{g.current&&N(!0,e)}},te=f(t,`ref`,`direction`,`pixelSensitivity`,`teleportDistance`,`onPointerDown`);return p(qe,{value:{isScrubbing:k,isTouchInput:C,isPointerLockDenied:T,scrubAreaCursorRef:h},get children(){return p(E,l({defaultTag:`span`,get state(){return n.state},role:`presentation`,get"data-scrubbing"(){return n.state.scrubbing?``:void 0},get"data-disabled"(){return n.state.disabled?``:void 0},get"data-readonly"(){return n.state.readOnly?``:void 0},get"data-required"(){return n.state.required?``:void 0},get"data-valid"(){return n.state.valid===!0?``:void 0},get"data-invalid"(){return n.state.valid===!1?``:void 0},get"data-touched"(){return n.state.touched?``:void 0},get"data-dirty"(){return n.state.dirty?``:void 0},get"data-filled"(){return n.state.filled?``:void 0},get"data-focused"(){return n.state.focused?``:void 0}},te,{ref:[t.ref,ee],baseStyle:Ye,get onPointerDown(){return L(t.onPointerDown,e=>{P(e)})}}))}})}var et={position:`fixed`,top:0,left:0,"pointer-events":`none`};function tt(e){let{state:n}=Q(),{isScrubbing:r,isTouchInput:i,isPointerLockDenied:a,scrubAreaCursorRef:o}=Je(),s=()=>r()&&!ie()&&!i()&&!a(),u=e=>{o.current=e};m(()=>{o.current=null});let d=f(e,`ref`);return t(()=>t(()=>!!s())()?p(c,{get mount(){return typeof document<`u`?document.body:void 0},get children(){return p(E,l({defaultTag:`span`,state:n,role:`presentation`,get"data-scrubbing"(){return n.scrubbing?``:void 0},get"data-disabled"(){return n.disabled?``:void 0},get"data-readonly"(){return n.readOnly?``:void 0},get"data-required"(){return n.required?``:void 0},get"data-valid"(){return n.valid===!0?``:void 0},get"data-invalid"(){return n.valid===!1?``:void 0},get"data-touched"(){return n.touched?``:void 0},get"data-dirty"(){return n.dirty?``:void 0},get"data-filled"(){return n.filled?``:void 0},get"data-focused"(){return n.focused?``:void 0}},d,{ref:[e.ref,u],baseStyle:et}))}}):void 0)}var nt=g(`<label class="cursor-ew-resize text-sm font-bold text-neutral-950 dark:text-white">Amount`),rt=g(`<svg><path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z">`),it=g(`<svg><path d="M1.5 8h13M8 14.5v-13">`),at=g(`<svg><path d="M1.5 8h13">`),ot=`flex h-full w-8 items-center justify-center border border-neutral-950 bg-white bg-clip-padding text-neutral-950 outline-0 select-none dark:border-white dark:bg-neutral-950 dark:text-white hover:not-data-[disabled]:bg-neutral-100 dark:hover:not-data-[disabled]:bg-neutral-800 active:not-data-[disabled]:bg-neutral-200 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function st(){let e=h();return p(Ie,{id:e,defaultValue:100,class:`flex flex-col items-start gap-1`,get children(){return[p($e,{class:`cursor-ew-resize font-bold select-none`,get children(){return[(()=>{var t=u(nt);return i(t,`for`,e),t})(),p(tt,{class:`drop-shadow-[0_1px_1px_#0008] filter`,get children(){return p(ct,{})}})]}}),p(Le,{class:`flex h-8`,get children(){return[p(Ue,{class:`${ot} border-r-0`,get children(){return p(ut,{})}}),p(Ge,{class:`h-full w-[7ch] border border-neutral-950 bg-white px-2 text-left text-sm font-normal text-neutral-950 tabular-nums any-pointer-coarse:text-base dark:border-white dark:bg-neutral-950 dark:text-white focus:z-1 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),p(He,{class:`${ot} border-l-0`,get children(){return p(lt,{})}})]}})]}})}function ct(e){var t=u(rt);return r(t,[{width:`26`,height:`14`,viewBox:`0 0 24 14`,fill:`black`,stroke:`white`,class:`block`},e],!0),d(),t}function lt(e){var t=u(it);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}function ut(e){var t=u(at);return r(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}var $=x(`# Number Field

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
`,[`Root`,`Group`,`Increment`,`Decrement`,`Input`,`ScrubArea`,`ScrubAreaCursor`]);function dt(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||pt(`Demo`,!0),n||pt(`CodeBlock`,!0),y(b,{children:[v(r,{preview:v(st,{}),title:`NumberField.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,v(t.code,{children:`<label>`}),` element or the `,v(t.code,{children:`Field`}),` component. See the `,v(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,v(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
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
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v($.Root,{}),`
`,v(t.h3,{id:`scrub-area`,children:`ScrubArea`}),`
`,v($.ScrubArea,{}),`
`,v(t.h3,{id:`scrub-area-cursor`,children:`ScrubAreaCursor`}),`
`,v($.ScrubAreaCursor,{}),`
`,v(t.h3,{id:`group`,children:`Group`}),`
`,v($.Group,{}),`
`,v(t.h3,{id:`decrement`,children:`Decrement`}),`
`,v($.Decrement,{}),`
`,v(t.h3,{id:`input`,children:`Input`}),`
`,v($.Input,{}),`
`,v(t.h3,{id:`increment`,children:`Increment`}),`
`,v($.Increment,{})]})}function ft(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(dt,e)})):dt(e)}function pt(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var mt=e=>{let t=_();return p(t.DocPage,{routePath:`/components/number-field`,title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,packagePath:`@subf/ui/number-field`,baseUiHref:`https://base-ui.com/react/components/number-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`ScrubArea`,slug:`scrub-area`},{depth:3,text:`ScrubAreaCursor`,slug:`scrub-area-cursor`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Decrement`,slug:`decrement`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Increment`,slug:`increment`}],get children(){return p(ft,e)}})},ht={},gt={title:`Number Field`,description:`A numeric input with increment and decrement buttons, scrub area, wheel support, and locale-aware formatting.`,section:`Components`,package:`@subf/ui/number-field`,baseUi:`https://base-ui.com/react/components/number-field`};export{mt as default,gt as frontmatter,ht as route};