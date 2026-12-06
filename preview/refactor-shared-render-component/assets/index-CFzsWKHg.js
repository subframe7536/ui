import{$ as e,D as t,G as n,L as r,M as i,N as a,O as o,Ot as s,P as c,U as l,V as u,X as d,Y as f,at as p,d as m,g as h,h as g,j as _,k as v,m as y,ot as ee,q as b,st as te,tt as x,w as S,z as C}from"./base-DkqqqTY3.js";import{i as w,n as T,r as E,t as D}from"./mdx-CNRsa41O.js";import{t as O}from"./createTypes-CDp_WRWC.js";import{t as k}from"./create-context-provider-dViKbuMc.js";import{n as ne}from"./composite-Cw846sAX.js";import{n as re,t as A}from"./event-details-bAch4_7V.js";import{o as ie,r as ae,s as oe,t as se}from"./form-reset-CqQt0Ike.js";import{a as ce,i as le,n as ue}from"./labelable-provider-B8LYTUox.js";import{t as j}from"./reasons-9a1L_1WR.js";import{i as M,t as de}from"./render-C4vmXNBA.js";import{n as N}from"./direction-context-CkKck2RT.js";import{t as fe}from"./Separator-CwzsIOqR.js";import{t as P}from"./events-DBoLG75p.js";var pe={numeric:{slotPattern:String.raw`\d{1}`,getRootPattern:e=>`\\d{${e}}`,regexp:/[^\d]/g,inputMode:`numeric`},alpha:{slotPattern:`[a-zA-Z]{1}`,getRootPattern:e=>`[a-zA-Z]{${e}}`,regexp:/[^a-zA-Z]/g,inputMode:`text`},alphanumeric:{slotPattern:`[a-zA-Z0-9]{1}`,getRootPattern:e=>`[a-zA-Z0-9]{${e}}`,regexp:/[^a-zA-Z0-9]/g,inputMode:`text`}};function me(e){return e===`none`?null:pe[e]}function F(e){return(e??``).replaceAll(/\s/g,``)}function I(e,t){return t?e.replace(t.regexp,``):e}function he(e,t,n,r){let i=F(e),a=me(n),o=I(i,a),s=i.length>o.length;if(r){let e=r(o);s||=o.length>e.length,o=I(e,a),s||=e.length>o.length}let c=t<0?0:t,l=Array.from(o);return[l.slice(0,c).join(``),s||l.length>c]}function L(e,t,n,r){return he(e,t,n,r)[0]}function ge(e,t,n,r,i,a){let o=L(n,r,i,a);return L(`${e.slice(0,t)}${o}${e.slice(t+o.length)}`,r,i,a)}function R(e,t){return t<0||t>=e.length?e:`${e.slice(0,t)}${e.slice(t+1)}`}function z(){return typeof navigator<`u`&&/android/i.test(navigator.userAgent)}var[_e,ve]=k(`OTPFieldRoot`);function ye(e,t,n){return{...e,value:t,index:n,filled:t!==``}}var be=C(`<input type=text aria-hidden=true tabindex=-1>`),xe=`input-paste`,Se={position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:0,overflow:`hidden`,"clip-path":`inset(50%)`,"white-space":`nowrap`,border:0},Ce={...Se,top:0,left:0,"pointer-events":`none`};function we(e,t,n){return Math.min(Math.max(e,t),n)}function Te(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function Ee(e,t){return!e||!(t instanceof Node)?!1:e.contains(t)}function B(i){let l=ie(!0),m=ae(),h=le(),x=()=>!!(l.disabled()||i.disabled),S=()=>!!i.readOnly,C=()=>!!i.required,w=()=>!!i.mask,T=()=>!!i.autoSubmit,E=()=>i.autoComplete??`one-time-code`,D=()=>i.validationType??`numeric`,O=()=>i.length,k=()=>l.name()??i.name,oe=()=>i.form,M=()=>i.normalizeValue,N=()=>i.value!==void 0,[fe,P]=e(s(()=>i.defaultValue??``)),pe=()=>N()?i.value??``:fe(),F=d(()=>L(pe(),O(),D(),M())),I=()=>F()!==``,ge=()=>R()&&F().length===O(),R=()=>Number.isInteger(O())&&O()>0,z=()=>me(D()),ve=()=>z()?.slotPattern,ye=()=>z()?.getRootPattern(O()),xe=()=>i.inputMode??z()?.inputMode,[B,V]=e(null),[H,U]=e(null),W=ne(),De=()=>s(W.items).map(e=>s(e.element)).filter(e=>!!e),G=()=>{let e=W.items()[0];return e?e.element()??null:null},K={get current(){return s(G)}},Oe=null,q=null,J=ce({id:()=>i.id}),ke=ue(()=>typeof i[`aria-labelledby`]==`string`?i[`aria-labelledby`]:void 0,h.labelId,G,!0,J),Ae=()=>i[`aria-labelledby`]===void 0||i[`aria-labelledby`]===null?ke():void 0,je=()=>h.getAriaDescribedBy(typeof i[`aria-describedby`]==`string`?i[`aria-describedby`]:void 0),[Me,Ne]=e(Math.min(s(F).length,Math.max(s(()=>i.length)-1,0))),[Pe,Y]=e(!1),Fe=()=>{let e=Math.max(O()-1,0);return Pe()?Math.min(Me(),e):Math.min(F().length,e)},Ie=Symbol(`otp-field-control`);f(()=>({enabled:!x(),id:J(),name:i.name,value:F()}),({enabled:e,id:t,name:n,value:r})=>{e?l.registerFieldControl(Ie,{controlRef:K,id:t,name:n,getValue:()=>s(F),value:r}):l.registerFieldControl(Ie,void 0)}),te(()=>{l.registerFieldControl(Ie,void 0);let e=s(H);e&&l.validation.inputRef.current===e&&(l.validation.inputRef.current=null)}),f(()=>I(),e=>{l.setFilled(e)}),f(()=>[F(),H()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let X=e=>{let t=De();if(t.length===0)return;let n=t[we(e,0,Math.max(t.length-1,0))];n?.focus(),n?.select()},Z=(e,t)=>{Oe={index:e,value:t}},Le=()=>{let e=s(H),t=s(G),n=s(B),r=s(oe),i=e?.form??t?.form??null;if(r){let e=(n?.ownerDocument??document).getElementById(r);e?.tagName===`FORM`&&(i=e)}i&&typeof i.requestSubmit==`function`&&i.requestSubmit()},Re=(e,t)=>{i.onValueComplete?.(e,t),s(T)&&Le()},ze=!1;f(()=>F(),e=>{if(!ze){ze=!0;return}m.clearErrors(s(k)),l.setDirty(e!==(s(l.validityData).initialValue??``)),l.validation.change(e);let t=Oe;t!=null&&(Oe=null,t.value===e&&X(t.index));let n=Te(s(B)?.ownerDocument??document),r=De();n&&r.indexOf(n)>e.length&&(X(e.length),Ne(e.length));let i=q;i!=null&&(q=null,i.value===e&&Re(e,i.eventDetails))}),se(()=>H()??G()??B(),e=>{if(s(N))return;let t=L(s(()=>i.defaultValue??``),s(O),s(D),s(M));if(t!==s(F)){let n=A(j.inputClear,e);if(i.onValueChange?.(t,n),n.isCanceled){e.preventDefault();return}}P(t),l.setDirty(t!==(s(l.validityData).initialValue??``)),l.setFilled(t!==``),m.clearErrors(s(k))});let Be=(e,t)=>{let n=s(O),r=s(F),a=L(e,n,s(D),s(M)),o=(t.reason===j.inputChange||t.reason===`input-paste`)&&a.length===n&&(r.length!==n||t.reason===`input-paste`)?re(t.reason,t.event):null;return a===r?(o!=null&&Re(a,o),null):(i.onValueChange?.(a,t),t.isCanceled?null:(o==null?a.length!==n&&(q=null):q={value:a,eventDetails:o},s(N)||P(a),a))},Q=(e,t)=>{i.onValueInvalid?.(e,t)},Ve=(e,t)=>{let n=s(F),r=s(O);e>n.length?X(Math.min(n.length,Math.max(r-1,0))):(Ne(e),t.currentTarget.select())},He=e=>{Ee(s(B),e.relatedTarget)||(l.setTouched(!0),Y(!1),l.setFocused(!1),s(l.validationMode)===`onBlur`&&l.validation.commit(s(F)))},Ue=e=>{let t=J();if(t)return e===0?t:`${t}-${e+1}`},$=()=>({...l.state(),complete:ge(),disabled:x(),filled:I(),focused:Pe(),length:O(),readOnly:S(),required:C(),value:F()}),We={activeIndex:Fe,autoComplete:E,disabled:x,form:oe,focusInput:X,queueFocusInput:Z,getInputId:Ue,handleInputBlur:He,handleInputFocus:Ve,inputMode:xe,inputAriaLabelledBy:Ae,invalid:l.invalid,length:O,mask:w,pattern:ve,reportValueInvalid:Q,readOnly:S,required:C,normalizeValue:M,setFocused:Y,setValue:Be,state:$,validationType:D,value:F,registerInput:W.registerItem,getInputIndex:e=>W.items().indexOf(e)},Ge=e=>{if(e.defaultPrevented||s(x)||s(S))return;let t=e.currentTarget.value,[n,r]=he(t,s(O),s(D),s(M));r&&Q(t,re(j.inputChange,e));let i=Be(n,A(j.inputChange,e));if(i!=null&&i!==``)Z(i.length-1,i);else{let t=s(F);e.currentTarget.value!==t&&(e.currentTarget.value=t)}},Ke=e=>{e.defaultPrevented||s(G)?.focus()},qe=ee(i,`render`,`class`,`style`,`ref`,`id`,`autoComplete`,`defaultValue`,`value`,`onValueChange`,`onValueComplete`,`form`,`length`,`autoSubmit`,`mask`,`inputMode`,`validationType`,`normalizeValue`,`disabled`,`readOnly`,`required`,`name`,`onValueInvalid`,`aria-describedby`,`aria-labelledby`);return b(_e,{value:We,get children(){return[b(de,p({defaultTag:`div`,get render(){return i.render},state:$,role:`group`,get"aria-describedby"(){return je()},get"aria-labelledby"(){return ke()},get"data-complete"(){return ge()?``:void 0},get"data-disabled"(){return x()?``:void 0},get"data-readonly"(){return S()?``:void 0},get"data-required"(){return C()?``:void 0},get"data-valid"(){return $().valid===!0?``:void 0},get"data-invalid"(){return $().valid===!1?``:void 0},get"data-touched"(){return $().touched?``:void 0},get"data-dirty"(){return $().dirty?``:void 0},get"data-filled"(){return I()?``:void 0},get"data-focused"(){return Pe()?``:void 0}},qe,{ref:[i.ref,e=>V(e)],get class(){return t(()=>typeof i.class==`function`)()?i.class($()):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style($()):i.style}})),b(n,{get when(){return R()},get children(){var e=g(be);return e.addEventListener(`invalid`,Ke),e.addEventListener(`change`,Ge),e._$$input=Ge,e.addEventListener(`focus`,()=>X(0)),v(()=>e=>{l.validation.inputRef.current=e,U(e),e.value=s(F)},e),y(()=>({e:J()&&(k()===void 0||k()===null)?`${J()}-hidden-input`:void 0,t:oe(),a:k(),o:F(),i:E(),n:xe(),s:O(),h:O(),r:ye(),d:x(),l:S(),u:C(),c:o(k()?Se:Ce),w:u()}),({e:t,t:n,a:i,o,i:s,n:l,s:u,h:d,r:f,d:p,l:m,u:h,c:g,w:_},v)=>{t!==v?.e&&a(e,`id`,t),n!==v?.t&&a(e,`form`,n),i!==v?.a&&a(e,`name`,i),o===v?.o&&_||c(e,`value`,o),s!==v?.i&&a(e,`autocomplete`,s),l!==v?.n&&a(e,`inputmode`,l),u!==v?.s&&a(e,`minlength`,u),d!==v?.h&&a(e,`maxlength`,d),f!==v?.r&&a(e,`pattern`,f),p!==v?.d&&a(e,`disabled`,p),m!==v?.l&&a(e,`readonly`,m),h!==v?.u&&a(e,`required`,h),r(e,g,v?.c)}),_(),e}})]}})}m([`input`]);function V(n){let r=ve(),i=N(),[a,o]=e(null),c={element:()=>a()??void 0};f(()=>a(),e=>{if(e)return r.registerInput(c)});let l=!1;f(()=>({el:a(),idx:r.getInputIndex(c)}),({el:e,idx:t})=>{!e||t<0||l||(l=!0,e.defaultValue=s(r.value)[t]??``)});let u=()=>{let e=r.getInputIndex(c);return e>=0?e:0},d=oe(r.disabled,a,r.setFocused),[m,h]=e(null),g=()=>r.value()[u()]??``,_=()=>m()??g(),v=()=>ye(r.state(),g(),u()),y=()=>u()===0?void 0:typeof n[`aria-label`]==`string`?n[`aria-label`]:void 0,te=()=>(typeof n[`aria-labelledby`]==`string`?n[`aria-labelledby`]:void 0)??r.inputAriaLabelledBy();f(()=>[_(),a()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let x=null;function S(e,t,n){let i=s(r.length),a=s(r.validationType),o=s(r.normalizeValue),c=s(r.value),l=s(u),d=s(g),[f,p]=he(e,i,a,o);if(p&&r.reportValueInvalid(e,re(t,n)),f===``){t===j.inputChange&&(e===``?r.setValue(R(c,l),A(j.inputClear,n))==null&&d!==``&&(n.currentTarget.value=d):d===``?n.currentTarget.value=``:(n.currentTarget.value=d,n.currentTarget.select()));return}let m=r.setValue(ge(c,l,f,i,a,o),A(t,n));if(m!=null)r.queueFocusInput(Math.min(l+f.length,i-1),m);else{let e=s(g);n.currentTarget.value!==e&&(n.currentTarget.value=e)}}let C=e=>{e.defaultPrevented||s(r.disabled)||(e.preventDefault(),r.focusInput(s(u)))},w=e=>{e.defaultPrevented||s(r.disabled)||(d(!0),r.handleInputFocus(s(u),e))},T=e=>{e.defaultPrevented||r.handleInputBlur(e)},E=()=>{z()||h(s(g))},D=e=>{s(m)!==void 0&&s(m)!==null&&(h(null),!s(r.disabled)&&!s(r.readOnly)&&S(e.currentTarget.value,j.inputChange,e))},O=e=>{if(!(e.defaultPrevented||s(r.disabled)||s(r.readOnly))){if(e.type===`change`&&x!=null){let t=s(_);if(x=null,e.currentTarget.value===t)return}e.type===`input`&&(x=e),s(m)!==void 0&&s(m)!==null?h(e.currentTarget.value):S(e.currentTarget.value,j.inputChange,e)}},k=e=>{if(e.defaultPrevented||s(r.disabled)||s(m)!==void 0&&s(m)!==null)return;let t=s(r.length),n=s(r.value),a=s(u),o=s(g),c=Math.max(t-1,0),l=Math.min(n.length,c),d=(e.ctrlKey||e.metaKey)&&!e.altKey,f=s(i)===`rtl`,p=f?`ArrowRight`:`ArrowLeft`,h=f?`ArrowLeft`:`ArrowRight`;if(e.key===p){e.preventDefault(),e.stopPropagation(),r.focusInput(d?0:Math.max(0,a-1));return}if(e.key===h){e.preventDefault(),e.stopPropagation(),r.focusInput(d?l:Math.min(c,a+1));return}if(e.key===`Home`||e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation(),r.focusInput(0);return}if(e.key===`End`||e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation(),r.focusInput(l);return}if(s(r.readOnly))return;function _(t,n){let i=r.setValue(t,A(j.keyboard,e));i!=null&&r.queueFocusInput(n,i)}if(e.key===`Backspace`&&d){e.preventDefault(),e.stopPropagation(),_(``,0);return}if(e.key===`Delete`){e.preventDefault(),e.stopPropagation(),_(R(n,a),a);return}let v=e.currentTarget.value,y=e.currentTarget.selectionStart===0&&e.currentTarget.selectionEnd===v.length;if(e.key.length===1&&y&&o===e.key)e.preventDefault(),e.stopPropagation(),a<t-1&&r.focusInput(a+1);else if(e.key===`Backspace`){e.preventDefault(),e.stopPropagation();let t=Math.max(0,a-1);_(R(n,o===``?t:a),t)}},ne=e=>{if(e.defaultPrevented||s(r.disabled)||s(r.readOnly))return;let t;try{t=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault(),S(t,xe,e)},ie=ee(n,`render`,`class`,`style`,`ref`,`aria-label`,`aria-labelledby`,`onMouseDown`,`onFocus`,`onBlur`,`onCompositionStart`,`onCompositionEnd`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return b(de,p({defaultTag:`input`,get render(){return n.render},get state(){return M(v,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`complete`,`length`,`readOnly`,`required`,`index`,`value`])},get id(){return r.getInputId(u())},get value(){return _()},get type(){return r.mask()?`password`:`text`},get inputmode(){return r.inputMode()},get autocomplete(){return t(()=>u()===0)()?r.autoComplete():`off`},autocorrect:`off`,spellcheck:`false`,get enterkeyhint(){return u()===r.length()-1?`done`:`next`},get maxlength(){return t(()=>u()===0)()?r.length():void 0},get tabindex(){return r.activeIndex()===u()?0:-1},get disabled(){return r.disabled()},get form(){return r.form()},get pattern(){return r.pattern()},get readonly(){return r.readOnly()},get required(){return r.required()},get"aria-labelledby"(){return t(()=>y()===void 0||y()===null)()?te():void 0},get"aria-invalid"(){return!r.disabled()&&r.invalid()?`true`:void 0},get"aria-label"(){return y()},get"data-complete"(){return v().complete?``:void 0},get"data-filled"(){return v().filled?``:void 0},get"data-disabled"(){return v().disabled?``:void 0},get"data-readonly"(){return v().readOnly?``:void 0},get"data-required"(){return v().required?``:void 0},get"data-valid"(){return v().valid===!0?``:void 0},get"data-invalid"(){return v().valid===!1?``:void 0},get"data-touched"(){return v().touched?``:void 0},get"data-dirty"(){return v().dirty?``:void 0},get"data-focused"(){return v().focused?``:void 0}},ie,{ref:[n.ref,e=>o(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(v()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(v()):n.style},get onMouseDown(){return P(n.onMouseDown,C)},get onFocus(){return P(n.onFocus,w)},get onBlur(){return P(n.onBlur,T)},get onCompositionStart(){return P(n.onCompositionStart,E)},get onCompositionEnd(){return P(n.onCompositionEnd,D)},get onInput(){return P(n.onInput,O)},get onChange(){return P(n.onChange,O)},get onKeyDown(){return P(n.onKeyDown,k)},get onPaste(){return P(n.onPaste,ne)}}))}var H=C(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Enter the 6-character code we sent to your device.`),U=6,W=Array.from({length:U},(e,t)=>t);function De(){let e=x(),t=`${e}-description`;var n=g(H),r=n.firstChild,i=r.nextSibling,[o,s]=h(i.nextSibling),c=o.nextSibling;return a(r,`for`,e),S(n,b(B,{id:e,length:U,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return b(l,{each:W,children:e=>b(V,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${U}`})})}}),o,s),a(c,`id`,t),n}var G=C(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Accept letters and numbers for backup codes such as <code class=font-mono>A7C9XZ</code>.`),K=6,Oe=Array.from({length:K},(e,t)=>t);function q(){let e=x(),t=`${e}-description`;var n=g(G),r=n.firstChild,i=r.nextSibling,[o,s]=h(i.nextSibling),c=o.nextSibling;return a(r,`for`,e),S(n,b(B,{id:e,length:K,validationType:`alphanumeric`,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return b(l,{each:Oe,children:e=>b(V,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${K}`})})}}),o,s),a(c,`id`,t),n}var J=C(`<div class="flex gap-2">`),ke=C(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/>`),Ae=6,je=[0,1,2],Me=[3,4,5];function Ne(){let e=x();var t=g(ke),n=t.firstChild,r=n.nextSibling,[i,o]=h(r.nextSibling);return a(n,`for`,e),S(t,b(B,{id:e,length:Ae,class:`flex w-full items-center gap-2`,get children(){return[(()=>{var e=g(J);return S(e,b(l,{each:je,children:e=>b(V,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${Ae}`})})),e})(),b(fe,{class:`h-px w-4 bg-current text-neutral-950 dark:text-white`}),(()=>{var e=g(J);return S(e,b(l,{each:Me,children:e=>b(V,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":`Character ${e+1} of ${Ae}`})})),e})()]}}),i,o),t}var Pe=C(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Access code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Use <code class=font-mono>mask</code> to obscure the code on shared screens.`),Y=6,Fe=Array.from({length:Y},(e,t)=>t);function Ie(){let e=x(),t=`${e}-description`;var n=g(Pe),r=n.firstChild,i=r.nextSibling,[o,s]=h(i.nextSibling),c=o.nextSibling;return a(r,`for`,e),S(n,b(B,{id:e,length:Y,mask:!0,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return b(l,{each:Fe,children:e=>b(V,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${Y}`})})}}),o,s),a(c,`id`,t),n}var X=C(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Letters and digits only. Letters are converted to uppercase.</p><span aria-live=polite class=sr-only>`),Z=6,Le=Array.from({length:Z},(e,t)=>t);function Re(e){return e.toUpperCase()}function ze(){let[t,n]=e(0),[r,i]=e(0),[a,o]=e(``),s=null,c=!1;te(()=>{s!==null&&clearTimeout(s)});function l(){s!==null&&(clearTimeout(s),s=null),i(0),o(``)}function u(){c?c=!1:l()}function d(e){c=!0,i(e=>e+1),o(`Unsupported characters were ignored from ${e}.`),s!==null&&clearTimeout(s),s=setTimeout(()=>{s=null,i(0)},400)}return{activeInvalidIndex:()=>r()>0?t():-1,invalidPulse:r,statusMessage:a,setFocusedIndex:n,handleValueChange:u,handleValueInvalid:d}}function Be(){let e=x(),t=`${e}-description`,{activeInvalidIndex:n,handleValueChange:r,handleValueInvalid:o,setFocusedIndex:s,statusMessage:c}=ze();var u=g(X),d=u.firstChild,f=d.nextSibling,[p,m]=h(f.nextSibling),_=p.nextSibling,v=_.nextSibling;return a(d,`for`,e),S(u,b(B,{id:e,length:Z,validationType:`alphanumeric`,normalizeValue:Re,onValueChange:r,onValueInvalid:o,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return b(l,{each:Le,children:e=>b(V,{get class(){return[`m-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white`,n()===e?`border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400`:`border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white`]},"aria-label":e===0?void 0:`Character ${e+1} of ${Z}`,onFocus:()=>{s(e)}})})}}),p,m),a(_,`id`,t),S(v,i(()=>c())),u}var Q=O("# OTP Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all OTP field parts and manages their state.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on). |\n| autoComplete | `string` | `'one-time-code'` | The input autocomplete attribute. Applied to the first slot and hidden validation input. |\n| form | `string` | - | A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document. |\n| length* | `number` | - | The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate. |\n| autoSubmit | `boolean` | `false` | Whether to submit the owning form when the OTP becomes complete. |\n| mask | `boolean` | `false` | Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type. |\n| inputMode | `JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']` | - | The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed. |\n| validationType | `OTPFieldRoot.ValidationType` | `'numeric'` | The type of input validation to apply to the OTP value. |\n| normalizeValue | `((value: string) => string)` | - | Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`. |\n| required | `boolean` | `false` | Whether the user must enter a value before submitting a form. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| readOnly | `boolean` | `false` | Whether the user should be unable to change the field value. |\n| name | `string` | - | Identifies the field when a form is submitted. |\n| value | `string` | - | The OTP value. |\n| defaultValue | `string` | - | The uncontrolled OTP value when the component is initially rendered. |\n| onValueChange | `((value: string, eventDetails: OTPFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value |\n| onValueInvalid | `((value: string, eventDetails: OTPFieldRoot.InvalidEventDetails) => void)` | - | Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization. |\n| onValueComplete | `((value: string, eventDetails: OTPFieldRoot.CompleteEventDetails) => void)` | - | Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted. |\n| class | `ClassValue \\| ((state: OTPFieldRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldRootState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the OTP field contains at least one character. |\n| data-focused | - | Present when one of the OTP field inputs is focused. |\n\n### Input\n\nAn individual OTP character input.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: OTPFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldInputState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-filled | - | Present when the input contains a character. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-focused | - | Present when any OTP field input is focused. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator. |\n",[`Root`,`Input`,`Separator`]);function Ve(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},w(),e.components),{CodeBlock:n,Demo:r}=t;return r||Ue(`Demo`,!0),n||Ue(`CodeBlock`,!0),E(D,{children:[T(r,{preview:T(De,{}),title:`OTPField.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> OTP_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLOTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> index)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OTPFieldBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> descriptionId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_141hbl">}-description\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Verification code</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-describedby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLOTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Enter the 6-character code we sent to your device.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { OTPField } from '@subf/ui/otp-field'
import { createUniqueId, For } from 'solid-js'

const OTP_LENGTH = 6
const SLOTS = Array.from({ length: OTP_LENGTH }, (_, index) => index)

export function OTPFieldBasicDemo() {
  const id = createUniqueId()
  const descriptionId = \`\${id}-description\`

  return (
    <div class="flex w-full max-w-80 flex-col items-start gap-1">
      <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
        Verification code
      </label>
      <OTPField.Root
        id={id}
        length={OTP_LENGTH}
        aria-describedby={descriptionId}
        class="flex w-full gap-2"
      >
        <For each={SLOTS}>
          {(index) => (
            <OTPField.Input
              class="m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
              aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${OTP_LENGTH}\`}
            />
          )}
        </For>
      </OTPField.Root>
      <p id={descriptionId} class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Enter the 6-character code we sent to your device.
      </p>
    </div>
  )
}`,lang:`tsx`,title:`OTPField.tsx`})}),`
`,T(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,E(t.ul,{children:[`
`,E(t.li,{children:[T(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,T(t.code,{children:`<label>`}),` element or the `,T(t.code,{children:`Field`}),` component. See `,T(t.a,{href:`#labeling-an-otp-field`,children:`Labeling an OTP field`}),` and the `,T(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,T(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,E(t.p,{children:[`Import the component parts and assemble them inside `,T(t.code,{children:`OTPField.Root`}),`:`]}),`
`,T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_29s5v0"> length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { OTPField } from '@subf/ui/otp-field'

export default () => (
  <OTPField.Root length={6}>
    <OTPField.Input />
    <OTPField.Input />
    <OTPField.Input />
    <OTPField.Separator />
    <OTPField.Input />
    <OTPField.Input />
    <OTPField.Input />
  </OTPField.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,T(t.h2,{id:`examples`,children:`Examples`}),`
`,T(t.h3,{id:`labeling-an-otp-field`,children:`Labeling an OTP field`}),`
`,E(t.p,{children:[`Pass an `,T(t.code,{children:`id`}),` to `,T(t.code,{children:`<OTPField.Root>`}),` and use a native `,T(t.code,{children:`<label>`}),` with a matching `,T(t.code,{children:`for`}),`. Let the
first input use the field label, and add `,T(t.code,{children:`aria-label`}),` to the remaining inputs so assistive
technology can announce which slot is focused.`]}),`
`,E(t.p,{children:[`Optionally, add `,T(t.code,{children:`aria-describedby`}),` when supporting text should be announced with the field.`]}),`
`,T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"verification-code"</span><span class="__shiki_1zt9fc">>Verification code&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"verification-code"</span><span class="__shiki_29s5v0"> length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-describedby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"verification-code-description"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Character 2 of 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Character 3 of 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Character 4 of 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Character 5 of 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Character 6 of 6"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"verification-code-description"</span><span class="__shiki_1zt9fc">>Enter the 6-character code we sent to your device.&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div>
  <label for="verification-code">Verification code</label>
  <OTPField.Root id="verification-code" length={6} aria-describedby="verification-code-description">
    <OTPField.Input />
    <OTPField.Input aria-label="Character 2 of 6" />
    <OTPField.Input aria-label="Character 3 of 6" />
    <OTPField.Input aria-label="Character 4 of 6" />
    <OTPField.Input aria-label="Character 5 of 6" />
    <OTPField.Input aria-label="Character 6 of 6" />
  </OTPField.Root>
  <p id="verification-code-description">Enter the 6-character code we sent to your device.</p>
</div>`,lang:`tsx`,title:`OTP Field with a native label and description`}),`
`,T(t.h3,{id:`submitting-on-completion`,children:`Submitting on completion`}),`
`,E(t.p,{children:[`Pass `,T(t.code,{children:`autoSubmit`}),` to submit the owning form automatically when all slots are filled, or use
`,T(t.code,{children:`onValueComplete`}),` to react to completion without submitting.`]}),`
`,T(t.h3,{id:`alphanumeric-verification-codes`,children:`Alphanumeric verification codes`}),`
`,E(t.p,{children:[`Use `,T(t.code,{children:`validationType="alphanumeric"`}),` for recovery, backup, or invite codes that mix letters and
numbers.`]}),`
`,T(r,{preview:T(q,{}),title:`OTPFieldAlphanumeric.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CODE_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLOTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> index)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OTPFieldAlphanumericDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> descriptionId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_141hbl">}-description\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Recovery code</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        validationType</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"alphanumeric"</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-describedby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLOTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Accept letters and numbers for backup codes such as &#x3C;</span><span class="__shiki_2c0kud">code</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono"</span><span class="__shiki_1zt9fc">>A7C9XZ&#x3C;/</span><span class="__shiki_2c0kud">code</span><span class="__shiki_1zt9fc">>.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { OTPField } from '@subf/ui/otp-field'
import { createUniqueId, For } from 'solid-js'

const CODE_LENGTH = 6
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index)

export function OTPFieldAlphanumericDemo() {
  const id = createUniqueId()
  const descriptionId = \`\${id}-description\`

  return (
    <div class="flex w-full max-w-80 flex-col items-start gap-1">
      <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
        Recovery code
      </label>
      <OTPField.Root
        id={id}
        length={CODE_LENGTH}
        validationType="alphanumeric"
        aria-describedby={descriptionId}
        class="flex w-full gap-2"
      >
        <For each={SLOTS}>
          {(index) => (
            <OTPField.Input
              class="m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
              aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${CODE_LENGTH}\`}
            />
          )}
        </For>
      </OTPField.Root>
      <p id={descriptionId} class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Accept letters and numbers for backup codes such as <code class="font-mono">A7C9XZ</code>.
      </p>
    </div>
  )
}`,lang:`tsx`,title:`OTPFieldAlphanumeric.tsx`})}),`
`,T(t.h3,{id:`grouped-layouts`,children:`Grouped layouts`}),`
`,E(t.p,{children:[`Wrap subsets of inputs in your own layout elements and use `,T(t.code,{children:`<OTPField.Separator>`}),` when you
want the code presented in smaller visual chunks such as `,T(t.code,{children:`123-456`}),`.`]}),`
`,T(r,{preview:T(Ne,{}),title:`OTPFieldGrouped.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> OTP_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FIRST_GROUP</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SECOND_GROUP</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OTPFieldGroupedDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Verification code</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FIRST_GROUP</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">OTPField.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-px w-4 bg-current text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SECOND_GROUP</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">OTP_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { OTPField } from '@subf/ui/otp-field'
import { createUniqueId, For } from 'solid-js'

const OTP_LENGTH = 6
const FIRST_GROUP = [0, 1, 2]
const SECOND_GROUP = [3, 4, 5]

export function OTPFieldGroupedDemo() {
  const id = createUniqueId()

  return (
    <div class="flex w-full max-w-80 flex-col items-start gap-1">
      <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
        Verification code
      </label>
      <OTPField.Root id={id} length={OTP_LENGTH} class="flex w-full items-center gap-2">
        <div class="flex gap-2">
          <For each={FIRST_GROUP}>
            {(index) => (
              <OTPField.Input
                class="m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
                aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${OTP_LENGTH}\`}
              />
            )}
          </For>
        </div>
        <OTPField.Separator class="h-px w-4 bg-current text-neutral-950 dark:text-white" />
        <div class="flex gap-2">
          <For each={SECOND_GROUP}>
            {(index) => (
              <OTPField.Input
                class="m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
                aria-label={\`Character \${index + 1} of \${OTP_LENGTH}\`}
              />
            )}
          </For>
        </div>
      </OTPField.Root>
    </div>
  )
}`,lang:`tsx`,title:`OTPFieldGrouped.tsx`})}),`
`,T(t.h3,{id:`custom-normalization`,children:`Custom normalization`}),`
`,E(t.p,{children:[`Use `,T(t.code,{children:`normalizeValue`}),` to normalize accepted values before state updates, such as converting
alphanumeric codes to uppercase. It runs after `,T(t.code,{children:`validationType`}),` filtering, and the result is filtered
against `,T(t.code,{children:`validationType`}),` again. Use `,T(t.code,{children:`validationType="none"`}),` when the normalizer should provide the
full validation rule.`]}),`
`,E(t.p,{children:[`Pair custom rules with `,T(t.code,{children:`inputMode`}),` for keyboard hints and `,T(t.code,{children:`onValueInvalid`}),` for rejected characters.`]}),`
`,T(r,{preview:T(Be,{}),title:`OTPFieldCustomSanitize.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, createUniqueId, For, onCleanup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CODE_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLOTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> index)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> normalizeRecoveryCode</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> value.</span><span class="__shiki_27bdsv">toUpperCase</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> createInvalidFeedback</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">focusedIndex</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setFocusedIndex</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">invalidPulse</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setInvalidPulse</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">statusMessage</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStatusMessage</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> invalidTimeout</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ReturnType</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1zt9fc"> setTimeout> </span><span class="__shiki_1k5ro0">|</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> skipClearOnNextValueChange </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> false</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  onCleanup</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (invalidTimeout </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      clearTimeout</span><span class="__shiki_1zt9fc">(invalidTimeout)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> clearInvalidFeedback</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (invalidTimeout </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      clearTimeout</span><span class="__shiki_1zt9fc">(invalidTimeout)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      invalidTimeout </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">    setInvalidPulse</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> handleValueChange</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (skipClearOnNextValueChange) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      skipClearOnNextValueChange </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> false</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">    clearInvalidFeedback</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> handleValueInvalid</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    skipClearOnNextValueChange </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> true</span></span>
<span class="line"><span class="__shiki_27bdsv">    setInvalidPulse</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">current</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> current </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setStatusMessage</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">\`Unsupported characters were ignored from \${</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">}.\`</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (invalidTimeout </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      clearTimeout</span><span class="__shiki_1zt9fc">(invalidTimeout)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    invalidTimeout </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      invalidTimeout </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_27bdsv">      setInvalidPulse</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }, </span><span class="__shiki_1xjoh3">400</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    activeInvalidIndex</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">invalidPulse</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_27bdsv"> focusedIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">),</span></span>
<span class="line"><span class="__shiki_1zt9fc">    invalidPulse,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    statusMessage,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    setFocusedIndex,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    handleValueChange,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    handleValueInvalid,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OTPFieldCustomSanitizeDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> descriptionId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_141hbl">}-description\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">    activeInvalidIndex</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    handleValueChange</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    handleValueInvalid</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    setFocusedIndex</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1xjoh3">    statusMessage</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createInvalidFeedback</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Recovery code</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        validationType</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"alphanumeric"</span></span>
<span class="line"><span class="__shiki_29s5v0">        normalizeValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">normalizeRecoveryCode</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleValueChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueInvalid</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleValueInvalid</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-describedby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLOTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span></span>
<span class="line"><span class="__shiki_141hbl">                'm-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">                activeInvalidIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> index</span></span>
<span class="line"><span class="__shiki_1k5ro0">                  ?</span><span class="__shiki_141hbl"> 'border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">                  :</span><span class="__shiki_141hbl"> 'border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onFocus</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                setFocusedIndex</span><span class="__shiki_1zt9fc">(index)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Letters and digits only. Letters are converted to uppercase.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> aria-live</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"polite"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_27bdsv">statusMessage</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { OTPField } from '@subf/ui/otp-field'
import { createSignal, createUniqueId, For, onCleanup } from 'solid-js'

const CODE_LENGTH = 6
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index)

function normalizeRecoveryCode(value: string) {
  return value.toUpperCase()
}

function createInvalidFeedback() {
  const [focusedIndex, setFocusedIndex] = createSignal(0)
  const [invalidPulse, setInvalidPulse] = createSignal(0)
  const [statusMessage, setStatusMessage] = createSignal('')
  let invalidTimeout: ReturnType<typeof setTimeout> | null = null
  let skipClearOnNextValueChange = false

  onCleanup(() => {
    if (invalidTimeout !== null) {
      clearTimeout(invalidTimeout)
    }
  })

  function clearInvalidFeedback() {
    if (invalidTimeout !== null) {
      clearTimeout(invalidTimeout)
      invalidTimeout = null
    }

    setInvalidPulse(0)
    setStatusMessage('')
  }

  function handleValueChange() {
    if (skipClearOnNextValueChange) {
      skipClearOnNextValueChange = false
      return
    }

    clearInvalidFeedback()
  }

  function handleValueInvalid(value: string) {
    skipClearOnNextValueChange = true
    setInvalidPulse((current) => current + 1)
    setStatusMessage(\`Unsupported characters were ignored from \${value}.\`)

    if (invalidTimeout !== null) {
      clearTimeout(invalidTimeout)
    }

    invalidTimeout = setTimeout(() => {
      invalidTimeout = null
      setInvalidPulse(0)
    }, 400)
  }

  return {
    activeInvalidIndex: () => (invalidPulse() > 0 ? focusedIndex() : -1),
    invalidPulse,
    statusMessage,
    setFocusedIndex,
    handleValueChange,
    handleValueInvalid,
  }
}

export function OTPFieldCustomSanitizeDemo(): JSX.Element {
  const id = createUniqueId()
  const descriptionId = \`\${id}-description\`

  const {
    activeInvalidIndex,
    handleValueChange,
    handleValueInvalid,
    setFocusedIndex,
    statusMessage,
  } = createInvalidFeedback()

  return (
    <div class="flex w-full max-w-80 flex-col items-start gap-1">
      <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
        Recovery code
      </label>
      <OTPField.Root
        id={id}
        length={CODE_LENGTH}
        validationType="alphanumeric"
        normalizeValue={normalizeRecoveryCode}
        onValueChange={handleValueChange}
        onValueInvalid={handleValueInvalid}
        aria-describedby={descriptionId}
        class="flex w-full gap-2"
      >
        <For each={SLOTS}>
          {(index) => (
            <OTPField.Input
              class={[
                'm-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white',
                activeInvalidIndex() === index
                  ? 'border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400'
                  : 'border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white',
              ]}
              aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${CODE_LENGTH}\`}
              onFocus={() => {
                setFocusedIndex(index)
              }}
            />
          )}
        </For>
      </OTPField.Root>
      <p id={descriptionId} class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Letters and digits only. Letters are converted to uppercase.
      </p>
      <span aria-live="polite" class="sr-only">
        {statusMessage()}
      </span>
    </div>
  )
}`,lang:`tsx`,title:`OTPFieldCustomSanitize.tsx`})}),`
`,T(t.h3,{id:`masked-entry`,children:`Masked entry`}),`
`,E(t.p,{children:[`Use `,T(t.code,{children:`mask`}),` when the code should be obscured while it is being typed.`]}),`
`,T(r,{preview:T(Ie,{}),title:`OTPFieldPassword.tsx`,children:T(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CODE_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> SLOTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> index)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OTPFieldPasswordDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> descriptionId</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_141hbl">}-description\`</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Access code</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">OTPField.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        length</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        mask</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-describedby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">SLOTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Use &#x3C;</span><span class="__shiki_2c0kud">code</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"font-mono"</span><span class="__shiki_1zt9fc">>mask&#x3C;/</span><span class="__shiki_2c0kud">code</span><span class="__shiki_1zt9fc">> to obscure the code on shared screens.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { OTPField } from '@subf/ui/otp-field'
import { createUniqueId, For } from 'solid-js'

const CODE_LENGTH = 6
const SLOTS = Array.from({ length: CODE_LENGTH }, (_, index) => index)

export function OTPFieldPasswordDemo() {
  const id = createUniqueId()
  const descriptionId = \`\${id}-description\`

  return (
    <div class="flex w-full max-w-80 flex-col items-start gap-1">
      <label for={id} class="text-sm font-bold text-neutral-950 dark:text-white">
        Access code
      </label>
      <OTPField.Root
        id={id}
        length={CODE_LENGTH}
        mask
        aria-describedby={descriptionId}
        class="flex w-full gap-2"
      >
        <For each={SLOTS}>
          {(index) => (
            <OTPField.Input
              class="m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
              aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${CODE_LENGTH}\`}
            />
          )}
        </For>
      </OTPField.Root>
      <p id={descriptionId} class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Use <code class="font-mono">mask</code> to obscure the code on shared screens.
      </p>
    </div>
  )
}`,lang:`tsx`,title:`OTPFieldPassword.tsx`})}),`
`,T(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,T(t.h3,{id:`root`,children:`Root`}),`
`,T(Q.Root,{}),`
`,T(t.h3,{id:`input`,children:`Input`}),`
`,T(Q.Input,{}),`
`,T(t.h3,{id:`separator`,children:`Separator`}),`
`,T(Q.Separator,{})]})}function He(e={}){let{wrapper:t}=Object.assign({},w(),e.components);return t?T(t,Object.assign({},e,{children:T(Ve,e)})):Ve(e)}function Ue(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var $=e=>{let t=w();return b(t.DocPage,{routePath:`/components/otp-field`,title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,packagePath:`@subf/ui/otp-field`,baseUiHref:`https://base-ui.com/react/components/otp-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling an OTP field`,slug:`labeling-an-otp-field`},{depth:3,text:`Submitting on completion`,slug:`submitting-on-completion`},{depth:3,text:`Alphanumeric verification codes`,slug:`alphanumeric-verification-codes`},{depth:3,text:`Grouped layouts`,slug:`grouped-layouts`},{depth:3,text:`Custom normalization`,slug:`custom-normalization`},{depth:3,text:`Masked entry`,slug:`masked-entry`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Separator`,slug:`separator`}],get children(){return b(He,e)}})},We={},Ge={title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,package:`@subf/ui/otp-field`,baseUi:`https://base-ui.com/react/components/otp-field`};export{$ as default,Ge as frontmatter,We as route};