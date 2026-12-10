import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{$ as i,D as a,K as o,M as s,Mt as c,N as l,Q as u,U as d,X as f,at as p,ft as m,g as h,h as g,lt as _,q as v,rt as y,ut as b,w as x,z as S}from"./base-B64p495L.js";import{t as C}from"./createTypes-BZjX-te2.js";import{t as w}from"./create-context-provider-DpGELmUU.js";import{n as ee}from"./composite-D9Do-sdj.js";import{n as T,t as E}from"./event-details-bAch4_7V.js";import{d as te,g as ne,h as re,l as ie,p as ae,t as oe,u as se,v as ce}from"./form-reset-D8Yl_dWU.js";import{t as le}from"./hidden-input-Du8DjgF1.js";import{l as ue,r as de}from"./dom-DifoZGze.js";import{t as D}from"./reasons-9a1L_1WR.js";import{c as fe,o as pe,t as me}from"./render-BXvV9AM4.js";import{n as he}from"./direction-context-D5ktl5cs.js";import{t as O}from"./events-BSruqs-s.js";import{t as k}from"./Separator-BGkxcsEb.js";var ge={numeric:{slotPattern:String.raw`\d{1}`,getRootPattern:e=>`\\d{${e}}`,regexp:/[^\d]/g,inputMode:`numeric`},alpha:{slotPattern:`[a-zA-Z]{1}`,getRootPattern:e=>`[a-zA-Z]{${e}}`,regexp:/[^a-zA-Z]/g,inputMode:`text`},alphanumeric:{slotPattern:`[a-zA-Z0-9]{1}`,getRootPattern:e=>`[a-zA-Z0-9]{${e}}`,regexp:/[^a-zA-Z0-9]/g,inputMode:`text`}};function _e(e){return e===`none`?null:ge[e]}function ve(e){return(e??``).replaceAll(/\s/g,``)}function A(e,t){return t?e.replace(t.regexp,``):e}function ye(e,t,n,r){let i=ve(e),a=_e(n),o=A(i,a),s=i.length>o.length;if(r){let e=r(o);s||=o.length>e.length,o=A(e,a),s||=e.length>o.length}let c=t<0?0:t,l=Array.from(o);return[l.slice(0,c).join(``),s||l.length>c]}function j(e,t,n,r){return ye(e,t,n,r)[0]}function be(e,t,n,r,i,a){let o=j(n,r,i,a);return j(`${e.slice(0,t)}${o}${e.slice(t+o.length)}`,r,i,a)}function M(e,t){return t<0||t>=e.length?e:`${e.slice(0,t)}${e.slice(t+1)}`}var[xe,Se]=w(`OTPFieldRoot`),N=`input-paste`,Ce={top:0,left:0,"pointer-events":`none`};function we(e,t){return!e||!(t instanceof Node)?!1:e.contains(t)}function P(e){let t=ie(!0),n=ce(),r=re(),o=()=>!!(t.disabled()||e.disabled),s=()=>!!e.readOnly,l=()=>!!e.required,d=()=>!!e.mask,p=()=>!!e.autoSubmit,m=()=>e.autoComplete??`one-time-code`,h=()=>e.validationType??`numeric`,g=()=>e.length,x=()=>t.name()??e.name,S=()=>e.form,C=()=>e.normalizeValue,w=()=>e.value!==void 0,[te,ue]=y(c(()=>e.defaultValue??``)),he=()=>w()?e.value??``:te(),O=i(()=>j(he(),g(),h(),C())),k=()=>O()!==``,ge=()=>ve()&&O().length===g(),ve=()=>Number.isInteger(g())&&g()>0,A=()=>_e(h()),M=()=>A()?.slotPattern,Se=()=>A()?.getRootPattern(g()),N=()=>e.inputMode??A()?.inputMode,[P,F]=y(null),[I,L]=y(null),R=ee(),Te=()=>c(R.items).map(e=>c(e.element)).filter(e=>!!e),z=()=>{let e=R.items()[0];return e?e.element()??null:null},B=null,V=null,H=ne({id:()=>e.id}),U=ae(()=>e[`aria-labelledby`],r.labelId,z,!0,H),Ee=()=>e[`aria-labelledby`]===void 0||e[`aria-labelledby`]===null?U():void 0,W=()=>r.getAriaDescribedBy(e[`aria-describedby`]),[De,Oe]=y(Math.min(c(O).length,Math.max(c(()=>e.length)-1,0))),[G,ke]=y(!1),K=()=>{let e=Math.max(g()-1,0);return G()?Math.min(De(),e):Math.min(O().length,e)};se({field:t,enabled:()=>!o(),id:H,name:()=>e.name,value:O,getControlElement:()=>c(z),getValue:()=>c(O),onCleanup(){let e=c(I);e&&t.validation.getInputElement()===e&&t.validation.setInputElement(null)}}),u(()=>k(),e=>{t.setFilled(e)}),u(()=>[O(),I()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let q=e=>{let t=Te();if(t.length===0)return;let n=t[pe(e,0,Math.max(t.length-1,0))];n?.focus(),n?.select()},Ae=(e,t)=>{B={index:e,value:t}},je=()=>{let e=c(I),t=c(z),n=c(P),r=c(S),i=e?.form??t?.form??null;if(r){let e=(n?.ownerDocument??document).getElementById(r);e?.tagName===`FORM`&&(i=e)}i&&typeof i.requestSubmit==`function`&&i.requestSubmit()},J=(t,n)=>{e.onValueComplete?.(t,n),c(p)&&je()},Me=!1;u(()=>O(),e=>{if(!Me){Me=!0;return}n.clearErrors(c(x)),t.setDirty(e!==(c(t.validityData).initialValue??``)),t.validation.change(e);let r=B;r!=null&&(B=null,r.value===e&&q(r.index));let i=c(P)?.ownerDocument??document,a=de(i),o=Te();a&&o.indexOf(a)>e.length&&(q(e.length),Oe(e.length));let s=V;s!=null&&(V=null,s.value===e&&J(e,s.eventDetails))}),oe(()=>I()??z()??P(),r=>{if(c(w))return;let i=j(c(()=>e.defaultValue??``),c(g),c(h),c(C));if(i!==c(O)){let t=E(D.inputClear,r);if(e.onValueChange?.(i,t),t.isCanceled){r.preventDefault();return}}ue(i),t.setDirty(i!==(c(t.validityData).initialValue??``)),t.setFilled(i!==``),n.clearErrors(c(x))});let Ne=(e,t)=>{let n=c(g),r=c(h),i=c(C),[a,o]=ye(e,n,r,i);return[a,t!==void 0&&a!==``?be(c(O),t,a,n,r,i):a,o]},Y=(t,n,r)=>{let i=c(g),a=c(O),o=j(t,i,c(h),c(C)),s=(n.reason===D.inputChange||n.reason===`input-paste`)&&o.length===i&&(a.length!==i||n.reason===`input-paste`)?T(n.reason,n.event):null;return o===a?(s!=null&&J(o,s),null):(e.onValueChange?.(o,n),n.isCanceled?null:(s==null?o.length!==i&&(V=null):V={value:o,eventDetails:s},c(w)||ue(o),r!==void 0&&Ae(r,o),o))},X=(t,n)=>{e.onValueInvalid?.(t,n)},Pe=(e,t)=>{let n=c(O),r=c(g);e>n.length?q(Math.min(n.length,Math.max(r-1,0))):(Oe(e),t.currentTarget.select())},Fe=e=>{we(c(P),e.relatedTarget)||(t.setTouched(!0),ke(!1),t.setFocused(!1),c(t.validationMode)===`onBlur`&&t.validation.commit(c(O)))},Ie=e=>{let t=H();if(t)return e===0?t:`${t}-${e+1}`},Z=fe(t.state,{get complete(){return ge()},get disabled(){return o()},get filled(){return k()},get focused(){return G()},get length(){return g()},get readOnly(){return s()},get required(){return l()},get value(){return O()}}),Le={activeIndex:K,autoComplete:m,form:S,focusInput:q,getInputId:Ie,handleInputBlur:Fe,handleInputFocus:Pe,inputMode:N,inputAriaLabelledBy:Ee,invalid:t.invalid,length:g,mask:d,pattern:M,reportValueInvalid:X,normalizeInput:Ne,setFocused:ke,setValue:Y,state:Z,registerInput:R.registerItem,getInputIndex:e=>R.items().indexOf(e)},Q=e=>{if(e.defaultPrevented||c(o)||c(s))return;let t=e.currentTarget.value,[n,,r]=Ne(t);r&&X(t,T(D.inputChange,e));let i=Y(n,E(D.inputChange,e),n===``?void 0:n.length-1);if(i==null||i===``){let t=c(O);e.currentTarget.value!==t&&(e.currentTarget.value=t)}},$=e=>{e.defaultPrevented||c(z)?.focus()},Re=b(e,`ref`,`id`,`autoComplete`,`defaultValue`,`value`,`onValueChange`,`onValueComplete`,`form`,`length`,`autoSubmit`,`mask`,`inputMode`,`validationType`,`normalizeValue`,`disabled`,`readOnly`,`required`,`name`,`onValueInvalid`,`aria-describedby`,`aria-labelledby`);return f(xe,{value:Le,get children(){return[f(me,_({defaultTag:`div`,state:Z,role:`group`,get"aria-describedby"(){return W()},get"aria-labelledby"(){return U()},get"data-complete"(){return ge()},get"data-disabled"(){return o()},get"data-readonly"(){return s()},get"data-required"(){return l()},get"data-valid"(){return Z.valid===!0},get"data-invalid"(){return Z.valid===!1},get"data-touched"(){return Z.touched},get"data-dirty"(){return Z.dirty},get"data-filled"(){return k()},get"data-focused"(){return G()}},Re,{ref:[e.ref,e=>F(e)]})),f(v,{get when(){return ve()},get children(){return f(le,{ref:e=>{t.validation.setInputElement(e),L(e),e.value=c(O)},type:`text`,get id(){return a(()=>!(!H()||x()!==void 0&&x()!==null))()?`${H()}-hidden-input`:void 0},get form(){return S()},get name(){return x()},get value(){return O()},get autocomplete(){return m()},get inputmode(){return N()},get minlength(){return g()},get maxlength(){return g()},get pattern(){return Se()},get disabled(){return o()},get readonly(){return s()},get required(){return l()},"aria-hidden":`true`,tabindex:-1,get style(){return x()?void 0:Ce},onFocus:()=>q(0),onInput:Q,onChange:Q,onInvalid:$})}})]}})}function F(e){let t=Se(),n=he(),[r,i]=y(null),o={element:()=>r()??void 0};u(()=>r(),e=>{if(e)return t.registerInput(o)});let s=!1;u(()=>({el:r(),idx:t.getInputIndex(o)}),({el:e,idx:n})=>{!e||n<0||s||(s=!0,e.defaultValue=c(()=>t.state.value)[n]??``)});let l=()=>{let e=t.getInputIndex(o);return e>=0?e:0},d=te(()=>t.state.disabled,r,t.setFocused),[p,m]=y(null),h=()=>t.state.value[l()]??``,g=()=>p()??h(),v=fe(t.state,{get value(){return h()},get index(){return l()},get filled(){return h()!==``}}),x=()=>l()===0?void 0:e[`aria-label`],S=()=>(e[`aria-labelledby`]||void 0)??t.inputAriaLabelledBy();u(()=>[g(),r()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let C=null;function w(e,n,r){let i=c(t.length),a=c(()=>t.state.value),o=c(l),s=c(h),[u,d,f]=t.normalizeInput(e,o);if(f&&t.reportValueInvalid(e,T(n,r)),u===``)n===D.inputChange&&(e===``?t.setValue(M(a,o),E(D.inputClear,r))==null&&s!==``&&(r.currentTarget.value=s):s===``?r.currentTarget.value=``:(r.currentTarget.value=s,r.currentTarget.select()));else if(t.setValue(d,E(n,r),Math.min(o+u.length,i-1))==null){let e=c(h);r.currentTarget.value!==e&&(r.currentTarget.value=e)}}let ee=e=>{e.defaultPrevented||c(()=>t.state.disabled)||(e.preventDefault(),t.focusInput(c(l)))},ne=e=>{e.defaultPrevented||c(()=>t.state.disabled)||(d(!0),t.handleInputFocus(c(l),e))},re=e=>{e.defaultPrevented||t.handleInputBlur(e)},ie=()=>{ue()||m(c(h))},ae=e=>{c(p)!==void 0&&c(p)!==null&&(m(null),!c(()=>t.state.disabled)&&!c(()=>t.state.readOnly)&&w(e.currentTarget.value,D.inputChange,e))},oe=e=>{if(!(e.defaultPrevented||c(()=>t.state.disabled)||c(()=>t.state.readOnly))){if(e.type===`change`&&C!=null){let t=c(g);if(C=null,e.currentTarget.value===t)return}e.type===`input`&&(C=e),c(p)!==void 0&&c(p)!==null?m(e.currentTarget.value):w(e.currentTarget.value,D.inputChange,e)}},se=e=>{if(e.defaultPrevented||c(()=>t.state.disabled)||c(p)!==void 0&&c(p)!==null)return;let r=c(t.length),i=c(()=>t.state.value),a=c(l),o=c(h),s=Math.max(r-1,0),u=Math.min(i.length,s),d=(e.ctrlKey||e.metaKey)&&!e.altKey,f=c(n)===`rtl`,m=f?`ArrowRight`:`ArrowLeft`,g=f?`ArrowLeft`:`ArrowRight`;if(e.key===m){e.preventDefault(),e.stopPropagation(),t.focusInput(d?0:Math.max(0,a-1));return}if(e.key===g){e.preventDefault(),e.stopPropagation(),t.focusInput(d?u:Math.min(s,a+1));return}if(e.key===`Home`||e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation(),t.focusInput(0);return}if(e.key===`End`||e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation(),t.focusInput(u);return}if(c(()=>t.state.readOnly))return;function _(n,r){t.setValue(n,E(D.keyboard,e),r)}if(e.key===`Backspace`&&d){e.preventDefault(),e.stopPropagation(),_(``,0);return}if(e.key===`Delete`){e.preventDefault(),e.stopPropagation(),_(M(i,a),a);return}let v=e.currentTarget.value,y=e.currentTarget.selectionStart===0&&e.currentTarget.selectionEnd===v.length;if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.length===1&&y&&o===e.key)e.preventDefault(),e.stopPropagation(),a<r-1&&t.focusInput(a+1);else if(e.key===`Backspace`){e.preventDefault(),e.stopPropagation();let t=Math.max(0,a-1);_(M(i,o===``?t:a),t)}},ce=e=>{if(e.defaultPrevented||c(()=>t.state.disabled)||c(()=>t.state.readOnly))return;let n;try{n=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault(),w(n,N,e)},le=b(e,`ref`,`aria-label`,`aria-labelledby`,`onMouseDown`,`onFocus`,`onBlur`,`onCompositionStart`,`onCompositionEnd`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return f(me,_({defaultTag:`input`,state:v,get id(){return t.getInputId(l())},get value(){return g()},get type(){return t.mask()?`password`:`text`},get inputmode(){return t.inputMode()},get autocomplete(){return a(()=>l()===0)()?t.autoComplete():`off`},autocorrect:`off`,spellcheck:`false`,get enterkeyhint(){return l()===t.length()-1?`done`:`next`},get maxlength(){return a(()=>l()===0)()?t.length():void 0},get tabindex(){return t.activeIndex()===l()?0:-1},get disabled(){return t.state.disabled},get form(){return t.form()},get pattern(){return t.pattern()},get readonly(){return t.state.readOnly},get required(){return t.state.required},get"aria-labelledby"(){return a(()=>x()===void 0||x()===null)()?S():void 0},get"aria-invalid"(){return!t.state.disabled&&t.invalid()?`true`:void 0},get"aria-label"(){return x()},get"data-complete"(){return v.complete},get"data-filled"(){return v.filled},get"data-disabled"(){return v.disabled},get"data-readonly"(){return v.readOnly},get"data-required"(){return v.required},get"data-valid"(){return v.valid===!0},get"data-invalid"(){return v.valid===!1},get"data-touched"(){return v.touched},get"data-dirty"(){return v.dirty},get"data-focused"(){return v.focused}},le,{ref:[e.ref,e=>i(e)],get onMouseDown(){return O(e.onMouseDown,ee)},get onFocus(){return O(e.onFocus,ne)},get onBlur(){return O(e.onBlur,re)},get onCompositionStart(){return O(e.onCompositionStart,ie)},get onCompositionEnd(){return O(e.onCompositionEnd,ae)},get onInput(){return O(e.onInput,oe)},get onChange(){return O(e.onChange,oe)},get onKeyDown(){return O(e.onKeyDown,se)},get onPaste(){return O(e.onPaste,ce)}}))}var I=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Enter the 6-character code we sent to your device.`),L=6,R=Array.from({length:L},(e,t)=>t);function Te(){let e=p(),t=`${e}-description`;var n=g(I),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(P,{id:e,length:L,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:R,children:e=>f(F,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${L}`})})}}),a,o),l(s,`id`,t),n}var z=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Accept letters and numbers for backup codes such as <code class=font-mono>A7C9XZ</code>.`),B=6,V=Array.from({length:B},(e,t)=>t);function H(){let e=p(),t=`${e}-description`;var n=g(z),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(P,{id:e,length:B,validationType:`alphanumeric`,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:V,children:e=>f(F,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${B}`})})}}),a,o),l(s,`id`,t),n}var U=S(`<div class="flex gap-2">`),Ee=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/>`),W=6,De=[0,1,2],Oe=[3,4,5];function G(){let e=p();var t=g(Ee),n=t.firstChild,r=n.nextSibling,[i,a]=h(r.nextSibling);return l(n,`for`,e),x(t,f(P,{id:e,length:W,class:`flex w-full items-center gap-2`,get children(){return[(()=>{var e=g(U);return x(e,f(d,{each:De,children:e=>f(F,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${W}`})})),e})(),f(k,{class:`h-px w-4 bg-current text-neutral-950 dark:text-white`}),(()=>{var e=g(U);return x(e,f(d,{each:Oe,children:e=>f(F,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":`Character ${e+1} of ${W}`})})),e})()]}}),i,a),t}var ke=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Access code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Use <code class=font-mono>mask</code> to obscure the code on shared screens.`),K=6,q=Array.from({length:K},(e,t)=>t);function Ae(){let e=p(),t=`${e}-description`;var n=g(ke),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(P,{id:e,length:K,mask:!0,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:q,children:e=>f(F,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${K}`})})}}),a,o),l(s,`id`,t),n}var je=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Letters and digits only. Letters are converted to uppercase.</p><span aria-live=polite class=sr-only>`),J=6;function Me(e){return e.toUpperCase()}function Ne(){let[e,t]=y(0),[n,r]=y(0),[i,a]=y(``),o=null,s=!1;m(()=>()=>{o!==null&&clearTimeout(o)});function c(){o!==null&&(clearTimeout(o),o=null),r(0),a(``)}function l(){s?s=!1:c()}function u(e){s=!0,r(e=>e+1),a(`Unsupported characters were ignored from ${e}.`),o!==null&&clearTimeout(o),o=setTimeout(()=>{o=null,r(0)},400)}return{activeInvalidIndex:()=>n()>0?e():-1,invalidPulse:n,statusMessage:i,setFocusedIndex:t,handleValueChange:l,handleValueInvalid:u}}function Y(){let e=p(),t=`${e}-description`,{activeInvalidIndex:n,handleValueChange:r,handleValueInvalid:i,setFocusedIndex:a,statusMessage:c}=Ne();var u=g(je),d=u.firstChild,m=d.nextSibling,[_,v]=h(m.nextSibling),y=_.nextSibling,b=y.nextSibling;return l(d,`for`,e),x(u,f(P,{id:e,length:J,validationType:`alphanumeric`,normalizeValue:Me,onValueChange:r,onValueInvalid:i,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(o,{count:J,children:e=>f(F,{get class(){return[`m-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white`,{"border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400":n()===e,"border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white":n()!==e}]},"aria-label":e===0?void 0:`Character ${e+1} of ${J}`,onFocus:()=>{a(e)}})})}}),_,v),l(y,`id`,t),x(b,s(()=>c())),u}var X=C("# OTP Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all OTP field parts and manages their state.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on). |\n| autoComplete | `string` | `'one-time-code'` | The input autocomplete attribute. Applied to the first slot and hidden validation input. |\n| form | `string` | - | A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document. |\n| length* | `number` | - | The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate. |\n| autoSubmit | `boolean` | `false` | Whether to submit the owning form when the OTP becomes complete. |\n| mask | `boolean` | `false` | Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type. |\n| inputMode | `JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']` | - | The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed. |\n| validationType | `OTPFieldRoot.ValidationType` | `'numeric'` | The type of input validation to apply to the OTP value. |\n| normalizeValue | `((value: string) => string)` | - | Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`. |\n| required | `boolean` | `false` | Whether the user must enter a value before submitting a form. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| readOnly | `boolean` | `false` | Whether the user should be unable to change the field value. |\n| name | `string` | - | Identifies the field when a form is submitted. |\n| value | `string` | - | The OTP value. |\n| defaultValue | `string` | - | The uncontrolled OTP value when the component is initially rendered. |\n| onValueChange | `((value: string, eventDetails: OTPFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value |\n| onValueInvalid | `((value: string, eventDetails: OTPFieldRoot.InvalidEventDetails) => void)` | - | Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization. |\n| onValueComplete | `((value: string, eventDetails: OTPFieldRoot.CompleteEventDetails) => void)` | - | Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted. |\n| class | `ClassValue \\| ((state: OTPFieldRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the OTP field contains at least one character. |\n| data-focused | - | Present when one of the OTP field inputs is focused. |\n\n### Input\n\nAn individual OTP character input.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: OTPFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldInputState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-filled | - | Present when the input contains a character. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-focused | - | Present when any OTP field input is focused. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator. |\n",[`Root`,`Input`,`Separator`]);function Pe(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ie(`Demo`,!0),o||Ie(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Te,{}),title:`OTPField.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,t(a.code,{children:`<label>`}),` element or the `,t(a.code,{children:`Field`}),` component. See `,t(a.a,{href:`#labeling-an-otp-field`,children:`Labeling an OTP field`}),` and the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and assemble them inside `,t(a.code,{children:`OTPField.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { OTPField } from '@subf/ui/otp-field'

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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`labeling-an-otp-field`,children:`Labeling an OTP field`}),`
`,n(a.p,{children:[`Pass an `,t(a.code,{children:`id`}),` to `,t(a.code,{children:`<OTPField.Root>`}),` and use a native `,t(a.code,{children:`<label>`}),` with a matching `,t(a.code,{children:`for`}),`. Let the
first input use the field label, and add `,t(a.code,{children:`aria-label`}),` to the remaining inputs so assistive
technology can announce which slot is focused.`]}),`
`,n(a.p,{children:[`Optionally, add `,t(a.code,{children:`aria-describedby`}),` when supporting text should be announced with the field.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div>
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
</div>`,title:`OTP Field with a native label and description`}),`
`,t(a.h3,{id:`submitting-on-completion`,children:`Submitting on completion`}),`
`,n(a.p,{children:[`Pass `,t(a.code,{children:`autoSubmit`}),` to submit the owning form automatically when all slots are filled, or use
`,t(a.code,{children:`onValueComplete`}),` to react to completion without submitting.`]}),`
`,t(a.h3,{id:`alphanumeric-verification-codes`,children:`Alphanumeric verification codes`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`validationType="alphanumeric"`}),` for recovery, backup, or invite codes that mix letters and
numbers.`]}),`
`,t(s,{preview:t(H,{}),title:`OTPFieldAlphanumeric.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`grouped-layouts`,children:`Grouped layouts`}),`
`,n(a.p,{children:[`Wrap subsets of inputs in your own layout elements and use `,t(a.code,{children:`<OTPField.Separator>`}),` when you
want the code presented in smaller visual chunks such as `,t(a.code,{children:`123-456`}),`.`]}),`
`,t(s,{preview:t(G,{}),title:`OTPFieldGrouped.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`custom-normalization`,children:`Custom normalization`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`normalizeValue`}),` to normalize accepted values before state updates, such as converting
alphanumeric codes to uppercase. It runs after `,t(a.code,{children:`validationType`}),` filtering, and the result is filtered
against `,t(a.code,{children:`validationType`}),` again. Use `,t(a.code,{children:`validationType="none"`}),` when the normalizer should provide the
full validation rule.`]}),`
`,n(a.p,{children:[`Pair custom rules with `,t(a.code,{children:`inputMode`}),` for keyboard hints and `,t(a.code,{children:`onValueInvalid`}),` for rejected characters.`]}),`
`,t(s,{preview:t(Y,{}),title:`OTPFieldCustomSanitize.tsx`,code:`import type { JSX } from '@solidjs/web'
import { OTPField } from '@subf/ui/otp-field'
import { Repeat, createSignal, createUniqueId, onSettled } from 'solid-js'

const CODE_LENGTH = 6

function normalizeRecoveryCode(value: string) {
  return value.toUpperCase()
}

function createInvalidFeedback() {
  const [focusedIndex, setFocusedIndex] = createSignal(0)
  const [invalidPulse, setInvalidPulse] = createSignal(0)
  const [statusMessage, setStatusMessage] = createSignal('')
  let invalidTimeout: ReturnType<typeof setTimeout> | null = null
  let skipClearOnNextValueChange = false

  onSettled(() => () => {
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
        <Repeat count={CODE_LENGTH}>
          {(index) => (
            <OTPField.Input
              class={[
                'm-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white',
                {
                  'border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400':
                    activeInvalidIndex() === index,
                  'border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white':
                    activeInvalidIndex() !== index,
                },
              ]}
              aria-label={index === 0 ? undefined : \`Character \${index + 1} of \${CODE_LENGTH}\`}
              onFocus={() => {
                setFocusedIndex(index)
              }}
            />
          )}
        </Repeat>
      </OTPField.Root>
      <p id={descriptionId} class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Letters and digits only. Letters are converted to uppercase.
      </p>
      <span aria-live="polite" class="sr-only">
        {statusMessage()}
      </span>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Repeat, createSignal, createUniqueId, onSettled } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CODE_LENGTH</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 6</span></span>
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
<span class="line"><span class="__shiki_27bdsv">  onSettled</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Repeat</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">OTPField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span></span>
<span class="line"><span class="__shiki_141hbl">                'm-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                {</span></span>
<span class="line"><span class="__shiki_141hbl">                  'border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400'</span><span class="__shiki_1zt9fc">:</span></span>
<span class="line"><span class="__shiki_27bdsv">                    activeInvalidIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> index,</span></span>
<span class="line"><span class="__shiki_141hbl">                  'border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white'</span><span class="__shiki_1zt9fc">:</span></span>
<span class="line"><span class="__shiki_27bdsv">                    activeInvalidIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1zt9fc"> index,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                },</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`Character \${</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_141hbl">} of \${</span><span class="__shiki_1xjoh3">CODE_LENGTH</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onFocus</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                setFocusedIndex</span><span class="__shiki_1zt9fc">(index)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Repeat</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">OTPField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">descriptionId</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Letters and digits only. Letters are converted to uppercase.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> aria-live</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"polite"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_27bdsv">statusMessage</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`masked-entry`,children:`Masked entry`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`mask`}),` when the code should be obscured while it is being typed.`]}),`
`,t(s,{preview:t(Ae,{}),title:`OTPFieldPassword.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(X.Root,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t(X.Input,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t(X.Separator,{})]})}function Fe(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Pe,e)})):Pe(e)}function Ie(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Z=e=>t(Fe,Object.assign({frontmatter:Q,headings:$,routePath:`/components/otp-field`,path:`components/otp-field/index`},e)),Le={info:{title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`},metadata:{title:`OTP Field — @subf/ui`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,meta:[{property:`og:title`,content:`OTP Field — @subf/ui`},{property:`og:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{property:`og:url`,content:`https://ui.subf.dev/components/otp-field`},{name:`twitter:title`,content:`OTP Field — @subf/ui`},{name:`twitter:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/otp-field`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/otp-field`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/otp-field.md`}]}},Q={title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,package:`@subf/ui/otp-field`,baseUi:`https://base-ui.com/react/components/otp-field`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling an OTP field`,slug:`labeling-an-otp-field`},{depth:3,text:`Submitting on completion`,slug:`submitting-on-completion`},{depth:3,text:`Alphanumeric verification codes`,slug:`alphanumeric-verification-codes`},{depth:3,text:`Grouped layouts`,slug:`grouped-layouts`},{depth:3,text:`Custom normalization`,slug:`custom-normalization`},{depth:3,text:`Masked entry`,slug:`masked-entry`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Separator`,slug:`separator`}];export{Z as default,Q as frontmatter,$ as headings,Le as route};