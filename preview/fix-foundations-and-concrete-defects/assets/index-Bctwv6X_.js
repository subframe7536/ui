import{c as e,o as t,s as n,t as r}from"./mdx-components-h6bad-y3.js";import{$ as i,D as a,K as o,M as s,N as c,Nt as l,Q as u,U as d,X as f,at as p,et as m,g as h,h as g,lt as _,pt as v,q as y,rt as b,ut as ee,w as x,z as S}from"./base-C12oLAEZ.js";import{t as C}from"./createTypes-vkIhx68h.js";import{$t as w,Ar as te,Cr as ne,Et as T,Gt as E,Ir as re,Jt as ie,Or as ae,Ot as oe,Pr as D,Ut as se,Wt as ce,Xt as le,Yn as ue,Zt as de,dr as O,gr as fe,hr as k,mr as A,qn as pe,tn as me,ut as j}from"./DocsLayout-07muur_N.js";import{t as M}from"./Separator-WfQ-4kOy.js";var N={numeric:{slotPattern:String.raw`\d{1}`,getRootPattern:e=>`\\d{${e}}`,regexp:/[^\d]/g,inputMode:`numeric`},alpha:{slotPattern:`[a-zA-Z]{1}`,getRootPattern:e=>`[a-zA-Z]{${e}}`,regexp:/[^a-zA-Z]/g,inputMode:`text`},alphanumeric:{slotPattern:`[a-zA-Z0-9]{1}`,getRootPattern:e=>`[a-zA-Z0-9]{${e}}`,regexp:/[^a-zA-Z0-9]/g,inputMode:`text`}};function he(e){return e===`none`?null:N[e]}function P(e){return(e??``).replaceAll(/\s/g,``)}function F(e,t){return t?e.replace(t.regexp,``):e}function ge(e,t,n,r){let i=P(e),a=he(n),o=F(i,a),s=i.length>o.length;if(r){let e=r(o);s||=o.length>e.length,o=F(e,a),s||=e.length>o.length}let c=t<0?0:t,l=Array.from(o);return[l.slice(0,c).join(``),s||l.length>c]}function I(e,t,n,r){return ge(e,t,n,r)[0]}function _e(e,t,n,r,i,a){let o=I(n,r,i,a);return I(`${e.slice(0,t)}${o}${e.slice(t+o.length)}`,r,i,a)}function L(e,t){return t<0||t>=e.length?e:`${e.slice(0,t)}${e.slice(t+1)}`}var[ve,ye]=re(`OTPFieldRoot`),R=`input-paste`,be={top:0,left:0,"pointer-events":`none`};function xe(e,t){return!e||!(t instanceof Node)?!1:e.contains(t)}function z(e){let t=se(!0),n=w(),r=le(),o=()=>!!(t.disabled()||e.disabled),s=()=>!!e.readOnly,c=()=>!!e.required,d=()=>!!e.mask,p=()=>!!e.autoSubmit,h=()=>e.autoComplete??`one-time-code`,g=()=>e.validationType??`numeric`,v=()=>e.length,x=()=>t.name()??e.name,S=()=>e.form,C=()=>e.normalizeValue,E=()=>e.value!==void 0,[re,D]=b(l(()=>e.defaultValue??``)),ue=()=>E()?e.value??``:re(),A=i(()=>I(ue(),v(),g(),C())),j=()=>A()!==``,M=()=>N()&&A().length===v(),N=()=>Number.isInteger(v())&&v()>0,P=()=>he(g()),F=()=>P()?.slotPattern,L=()=>P()?.getRootPattern(v()),ye=()=>e.inputMode??P()?.inputMode,[R,z]=b(null),[B,Se]=b(null),V=me(),Ce=()=>l(V.items).map(e=>l(e.element)).filter(e=>!!e),H=()=>{let e=V.items()[0];return e?e.element()??null:null},U=null,W=null,G=de({id:()=>e.id}),we=ie(()=>e[`aria-labelledby`],r.labelId,H,!0,G),Te=()=>e[`aria-labelledby`]===void 0||e[`aria-labelledby`]===null?we():void 0,Ee=()=>r.getAriaDescribedBy(e[`aria-describedby`]),[K,De]=b(e=>{let t=Math.max(v()-1,0),n=A().length;return e===void 0?Math.min(n,t):Math.min(e,n,t)}),[q,Oe]=b(!1),ke=()=>{let e=Math.max(v()-1,0);return q()?Math.min(K(),e):Math.min(A().length,e)},J,Ae=m(e=>{let t=ke();J!==void 0&&J!==t&&delete e[J],e[t]=!0,J=t},{}),je=e=>Ae[e]===!0;ce({field:t,enabled:()=>!o(),id:G,name:()=>e.name,value:A,getControlElement:()=>l(H),getValue:()=>l(A),onCleanup(){let e=l(B);e&&t.validation.getInputElement()===e&&t.validation.setInputElement(null)}}),t.hasProvider&&u(()=>j(),e=>{t.setFilled(e)}),u(()=>[A(),B()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let Y=e=>{let t=Ce();if(t.length===0)return;let n=t[ae(e,0,Math.max(t.length-1,0))];n&&(pe(n.ownerDocument)===n?n.value.length>0&&n.select():n.focus())},X=(e,t)=>{U={index:e,value:t}},Me=()=>{let e=l(B),t=l(H),n=l(R),r=l(S),i=e?.form??t?.form??null;if(r){let e=(n?.ownerDocument??document).getElementById(r);e?.tagName===`FORM`&&(i=e)}i&&typeof i.requestSubmit==`function`&&i.requestSubmit()},Ne=(t,n)=>{e.onValueComplete?.(t,n),l(p)&&Me()},Pe=l(A).length;u(()=>A(),e=>{let r=e.length<Pe;Pe=e.length,n.clearErrors(l(x)),t.hasProvider&&t.setDirty(e!==(l(t.validityData).initialValue??``)),t.validation.change(e);let i=U;if(i!=null&&(U=null,i.value===e&&Y(i.index)),r){let t=l(R),n=t?.ownerDocument??document,r=pe(n);r&&xe(t,r)&&Ce().indexOf(r)>e.length&&Y(e.length)}let a=W;a!=null&&(W=null,a.value===e&&Ne(e,a.eventDetails))},{defer:!0}),oe(()=>B()??H()??R(),r=>{if(l(E))return;let i=I(l(()=>e.defaultValue??``),l(v),l(g),l(C));if(i!==l(A)){let t=k(O.inputClear,r);if(e.onValueChange?.(i,t),t.isCanceled){r.preventDefault();return}}D(i),t.setDirty(i!==(l(t.validityData).initialValue??``)),t.setFilled(i!==``),n.clearErrors(l(x))});let Z=(e,t)=>{let n=l(v),r=l(g),i=l(C),[a,o]=ge(e,n,r,i);return[a,t!==void 0&&a!==``?_e(l(A),t,a,n,r,i):a,o]},Q=(t,n,r)=>{let i=l(v),a=l(A),o=I(t,i,l(g),l(C)),s=(n.reason===O.inputChange||n.reason===`input-paste`)&&o.length===i&&(a.length!==i||n.reason===`input-paste`)?fe(n.reason,n.event):null;return o===a?(s!=null&&Ne(o,s),null):(e.onValueChange?.(o,n),n.isCanceled?null:(s==null?o.length!==i&&(W=null):W={value:o,eventDetails:s},l(E)||D(o),r!==void 0&&X(r,o),o))},Fe=(t,n)=>{e.onValueInvalid?.(t,n)},Ie=(e,t)=>{let n=l(A),r=l(v);e>n.length?Y(Math.min(n.length,Math.max(r-1,0))):(De(e),t.currentTarget.value.length>0&&t.currentTarget.select())},Le=e=>{xe(l(R),e.relatedTarget)||(t.setTouched(!0),Oe(!1),t.setFocused(!1),l(t.validationMode)===`onBlur`&&t.validation.commit(l(A)))},Re=e=>{let t=G();if(t)return e===0?t:`${t}-${e+1}`},$=te(t.state,{get complete(){return M()},get disabled(){return o()},get filled(){return j()},get focused(){return q()},get length(){return v()},get readOnly(){return s()},get required(){return c()},get value(){return A()}}),ze=0,Be={activeIndex:ke,isActiveSlot:je,autoComplete:h,form:S,focusInput:Y,getInputId:Re,handleInputBlur:Le,handleInputFocus:Ie,inputMode:ye,inputAriaLabelledBy:Te,invalid:t.invalid,length:v,mask:d,pattern:F,reportValueInvalid:Fe,normalizeInput:Z,setFocused:Oe,setValue:Q,state:$,allocateSlotIndex:()=>ze++,registerInput:V.registerItem,getInputIndex:e=>V.items().indexOf(e)},Ve=e=>{if(e.defaultPrevented||l(o)||l(s))return;let t=e.currentTarget.value,[n,,r]=Z(t);r&&Fe(t,fe(O.inputChange,e));let i=Q(n,k(O.inputChange,e),n===``?void 0:n.length-1);if(i==null||i===``){let t=l(A);e.currentTarget.value!==t&&(e.currentTarget.value=t)}},He=e=>{e.defaultPrevented||l(H)?.focus()},Ue=ee(e,`ref`,`id`,`autoComplete`,`defaultValue`,`value`,`onValueChange`,`onValueComplete`,`form`,`length`,`autoSubmit`,`mask`,`inputMode`,`validationType`,`normalizeValue`,`disabled`,`readOnly`,`required`,`name`,`onValueInvalid`,`aria-describedby`,`aria-labelledby`);return f(ve,{value:Be,get children(){return[f(ne,_({defaultTag:`div`,state:$,role:`group`,get"aria-describedby"(){return Ee()},get"aria-labelledby"(){return we()},get"data-complete"(){return M()},get"data-disabled"(){return o()},get"data-readonly"(){return s()},get"data-required"(){return c()},get"data-valid"(){return $.valid===!0},get"data-invalid"(){return $.valid===!1},get"data-touched"(){return $.touched},get"data-dirty"(){return $.dirty},get"data-filled"(){return j()},get"data-focused"(){return q()}},Ue,{ref:[e.ref,e=>z(e)]})),f(y,{get when(){return N()},get children(){return f(T,{ref:e=>{t.validation.setInputElement(e),Se(e),e.value=l(A)},type:`text`,get id(){return a(()=>!(!G()||x()!==void 0&&x()!==null))()?`${G()}-hidden-input`:void 0},get form(){return S()},get name(){return x()},get value(){return A()},get autocomplete(){return h()},get inputmode(){return ye()},get minlength(){return v()},get maxlength(){return v()},get pattern(){return L()},get disabled(){return o()},get readonly(){return s()},get required(){return c()},"aria-hidden":`true`,tabindex:-1,get style(){return x()?void 0:be},onFocus:()=>Y(0),onInput:Ve,onChange:Ve,onInvalid:He})}})]}})}function B(e){let t=ye(),n=j(),[r,o]=b(null),s={element:()=>r()??void 0};u(()=>r(),e=>{if(e)return t.registerInput(s)});let c=!1;u(()=>({el:r(),idx:t.getInputIndex(s)}),({el:e,idx:n})=>{!e||n<0||c||(c=!0,e.defaultValue=l(()=>t.state.value)[n]??``)});let d=t.allocateSlotIndex(),p=i(()=>{let e=t.getInputIndex(s);return e>=0?e:d}),m=E(()=>t.state.disabled,r,t.setFocused),[h,g]=b(null),v=i(()=>t.state.value[p()]??``),y=()=>h()??v(),x=te(t.state,{get value(){return v()},get index(){return p()},get filled(){return v()!==``}}),S=()=>p()===0&&C()?void 0:e[`aria-label`],C=()=>(e[`aria-labelledby`]||void 0)??t.inputAriaLabelledBy();u(()=>[y(),r()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let w=null;function T(e,n,r){let i=l(t.length),a=l(()=>t.state.value),o=l(p),s=l(v),[c,u,d]=t.normalizeInput(e,o);if(d&&t.reportValueInvalid(e,fe(n,r)),c===``){n===O.inputChange&&(e===``?t.setValue(L(a,o),k(O.inputClear,r))==null&&s!==``&&(r.currentTarget.value=s):s===``?r.currentTarget.value=``:(r.currentTarget.value=s,r.currentTarget.select()));return}t.setValue(u,k(n,r),Math.min(o+c.length,i-1));let f=l(v);r.currentTarget.value!==f&&(r.currentTarget.value=f)}let re=e=>{e.defaultPrevented||l(()=>t.state.disabled)||(e.preventDefault(),t.focusInput(l(p)))},ie=e=>{e.defaultPrevented||l(()=>t.state.disabled)||(m(!0),t.handleInputFocus(l(p),e))},ae=e=>{e.defaultPrevented||t.handleInputBlur(e)},oe=()=>{ue()||g(l(v))},se=e=>{l(h)!==void 0&&l(h)!==null&&(g(null),!l(()=>t.state.disabled)&&!l(()=>t.state.readOnly)&&T(e.currentTarget.value,O.inputChange,e))},ce=e=>{if(!(e.defaultPrevented||l(()=>t.state.disabled)||l(()=>t.state.readOnly))){if(e.type===`change`&&w!=null){let t=l(y);if(w=null,e.currentTarget.value===t)return}e.type===`input`&&(w=e),l(h)!==void 0&&l(h)!==null?g(e.currentTarget.value):T(e.currentTarget.value,O.inputChange,e)}},le=e=>{if(e.defaultPrevented||l(()=>t.state.disabled)||l(h)!==void 0&&l(h)!==null)return;let r=l(t.length),i=l(()=>t.state.value),a=l(p),o=l(v),s=Math.max(r-1,0),c=Math.min(i.length,s),u=(e.ctrlKey||e.metaKey)&&!e.altKey,d=l(n)===`rtl`,f=d?`ArrowRight`:`ArrowLeft`,m=d?`ArrowLeft`:`ArrowRight`;if(e.key===f){e.preventDefault(),e.stopPropagation(),t.focusInput(u?0:Math.max(0,a-1));return}if(e.key===m){e.preventDefault(),e.stopPropagation(),t.focusInput(u?c:Math.min(s,a+1));return}if(e.key===`Home`||e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation(),t.focusInput(0);return}if(e.key===`End`||e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation(),t.focusInput(c);return}if(l(()=>t.state.readOnly))return;function g(n,r){t.setValue(n,k(O.keyboard,e),r)}if(e.key===`Backspace`&&u){e.preventDefault(),e.stopPropagation(),g(``,0);return}if(e.key===`Delete`){e.preventDefault(),e.stopPropagation(),g(L(i,a),a);return}let _=e.currentTarget.value,y=e.currentTarget.selectionStart===0&&e.currentTarget.selectionEnd===_.length;if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.length===1&&y&&o===e.key)e.preventDefault(),e.stopPropagation(),a<r-1&&t.focusInput(a+1);else if(e.key===`Backspace`){e.preventDefault(),e.stopPropagation();let t=Math.max(0,a-1);g(L(i,o===``?t:a),t)}},de=e=>{if(e.defaultPrevented||l(()=>t.state.disabled)||l(()=>t.state.readOnly))return;let n;try{n=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault(),T(n,R,e)},pe=t=>{D(e.ref,t),o(t)},me=t=>{A(t,e.onMouseDown,re)},M=t=>{A(t,e.onFocus,ie)},N=t=>{A(t,e.onBlur,ae)},he=t=>{A(t,e.onCompositionStart,oe)},P=t=>{A(t,e.onCompositionEnd,se)},F=t=>{A(t,e.onInput,ce)},ge=t=>{A(t,e.onChange,ce)},I=t=>{A(t,e.onKeyDown,le)},_e=t=>{A(t,e.onPaste,de)},ve=ee(e,`ref`,`aria-label`,`aria-labelledby`,`onMouseDown`,`onFocus`,`onBlur`,`onCompositionStart`,`onCompositionEnd`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return f(ne,_({defaultTag:`input`,state:x,get id(){return t.getInputId(p())},get value(){return y()},get type(){return t.mask()?`password`:`text`},get inputmode(){return t.inputMode()},get autocomplete(){return a(()=>p()===0)()?t.autoComplete():`off`},autocorrect:`off`,spellcheck:`false`,get enterkeyhint(){return p()===t.length()-1?`done`:`next`},get maxlength(){return a(()=>p()===0)()?t.length():void 0},get tabindex(){return t.isActiveSlot(p())?0:-1},get disabled(){return t.state.disabled},get form(){return t.form()},get pattern(){return t.pattern()},get readonly(){return t.state.readOnly},get required(){return t.state.required},get"aria-labelledby"(){return a(()=>S()===void 0||S()===null)()?C():void 0},get"aria-invalid"(){return!t.state.disabled&&t.invalid()?`true`:void 0},get"aria-label"(){return S()},get"data-complete"(){return x.complete},get"data-filled"(){return x.filled},get"data-disabled"(){return x.disabled},get"data-readonly"(){return x.readOnly},get"data-required"(){return x.required},get"data-valid"(){return x.valid===!0},get"data-invalid"(){return x.valid===!1},get"data-touched"(){return x.touched},get"data-dirty"(){return x.dirty},get"data-focused"(){return x.focused}},ve,{ref:pe,onMouseDown:me,onFocus:M,onBlur:N,onCompositionStart:he,onCompositionEnd:P,onInput:F,onChange:ge,onKeyDown:I,onPaste:_e}))}var Se=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Enter the 6-character code we sent to your device.`),V=6,Ce=Array.from({length:V},(e,t)=>t);function H(){let e=p(),t=`${e}-description`;var n=g(Se),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return c(r,`for`,e),x(n,f(z,{id:e,length:V,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:Ce,children:e=>f(B,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${V}`})})}}),a,o),c(s,`id`,t),n}var U=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Accept letters and numbers for backup codes such as <code class=font-mono>A7C9XZ</code>.`),W=6,G=Array.from({length:W},(e,t)=>t);function we(){let e=p(),t=`${e}-description`;var n=g(U),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return c(r,`for`,e),x(n,f(z,{id:e,length:W,validationType:`alphanumeric`,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:G,children:e=>f(B,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${W}`})})}}),a,o),c(s,`id`,t),n}var Te=S(`<div class="flex gap-2">`),Ee=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/>`),K=6,De=[0,1,2],q=[3,4,5];function Oe(){let e=p();var t=g(Ee),n=t.firstChild,r=n.nextSibling,[i,a]=h(r.nextSibling);return c(n,`for`,e),x(t,f(z,{id:e,length:K,class:`flex w-full items-center gap-2`,get children(){return[(()=>{var e=g(Te);return x(e,f(d,{each:De,children:e=>f(B,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${K}`})})),e})(),f(M,{class:`h-px w-4 bg-current text-neutral-950 dark:text-white`}),(()=>{var e=g(Te);return x(e,f(d,{each:q,children:e=>f(B,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":`Character ${e+1} of ${K}`})})),e})()]}}),i,a),t}var ke=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Access code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Use <code class=font-mono>mask</code> to obscure the code on shared screens.`),J=6,Ae=Array.from({length:J},(e,t)=>t);function je(){let e=p(),t=`${e}-description`;var n=g(ke),r=n.firstChild,i=r.nextSibling,[a,o]=h(i.nextSibling),s=a.nextSibling;return c(r,`for`,e),x(n,f(z,{id:e,length:J,mask:!0,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:Ae,children:e=>f(B,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${J}`})})}}),a,o),c(s,`id`,t),n}var Y=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Letters and digits only. Letters are converted to uppercase.</p><span aria-live=polite class=sr-only>`),X=6;function Me(e){return e.toUpperCase()}function Ne(){let[e,t]=b(0),[n,r]=b(0),[i,a]=b(``),o=null,s=!1;v(()=>()=>{o!==null&&clearTimeout(o)});function c(){o!==null&&(clearTimeout(o),o=null),r(0),a(``)}function l(){s?s=!1:c()}function u(e){s=!0,r(e=>e+1),a(`Unsupported characters were ignored from ${e}.`),o!==null&&clearTimeout(o),o=setTimeout(()=>{o=null,r(0)},400)}return{activeInvalidIndex:()=>n()>0?e():-1,invalidPulse:n,statusMessage:i,setFocusedIndex:t,handleValueChange:l,handleValueInvalid:u}}function Pe(){let e=p(),t=`${e}-description`,{activeInvalidIndex:n,handleValueChange:r,handleValueInvalid:i,setFocusedIndex:a,statusMessage:l}=Ne();var u=g(Y),d=u.firstChild,m=d.nextSibling,[_,v]=h(m.nextSibling),y=_.nextSibling,b=y.nextSibling;return c(d,`for`,e),x(u,f(z,{id:e,length:X,validationType:`alphanumeric`,normalizeValue:Me,onValueChange:r,onValueInvalid:i,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(o,{count:X,children:e=>f(B,{get class(){return[`m-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white`,{"border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400":n()===e,"border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white":n()!==e}]},"aria-label":e===0?void 0:`Character ${e+1} of ${X}`,onFocus:()=>{a(e)}})})}}),_,v),c(y,`id`,t),x(b,s(()=>l())),u}var Z=C("# OTP Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all OTP field parts and manages their state.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on). |\n| autoComplete | `string` | `'one-time-code'` | The input autocomplete attribute. Applied to the first slot and hidden validation input. |\n| form | `string` | - | A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document. |\n| length* | `number` | - | The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate. |\n| autoSubmit | `boolean` | `false` | Whether to submit the owning form when the OTP becomes complete. |\n| mask | `boolean` | `false` | Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type. |\n| inputMode | `JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']` | - | The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed. |\n| validationType | `OTPFieldRoot.ValidationType` | `'numeric'` | The type of input validation to apply to the OTP value. |\n| normalizeValue | `((value: string) => string)` | - | Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`. |\n| required | `boolean` | `false` | Whether the user must enter a value before submitting a form. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| readOnly | `boolean` | `false` | Whether the user should be unable to change the field value. |\n| name | `string` | - | Identifies the field when a form is submitted. |\n| value | `string` | - | The OTP value. |\n| defaultValue | `string` | - | The uncontrolled OTP value when the component is initially rendered. |\n| onValueChange | `((value: string, eventDetails: OTPFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value |\n| onValueInvalid | `((value: string, eventDetails: OTPFieldRoot.InvalidEventDetails) => void)` | - | Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization. |\n| onValueComplete | `((value: string, eventDetails: OTPFieldRoot.CompleteEventDetails) => void)` | - | Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted. |\n| class | `ClassValue \\| ((state: OTPFieldRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the OTP field contains at least one character. |\n| data-focused | - | Present when one of the OTP field inputs is focused. |\n\n### Input\n\nAn individual OTP character input.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: OTPFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldInputState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-filled | - | Present when the input contains a character. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-focused | - | Present when any OTP field input is focused. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator. |\n",[`Root`,`Input`,`Separator`]);function Q(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Ie(`Demo`,!0),o||Ie(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(H,{}),title:`OTPField.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,n(a.code,{children:`<label>`}),` element or the `,n(a.code,{children:`Field`}),` component. See `,n(a.a,{href:`#labeling-an-otp-field`,children:`Labeling an OTP field`}),` and the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and assemble them inside `,n(a.code,{children:`OTPField.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`labeling-an-otp-field`,children:`Labeling an OTP field`}),`
`,e(a.p,{children:[`Pass an `,n(a.code,{children:`id`}),` to `,n(a.code,{children:`<OTPField.Root>`}),` and use a native `,n(a.code,{children:`<label>`}),` with a matching `,n(a.code,{children:`for`}),`. Let the
first input use the field label, and add `,n(a.code,{children:`aria-label`}),` to the remaining inputs so assistive
technology can announce which slot is focused.`]}),`
`,e(a.p,{children:[`Optionally, add `,n(a.code,{children:`aria-describedby`}),` when supporting text should be announced with the field.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,n(a.h3,{id:`submitting-on-completion`,children:`Submitting on completion`}),`
`,e(a.p,{children:[`Pass `,n(a.code,{children:`autoSubmit`}),` to submit the owning form automatically when all slots are filled, or use
`,n(a.code,{children:`onValueComplete`}),` to react to completion without submitting.`]}),`
`,n(a.h3,{id:`alphanumeric-verification-codes`,children:`Alphanumeric verification codes`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`validationType="alphanumeric"`}),` for recovery, backup, or invite codes that mix letters and
numbers.`]}),`
`,n(s,{preview:n(we,{}),title:`OTPFieldAlphanumeric.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,n(a.h3,{id:`grouped-layouts`,children:`Grouped layouts`}),`
`,e(a.p,{children:[`Wrap subsets of inputs in your own layout elements and use `,n(a.code,{children:`<OTPField.Separator>`}),` when you
want the code presented in smaller visual chunks such as `,n(a.code,{children:`123-456`}),`.`]}),`
`,n(s,{preview:n(Oe,{}),title:`OTPFieldGrouped.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,n(a.h3,{id:`custom-normalization`,children:`Custom normalization`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`normalizeValue`}),` to normalize accepted values before state updates, such as converting
alphanumeric codes to uppercase. It runs after `,n(a.code,{children:`validationType`}),` filtering, and the result is filtered
against `,n(a.code,{children:`validationType`}),` again. Use `,n(a.code,{children:`validationType="none"`}),` when the normalizer should provide the
full validation rule.`]}),`
`,e(a.p,{children:[`Pair custom rules with `,n(a.code,{children:`inputMode`}),` for keyboard hints and `,n(a.code,{children:`onValueInvalid`}),` for rejected characters.`]}),`
`,n(s,{preview:n(Pe,{}),title:`OTPFieldCustomSanitize.tsx`,code:`import type { JSX } from '@solidjs/web'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,n(a.h3,{id:`masked-entry`,children:`Masked entry`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`mask`}),` when the code should be obscured while it is being typed.`]}),`
`,n(s,{preview:n(je,{}),title:`OTPFieldPassword.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { OTPField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/otp-field'</span></span>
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
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n(Z.Root,{}),`
`,n(a.h3,{id:`input`,children:`Input`}),`
`,n(Z.Input,{}),`
`,n(a.h3,{id:`separator`,children:`Separator`}),`
`,n(Z.Separator,{})]})}function Fe(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Q,e)})):Q(e)}function Ie(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Le=e=>n(Fe,Object.assign({frontmatter:$,headings:ze,routePath:`/components/otp-field`,path:`components/otp-field/index`},e)),Re={info:{title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`},metadata:{title:`OTP Field — @subf/ui`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,meta:[{property:`og:title`,content:`OTP Field — @subf/ui`},{property:`og:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{property:`og:url`,content:`https://ui.subf.dev/components/otp-field`},{name:`twitter:title`,content:`OTP Field — @subf/ui`},{name:`twitter:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/otp-field`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/otp-field`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/otp-field.md`}]}},$={title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,package:`@subf/ui/otp-field`,baseUi:`https://base-ui.com/react/components/otp-field`},ze=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling an OTP field`,slug:`labeling-an-otp-field`},{depth:3,text:`Submitting on completion`,slug:`submitting-on-completion`},{depth:3,text:`Alphanumeric verification codes`,slug:`alphanumeric-verification-codes`},{depth:3,text:`Grouped layouts`,slug:`grouped-layouts`},{depth:3,text:`Custom normalization`,slug:`custom-normalization`},{depth:3,text:`Masked entry`,slug:`masked-entry`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Separator`,slug:`separator`}];export{Le as default,$ as frontmatter,ze as headings,Re as route};