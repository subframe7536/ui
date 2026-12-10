import{a as e,o as t,s as n,t as r}from"./mdx-components-0FzZJA90.js";import{$ as i,D as a,K as o,M as s,Mt as c,N as l,Q as u,U as d,X as f,at as p,et as m,ft as h,g,h as _,lt as v,q as y,rt as b,ut as ee,w as x,z as S}from"./base-C_4yHkp8.js";import{t as C}from"./createTypes-ozkxzDB1.js";import{t as w}from"./create-context-provider-CgnPIOZx.js";import{n as te}from"./composite-ye-aYLde.js";import{n as T,t as E}from"./event-details-bAch4_7V.js";import{d as ne,g as re,h as ie,l as ae,p as oe,t as se,u as ce,v as le}from"./form-reset-CEkJDQB4.js";import{t as ue}from"./hidden-input-BN-Mp-GK.js";import{l as de,r as fe}from"./dom-DifoZGze.js";import{t as D}from"./reasons-9a1L_1WR.js";import{c as pe,o as me,t as he}from"./render-DMWPDRdO.js";import{n as ge}from"./direction-context-CRHtBqKp.js";import{r as O}from"./element-ref-B2qXosou.js";import{r as k}from"./events-DHwlgHyH.js";import{t as A}from"./Separator-DdfeWBMk.js";var j={numeric:{slotPattern:String.raw`\d{1}`,getRootPattern:e=>`\\d{${e}}`,regexp:/[^\d]/g,inputMode:`numeric`},alpha:{slotPattern:`[a-zA-Z]{1}`,getRootPattern:e=>`[a-zA-Z]{${e}}`,regexp:/[^a-zA-Z]/g,inputMode:`text`},alphanumeric:{slotPattern:`[a-zA-Z0-9]{1}`,getRootPattern:e=>`[a-zA-Z0-9]{${e}}`,regexp:/[^a-zA-Z0-9]/g,inputMode:`text`}};function _e(e){return e===`none`?null:j[e]}function M(e){return(e??``).replaceAll(/\s/g,``)}function N(e,t){return t?e.replace(t.regexp,``):e}function ve(e,t,n,r){let i=M(e),a=_e(n),o=N(i,a),s=i.length>o.length;if(r){let e=r(o);s||=o.length>e.length,o=N(e,a),s||=e.length>o.length}let c=t<0?0:t,l=Array.from(o);return[l.slice(0,c).join(``),s||l.length>c]}function P(e,t,n,r){return ve(e,t,n,r)[0]}function ye(e,t,n,r,i,a){let o=P(n,r,i,a);return P(`${e.slice(0,t)}${o}${e.slice(t+o.length)}`,r,i,a)}function F(e,t){return t<0||t>=e.length?e:`${e.slice(0,t)}${e.slice(t+1)}`}var[be,xe]=w(`OTPFieldRoot`),I=`input-paste`,Se={top:0,left:0,"pointer-events":`none`};function Ce(e,t){return!e||!(t instanceof Node)?!1:e.contains(t)}function L(e){let t=ae(!0),n=le(),r=ie(),o=()=>!!(t.disabled()||e.disabled),s=()=>!!e.readOnly,l=()=>!!e.required,d=()=>!!e.mask,p=()=>!!e.autoSubmit,h=()=>e.autoComplete??`one-time-code`,g=()=>e.validationType??`numeric`,_=()=>e.length,x=()=>t.name()??e.name,S=()=>e.form,C=()=>e.normalizeValue,w=()=>e.value!==void 0,[ne,de]=b(c(()=>e.defaultValue??``)),ge=()=>w()?e.value??``:ne(),O=i(()=>P(ge(),_(),g(),C())),k=()=>O()!==``,A=()=>j()&&O().length===_(),j=()=>Number.isInteger(_())&&_()>0,M=()=>_e(g()),N=()=>M()?.slotPattern,F=()=>M()?.getRootPattern(_()),xe=()=>e.inputMode??M()?.inputMode,[I,L]=b(null),[R,we]=b(null),z=te(),Te=()=>c(z.items).map(e=>c(e.element)).filter(e=>!!e),B=()=>{let e=z.items()[0];return e?e.element()??null:null},V=null,H=null,U=re({id:()=>e.id}),Ee=oe(()=>e[`aria-labelledby`],r.labelId,B,!0,U),De=()=>e[`aria-labelledby`]===void 0||e[`aria-labelledby`]===null?Ee():void 0,Oe=()=>r.getAriaDescribedBy(e[`aria-describedby`]),[W,ke]=b(Math.min(c(O).length,Math.max(c(()=>e.length)-1,0))),[G,Ae]=b(!1),je=()=>{let e=Math.max(_()-1,0);return G()?Math.min(W(),e):Math.min(O().length,e)},K,Me=m(e=>{let t=je();K!==void 0&&K!==t&&delete e[K],e[t]=!0,K=t},{}),Ne=e=>Me[e]===!0;ce({field:t,enabled:()=>!o(),id:U,name:()=>e.name,value:O,getControlElement:()=>c(B),getValue:()=>c(O),onCleanup(){let e=c(R);e&&t.validation.getInputElement()===e&&t.validation.setInputElement(null)}}),u(()=>k(),e=>{t.setFilled(e)}),u(()=>[O(),R()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let q=e=>{let t=Te();if(t.length===0)return;let n=t[me(e,0,Math.max(t.length-1,0))];n&&(fe(n.ownerDocument)===n?n.value.length>0&&n.select():n.focus())},J=(e,t)=>{V={index:e,value:t}},Pe=()=>{let e=c(R),t=c(B),n=c(I),r=c(S),i=e?.form??t?.form??null;if(r){let e=(n?.ownerDocument??document).getElementById(r);e?.tagName===`FORM`&&(i=e)}i&&typeof i.requestSubmit==`function`&&i.requestSubmit()},Fe=(t,n)=>{e.onValueComplete?.(t,n),c(p)&&Pe()},Ie=!1,Y=c(O).length;u(()=>O(),e=>{if(!Ie){Ie=!0,Y=e.length;return}let r=e.length<Y;Y=e.length,n.clearErrors(c(x)),t.setDirty(e!==(c(t.validityData).initialValue??``)),t.validation.change(e);let i=V;if(i!=null&&(V=null,i.value===e&&q(i.index)),r){let t=c(I),n=t?.ownerDocument??document,r=fe(n);r&&Ce(t,r)&&Te().indexOf(r)>e.length&&(q(e.length),ke(e.length))}let a=H;a!=null&&(H=null,a.value===e&&Fe(e,a.eventDetails))}),se(()=>R()??B()??I(),r=>{if(c(w))return;let i=P(c(()=>e.defaultValue??``),c(_),c(g),c(C));if(i!==c(O)){let t=E(D.inputClear,r);if(e.onValueChange?.(i,t),t.isCanceled){r.preventDefault();return}}de(i),t.setDirty(i!==(c(t.validityData).initialValue??``)),t.setFilled(i!==``),n.clearErrors(c(x))});let X=(e,t)=>{let n=c(_),r=c(g),i=c(C),[a,o]=ve(e,n,r,i);return[a,t!==void 0&&a!==``?ye(c(O),t,a,n,r,i):a,o]},Le=(t,n,r)=>{let i=c(_),a=c(O),o=P(t,i,c(g),c(C)),s=(n.reason===D.inputChange||n.reason===`input-paste`)&&o.length===i&&(a.length!==i||n.reason===`input-paste`)?T(n.reason,n.event):null;return o===a?(s!=null&&Fe(o,s),null):(e.onValueChange?.(o,n),n.isCanceled?null:(s==null?o.length!==i&&(H=null):H={value:o,eventDetails:s},c(w)||de(o),r!==void 0&&J(r,o),o))},Z=(t,n)=>{e.onValueInvalid?.(t,n)},Re=(e,t)=>{let n=c(O),r=c(_);e>n.length?q(Math.min(n.length,Math.max(r-1,0))):(ke(e),t.currentTarget.value.length>0&&t.currentTarget.select())},ze=e=>{Ce(c(I),e.relatedTarget)||(t.setTouched(!0),Ae(!1),t.setFocused(!1),c(t.validationMode)===`onBlur`&&t.validation.commit(c(O)))},Q=e=>{let t=U();if(t)return e===0?t:`${t}-${e+1}`},$=pe(t.state,{get complete(){return A()},get disabled(){return o()},get filled(){return k()},get focused(){return G()},get length(){return _()},get readOnly(){return s()},get required(){return l()},get value(){return O()}}),Be={activeIndex:je,isActiveSlot:Ne,autoComplete:h,form:S,focusInput:q,getInputId:Q,handleInputBlur:ze,handleInputFocus:Re,inputMode:xe,inputAriaLabelledBy:De,invalid:t.invalid,length:_,mask:d,pattern:N,reportValueInvalid:Z,normalizeInput:X,setFocused:Ae,setValue:Le,state:$,registerInput:z.registerItem,getInputIndex:e=>z.items().indexOf(e)},Ve=e=>{if(e.defaultPrevented||c(o)||c(s))return;let t=e.currentTarget.value,[n,,r]=X(t);r&&Z(t,T(D.inputChange,e));let i=Le(n,E(D.inputChange,e),n===``?void 0:n.length-1);if(i==null||i===``){let t=c(O);e.currentTarget.value!==t&&(e.currentTarget.value=t)}},He=e=>{e.defaultPrevented||c(B)?.focus()},Ue=ee(e,`ref`,`id`,`autoComplete`,`defaultValue`,`value`,`onValueChange`,`onValueComplete`,`form`,`length`,`autoSubmit`,`mask`,`inputMode`,`validationType`,`normalizeValue`,`disabled`,`readOnly`,`required`,`name`,`onValueInvalid`,`aria-describedby`,`aria-labelledby`);return f(be,{value:Be,get children(){return[f(he,v({defaultTag:`div`,state:$,role:`group`,get"aria-describedby"(){return Oe()},get"aria-labelledby"(){return Ee()},get"data-complete"(){return A()},get"data-disabled"(){return o()},get"data-readonly"(){return s()},get"data-required"(){return l()},get"data-valid"(){return $.valid===!0},get"data-invalid"(){return $.valid===!1},get"data-touched"(){return $.touched},get"data-dirty"(){return $.dirty},get"data-filled"(){return k()},get"data-focused"(){return G()}},Ue,{ref:[e.ref,e=>L(e)]})),f(y,{get when(){return j()},get children(){return f(ue,{ref:e=>{t.validation.setInputElement(e),we(e),e.value=c(O)},type:`text`,get id(){return a(()=>!(!U()||x()!==void 0&&x()!==null))()?`${U()}-hidden-input`:void 0},get form(){return S()},get name(){return x()},get value(){return O()},get autocomplete(){return h()},get inputmode(){return xe()},get minlength(){return _()},get maxlength(){return _()},get pattern(){return F()},get disabled(){return o()},get readonly(){return s()},get required(){return l()},"aria-hidden":`true`,tabindex:-1,get style(){return x()?void 0:Se},onFocus:()=>q(0),onInput:Ve,onChange:Ve,onInvalid:He})}})]}})}function R(e){let t=xe(),n=ge(),[r,o]=b(null),s={element:()=>r()??void 0};u(()=>r(),e=>{if(e)return t.registerInput(s)});let l=!1;u(()=>({el:r(),idx:t.getInputIndex(s)}),({el:e,idx:n})=>{!e||n<0||l||(l=!0,e.defaultValue=c(()=>t.state.value)[n]??``)});let d=i(()=>{let e=t.getInputIndex(s);return e>=0?e:0}),p=ne(()=>t.state.disabled,r,t.setFocused),[m,h]=b(null),g=i(()=>t.state.value[d()]??``),_=()=>m()??g(),y=pe(t.state,{get value(){return g()},get index(){return d()},get filled(){return g()!==``}}),x=()=>d()===0?void 0:e[`aria-label`],S=()=>(e[`aria-labelledby`]||void 0)??t.inputAriaLabelledBy();u(()=>[_(),r()],([e,t])=>{t&&t.value!==e&&(t.value=e)});let C=null;function w(e,n,r){let i=c(t.length),a=c(()=>t.state.value),o=c(d),s=c(g),[l,u,f]=t.normalizeInput(e,o);if(f&&t.reportValueInvalid(e,T(n,r)),l===``){n===D.inputChange&&(e===``?t.setValue(F(a,o),E(D.inputClear,r))==null&&s!==``&&(r.currentTarget.value=s):s===``?r.currentTarget.value=``:(r.currentTarget.value=s,r.currentTarget.select()));return}t.setValue(u,E(n,r),Math.min(o+l.length,i-1));let p=c(g);r.currentTarget.value!==p&&(r.currentTarget.value=p)}let te=e=>{e.defaultPrevented||c(()=>t.state.disabled)||(e.preventDefault(),t.focusInput(c(d)))},re=e=>{e.defaultPrevented||c(()=>t.state.disabled)||(p(!0),t.handleInputFocus(c(d),e))},ie=e=>{e.defaultPrevented||t.handleInputBlur(e)},ae=()=>{de()||h(c(g))},oe=e=>{c(m)!==void 0&&c(m)!==null&&(h(null),!c(()=>t.state.disabled)&&!c(()=>t.state.readOnly)&&w(e.currentTarget.value,D.inputChange,e))},se=e=>{if(!(e.defaultPrevented||c(()=>t.state.disabled)||c(()=>t.state.readOnly))){if(e.type===`change`&&C!=null){let t=c(_);if(C=null,e.currentTarget.value===t)return}e.type===`input`&&(C=e),c(m)!==void 0&&c(m)!==null?h(e.currentTarget.value):w(e.currentTarget.value,D.inputChange,e)}},ce=e=>{if(e.defaultPrevented||c(()=>t.state.disabled)||c(m)!==void 0&&c(m)!==null)return;let r=c(t.length),i=c(()=>t.state.value),a=c(d),o=c(g),s=Math.max(r-1,0),l=Math.min(i.length,s),u=(e.ctrlKey||e.metaKey)&&!e.altKey,f=c(n)===`rtl`,p=f?`ArrowRight`:`ArrowLeft`,h=f?`ArrowLeft`:`ArrowRight`;if(e.key===p){e.preventDefault(),e.stopPropagation(),t.focusInput(u?0:Math.max(0,a-1));return}if(e.key===h){e.preventDefault(),e.stopPropagation(),t.focusInput(u?l:Math.min(s,a+1));return}if(e.key===`Home`||e.key===`ArrowUp`){e.preventDefault(),e.stopPropagation(),t.focusInput(0);return}if(e.key===`End`||e.key===`ArrowDown`){e.preventDefault(),e.stopPropagation(),t.focusInput(l);return}if(c(()=>t.state.readOnly))return;function _(n,r){t.setValue(n,E(D.keyboard,e),r)}if(e.key===`Backspace`&&u){e.preventDefault(),e.stopPropagation(),_(``,0);return}if(e.key===`Delete`){e.preventDefault(),e.stopPropagation(),_(F(i,a),a);return}let v=e.currentTarget.value,y=e.currentTarget.selectionStart===0&&e.currentTarget.selectionEnd===v.length;if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.length===1&&y&&o===e.key)e.preventDefault(),e.stopPropagation(),a<r-1&&t.focusInput(a+1);else if(e.key===`Backspace`){e.preventDefault(),e.stopPropagation();let t=Math.max(0,a-1);_(F(i,o===``?t:a),t)}},le=e=>{if(e.defaultPrevented||c(()=>t.state.disabled)||c(()=>t.state.readOnly))return;let n;try{n=e.clipboardData?.getData(`text/plain`)??``}catch{return}e.preventDefault(),w(n,I,e)},ue=t=>{O(e.ref,t),o(t)},fe=t=>{k(t,e.onMouseDown,te)},me=t=>{k(t,e.onFocus,re)},A=t=>{k(t,e.onBlur,ie)},j=t=>{k(t,e.onCompositionStart,ae)},_e=t=>{k(t,e.onCompositionEnd,oe)},M=t=>{k(t,e.onInput,se)},N=t=>{k(t,e.onChange,se)},ve=t=>{k(t,e.onKeyDown,ce)},P=t=>{k(t,e.onPaste,le)},ye=ee(e,`ref`,`aria-label`,`aria-labelledby`,`onMouseDown`,`onFocus`,`onBlur`,`onCompositionStart`,`onCompositionEnd`,`onInput`,`onChange`,`onKeyDown`,`onPaste`);return f(he,v({defaultTag:`input`,state:y,get id(){return t.getInputId(d())},get value(){return _()},get type(){return t.mask()?`password`:`text`},get inputmode(){return t.inputMode()},get autocomplete(){return a(()=>d()===0)()?t.autoComplete():`off`},autocorrect:`off`,spellcheck:`false`,get enterkeyhint(){return d()===t.length()-1?`done`:`next`},get maxlength(){return a(()=>d()===0)()?t.length():void 0},get tabindex(){return t.isActiveSlot(d())?0:-1},get disabled(){return t.state.disabled},get form(){return t.form()},get pattern(){return t.pattern()},get readonly(){return t.state.readOnly},get required(){return t.state.required},get"aria-labelledby"(){return a(()=>x()===void 0||x()===null)()?S():void 0},get"aria-invalid"(){return!t.state.disabled&&t.invalid()?`true`:void 0},get"aria-label"(){return x()},get"data-complete"(){return y.complete},get"data-filled"(){return y.filled},get"data-disabled"(){return y.disabled},get"data-readonly"(){return y.readOnly},get"data-required"(){return y.required},get"data-valid"(){return y.valid===!0},get"data-invalid"(){return y.valid===!1},get"data-touched"(){return y.touched},get"data-dirty"(){return y.dirty},get"data-focused"(){return y.focused}},ye,{ref:ue,onMouseDown:fe,onFocus:me,onBlur:A,onCompositionStart:j,onCompositionEnd:_e,onInput:M,onChange:N,onKeyDown:ve,onPaste:P}))}var we=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Enter the 6-character code we sent to your device.`),z=6,Te=Array.from({length:z},(e,t)=>t);function B(){let e=p(),t=`${e}-description`;var n=_(we),r=n.firstChild,i=r.nextSibling,[a,o]=g(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(L,{id:e,length:z,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:Te,children:e=>f(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${z}`})})}}),a,o),l(s,`id`,t),n}var V=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Accept letters and numbers for backup codes such as <code class=font-mono>A7C9XZ</code>.`),H=6,U=Array.from({length:H},(e,t)=>t);function Ee(){let e=p(),t=`${e}-description`;var n=_(V),r=n.firstChild,i=r.nextSibling,[a,o]=g(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(L,{id:e,length:H,validationType:`alphanumeric`,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:U,children:e=>f(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${H}`})})}}),a,o),l(s,`id`,t),n}var De=S(`<div class="flex gap-2">`),Oe=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Verification code</label><!$><!/>`),W=6,ke=[0,1,2],G=[3,4,5];function Ae(){let e=p();var t=_(Oe),n=t.firstChild,r=n.nextSibling,[i,a]=g(r.nextSibling);return l(n,`for`,e),x(t,f(L,{id:e,length:W,class:`flex w-full items-center gap-2`,get children(){return[(()=>{var e=_(De);return x(e,f(d,{each:ke,children:e=>f(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${W}`})})),e})(),f(A,{class:`h-px w-4 bg-current text-neutral-950 dark:text-white`}),(()=>{var e=_(De);return x(e,f(d,{each:G,children:e=>f(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":`Character ${e+1} of ${W}`})})),e})()]}}),i,a),t}var je=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Access code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Use <code class=font-mono>mask</code> to obscure the code on shared screens.`),K=6,Me=Array.from({length:K},(e,t)=>t);function Ne(){let e=p(),t=`${e}-description`;var n=_(je),r=n.firstChild,i=r.nextSibling,[a,o]=g(i.nextSibling),s=a.nextSibling;return l(r,`for`,e),x(n,f(L,{id:e,length:K,mask:!0,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(d,{each:Me,children:e=>f(R,{class:`m-0 h-10 w-10 rounded-none border border-neutral-950 bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`,"aria-label":e===0?void 0:`Character ${e+1} of ${K}`})})}}),a,o),l(s,`id`,t),n}var q=S(`<div class="flex w-full max-w-80 flex-col items-start gap-1"><label class="text-sm font-bold text-neutral-950 dark:text-white">Recovery code</label><!$><!/><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Letters and digits only. Letters are converted to uppercase.</p><span aria-live=polite class=sr-only>`),J=6;function Pe(e){return e.toUpperCase()}function Fe(){let[e,t]=b(0),[n,r]=b(0),[i,a]=b(``),o=null,s=!1;h(()=>()=>{o!==null&&clearTimeout(o)});function c(){o!==null&&(clearTimeout(o),o=null),r(0),a(``)}function l(){s?s=!1:c()}function u(e){s=!0,r(e=>e+1),a(`Unsupported characters were ignored from ${e}.`),o!==null&&clearTimeout(o),o=setTimeout(()=>{o=null,r(0)},400)}return{activeInvalidIndex:()=>n()>0?e():-1,invalidPulse:n,statusMessage:i,setFocusedIndex:t,handleValueChange:l,handleValueInvalid:u}}function Ie(){let e=p(),t=`${e}-description`,{activeInvalidIndex:n,handleValueChange:r,handleValueInvalid:i,setFocusedIndex:a,statusMessage:c}=Fe();var u=_(q),d=u.firstChild,m=d.nextSibling,[h,v]=g(m.nextSibling),y=h.nextSibling,b=y.nextSibling;return l(d,`for`,e),x(u,f(L,{id:e,length:J,validationType:`alphanumeric`,normalizeValue:Pe,onValueChange:r,onValueInvalid:i,"aria-describedby":t,class:`flex w-full gap-2`,get children(){return f(o,{count:J,children:e=>f(R,{get class(){return[`m-0 h-10 w-10 rounded-none border bg-white dark:bg-neutral-950 text-center font-inherit text-base font-normal text-neutral-950 transition-colors focus:outline-2 focus:-outline-offset-1 dark:text-white`,{"border-red-700 focus:outline-red-700 dark:border-red-400 dark:focus:outline-red-400":n()===e,"border-neutral-950 focus:outline-neutral-950 dark:border-white dark:focus:outline-white":n()!==e}]},"aria-label":e===0?void 0:`Character ${e+1} of ${J}`,onFocus:()=>{a(e)}})})}}),h,v),l(y,`id`,t),x(b,s(()=>c())),u}var Y=C("# OTP Field\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all OTP field parts and manages their state.\nRenders a `<div>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| id | `string` | - | The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on). |\n| autoComplete | `string` | `'one-time-code'` | The input autocomplete attribute. Applied to the first slot and hidden validation input. |\n| form | `string` | - | A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document. |\n| length* | `number` | - | The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate. |\n| autoSubmit | `boolean` | `false` | Whether to submit the owning form when the OTP becomes complete. |\n| mask | `boolean` | `false` | Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type. |\n| inputMode | `JSX.InputHTMLAttributes<HTMLInputElement>['inputmode']` | - | The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed. |\n| validationType | `OTPFieldRoot.ValidationType` | `'numeric'` | The type of input validation to apply to the OTP value. |\n| normalizeValue | `((value: string) => string)` | - | Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`. |\n| required | `boolean` | `false` | Whether the user must enter a value before submitting a form. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| readOnly | `boolean` | `false` | Whether the user should be unable to change the field value. |\n| name | `string` | - | Identifies the field when a form is submitted. |\n| value | `string` | - | The OTP value. |\n| defaultValue | `string` | - | The uncontrolled OTP value when the component is initially rendered. |\n| onValueChange | `((value: string, eventDetails: OTPFieldRoot.ChangeEventDetails) => void)` | - | Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value |\n| onValueInvalid | `((value: string, eventDetails: OTPFieldRoot.InvalidEventDetails) => void)` | - | Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization. |\n| onValueComplete | `((value: string, eventDetails: OTPFieldRoot.CompleteEventDetails) => void)` | - | Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted. |\n| class | `ClassValue \\| ((state: OTPFieldRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-filled | - | Present when the OTP field contains at least one character. |\n| data-focused | - | Present when one of the OTP field inputs is focused. |\n\n### Input\n\nAn individual OTP character input.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: OTPFieldInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: OTPFieldInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, OTPFieldInputState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-complete | - | Present when all slots are filled. |\n| data-filled | - | Present when the input contains a character. |\n| data-disabled | - | Present when the OTP field is disabled. |\n| data-readonly | - | Present when the OTP field is readonly. |\n| data-required | - | Present when the OTP field is required. |\n| data-valid | - | Present when the OTP field is in a valid state (when wrapped in Field.Root). |\n| data-invalid | - | Present when the OTP field is in an invalid state (when wrapped in Field.Root). |\n| data-touched | - | Present when the OTP field has been touched (when wrapped in Field.Root). |\n| data-dirty | - | Present when the OTP field's value has changed (when wrapped in Field.Root). |\n| data-focused | - | Present when any OTP field input is focused. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator. |\n",[`Root`,`Input`,`Separator`]);function X(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(B,{}),title:`OTPField.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
`,t(s,{preview:t(Ee,{}),title:`OTPFieldAlphanumeric.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
`,t(s,{preview:t(Ae,{}),title:`OTPFieldGrouped.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
`,t(s,{preview:t(Ie,{}),title:`OTPFieldCustomSanitize.tsx`,code:`import type { JSX } from '@solidjs/web'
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
`,t(s,{preview:t(Ne,{}),title:`OTPFieldPassword.tsx`,code:`import { OTPField } from '@subf/ui/otp-field'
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
`,t(Y.Root,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t(Y.Input,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t(Y.Separator,{})]})}function Le(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Re=e=>t(Le,Object.assign({frontmatter:Q,headings:$,routePath:`/components/otp-field`,path:`components/otp-field/index`},e)),ze={info:{title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`},metadata:{title:`OTP Field — @subf/ui`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,meta:[{property:`og:title`,content:`OTP Field — @subf/ui`},{property:`og:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{property:`og:url`,content:`https://ui.subf.dev/components/otp-field`},{name:`twitter:title`,content:`OTP Field — @subf/ui`},{name:`twitter:description`,content:`A multi-slot input for entering one-time passcodes and verification codes.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/otp-field`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/otp-field`},{rel:`alternate`,href:`/preview/perf-runtime-hotpaths/components/otp-field.md`}]}},Q={title:`OTP Field`,description:`A multi-slot input for entering one-time passcodes and verification codes.`,section:`Components`,package:`@subf/ui/otp-field`,baseUi:`https://base-ui.com/react/components/otp-field`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling an OTP field`,slug:`labeling-an-otp-field`},{depth:3,text:`Submitting on completion`,slug:`submitting-on-completion`},{depth:3,text:`Alphanumeric verification codes`,slug:`alphanumeric-verification-codes`},{depth:3,text:`Grouped layouts`,slug:`grouped-layouts`},{depth:3,text:`Custom normalization`,slug:`custom-normalization`},{depth:3,text:`Masked entry`,slug:`masked-entry`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Separator`,slug:`separator`}];export{Re as default,Q as frontmatter,$ as headings,ze as route};