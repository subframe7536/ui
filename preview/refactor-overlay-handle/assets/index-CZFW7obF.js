import{$ as e,D as t,G as n,M as r,N as i,Ot as a,U as o,X as s,Y as c,at as l,g as u,h as d,ot as f,q as p,st as m,tt as h,w as g,z as _}from"./base-82OBZXpV.js";import{i as v,n as y,r as b,t as x}from"./mdx-DIPZfmSj.js";import{t as S}from"./createTypes-uJ7d28r6.js";import{t as C}from"./create-context-provider-COjWxJcM.js";import{n as w}from"./composite-BAz5Rdmg.js";import{n as T,t as E}from"./event-details-bAch4_7V.js";import{d as D,g as ee,h as te,l as ne,p as re,t as ie,u as O,v as ae}from"./form-reset-BSTFevKF.js";import{t as oe}from"./hidden-input-BGgsC8fK.js";import{c as se,r as ce}from"./dom-wUIm21jS.js";import{t as k}from"./reasons-9a1L_1WR.js";import{a as le,s as ue,t as de}from"./render-HH3obMU7.js";import{n as A}from"./direction-context-iYYojo85.js";import{t as j}from"./events-C3XUQ8GP.js";import{t as M}from"./Separator-DsHKofJk.js";var N={numeric:{slotPattern:String.raw`\d{1}`,getRootPattern:e=>`\\d{${e}}`,regexp:/[^\d]/g,inputMode:`numeric`},alpha:{slotPattern:`[a-zA-Z]{1}`,getRootPattern:e=>`[a-zA-Z]{${e}}`,regexp:/[^a-zA-Z]/g,inputMode:`text`},alphanumeric:{slotPattern:`[a-zA-Z0-9]{1}`,getRootPattern:e=>`[a-zA-Z0-9]{${e}}`,regexp:/[^a-zA-Z0-9]/g,inputMode:`text`}};function fe(e){return e===`none`?null:N[e]}function pe(e){return(e??``).replaceAll(/\s/g,``)}function P(e,t){return t?e.replace(t.regexp,``):e}function me(e,t,n,r){let i=pe(e),a=fe(n),o=P(i,a),s=i.length>o.length;if(r){let e=r(o);s||=o.length>e.length,o=P(e,a),s||=e.length>o.length}let c=t<0?0:t,l=Array.from(o);return[l.slice(0,c).join(``),s||l.length>c]}function F(e,t,n,r){return me(e,t,n,r)[0]}function he(e,t,n,r,i,a){let o=F(n,r,i,a);return F(`${e.slice(0,t)}${o}${e.slice(t+o.length)}`,r,i,a)}function I(e,t){return t<0||t>=e.length?e:`${e.slice(0,t)}${e.slice(t+1)}`}var[ge,_e]=C(`OTPFieldRoot`),ve=`input-paste`,ye={top:0,left:0,"pointer-events":`none`};function be(e,t){return!e||!(t instanceof Node)?!1:e.contains(t)}function L(r){let i=ne(!0),o=ae(),u=te(),d=()=>!!(i.disabled()||r.disabled),m=()=>!!r.readOnly,h=()=>!!r.required,g=()=>!!r.mask,_=()=>!!r.autoSubmit,v=()=>r.autoComplete??`one-time-code`,y=()=>r.validationType??`numeric`,b=()=>r.length,x=()=>i.name()??r.name,S=()=>r.form,C=()=>r.normalizeValue,D=()=>r.value!==void 0,[se,A]=e(a(()=>r.defaultValue??``)),j=()=>D()?r.value??``:se(),M=s(()=>F(j(),b(),y(),C())),N=()=>M()!==``,pe=()=>P()&&M().length===b(),P=()=>Number.isInteger(b())&&b()>0,I=()=>fe(y()),_e=()=>I()?.slotPattern,ve=()=>I()?.getRootPattern(b()),L=()=>r.inputMode??I()?.inputMode,[R,xe]=e(null),[z,Se]=e(null),B=w(),V=()=>a(B.items).map(e=>a(e.element)).filter(e=>!!e),H=()=>{let e=B.items()[0];return e?e.element()??null:null},Ce={get current(){return a(H)}},U=null,W=null,G=ee({id:()=>r.id}),K=re(()=>typeof r[`aria-labelledby`]==`string`?r[`aria-labelledby`]:void 0,u.labelId,H,!0,G),we=()=>r[`aria-labelledby`]===void 0||r[`aria-labelledby`]===null?K():void 0,Te=()=>u.getAriaDescribedBy(typeof r[`aria-describedby`]==`string`?r[`aria-describedby`]:void 0),[Ee,q]=e(Math.min(a(M).length,Math.max(a(()=>r.length)-1,0))),[J,De]=e(!1),Oe=()=>{let e=Math.max(b()-1,0);return J()?Math.min(Ee(),e):Math.min(M().length,e)};O({field:i,enabled:()=>!d(),id:G,name:()=>r.name,value:M,controlRef:Ce,getValue:()=>a(M),onCleanup(){let e=a(z);e&&i.validation.inputRef.current===e&&(i.validation.inputRef.current=null)}}),c(()=>N(),e=>{i.setFilled(e)}),c(()=>[M(),z()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let Y=e=>{let t=V();if(t.length===0)return;let n=t[le(e,0,Math.max(t.length-1,0))];n?.focus(),n?.select()},X=(e,t)=>{U={index:e,value:t}},ke=()=>{let e=a(z),t=a(H),n=a(R),r=a(S),i=e?.form??t?.form??null;if(r){let e=(n?.ownerDocument??document).getElementById(r);e?.tagName===`FORM`&&(i=e)}i&&typeof i.requestSubmit==`function`&&i.requestSubmit()},Ae=(e,t)=>{r.onValueComplete?.(e,t),a(_)&&ke()},je=!1;c(()=>M(),e=>{if(!je){je=!0;return}o.clearErrors(a(x)),i.setDirty(e!==(a(i.validityData).initialValue??``)),i.validation.change(e);let t=U;t!=null&&(U=null,t.value===e&&Y(t.index));let n=a(R)?.ownerDocument??document,r=ce(n),s=V();r&&s.indexOf(r)>e.length&&(Y(e.length),q(e.length));let c=W;c!=null&&(W=null,c.value===e&&Ae(e,c.eventDetails))}),ie(()=>z()??H()??R(),e=>{if(a(D))return;let t=F(a(()=>r.defaultValue??``),a(b),a(y),a(C));if(t!==a(M)){let n=E(k.inputClear,e);if(r.onValueChange?.(t,n),n.isCanceled){e.preventDefault();return}}A(t),i.setDirty(t!==(a(i.validityData).initialValue??``)),i.setFilled(t!==``),o.clearErrors(a(x))});let Me=(e,t)=>{let n=a(b),r=a(y),i=a(C),[o,s]=me(e,n,r,i);return[o,t!==void 0&&o!==``?he(a(M),t,o,n,r,i):o,s]},Z=(e,t,n)=>{let i=a(b),o=a(M),s=F(e,i,a(y),a(C)),c=(t.reason===k.inputChange||t.reason===`input-paste`)&&s.length===i&&(o.length!==i||t.reason===`input-paste`)?T(t.reason,t.event):null;return s===o?(c!=null&&Ae(s,c),null):(r.onValueChange?.(s,t),t.isCanceled?null:(c==null?s.length!==i&&(W=null):W={value:s,eventDetails:c},a(D)||A(s),n!==void 0&&X(n,s),s))},Q=(e,t)=>{r.onValueInvalid?.(e,t)},Ne=(e,t)=>{let n=a(M),r=a(b);e>n.length?Y(Math.min(n.length,Math.max(r-1,0))):(q(e),t.currentTarget.select())},Pe=e=>{be(a(R),e.relatedTarget)||(i.setTouched(!0),De(!1),i.setFocused(!1),a(i.validationMode)===`onBlur`&&i.validation.commit(a(M)))},Fe=e=>{let t=G();if(t)return e===0?t:`${t}-${e+1}`},$=ue(i.state,{get complete(){return pe()},get disabled(){return d()},get filled(){return N()},get focused(){return J()},get length(){return b()},get readOnly(){return m()},get required(){return h()},get value(){return M()}}),Ie={activeIndex:Oe,autoComplete:v,form:S,focusInput:Y,getInputId:Fe,handleInputBlur:Pe,handleInputFocus:Ne,inputMode:L,inputAriaLabelledBy:we,invalid:i.invalid,length:b,mask:g,pattern:_e,reportValueInvalid:Q,normalizeInput:Me,setFocused:De,setValue:Z,state:$,registerInput:B.registerItem,getInputIndex:e=>B.items().indexOf(e)},Le=e=>{if(e.defaultPrevented||a(d)||a(m))return;let t=e.currentTarget.value,[n,,r]=Me(t);r&&Q(t,T(k.inputChange,e));let i=Z(n,E(k.inputChange,e),n===``?void 0:n.length-1);if(i==null||i===``){let t=a(M);e.currentTarget.value!==t&&(e.currentTarget.value=t)}},Re=e=>{e.defaultPrevented||a(H)?.focus()},ze=f(r,`ref`,`id`,`autoComplete`,`defaultValue`,`value`,`onValueChange`,`onValueComplete`,`form`,`length`,`autoSubmit`,`mask`,`inputMode`,`validationType`,`normalizeValue`,`disabled`,`readOnly`,`required`,`name`,`onValueInvalid`,`aria-describedby`,`aria-labelledby`);return p(ge,{value:Ie,get children(){return[p(de,l({defaultTag:`div`,state:$,role:`group`,get"aria-describedby"(){return Te()},get"aria-labelledby"(){return K()},get"data-complete"(){return pe()?``:void 0},get"data-disabled"(){return d()?``:void 0},get"data-readonly"(){return m()?``:void 0},get"data-required"(){return h()?``:void 0},get"data-valid"(){return $.valid===!0?``:void 0},get"data-invalid"(){return $.valid===!1?``:void 0},get"data-touched"(){return $.touched?``:void 0},get"data-dirty"(){return $.dirty?``:void 0},get"data-filled"(){return N()?``:void 0},get"data-focused"(){return J()?``:void 0}},ze,{ref:[r.ref,e=>xe(e)]})),p(n,{get when(){return P()},get children(){return p(oe,{ref:e=>{i.validation.inputRef.current=e,Se(e),e.value=a(M)},type:`text`,get id(){return t(()=>!(!G()||x()!==void 0&&x()!==null))()?`${G()}-hidden-input`:void 0},get form(){return S()},get name(){return x()},get value(){return M()},get autocomplete(){return v()},get inputmode(){return L()},get minlength(){return b()},get maxlength(){return b()},get pattern(){return ve()},get disabled(){return d()},get readonly(){return m()},get required(){return h()},"aria-hidden":`true`,tabindex:-1,get style(){return x()?void 0:ye},onFocus:()=>Y(0),onInput:Le,onChange:Le,onInvalid:Re})}})]}})}function R(n){let r=_e(),i=A(),[o,s]=e(null),u={element:()=>o()??void 0};c(()=>o(),e=>{if(e)return r.registerInput(u)});let d=!1;c(()=>({el:o(),idx:r.getInputIndex(u)}),({el:e,idx:t})=>{!e||t<0||d||(d=!0,e.defaultValue=a(()=>r.state.value)[t]??``)});let m=()=>{let e=r.getInputIndex(u);return e>=0?e:0},h=D(()=>r.state.disabled,o,r.setFocused),[g,_]=e(null),v=()=>r.state.value[m()]??``,y=()=>g()??v(),b=ue(r.state,{get value(){return v()},get index(){return m()},get filled(){return v()!==``}}),x=()=>m()===0?void 0:typeof n[`aria-label`]==`string`?n[`aria-label`]:void 0,S=()=>(typeof n[`aria-labelledby`]==`string`?n[`aria-labelledby`]:void 0)??r.inputAriaLabelledBy();c(()=>[y(),o()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let C=null;function w(e,t,n){let i=a(r.length),o=a(()=>r.state.value),s=a(m),c=a(v),[l,u,d]=r.normalizeInput(e,s);if(d&&r.reportValueInvalid(e,T(t,n)),l===``)t===k.inputChange&&(e===``?r.setValue(I(o,s),E(k.inputClear,n))==null&&c!==``&&(n.currentTarget.value=c):c===``?n.currentTarget.value=``:(n.currentTarget.value=c,n.currentTarget.select()));else if(r.setValue(u,E(t,n),Math.min(s+l.length,i-1))==null){let e=a(v);n.currentTarget.value!==e&&(n.currentTarget.value=e)}}let ee=e=>{e.defaultPrevented||a(()=>r.state.disabled)||(e.preventDefault(),r.focusInput(a(m)))},te=e=>{e.defaultPrevented||a(()=>r.state.disabled)||(h(!0),r.handleInputFocus(a(m),e))},ne=e=>{e.defaultPrevented||r.handleInputBlur(e)},re=()=>{se()||_(a(v))},ie=e=>{a(g)!==void 0&&a(g)!==null&&(_(null),!a(()=>r.state.disabled)&&!a(()=>r.state.readOnly)&&w(e.currentTarget.value,k.inputChange,e))},O=e=>{if(!(e.defaultPrevented||a(()=>r.state.disabled)||a(()=>r.state.readOnly))){if(e.type===`change`&&C!=null){let t=a(y);if(C=null,e.currentTarget.value===t)return}e.type===`input`&&(C=e),a(g)!==void 0&&a(g)!==null?_(e.currentTarget.value):w(e.currentTarget.value,k.inputChange,e)}},ae=e=>{if(e.defaultPrevented||a(()=>r.state.disabled)||a(g)!==void 0&&a(g)!==null)return;let t=a(r.length),n=a(()=>r.state.value),o=a(m),s=a(v),c=Math.max(t-1,0),l=Math.min(n.length,c),u=(e.ctrlKey||e.metaKey)&&!e.altKey,d=a(i)===`rtl`,f=d?`ArrowRight`:`ArrowLeft`,p=d?`ArrowLeft`:`ArrowRight`;if(e.key===f){e.preventDefault(),e.stopPropagation(),r.focusInput(u?0:Math.max(0,o-1));return}if(e.key===p){e.preventDefault(),e.stopPropagation(),r.focusInput(u?l:Math.min(c,o+1));return}if(e.key===`Home`||e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation(),r.focusInput(0);return}if(e.key===`End`||e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation(),r.focusInput(l);return}if(a(()=>r.state.readOnly))return;function h(t,n){r.setValue(t,E(k.keyboard,e),n)}if(e.key===`Backspace`&&u){e.preventDefault(),e.stopPropagation(),h(``,0);return}if(e.key===`Delete`){e.preventDefault(),e.stopPropagation(),h(I(n,o),o);return}let _=e.currentTarget.value,y=e.currentTarget.selectionStart===0&&e.currentTarget.selectionEnd===_.length;if(e.key.length===1&&y&&s===e.key)e.preventDefault(),e.stopPropagation(),o<t-1&&r.focusInput(o+1);else if(e.key===`Backspace`){e.preventDefault(),e.stopPropagation();let t=Math.max(0,o-1);h(I(n,s===``?t:o),t)}},oe=e=>{if(e.defaultPrevented||a(()=>r.state.disabled)||a(()=>r.state.readOnly))return;let t;try{t=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault(),w(t,ve,e)},ce=f(n,`ref`,`aria-label`,`aria-labelledby`,`onMouseDown`,`onFocus`,`onBlur`,`onCompositionStart`,`onCompositionEnd`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return p(de,l({defaultTag:`input`,state:b,get id(){return r.getInputId(m())},get value(){return y()},get type(){return r.mask()?`password`:`text`},get inputmode(){return r.inputMode()},get autocomplete(){return t(()=>m()===0)()?r.autoComplete():`off`},autocorrect:`off`,spellcheck:`false`,get enterkeyhint(){return m()===r.length()-1?`done`:`next`},get maxlength(){return t(()=>m()===0)()?r.length():void 0},get tabindex(){return r.activeIndex()===m()?0:-1},get disabled(){return r.state.disabled},get form(){return r.form()},get pattern(){return r.pattern()},get readonly(){return r.state.readOnly},get required(){return r.state.required},get"aria-labelledby"(){return t(()=>x()===void 0||x()===null)()?S():void 0},get"aria-invalid"(){return!r.state.disabled&&r.invalid()?`true`:void 0},get"aria-label"(){return x()},get"data-complete"(){return b.complete?``:void 0},get"data-filled"(){return b.filled?``:void 0},get"data-disabled"(){return b.disabled?``:void 0},get"data-readonly"(){return b.readOnly?``:void 0},get"data-required"(){return b.required?``:void 0},get"data-valid"(){return b.valid===!0?``:void 0},get"data-invalid"(){return b.valid===!1?``:void 0},get"data-touched"(){return b.touched?``:void 0},get"data-dirty"(){return b.dirty?``:void 0},get"data-focused"(){return b.focused?``:void 0}},ce,{ref:[n.ref,e=>s(e)],get onMouseDown(){return j(n.onMouseDown,ee)},get onFocus(){return j(n.onFocus,te)},get onBlur(){return j(n.onBlur,ne)},get onCompositionStart(){return j(n.onCompositionStart,re)},get onCompositionEnd(){return j(n.onCompositionEnd,ie)},get onInput(){return j(n.onInput,O)},get onChange(){return j(n.onChange,O)},get onKeyDown(){return j(n.onKeyDown,ae)},get onPaste(){return j(n.onPaste,oe)}}))}var xe=_(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Enter the 6-character code we sent to your device.`),z=6,Se=Array.from({length:z},(e,t)=>t);function B(){let e=h(),t=`${e}-description`;var n=d(xe),r=n.firstChild,a=r.nextSibling,[s,c]=u(a.nextSibling),l=s.nextSibling;return i(r,`for`,e),g(n,p(L,{id:e,length:z,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return p(o,{each:Se,children:e=>p(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${z}`})})}}),s,c),i(l,`id`,t),n}var V=_(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Accept letters and numbers for backup codes such as <code class=font-mono>A7C9XZ</code>.`),H=6,Ce=Array.from({length:H},(e,t)=>t);function U(){let e=h(),t=`${e}-description`;var n=d(V),r=n.firstChild,a=r.nextSibling,[s,c]=u(a.nextSibling),l=s.nextSibling;return i(r,`for`,e),g(n,p(L,{id:e,length:H,validationType:`alphanumeric`,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return p(o,{each:Ce,children:e=>p(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${H}`})})}}),s,c),i(l,`id`,t),n}var W=_(`<div class="flex gap-2">`),G=_(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/>`),K=6,we=[0,1,2],Te=[3,4,5];function Ee(){let e=h();var t=d(G),n=t.firstChild,r=n.nextSibling,[a,s]=u(r.nextSibling);return i(n,`for`,e),g(t,p(L,{id:e,length:K,class:`flex w-full items-center gap-2`,get children(){return[(()=>{var e=d(W);return g(e,p(o,{each:we,children:e=>p(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${K}`})})),e})(),p(M,{class:`h-px w-4 bg-current text-neutral-950 dark:text-white`}),(()=>{var e=d(W);return g(e,p(o,{each:Te,children:e=>p(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":`Character ${e+1} of ${K}`})})),e})()]}}),a,s),t}var q=_(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Access code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Use <code class=font-mono>mask</code> to obscure the code on shared screens.`),J=6,De=Array.from({length:J},(e,t)=>t);function Oe(){let e=h(),t=`${e}-description`;var n=d(q),r=n.firstChild,a=r.nextSibling,[s,c]=u(a.nextSibling),l=s.nextSibling;return i(r,`for`,e),g(n,p(L,{id:e,length:J,mask:!0,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return p(o,{each:De,children:e=>p(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${J}`})})}}),s,c),i(l,`id`,t),n}var Y=_(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Letters and digits only. Letters are converted to uppercase.</p><span aria-live=polite class=sr-only>`),X=6,ke=Array.from({length:X},(e,t)=>t);function Ae(e){return e.toUpperCase()}function je(){let[t,n]=e(0),[r,i]=e(0),[a,o]=e(``),s=null,c=!1;m(()=>{s!==null&&clearTimeout(s)});function l(){s!==null&&(clearTimeout(s),s=null),i(0),o(``)}function u(){c?c=!1:l()}function d(e){c=!0,i(e=>e+1),o(`Unsupported characters were ignored from ${e}.`),s!==null&&clearTimeout(s),s=setTimeout(()=>{s=null,i(0)},400)}return{activeInvalidIndex:()=>r()>0?t():-1,invalidPulse:r,statusMessage:a,setFocusedIndex:n,handleValueChange:u,handleValueInvalid:d}}function Me(){let e=h(),t=`${e}-description`,{activeInvalidIndex:n,handleValueChange:a,handleValueInvalid:s,setFocusedIndex:c,statusMessage:l}=je();var f=d(Y),m=f.firstChild,_=m.nextSibling,[v,y]=u(_.nextSibling),b=v.nextSibling,x=b.nextSibling;return i(m,`for`,e),g(f,p(L,{id:e,length:X,validationType:`alphanumeric`,normalizeValue:Ae,onValueChange:a,onValueInvalid:s,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return p(o,{each:ke,children:e=>p(R,{get class(){return[`m-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white`,n()===e?`border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400`:`border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white`]},"aria-label":e===0?void 0:`Character ${e+1} of ${X}`,onFocus:()=>{c(e)}})})}}),v,y),i(b,`id`,t),g(x,r(()=>l())),f}var Z=S("# OTP Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all OTP field parts and manages their state.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on). |\n| autoComplete | `string` | `'one-time-code'` | The input autocomplete attribute. Applied to the first slot and hidden validation input. |\n| form | `string` | - | A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document. |\n| length* | `number` | - | The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate. |\n| autoSubmit | `boolean` | `false` | Whether to submit the owning form when the OTP becomes complete. |\n| mask | `boolean` | `false` | Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type. |\n| inputMode | `JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']` | - | The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed. |\n| validationType | `OTPFieldRoot.ValidationType` | `'numeric'` | The type of input validation to apply to the OTP value. |\n| normalizeValue | `((value: string) => string)` | - | Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`. |\n| required | `boolean` | `false` | Whether the user must enter a value before submitting a form. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| readOnly | `boolean` | `false` | Whether the user should be unable to change the field value. |\n| name | `string` | - | Identifies the field when a form is submitted. |\n| value | `string` | - | The OTP value. |\n| defaultValue | `string` | - | The uncontrolled OTP value when the component is initially rendered. |\n| onValueChange | `((value: string, eventDetails: OTPFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value |\n| onValueInvalid | `((value: string, eventDetails: OTPFieldRoot.InvalidEventDetails) => void)` | - | Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization. |\n| onValueComplete | `((value: string, eventDetails: OTPFieldRoot.CompleteEventDetails) => void)` | - | Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted. |\n| class | `ClassValue \\| ((state: OTPFieldRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldRootState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the OTP field contains at least one character. |\n| data-focused | - | Present when one of the OTP field inputs is focused. |\n\n### Input\n\nAn individual OTP character input.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: OTPFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldInputState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-filled | - | Present when the input contains a character. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-focused | - | Present when any OTP field input is focused. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator. |\n",[`Root`,`Input`,`Separator`]);function Q(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},v(),e.components),{CodeBlock:n,Demo:r}=t;return r||Pe(`Demo`,!0),n||Pe(`CodeBlock`,!0),b(x,{children:[y(r,{preview:y(B,{}),title:`OTPField.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,y(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,b(t.ul,{children:[`
`,b(t.li,{children:[y(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,y(t.code,{children:`<label>`}),` element or the `,y(t.code,{children:`Field`}),` component. See `,y(t.a,{href:`#labeling-an-otp-field`,children:`Labeling an OTP field`}),` and the `,y(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,y(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,b(t.p,{children:[`Import the component parts and assemble them inside `,y(t.code,{children:`OTPField.Root`}),`:`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,y(t.h2,{id:`examples`,children:`Examples`}),`
`,y(t.h3,{id:`labeling-an-otp-field`,children:`Labeling an OTP field`}),`
`,b(t.p,{children:[`Pass an `,y(t.code,{children:`id`}),` to `,y(t.code,{children:`<OTPField.Root>`}),` and use a native `,y(t.code,{children:`<label>`}),` with a matching `,y(t.code,{children:`for`}),`. Let the
first input use the field label, and add `,y(t.code,{children:`aria-label`}),` to the remaining inputs so assistive
technology can announce which slot is focused.`]}),`
`,b(t.p,{children:[`Optionally, add `,y(t.code,{children:`aria-describedby`}),` when supporting text should be announced with the field.`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,y(t.h3,{id:`submitting-on-completion`,children:`Submitting on completion`}),`
`,b(t.p,{children:[`Pass `,y(t.code,{children:`autoSubmit`}),` to submit the owning form automatically when all slots are filled, or use
`,y(t.code,{children:`onValueComplete`}),` to react to completion without submitting.`]}),`
`,y(t.h3,{id:`alphanumeric-verification-codes`,children:`Alphanumeric verification codes`}),`
`,b(t.p,{children:[`Use `,y(t.code,{children:`validationType="alphanumeric"`}),` for recovery, backup, or invite codes that mix letters and
numbers.`]}),`
`,y(r,{preview:y(U,{}),title:`OTPFieldAlphanumeric.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,y(t.h3,{id:`grouped-layouts`,children:`Grouped layouts`}),`
`,b(t.p,{children:[`Wrap subsets of inputs in your own layout elements and use `,y(t.code,{children:`<OTPField.Separator>`}),` when you
want the code presented in smaller visual chunks such as `,y(t.code,{children:`123-456`}),`.`]}),`
`,y(r,{preview:y(Ee,{}),title:`OTPFieldGrouped.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,y(t.h3,{id:`custom-normalization`,children:`Custom normalization`}),`
`,b(t.p,{children:[`Use `,y(t.code,{children:`normalizeValue`}),` to normalize accepted values before state updates, such as converting
alphanumeric codes to uppercase. It runs after `,y(t.code,{children:`validationType`}),` filtering, and the result is filtered
against `,y(t.code,{children:`validationType`}),` again. Use `,y(t.code,{children:`validationType="none"`}),` when the normalizer should provide the
full validation rule.`]}),`
`,b(t.p,{children:[`Pair custom rules with `,y(t.code,{children:`inputMode`}),` for keyboard hints and `,y(t.code,{children:`onValueInvalid`}),` for rejected characters.`]}),`
`,y(r,{preview:y(Me,{}),title:`OTPFieldCustomSanitize.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,y(t.h3,{id:`masked-entry`,children:`Masked entry`}),`
`,b(t.p,{children:[`Use `,y(t.code,{children:`mask`}),` when the code should be obscured while it is being typed.`]}),`
`,y(r,{preview:y(Oe,{}),title:`OTPFieldPassword.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,y(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,y(t.h3,{id:`root`,children:`Root`}),`
`,y(Z.Root,{}),`
`,y(t.h3,{id:`input`,children:`Input`}),`
`,y(Z.Input,{}),`
`,y(t.h3,{id:`separator`,children:`Separator`}),`
`,y(Z.Separator,{})]})}function Ne(e={}){let{wrapper:t}=Object.assign({},v(),e.components);return t?y(t,Object.assign({},e,{children:y(Q,e)})):Q(e)}function Pe(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Fe=e=>{let t=v();return p(t.DocPage,{routePath:`/components/otp-field`,title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,packagePath:`@subf/ui/otp-field`,baseUiHref:`https://base-ui.com/react/components/otp-field`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling an OTP field`,slug:`labeling-an-otp-field`},{depth:3,text:`Submitting on completion`,slug:`submitting-on-completion`},{depth:3,text:`Alphanumeric verification codes`,slug:`alphanumeric-verification-codes`},{depth:3,text:`Grouped layouts`,slug:`grouped-layouts`},{depth:3,text:`Custom normalization`,slug:`custom-normalization`},{depth:3,text:`Masked entry`,slug:`masked-entry`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Separator`,slug:`separator`}],get children(){return p(Ne,e)}})},$={},Ie={title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,package:`@subf/ui/otp-field`,baseUi:`https://base-ui.com/react/components/otp-field`};export{Fe as default,Ie as frontmatter,$ as route};