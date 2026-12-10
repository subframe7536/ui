import{a as e,o as t,s as n,t as r}from"./mdx-components-CvgYr8Q0.js";import{$ as i,D as a,M as o,N as s,Nt as c,O as l,Q as u,U as d,X as f,d as p,g as m,h,j as g,lt as _,m as v,rt as y,u as b,ut as x,w as S,z as C}from"./base-DZqkhlnf.js";import{t as w}from"./Form-DCTlfuCL.js";import{t as T}from"./createTypes-6Jaabf7X.js";import{$ as E,$n as D,At as O,Cr as k,Ft as A,Mt as j,Nt as M,Ot as N,Rt as P,Vt as ee,_r as te,_t as ne,dr as F,er as I,gr as L,hr as R,ht as re,rr as ie,un as ae,zt as oe}from"./DocsLayout-BNFBRMX-.js";import{t as se}from"./FieldDescription-DtY1VNO9.js";import{n as ce,t as z}from"./FieldRoot-CF0QPhZR.js";import{n as le}from"./FieldsetRootContext-DXBICv2R.js";var[ue,B]=k(`RatingRoot`);function de(e){return e===void 0||!Number.isFinite(e)?5:Math.max(1,Math.floor(e))}function V(e,t,n){if(e===void 0||!Number.isFinite(e)||e<=0)return 0;let r=R(e,0,t);return n?Math.round(r*2)/2:Math.round(r)}function H(e){let t=j(!0),n=le(!0),r=ee();oe({id:null});let o=L(()=>e.id,`rating`),s=i(()=>de(e.count)),l=()=>!!e.allowHalf,u=()=>!!e.allowClear,d=()=>e.orientation??`horizontal`,p=()=>!!(n?.disabled()||t.disabled()||e.disabled),m=()=>!!e.readOnly,h=()=>!!e.required,g=()=>t.name()??e.name,v=()=>e.form,[b,S]=y(void 0),[C,w]=y(null),[T,E]=y(null),[O,k]=y(null),[A,P]=ae({value:()=>e.value,defaultValue:()=>V(e.defaultValue,c(s),c(l)),onChange:(t,n)=>e.onValueChange?.(t,n)}),I=i(()=>V(A(),s(),l())),[se,ce]=y(null),z=i(()=>e.hoverValue===void 0?p()||m()?null:se():e.hoverValue===null?null:V(e.hoverValue,s(),l())),B=t=>{let n=t===null?null:V(t,c(s),c(l));Object.is(c(z),n)||(e.hoverValue===void 0&&ce(n),e.onHoverValueChange?.(n))},H=i(()=>{let e=z();return e===null?I():e}),U=new Set,fe=e=>(U.add(e),()=>{U.delete(e)}),W=e=>{let t=R(Math.round(e),1,c(s)),n;for(let e of U)if(c(e.index)===t&&!c(e.disabled)){n=c(e.element);break}n?.focus()},G=i(()=>{let e=O();if(e!==null&&e>=1&&e<=s())return e;let t=I();return t>0?R(Math.ceil(t),1,s()):1}),K=()=>{W(c(G))},q=(e,n,i,a)=>{let o=ie(n,i,a),s=P(e,o);return o.isCanceled||!s?!1:(t.setTouched(!0),r.clearErrors(c(g)),c(t.validationMode)===`onChange`&&t.validation.commit(e),!0)},J=(e,t,n,r)=>{if(c(p)||c(m))return!1;let i=V(e,c(s),c(l)),a=c(I);return c(u)&&(t===D.itemPress||t===D.keyboard)&&i===a&&a>0?q(0,D.clearPress,n,r):q(i,t,n,r)},Y=(e,t)=>c(p)||c(m)||!c(u)||c(I)===0?!1:q(0,D.clearPress,e,t);M({field:t,enabled:()=>!p(),id:o,name:()=>e.name,value:I,getControlElement:()=>C()??T(),getValue:()=>c(I)}),N({field:t,value:I,name:g,isFilled:e=>e>0,isDirty:(e,t)=>!Object.is(e,t)}),ne(()=>C()??T(),t=>{if(c(()=>e.value!==void 0))return;let n=V(c(()=>e.defaultValue),c(s),c(l)),i=ie(D.none,t);P(n,i),i.isCanceled?t.preventDefault():(B(null),r.clearErrors(c(g)))},v);let X=te(t.state,{get value(){return I()},get hoverValue(){return z()},get count(){return s()},get allowHalf(){return l()},get allowClear(){return u()},get orientation(){return d()},get disabled(){return p()},get readOnly(){return m()},get required(){return h()},get filled(){return I()>0}}),pe={state:X,rootId:o,labelId:b,setLabelId:S,value:I,hoverValue:z,displayValue:H,count:s,allowHalf:l,allowClear:u,orientation:d,disabled:p,readOnly:m,required:h,activeTabIndex:G,setFocusedIndex:k,setHoverValue:B,selectValue:J,clearValue:Y,registerItem:fe,focusItemByIndex:W,focusActiveItem:K,field:t},me=e=>{e.defaultPrevented||t.validation.commit(c(I))},he=x(e,`ref`,`id`,`value`,`defaultValue`,`onValueChange`,`hoverValue`,`onHoverValueChange`,`count`,`allowHalf`,`allowClear`,`orientation`,`disabled`,`readOnly`,`required`,`name`,`form`,`inputRef`);return f(ue,{value:pe,get children(){return[f(F,_({defaultTag:`div`,state:X,get id(){return e.id},get"data-orientation"(){return d()},get"data-disabled"(){return p()},get"data-readonly"(){return m()},get"data-required"(){return h()},get"data-valid"(){return X.valid===!0},get"data-invalid"(){return X.valid===!1},get"data-touched"(){return X.touched},get"data-dirty"(){return X.dirty},get"data-filled"(){return X.filled},get"data-focused"(){return X.focused}},he,{ref:[e.ref,e=>E(e)]})),f(re,{ref:[e.inputRef,e=>{t.validation.setInputElement(e),w(e)}],type:`text`,get name(){return g()},get form(){return v()},get value(){return a(()=>I()>0)()?String(I()):``},get disabled(){return p()},get readonly(){return m()},get required(){return h()},"aria-hidden":`true`,tabindex:-1,onFocus:K,onInvalid:me})]}})}function U(e){let t=P();return a(()=>a(()=>!!t.hasProvider)()?f(H,e):f(A,{get children(){return f(H,e)}}))}var fe=e=>{!e.defaultPrevented&&e.detail>1&&e.preventDefault()};function W(e){let{state:t,rootId:n,setLabelId:r,focusActiveItem:a}=B(),o=P(),s=i(()=>typeof e.id==`string`&&e.id?e.id:o.defaultLabelId??`${n()}-label`);u(()=>s(),e=>(r(e),o.setLabelId(e),()=>{r(void 0),o.setLabelId(void 0)}));let c=()=>{a()},l=x(e,`id`,`onClick`,`onMouseDown`);return f(F,_({defaultTag:`div`,state:t,get id(){return s()},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},l,{get onMouseDown(){return I(e.onMouseDown,fe)},get onClick(){return I(e.onClick,c)}}))}function G(e){let{state:t,labelId:n,value:r,count:i,allowHalf:a,allowClear:o,orientation:s,disabled:l,readOnly:u,required:d,setHoverValue:p,setFocusedIndex:m,selectValue:h,clearValue:g,focusItemByIndex:v,field:y}=B(),b=P(),S=le(!0),C=E(),{ariaInvalid:w,ariaDescribedBy:T}=O({validation:y.validation,disabled:l,stateInvalid:()=>t.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:b.getAriaDescribedBy}),k=()=>{c(l)||c(u)||p(null)},A=()=>{c(l)||y.setFocused(!0)},j=e=>{e.currentTarget.contains(e.relatedTarget)||(m(null),y.setFocused(!1),y.setTouched(!0),c(y.validationMode)===`onBlur`&&y.validation.commit(c(r)))},M=e=>{if(e.defaultPrevented||c(l)||c(u))return;let t=c(r),n=c(i),s=c(a),d=c(o),f=s?.5:1,p=d?0:f,m=c(C)===`rtl`,_;switch(e.key){case`ArrowRight`:{let e=m?-f:f;_=R(t+e,p,n);break}case`ArrowLeft`:{let e=m?f:-f;_=R(t+e,p,n);break}case`ArrowUp`:_=R(t+f,p,n);break;case`ArrowDown`:_=R(t-f,p,n);break;case`Home`:_=f;break;case`End`:_=n;break;case`Backspace`:case`Delete`:case`0`:d&&(e.preventDefault(),g(e,e.target),v(1));return;default:return}e.preventDefault(),_!==t&&h(_,D.keyboard,e,e.target),v(_>0?Math.ceil(_):1)},N=x(e,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onPointerLeave`,`onFocusIn`,`onFocusOut`,`onKeyDown`);return f(F,_({defaultTag:`div`,state:t,role:`radiogroup`,get"aria-orientation"(){return s()},get"aria-disabled"(){return l()?`true`:void 0},get"aria-readonly"(){return u()?`true`:void 0},get"aria-required"(){return d()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n()??b.labelId()??S?.legendId()},get"aria-describedby"(){return T()},get"aria-invalid"(){return w()},get"data-orientation"(){return s()},get"data-disabled"(){return l()},get"data-readonly"(){return u()},get"data-required"(){return d()},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},N,{get onPointerLeave(){return I(e.onPointerLeave,k)},get onFocusIn(){return I(e.onFocusIn,A)},get onFocusOut(){return I(e.onFocusOut,j)},get onKeyDown(){return I(e.onKeyDown,M)}}))}var[K,q]=k(`RatingItem`);function J(e){let{value:t,hoverValue:n,displayValue:r,count:i,allowHalf:a,orientation:o,disabled:s,readOnly:l,required:d,activeTabIndex:p,setFocusedIndex:m,setHoverValue:h,selectValue:g,registerItem:v}=B(),b=E(),[S,C]=y(void 0),w=()=>e.index,T=()=>!!(s()||e.disabled),O=()=>r()>=w(),k=()=>{if(!a())return!1;let e=r();return e>=w()-.5&&e<w()},A=()=>{let e=n();return e===null?!1:e>=w()||a()&&e>=w()-.5},j=()=>{let e=t();return e>w()-1&&e<=w()};u(()=>S(),e=>{if(e)return v({index:w,element:()=>e,disabled:T})});let M=(e,t)=>{let n=c(w);if(!c(a))return n;let r=t.getBoundingClientRect();return c(o)===`vertical`?r.height<=0?n:e.clientY-r.top<r.height/2?n-.5:n:r.width<=0?n:(c(b)===`rtl`?r.right-e.clientX:e.clientX-r.left)<r.width/2?n-.5:n},N=e=>{c(T)||c(l)||h(M(e,e.currentTarget))},P=e=>{if(e.defaultPrevented||c(T)||c(l))return;let r=M(e,e.currentTarget);g(r,D.itemPress,e,e.currentTarget),c(n)!==null&&h(c(t)===0?null:r),e.currentTarget.focus()},ee=()=>{c(T)||m(c(w))},te=e=>{e.defaultPrevented||c(T)||c(l)||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),g(c(w),D.keyboard,e,e.currentTarget))},ne=()=>{if(!T())return e.tabindex===void 0?w()===p()?0:-1:e.tabindex},L=()=>{if(e[`aria-label`]!==void 0||e[`aria-labelledby`]!==void 0)return e[`aria-label`];let t=w();return`${t} ${t===1?`star`:`stars`}`},R={get index(){return w()},get filled(){return O()},get half(){return k()},get highlighted(){return A()},get checked(){return j()},get disabled(){return T()},get readOnly(){return l()},get required(){return d()},get orientation(){return o()}},re=x(e,`ref`,`index`,`disabled`,`tabindex`,`aria-label`,`onPointerEnter`,`onPointerMove`,`onClick`,`onFocus`,`onKeyDown`);return f(K,{value:{state:R},get children(){return f(F,_({defaultTag:`span`,state:R,role:`radio`,get tabindex(){return ne()},get"aria-checked"(){return j()?`true`:`false`},get"aria-disabled"(){return T()?`true`:void 0},get"aria-readonly"(){return l()?`true`:void 0},get"aria-setsize"(){return i()},get"aria-posinset"(){return w()},get"aria-label"(){return L()},get"data-filled"(){return O()},get"data-half"(){return k()},get"data-highlighted"(){return A()},get"data-checked"(){return j()},get"data-disabled"(){return T()},get"data-readonly"(){return l()},get"data-required"(){return d()},get"data-orientation"(){return o()}},re,{ref:[e.ref,e=>C(e)],get onPointerEnter(){return I(e.onPointerEnter,N)},get onPointerMove(){return I(e.onPointerMove,N)},get onClick(){return I(e.onClick,P)},get onFocus(){return I(e.onFocus,ee)},get onKeyDown(){return I(e.onKeyDown,te)}}))}})}function Y(e){let{state:t}=q();return f(F,_({defaultTag:`span`,state:t,"aria-hidden":`true`,get"data-filled"(){return t.filled},get"data-half"(){return t.half},get"data-highlighted"(){return t.highlighted},get"data-checked"(){return t.checked},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-orientation"(){return t.orientation}},e))}function X(e){let{state:t}=B(),n=()=>typeof e.children==`function`?e.children(t.value,t):e.children===void 0?String(t.value):e.children,r=x(e,`aria-live`,`children`);return f(F,_({defaultTag:`output`,state:t,get"aria-live"(){return e[`aria-live`]??`off`},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},r,{get children(){return n()}}))}var pe=C(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),me=C(`<svg width=22 height=22 viewBox="0 0 24 24"fill=currentColor aria-hidden=true class="block shrink-0"><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),he=[1,2,3,4,5];function ge(){return f(U,{defaultValue:3,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(pe),t=e.firstChild,[n,r]=m(t.nextSibling),i=n.nextSibling,[a,o]=m(i.nextSibling);return S(e,f(W,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Rate this component`}),n,r),S(e,f(X,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e} / ${t.count}`}),a,o),e})(),f(G,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:he,children:e=>f(J,{index:e,class:`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Y,{class:`inline-flex items-center justify-center`,get children(){return f(_e,{})}})}})})}})]}})}function _e(){return h(me)}var ve=C(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),ye=C(`<div class="flex items-center gap-3"><!$><!/><button type=button class="inline-flex h-7 cursor-pointer items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Clear`),be=C(`<div class="flex flex-col items-start gap-2"><!$><!/><p class="m-0 text-xs text-neutral-600 dark:text-neutral-400">Click the selected star again or press Backspace, Delete, or 0 to clear.`),xe=C(`<svg width=22 height=22 viewBox="0 0 24 24"fill=currentColor aria-hidden=true class="block shrink-0"><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Se=[1,2,3,4,5];function Ce(){let[e,t]=y(3);var n=h(be),r=n.firstChild,[i,a]=m(r.nextSibling);return S(n,f(U,{get value(){return e()},onValueChange:t,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(ve),t=e.firstChild,[n,r]=m(t.nextSibling),i=n.nextSibling,[a,o]=m(i.nextSibling);return S(e,f(W,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Clearable rating`}),n,r),S(e,f(X,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>e===0?`Not rated`:`${e} / ${t.count}`}),a,o),e})(),(()=>{var n=h(ye),r=n.firstChild,[i,a]=m(r.nextSibling),o=i.nextSibling;return S(n,f(G,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:Se,children:e=>f(J,{index:e,class:`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Y,{class:`inline-flex items-center justify-center`,get children(){return f(we,{})}})}})})}}),i,a),o._$$click=()=>t(0),v(()=>e()===0,e=>{s(o,`disabled`,e)}),g(),n})()]}}),i,a),n}function we(){return h(xe)}p([`click`]);var Te=C(`<div class="flex items-center gap-2"><button type=submit class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white">Submit</button><button type=reset class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Reset</button><!$><!/>`),Ee=C(`<div class="flex flex-col items-start gap-6"><div class="flex flex-col items-start gap-1.5"><span class="text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">Read-only summary</span><!$><!/></div><!$><!/>`),De=C(`<span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),Oe=C(`<span class="text-xs font-mono text-neutral-600 dark:text-neutral-400">Submitted: <!$><!/>`),ke=C(`<svg width=20 height=20 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Ae=[1,2,3,4,5];function je(){let[e,t]=y(null);var n=h(Ee),r=n.firstChild,i=r.firstChild.nextSibling,[s,c]=m(i.nextSibling),l=r.nextSibling,[u,p]=m(l.nextSibling);return S(r,f(U,{defaultValue:4.5,allowHalf:!0,readOnly:!0,class:`flex items-center gap-2`,get children(){return[f(G,{"aria-label":`Average customer rating`,class:`inline-flex items-center gap-0.5`,get children(){return f(d,{each:Ae,children:e=>f(J,{index:e,class:`group relative inline-flex h-5 w-5 items-center justify-center`,get children(){return f(Y,{class:`relative inline-flex h-5 w-5 items-center justify-center`,get children(){return[f(Z,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=h(De);return S(e,f(Z,{class:`shrink-0`})),e})()]}})}})})}}),f(X,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e.toFixed(1)} / ${t.count}`})]}}),s,c),S(n,f(w,{onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(String(n.get(`reviewRating`)??``))},onReset:()=>t(null),class:`flex flex-col items-start gap-3`,get children(){return[f(z,{name:`reviewRating`,class:`flex flex-col items-start gap-1.5`,get children(){return[f(ce,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Your review rating`}),f(U,{defaultValue:4,required:!0,get children(){return f(G,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:Ae,children:e=>f(J,{index:e,class:`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none text-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Y,{class:`inline-flex items-center justify-center`,get children(){return f(Z,{})}})}})})}})}}),f(se,{class:`text-xs text-neutral-600 dark:text-neutral-400`,children:`Select a score and submit or reset the form.`})]}}),(()=>{var t=h(Te),n=t.firstChild.nextSibling.nextSibling,[r,i]=m(n.nextSibling);return S(t,o((()=>{var t=a(()=>e()!==null);return()=>t()?(()=>{var t=h(Oe),n=t.firstChild.nextSibling,[r,i]=m(n.nextSibling);return S(t,o(()=>e()),r,i),t})():void 0})()),r,i),t})()]}}),u,p),n}function Z(e){var t=h(ke);return v(()=>l([`block shrink-0`,e.class]),(e,n)=>{b(t,e,n)}),t}var Me=C(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),Ne=C(`<span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),Pe=C(`<svg width=24 height=24 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Fe=[1,2,3,4,5];function Ie(){let[e,t]=y(3.5),[n,r]=y(null),i=()=>`${(n()??e()).toFixed(1)} / 5.0`;return f(U,{get value(){return e()},onValueChange:t,get hoverValue(){return n()},onHoverValueChange:r,allowHalf:!0,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(Me),t=e.firstChild,[n,r]=m(t.nextSibling),a=n.nextSibling,[o,s]=m(a.nextSibling);return S(e,f(W,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Half-star precision`}),n,r),S(e,f(X,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,get children(){return i()}}),o,s),e})(),f(G,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:Fe,children:e=>f(J,{index:e,class:`group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(Y,{class:`relative inline-flex h-6 w-6 items-center justify-center`,get children(){return[f(Le,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=h(Ne);return S(e,f(Le,{class:`shrink-0`})),e})()]}})}})})}})]}})}function Le(e){var t=h(Pe);return v(()=>l([`block shrink-0`,e.class]),(e,n)=>{b(t,e,n)}),t}var Q=T(`# Rating

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the rating component and manages shared state and form integration.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`number\` | - | The controlled rating value (\`0\` represents no rating). To render an uncontrolled rating, use the \`defaultValue\` prop instead. |
| defaultValue | \`number\` | \`0\` | The uncontrolled initial rating value. To render an uncontrolled rating, use the \`value\` prop instead. |
| onValueChange | \`((value: number, eventDetails: RatingRoot.ChangeEventDetails) => void)\` | - | Callback fired when the rating value changes. |
| hoverValue | \`number \\| null\` | - | The controlled hover preview value, or \`null\` when no item is hovered. |
| onHoverValueChange | \`((value: number \\| null) => void)\` | - | Callback fired when the hovered preview value changes. |
| count | \`number\` | \`5\` | The total number of rating items. |
| allowHalf | \`boolean\` | \`false\` | Whether half-unit (0.5) ratings are allowed. |
| allowClear | \`boolean\` | \`false\` | Whether clicking the active rating or pressing Backspace/Delete/0 clears the value to \`0\`. |
| orientation | \`Orientation\` | \`'horizontal'\` | The orientation of the rating control. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| readOnly | \`boolean\` | \`false\` | Whether the user should be unable to change the rating value. |
| required | \`boolean\` | \`false\` | Whether a non-zero rating is required before submitting a form. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| form | \`string\` | - | Identifies the form that owns the hidden input. Useful when the rating is rendered outside the form. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden input element. |
| class | \`ClassValue \\| ((state: RatingRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating component. |
| data-disabled | - | Present when the rating component is disabled. |
| data-readonly | - | Present when the rating component is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-filled | - | Present when the rating has a non-zero value. |
| data-valid | - | Present when the rating is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the rating is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the rating has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the rating's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the rating is focused (when wrapped in Field.Root). |

### Label

An accessible label that is automatically associated with the rating control.
Renders a \`<div>\` element.

**Label Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: RatingLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingLabelState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Label Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating component. |
| data-disabled | - | Present when the rating component is disabled. |
| data-readonly | - | Present when the rating component is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-filled | - | Present when the rating has a non-zero value. |
| data-valid | - | Present when the rating is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the rating is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the rating has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the rating's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the rating is focused (when wrapped in Field.Root). |

### Control

The interactive radiogroup container for rating items, managing pointer hover preview
and keyboard navigation.
Renders a \`<div>\` element.

**Control Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: RatingControlState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingControlState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingControlState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Control Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating control. |
| data-disabled | - | Present when the rating control is disabled. |
| data-readonly | - | Present when the rating control is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-filled | - | Present when the rating has a non-zero value. |
| data-valid | - | Present when the rating is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the rating is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the rating has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the rating's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the rating is focused (when wrapped in Field.Root). |

### Item

An individual interactive rating unit (such as a star).
Renders a \`<span>\` element with \`role="radio"\`.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| index* | \`number\` | - | The 1-based index of this rating item (from \`1\` to \`count\`). |
| disabled | \`boolean\` | \`false\` | Whether this rating item should ignore user interaction. |
| class | \`ClassValue \\| ((state: RatingItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-filled | - | Present when the rating item is fully filled. |
| data-half | - | Present when the rating item is half-filled. |
| data-highlighted | - | Present when the rating item is highlighted by an active hover preview. |
| data-checked | - | Present when the committed rating value corresponds to this item. |
| data-disabled | - | Present when the rating item is disabled. |
| data-readonly | - | Present when the rating item is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating control. |

### ItemIndicator

Renders the visual indicator for a rating item, reflecting its filled, half,
highlighted, and checked states via data attributes.
Renders a \`<span>\` element.

**ItemIndicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: RatingItemIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingItemIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingItemIndicatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ItemIndicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-filled | - | Present when the rating item is fully filled. |
| data-half | - | Present when the rating item is half-filled. |
| data-highlighted | - | Present when the rating item is highlighted by an active hover preview. |
| data-checked | - | Present when the committed rating value corresponds to this item. |
| data-disabled | - | Present when the rating item is disabled. |
| data-readonly | - | Present when the rating item is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating control. |

### Value

Displays the current rating value as text or via a custom render callback.
Renders an \`<output>\` element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element \\| ((value: number, state: RatingValueState) => JSX.Element)\` | - | Custom render function or static children for displaying the current rating value. When omitted, renders the numeric rating value as text. |
| class | \`ClassValue \\| ((state: RatingValueState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RatingValueState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RatingValueState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Value Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the rating component. |
| data-disabled | - | Present when the rating component is disabled. |
| data-readonly | - | Present when the rating component is read-only. |
| data-required | - | Present when a rating value is required before submitting a form. |
| data-filled | - | Present when the rating has a non-zero value. |
| data-valid | - | Present when the rating is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the rating is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the rating has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the rating's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the rating is focused (when wrapped in Field.Root). |
`,[`Root`,`Label`,`Control`,`Item`,`ItemIndicator`,`Value`]);function Re(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Be(`Demo`,!0),o||Be(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Rating is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(ge,{}),title:`Rating.tsx`,code:`import { Rating } from '@subf/ui/rating'
import { For } from 'solid-js'

const ITEMS = [1, 2, 3, 4, 5] as const

export function RatingBasicDemo() {
  return (
    <Rating.Root defaultValue={3} class="flex flex-col items-start gap-2">
      <div class="flex items-center gap-3">
        <Rating.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
          Rate this component
        </Rating.Label>
        <Rating.Value class="text-xs font-mono text-neutral-600 dark:text-neutral-400">
          {(value, state) => \`\${value} / \${state.count}\`}
        </Rating.Value>
      </div>
      <Rating.Control class="inline-flex items-center gap-1">
        <For each={ITEMS}>
          {(index) => (
            <Rating.Item
              index={index}
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"
            >
              <Rating.ItemIndicator class="inline-flex items-center justify-center">
                <StarIcon />
              </Rating.ItemIndicator>
            </Rating.Item>
          )}
        </For>
      </Rating.Control>
    </Rating.Root>
  )
}

function StarIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RatingBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Rate this component</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-mono text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">} / \${</span><span class="__shiki_1zt9fc">state</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">              index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StarIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"22"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"22"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Accessible naming`}),`: Use `,t(a.code,{children:`Rating.Label`}),` or wrap `,t(a.code,{children:`Rating.Root`}),` inside `,t(a.code,{children:`Field.Root`}),` with `,t(a.code,{children:`Field.Label`}),` so `,t(a.code,{children:`Rating.Control`}),` receives an automatic `,t(a.code,{children:`aria-labelledby`}),` association. For standalone read-only displays without a visible label, provide `,t(a.code,{children:`aria-label`}),` on `,t(a.code,{children:`Rating.Control`}),`.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Half-star precision`}),`: Enable `,t(a.code,{children:`allowHalf`}),` to support `,t(a.code,{children:`0.5`}),` increments via pointer position (RTL- and orientation-aware) and keyboard arrow stepping. Style full and half states with `,t(a.code,{children:`data-filled`}),` and `,t(a.code,{children:`data-half`}),`.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Clearing ratings`}),`: Enable `,t(a.code,{children:`allowClear`}),` to let users reset the rating back to `,t(a.code,{children:`0`}),` by clicking the currently selected value or pressing `,t(a.code,{children:`Backspace`}),`, `,t(a.code,{children:`Delete`}),`, or `,t(a.code,{children:`0`}),`.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Form submission & reset`}),`: Pass `,t(a.code,{children:`name`}),` (or nest inside `,t(a.code,{children:`Field.Root`}),` with `,t(a.code,{children:`name`}),`) to submit the selected rating via the built-in hidden input and restore `,t(a.code,{children:`defaultValue`}),` on native `,t(a.code,{children:`<form>`}),` reset.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Rating.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_1zt9fc">>Rating&#x3C;/</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">].</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">>★&#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      ))</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Rating } from '@subf/ui/rating'

export default () => (
  <Rating.Root defaultValue={3} count={5}>
    <Rating.Label>Rating</Rating.Label>
    <Rating.Control>
      {[1, 2, 3, 4, 5].map((index) => (
        <Rating.Item index={index}>
          <Rating.ItemIndicator>★</Rating.ItemIndicator>
        </Rating.Item>
      ))}
    </Rating.Control>
    <Rating.Value />
  </Rating.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`half-star-precision`,children:`Half-star precision`}),`
`,n(a.p,{children:[`Enable `,t(a.code,{children:`allowHalf`}),` for `,t(a.code,{children:`0.5`}),` increments with controlled `,t(a.code,{children:`value`}),` and `,t(a.code,{children:`hoverValue`}),` preview.`]}),`
`,t(s,{preview:t(Ie,{}),title:`RatingHalf.tsx`,code:`import { Rating } from '@subf/ui/rating'
import { createSignal, For } from 'solid-js'

const ITEMS = [1, 2, 3, 4, 5] as const

export function RatingHalfDemo() {
  const [value, setValue] = createSignal(3.5)
  const [hoverValue, setHoverValue] = createSignal<number | null>(null)

  const activeLabel = () => {
    const active = hoverValue() ?? value()
    return \`\${active.toFixed(1)} / 5.0\`
  }

  return (
    <Rating.Root
      value={value()}
      onValueChange={setValue}
      hoverValue={hoverValue()}
      onHoverValueChange={setHoverValue}
      allowHalf
      allowClear
      class="flex flex-col items-start gap-2"
    >
      <div class="flex items-center gap-3">
        <Rating.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
          Half-star precision
        </Rating.Label>
        <Rating.Value class="text-xs font-mono text-neutral-600 dark:text-neutral-400">
          {activeLabel()}
        </Rating.Value>
      </div>
      <Rating.Control class="inline-flex items-center gap-1">
        <For each={ITEMS}>
          {(index) => (
            <Rating.Item
              index={index}
              class="group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
            >
              <Rating.ItemIndicator class="relative inline-flex h-6 w-6 items-center justify-center">
                <StarIcon class="text-neutral-300 dark:text-neutral-700" />
                <span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">
                  <StarIcon class="shrink-0" />
                </span>
              </Rating.ItemIndicator>
            </Rating.Item>
          )}
        </For>
      </Rating.Control>
    </Rating.Root>
  )
}

function StarIcon(props: { class?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class={['block shrink-0', props.class]}
    >
      <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RatingHalfDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">3.5</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">hoverValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setHoverValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">number</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> activeLabel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> active</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> hoverValue</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_27bdsv"> value</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">active</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">toFixed</span><span class="__shiki_141hbl">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">} / 5.0\`</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      hoverValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">hoverValue</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onHoverValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setHoverValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      allowHalf</span></span>
<span class="line"><span class="__shiki_29s5v0">      allowClear</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Half-star precision</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-mono text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_27bdsv">activeLabel</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">              index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative inline-flex h-6 w-6 items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-300 dark:text-neutral-700"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StarIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">class</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block shrink-0'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`clearable-rating`,children:`Clearable rating`}),`
`,n(a.p,{children:[`Enable `,t(a.code,{children:`allowClear`}),` to let users reset the rating to `,t(a.code,{children:`0`}),` by clicking the currently selected star again or pressing `,t(a.code,{children:`Backspace`}),`, `,t(a.code,{children:`Delete`}),`, or `,t(a.code,{children:`0`}),`.`]}),`
`,t(s,{preview:t(Ce,{}),title:`RatingClear.tsx`,code:`import { Rating } from '@subf/ui/rating'
import { createSignal, For } from 'solid-js'

const ITEMS = [1, 2, 3, 4, 5] as const

export function RatingClearDemo() {
  const [value, setValue] = createSignal(3)

  return (
    <div class="flex flex-col items-start gap-2">
      <Rating.Root
        value={value()}
        onValueChange={setValue}
        allowClear
        class="flex flex-col items-start gap-2"
      >
        <div class="flex items-center gap-3">
          <Rating.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
            Clearable rating
          </Rating.Label>
          <Rating.Value class="text-xs font-mono text-neutral-600 dark:text-neutral-400">
            {(current, state) => (current === 0 ? 'Not rated' : \`\${current} / \${state.count}\`)}
          </Rating.Value>
        </div>
        <div class="flex items-center gap-3">
          <Rating.Control class="inline-flex items-center gap-1">
            <For each={ITEMS}>
              {(index) => (
                <Rating.Item
                  index={index}
                  class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"
                >
                  <Rating.ItemIndicator class="inline-flex items-center justify-center">
                    <StarIcon />
                  </Rating.ItemIndicator>
                </Rating.Item>
              )}
            </For>
          </Rating.Control>
          <button
            type="button"
            disabled={value() === 0}
            onClick={() => setValue(0)}
            class="inline-flex h-7 cursor-pointer items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
          >
            Clear
          </button>
        </div>
      </Rating.Root>
      <p class="m-0 text-xs text-neutral-600 dark:text-neutral-400">
        Click the selected star again or press Backspace, Delete, or 0 to clear.
      </p>
    </div>
  )
}

function StarIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RatingClearDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        allowClear</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-2"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Clearable rating</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-mono text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">current</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (current </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'Not rated'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">current</span><span class="__shiki_141hbl">} / \${</span><span class="__shiki_1zt9fc">state</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">            type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">            disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 cursor-pointer items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Clear</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Click the selected star again or press Backspace, Delete, or 0 to clear.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StarIcon</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"22"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"22"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`read-only-and-form-integration`,children:`Read-only and form integration`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`readOnly`}),` for static rating summaries, or integrate `,t(a.code,{children:`Rating.Root`}),` with `,t(a.code,{children:`Field`}),` and `,t(a.code,{children:`Form`}),` for native form submission and reset.`]}),`
`,t(s,{preview:t(je,{}),title:`RatingForm.tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { Rating } from '@subf/ui/rating'
import { createSignal, For, Show } from 'solid-js'

const ITEMS = [1, 2, 3, 4, 5] as const

export function RatingFormDemo() {
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  return (
    <div class="flex flex-col items-start gap-6">
      <div class="flex flex-col items-start gap-1.5">
        <span class="text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
          Read-only summary
        </span>
        <Rating.Root defaultValue={4.5} allowHalf readOnly class="flex items-center gap-2">
          <Rating.Control
            aria-label="Average customer rating"
            class="inline-flex items-center gap-0.5"
          >
            <For each={ITEMS}>
              {(index) => (
                <Rating.Item
                  index={index}
                  class="group relative inline-flex h-5 w-5 items-center justify-center"
                >
                  <Rating.ItemIndicator class="relative inline-flex h-5 w-5 items-center justify-center">
                    <StarIcon class="text-neutral-300 dark:text-neutral-700" />
                    <span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">
                      <StarIcon class="shrink-0" />
                    </span>
                  </Rating.ItemIndicator>
                </Rating.Item>
              )}
            </For>
          </Rating.Control>
          <Rating.Value class="text-xs font-mono text-neutral-600 dark:text-neutral-400">
            {(value, state) => \`\${value.toFixed(1)} / \${state.count}\`}
          </Rating.Value>
        </Rating.Root>
      </div>

      <Form
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          setSubmitted(String(formData.get('reviewRating') ?? ''))
        }}
        onReset={() => setSubmitted(null)}
        class="flex flex-col items-start gap-3"
      >
        <Field.Root name="reviewRating" class="flex flex-col items-start gap-1.5">
          <Field.Label class="text-sm font-bold text-neutral-950 select-none dark:text-white">
            Your review rating
          </Field.Label>
          <Rating.Root defaultValue={4} required>
            <Rating.Control class="inline-flex items-center gap-1">
              <For each={ITEMS}>
                {(index) => (
                  <Rating.Item
                    index={index}
                    class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none text-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"
                  >
                    <Rating.ItemIndicator class="inline-flex items-center justify-center">
                      <StarIcon />
                    </Rating.ItemIndicator>
                  </Rating.Item>
                )}
              </For>
            </Rating.Control>
          </Rating.Root>
          <Field.Description class="text-xs text-neutral-600 dark:text-neutral-400">
            Select a score and submit or reset the form.
          </Field.Description>
        </Field.Root>

        <div class="flex items-center gap-2">
          <button
            type="submit"
            class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
          >
            Submit
          </button>
          <button
            type="reset"
            class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"
          >
            Reset
          </button>
          <Show when={submitted() !== null}>
            <span class="text-xs font-mono text-neutral-600 dark:text-neutral-400">
              Submitted: {submitted()}
            </span>
          </Show>
        </div>
      </Form>
    </div>
  )
}

function StarIcon(props: { class?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class={['block shrink-0', props.class]}
    >
      <path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RatingFormDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">submitted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSubmitted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-6"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Read-only summary</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4.5</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> allowHalf</span><span class="__shiki_29s5v0"> readOnly</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Average customer rating"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-0.5"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group relative inline-flex h-5 w-5 items-center justify-center"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative inline-flex h-5 w-5 items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-300 dark:text-neutral-700"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-mono text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">toFixed</span><span class="__shiki_141hbl">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">} / \${</span><span class="__shiki_1zt9fc">state</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">count</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">        onSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">          const</span><span class="__shiki_1xjoh3"> formData</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> FormData</span><span class="__shiki_1zt9fc">(event.currentTarget)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">String</span><span class="__shiki_1zt9fc">(formData.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'reviewRating'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onReset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"reviewRating"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1.5"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 select-none dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Your review rating</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Rating.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none text-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">StarIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Rating.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Rating.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Rating.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Select a score and submit or reset the form.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">            type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">            type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"reset"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Reset</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">!==</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-mono text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Submitted: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> StarIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">class</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"20"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"20"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 24 24"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'block shrink-0'</span><span class="__shiki_1zt9fc">, props.class]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Q.Root,{}),`
`,t(a.h3,{id:`label`,children:`Label`}),`
`,t(Q.Label,{}),`
`,t(a.h3,{id:`control`,children:`Control`}),`
`,t(Q.Control,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(Q.Item,{}),`
`,t(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,t(Q.ItemIndicator,{}),`
`,t(a.h3,{id:`value`,children:`Value`}),`
`,t(Q.Value,{})]})}function ze(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Re,e)})):Re(e)}function Be(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ve=e=>t(ze,Object.assign({frontmatter:Ue,headings:$,routePath:`/components/rating`,path:`components/rating/index`},e)),He={info:{title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`},metadata:{title:`Rating — @subf/ui`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,meta:[{property:`og:title`,content:`Rating — @subf/ui`},{property:`og:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{property:`og:url`,content:`https://ui.subf.dev/components/rating`},{name:`twitter:title`,content:`Rating — @subf/ui`},{name:`twitter:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/rating`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/rating`},{rel:`alternate`,href:`/preview/feat-rating/components/rating.md`}]}},Ue={title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`,package:`@subf/ui/rating`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Half-star precision`,slug:`half-star-precision`},{depth:3,text:`Clearable rating`,slug:`clearable-rating`},{depth:3,text:`Read-only and form integration`,slug:`read-only-and-form-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Label`,slug:`label`},{depth:3,text:`Control`,slug:`control`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Value`,slug:`value`}];export{Ve as default,Ue as frontmatter,$ as headings,He as route};