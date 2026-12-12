import{c as e,o as t,s as n,t as r}from"./mdx-components-Bb-Zy3Qj.js";import{$ as i,D as a,M as o,N as s,Nt as c,O as l,Q as u,U as d,X as f,d as p,g as m,h,j as g,lt as _,m as v,pt as y,rt as b,u as x,ut as S,w as C,z as w}from"./base-CW2dMjKM.js";import{t as T}from"./Form-DIH_Vboj.js";import{t as E}from"./createTypes-6zAydhUa.js";import{Ar as D,Bt as O,Dt as k,Gt as A,Ht as j,Mr as M,Qt as N,Rr as P,Rt as F,Tr as I,Tt as L,Ut as ee,Xt as te,Yt as R,_r as z,gr as B,jr as ne,lt as re,mr as V,pr as H,wn as ie}from"./DocsLayout-CyzCH6Rf.js";import{t as U}from"./FieldDescription-DYtvgdb0.js";import{n as W,t as ae}from"./FieldRoot-CpTLoSPV.js";import{n as oe}from"./FieldsetRootContext-DIG7GvUW.js";var[se,G]=P(`RatingRoot`);function ce(e){return e===void 0||!Number.isFinite(e)?5:Math.max(1,Math.floor(e))}function K(e,t,n){if(e===void 0||!Number.isFinite(e)||e<=0)return 0;let r=D(e,0,t);return n?Math.round(r*2)/2:Math.round(r)}function le(e){return`${e} ${e===1?`star`:`stars`}`}function ue(e){let t=j(!0),n=oe(!0),r=N();te({id:null});let o=ne(()=>e.id,`rating`),s=i(()=>ce(e.count)),l=()=>!!e.allowHalf,u=()=>!!e.allowClear,d=()=>e.orientation??`horizontal`,p=()=>!!(n?.disabled()||t.disabled()||e.disabled),m=()=>!!e.readOnly,h=()=>!!e.required,g=()=>t.name()??e.name,v=()=>e.form,[y,x]=b(void 0),[C,w]=b(null),[T,E]=b(null),[O,A]=b(null),[P,R]=ie({value:()=>e.value,defaultValue:()=>K(e.defaultValue,c(s),c(l)),onChange:(t,n)=>e.onValueChange?.(t,n)}),B=i(()=>K(P(),s(),l())),[re,V]=b(null),U=i(()=>e.hoverValue===void 0?p()||m()?null:re():e.hoverValue===null?null:K(e.hoverValue,s(),l())),W=t=>{let n=t===null?null:K(t,c(s),c(l));Object.is(c(U),n)||(e.hoverValue===void 0&&V(n),e.onHoverValueChange?.(n))},ae=i(()=>{let e=U();return e===null?B():e}),G=new Set,ue=e=>(G.add(e),()=>{G.delete(e)}),q=e=>{let t=D(Math.round(e),1,c(s)),n;for(let e of G)if(c(e.index)===t&&!c(e.disabled)){n=c(e.element);break}n?.focus()},de=i(()=>{let e=O();if(e!==null&&e>=1&&e<=s())return e;let t=B();return t>0?D(Math.ceil(t),1,s()):1}),J=()=>{q(c(de))},Y=(e,n,i,a)=>{let o=z(n,i,a),s=R(e,o);return o.isCanceled||!s?!1:(t.setTouched(!0),r.clearErrors(c(g)),c(t.validationMode)===`onChange`&&t.validation.commit(e),!0)},fe=(e,t,n,r)=>{if(c(p)||c(m))return!1;let i=K(e,c(s),c(l)),a=c(B);return c(u)&&(t===H.itemPress||t===H.keyboard)&&i===a&&a>0?Y(0,H.clearPress,n,r):Y(i,t,n,r)},pe=(e,t)=>c(p)||c(m)||!c(u)||c(B)===0?!1:Y(0,H.clearPress,e,t);ee({field:t,enabled:()=>!p(),id:o,name:()=>e.name,value:B,getControlElement:()=>C()??T(),getValue:()=>c(B)}),F({field:t,value:B,name:g,isFilled:e=>e>0,isDirty:(e,t)=>!Object.is(e,t)}),k(()=>C()??T(),t=>{if(c(()=>e.value!==void 0))return;let n=K(c(()=>e.defaultValue),c(s),c(l));if(Object.is(c(P),n))return;let i=z(H.none,t);R(n,i),i.isCanceled?t.preventDefault():(W(null),r.clearErrors(c(g)))},v);let X=M(t.state,{get value(){return B()},get hoverValue(){return U()},get count(){return s()},get allowHalf(){return l()},get allowClear(){return u()},get orientation(){return d()},get disabled(){return p()},get readOnly(){return m()},get required(){return h()},get filled(){return B()>0}}),Z={state:X,rootId:o,labelId:y,setLabelId:x,value:B,hoverValue:U,displayValue:ae,count:s,allowHalf:l,allowClear:u,orientation:d,disabled:p,readOnly:m,required:h,activeTabIndex:de,setFocusedIndex:A,setHoverValue:W,selectValue:fe,clearValue:pe,registerItem:ue,focusItemByIndex:q,focusActiveItem:J,getItemAriaLabel:t=>(e.getItemAriaLabel??le)(t,s()),field:t},Q=e=>{e.defaultPrevented||t.validation.commit(c(B))},me=S(e,`ref`,`id`,`value`,`defaultValue`,`onValueChange`,`hoverValue`,`onHoverValueChange`,`count`,`allowHalf`,`allowClear`,`orientation`,`disabled`,`readOnly`,`required`,`name`,`form`,`inputRef`,`getItemAriaLabel`);return f(se,{value:Z,get children(){return[f(I,_({defaultTag:`div`,state:X,get id(){return e.id},get"data-orientation"(){return d()},get"data-disabled"(){return p()},get"data-readonly"(){return m()},get"data-required"(){return h()},get"data-valid"(){return X.valid===!0},get"data-invalid"(){return X.valid===!1},get"data-touched"(){return X.touched},get"data-dirty"(){return X.dirty},get"data-filled"(){return X.filled},get"data-focused"(){return X.focused}},me,{ref:[e.ref,e=>E(e)]})),f(L,{ref:[e.inputRef,e=>{t.validation.setInputElement(e),w(e)}],type:`text`,get name(){return g()},get form(){return v()},get value(){return a(()=>B()>0)()?String(B()):``},get disabled(){return p()},get readonly(){return m()},get required(){return h()},"aria-hidden":`true`,tabindex:-1,onFocus:J,onInvalid:Q})]}})}function q(e){let t=R();return a(()=>a(()=>!!t.hasProvider)()?f(ue,e):f(A,{get children(){return f(ue,e)}}))}var de=e=>{!e.defaultPrevented&&e.detail>1&&e.preventDefault()};function J(e){let{state:t,rootId:n,setLabelId:r,focusActiveItem:a}=G(),o=R(),s=i(()=>typeof e.id==`string`&&e.id?e.id:o.defaultLabelId??`${n()}-label`);y(()=>{let e=c(s);return r(e),o.setLabelId(e),()=>{r(void 0),o.setLabelId(void 0)}});let l=()=>{a()},u=S(e,`id`,`onClick`,`onMouseDown`);return f(I,_({defaultTag:`div`,state:t,get id(){return s()},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},u,{get onMouseDown(){return V(e.onMouseDown,de)},get onClick(){return V(e.onClick,l)}}))}function Y(e){let{state:t,labelId:n,value:r,count:i,allowHalf:a,allowClear:o,orientation:s,disabled:l,readOnly:u,required:d,setHoverValue:p,setFocusedIndex:m,selectValue:h,clearValue:g,focusItemByIndex:v,field:y}=G(),b=R(),x=oe(!0),C=re(),{ariaInvalid:w,ariaDescribedBy:T}=O({validation:y.validation,disabled:l,stateInvalid:()=>t.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:b.getAriaDescribedBy}),E=()=>{c(l)||c(u)||p(null)},k=()=>{c(l)||y.setFocused(!0)},A=e=>{e.currentTarget.contains(e.relatedTarget)||(m(null),y.setFocused(!1),y.setTouched(!0),c(y.validationMode)===`onBlur`&&y.validation.commit(c(r)))},j=e=>{if(e.defaultPrevented||c(l)||c(u))return;let t=c(r),n=c(i),s=c(a),d=c(o),f=s?.5:1,p=d?0:f,m=c(C)===`rtl`,_;switch(e.key){case`ArrowRight`:{let e=m?-f:f;_=D(t+e,p,n);break}case`ArrowLeft`:{let e=m?f:-f;_=D(t+e,p,n);break}case`ArrowUp`:_=D(t+f,p,n);break;case`ArrowDown`:_=D(t-f,p,n);break;case`Home`:_=f;break;case`End`:_=n;break;case`Backspace`:case`Delete`:case`0`:d&&(e.preventDefault(),g(e,e.target),v(1));return;default:return}e.preventDefault(),_!==t&&h(_,H.keyboard,e,e.target),v(_>0?Math.ceil(_):1)},M=t=>{B(t,e.onPointerLeave,E)},N=t=>{B(t,e.onFocusIn,k)},P=t=>{B(t,e.onFocusOut,A)},F=t=>{B(t,e.onKeyDown,j)},L=S(e,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onPointerLeave`,`onFocusIn`,`onFocusOut`,`onKeyDown`);return f(I,_({defaultTag:`div`,state:t,role:`radiogroup`,get"aria-orientation"(){return s()},get"aria-disabled"(){return l()?`true`:void 0},get"aria-readonly"(){return u()?`true`:void 0},get"aria-required"(){return d()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n()??b.labelId()??x?.legendId()},get"aria-describedby"(){return T()},get"aria-invalid"(){return w()},get"data-orientation"(){return s()},get"data-disabled"(){return l()},get"data-readonly"(){return u()},get"data-required"(){return d()},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},L,{onPointerLeave:M,onFocusIn:N,onFocusOut:P,onKeyDown:F}))}var[fe,pe]=P(`RatingItem`);function X(e){let{value:t,hoverValue:n,displayValue:r,count:a,allowHalf:o,orientation:s,disabled:l,readOnly:d,required:p,activeTabIndex:m,setFocusedIndex:h,setHoverValue:g,selectValue:v,registerItem:y,getItemAriaLabel:x}=G(),C=re(),[w,T]=b(void 0),E=null,D=()=>e.index,O=i(()=>!!(l()||e.disabled)),k=i(()=>r()>=D()),A=i(()=>{if(!o())return!1;let e=r();return e>=D()-.5&&e<D()}),j=i(()=>{let e=n();return e===null?!1:e>=D()||o()&&e>=D()-.5}),M=i(()=>{let e=t();return e>D()-1&&e<=D()});u(()=>w(),e=>{if(e)return y({index:D,element:()=>e,disabled:O})});let N=(e,t)=>{let n=c(D);if(!c(o))return n;let r=E??t.getBoundingClientRect();return c(s)===`vertical`?r.height<=0?n:e.clientY-r.top<r.height/2?n-.5:n:r.width<=0?n:(c(C)===`rtl`?r.right-e.clientX:e.clientX-r.left)<r.width/2?n-.5:n},P=e=>{c(O)||c(d)||(c(o)&&(E=e.currentTarget.getBoundingClientRect()),g(N(e,e.currentTarget)))},F=e=>{!c(o)||c(O)||c(d)||g(N(e,e.currentTarget))},L=()=>{E=null},ee=e=>{if(e.defaultPrevented||c(O)||c(d))return;let r=N(e,e.currentTarget);v(r,H.itemPress,e,e.currentTarget),c(n)!==null&&g(c(t)===0?null:r),e.currentTarget.focus()},te=()=>{c(O)||h(c(D))},R=e=>{e.defaultPrevented||c(O)||c(d)||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),v(c(D),H.keyboard,e,e.currentTarget))},z=t=>{B(t,e.onPointerEnter,P)},ne=t=>{B(t,e.onPointerMove,F)},V=t=>{B(t,e.onPointerLeave,L)},ie=t=>{B(t,e.onClick,ee)},U=t=>{B(t,e.onFocus,te)},W=t=>{B(t,e.onKeyDown,R)},ae=e=>{T(e)},oe=i(()=>{if(!O())return e.tabindex===void 0?D()===m()?0:-1:e.tabindex}),se=i(()=>e[`aria-label`]!==void 0||e[`aria-labelledby`]!==void 0?e[`aria-label`]:x(D())),ce={get index(){return D()},get filled(){return k()},get half(){return A()},get highlighted(){return j()},get checked(){return M()},get disabled(){return O()},get readOnly(){return d()},get required(){return p()},get orientation(){return s()}},K=S(e,`ref`,`index`,`disabled`,`tabindex`,`aria-label`,`onPointerEnter`,`onPointerMove`,`onPointerLeave`,`onClick`,`onFocus`,`onKeyDown`);return f(fe,{value:{state:ce},get children(){return f(I,_({defaultTag:`span`,state:ce,role:`radio`,get tabindex(){return oe()},get"aria-checked"(){return M()?`true`:`false`},get"aria-disabled"(){return O()?`true`:void 0},get"aria-readonly"(){return d()?`true`:void 0},get"aria-setsize"(){return a()},get"aria-posinset"(){return D()},get"aria-label"(){return se()},get"data-filled"(){return k()},get"data-half"(){return A()},get"data-highlighted"(){return j()},get"data-checked"(){return M()},get"data-disabled"(){return O()},get"data-readonly"(){return d()},get"data-required"(){return p()},get"data-orientation"(){return s()}},K,{ref:[e.ref,ae],onPointerEnter:z,onPointerMove:ne,onPointerLeave:V,onClick:ie,onFocus:U,onKeyDown:W}))}})}function Z(e){let{state:t}=pe();return f(I,_({defaultTag:`span`,state:t,"aria-hidden":`true`,get"data-filled"(){return t.filled},get"data-half"(){return t.half},get"data-highlighted"(){return t.highlighted},get"data-checked"(){return t.checked},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-orientation"(){return t.orientation}},e))}function Q(e){let{state:t}=G(),n=()=>typeof e.children==`function`?e.children(t.value,t):e.children===void 0?String(t.value):e.children,r=S(e,`aria-live`,`children`);return f(I,_({defaultTag:`output`,state:t,get"aria-live"(){return e[`aria-live`]??`off`},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},r,{get children(){return n()}}))}var me=w(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),he=w(`<svg width=22 height=22 viewBox="0 0 24 24"fill=currentColor aria-hidden=true class="block shrink-0"><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),ge=[1,2,3,4,5];function _e(){return f(q,{defaultValue:3,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(me),t=e.firstChild,[n,r]=m(t.nextSibling),i=n.nextSibling,[a,o]=m(i.nextSibling);return C(e,f(J,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Rate this component`}),n,r),C(e,f(Q,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e} / ${t.count}`}),a,o),e})(),f(Y,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:ge,children:e=>f(X,{index:e,class:`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Z,{class:`inline-flex items-center justify-center`,get children(){return f(ve,{})}})}})})}})]}})}function ve(){return h(he)}var ye=w(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),be=w(`<div class="flex items-center gap-3"><!$><!/><button type=button class="inline-flex h-7 cursor-pointer items-center justify-center border border-neutral-950 bg-white px-2.5 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Clear`),xe=w(`<div class="flex flex-col items-start gap-2"><!$><!/><p class="m-0 text-xs text-neutral-600 dark:text-neutral-400">Click the selected star again or press Backspace, Delete, or 0 to clear.`),Se=w(`<svg width=22 height=22 viewBox="0 0 24 24"fill=currentColor aria-hidden=true class="block shrink-0"><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Ce=[1,2,3,4,5];function we(){let[e,t]=b(3);var n=h(xe),r=n.firstChild,[i,a]=m(r.nextSibling);return C(n,f(q,{get value(){return e()},onValueChange:t,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(ye),t=e.firstChild,[n,r]=m(t.nextSibling),i=n.nextSibling,[a,o]=m(i.nextSibling);return C(e,f(J,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Clearable rating`}),n,r),C(e,f(Q,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>e===0?`Not rated`:`${e} / ${t.count}`}),a,o),e})(),(()=>{var n=h(be),r=n.firstChild,[i,a]=m(r.nextSibling),o=i.nextSibling;return C(n,f(Y,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:Ce,children:e=>f(X,{index:e,class:`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Z,{class:`inline-flex items-center justify-center`,get children(){return f(Te,{})}})}})})}}),i,a),o._$$click=()=>t(0),v(()=>e()===0,e=>{s(o,`disabled`,e)}),g(),n})()]}}),i,a),n}function Te(){return h(Se)}p([`click`]);var Ee=w(`<div class="flex items-center gap-2"><button type=submit class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white">Submit</button><button type=reset class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Reset</button><!$><!/>`),De=w(`<div class="flex flex-col items-start gap-6"><div class="flex flex-col items-start gap-1.5"><span class="text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">Read-only summary</span><!$><!/></div><!$><!/>`),Oe=w(`<span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),ke=w(`<span class="text-xs font-mono text-neutral-600 dark:text-neutral-400">Submitted: <!$><!/>`),Ae=w(`<svg width=20 height=20 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),je=[1,2,3,4,5];function Me(){let[e,t]=b(null);var n=h(De),r=n.firstChild,i=r.firstChild.nextSibling,[s,c]=m(i.nextSibling),l=r.nextSibling,[u,p]=m(l.nextSibling);return C(r,f(q,{defaultValue:4.5,allowHalf:!0,readOnly:!0,class:`flex items-center gap-2`,get children(){return[f(Y,{"aria-label":`Average customer rating`,class:`inline-flex items-center gap-0.5`,get children(){return f(d,{each:je,children:e=>f(X,{index:e,class:`group relative inline-flex h-5 w-5 items-center justify-center`,get children(){return f(Z,{class:`relative inline-flex h-5 w-5 items-center justify-center`,get children(){return[f(Ne,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=h(Oe);return C(e,f(Ne,{class:`shrink-0`})),e})()]}})}})})}}),f(Q,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e.toFixed(1)} / ${t.count}`})]}}),s,c),C(n,f(T,{onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(String(n.get(`reviewRating`)??``))},onReset:()=>t(null),class:`flex flex-col items-start gap-3`,get children(){return[f(ae,{name:`reviewRating`,class:`flex flex-col items-start gap-1.5`,get children(){return[f(W,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Your review rating`}),f(q,{defaultValue:4,required:!0,get children(){return f(Y,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:je,children:e=>f(X,{index:e,class:`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none text-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return f(Z,{class:`inline-flex items-center justify-center`,get children(){return f(Ne,{})}})}})})}})}}),f(U,{class:`text-xs text-neutral-600 dark:text-neutral-400`,children:`Select a score and submit or reset the form.`})]}}),(()=>{var t=h(Ee),n=t.firstChild.nextSibling.nextSibling,[r,i]=m(n.nextSibling);return C(t,o((()=>{var t=a(()=>e()!==null);return()=>t()?(()=>{var t=h(ke),n=t.firstChild.nextSibling,[r,i]=m(n.nextSibling);return C(t,o(()=>e()),r,i),t})():void 0})()),r,i),t})()]}}),u,p),n}function Ne(e){var t=h(Ae);return v(()=>l([`block shrink-0`,e.class]),(e,n)=>{x(t,e,n)}),t}var Pe=w(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),Fe=w(`<span class="pointer-events-none absolute inset-y-0 start-0 inline-flex w-0 items-center justify-start overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),Ie=w(`<svg width=24 height=24 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Le=[1,2,3,4,5];function Re(){let[e,t]=b(3.5),[n,r]=b(null),i=()=>`${(n()??e()).toFixed(1)} / 5.0`;return f(q,{get value(){return e()},onValueChange:t,get hoverValue(){return n()},onHoverValueChange:r,allowHalf:!0,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=h(Pe),t=e.firstChild,[n,r]=m(t.nextSibling),a=n.nextSibling,[o,s]=m(a.nextSibling);return C(e,f(J,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Half-star precision`}),n,r),C(e,f(Q,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,get children(){return i()}}),o,s),e})(),f(Y,{class:`inline-flex items-center gap-1`,get children(){return f(d,{each:Le,children:e=>f(X,{index:e,class:`group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(Z,{class:`relative inline-flex h-6 w-6 items-center justify-center`,get children(){return[f(ze,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=h(Fe);return C(e,f(ze,{class:`shrink-0`})),e})()]}})}})})}})]}})}function ze(e){var t=h(Ie);return v(()=>l([`block shrink-0`,e.class]),(e,n)=>{x(t,e,n)}),t}var $=E(`# Rating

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
| getItemAriaLabel | \`((index: number, count: number) => string)\` | \`(index) => \`\${index} \${index === 1 ? 'star' : 'stars'}\`\` | Accepts a function which returns a string value that provides a user-friendly name for each item, such as a localized "3 stars". Receives the 1-based item index and the item count. An \`aria-label\` or \`aria-labelledby\` on an individual \`Rating.Item\` takes precedence. |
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
`,[`Root`,`Label`,`Control`,`Item`,`ItemIndicator`,`Value`]);function Be(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||He(`Demo`,!0),o||He(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Rating is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(_e,{}),title:`Rating.tsx`,code:`import { Rating } from '@subf/ui/rating'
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
              class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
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
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"</span></span>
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
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Accessible naming`}),`: Use `,n(a.code,{children:`Rating.Label`}),` or wrap `,n(a.code,{children:`Rating.Root`}),` inside `,n(a.code,{children:`Field.Root`}),` with `,n(a.code,{children:`Field.Label`}),` so `,n(a.code,{children:`Rating.Control`}),` receives an automatic `,n(a.code,{children:`aria-labelledby`}),` association. For standalone read-only displays without a visible label, provide `,n(a.code,{children:`aria-label`}),` on `,n(a.code,{children:`Rating.Control`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Half-star precision`}),`: Enable `,n(a.code,{children:`allowHalf`}),` to support `,n(a.code,{children:`0.5`}),` increments via pointer position (RTL- and orientation-aware) and keyboard arrow stepping. Style full and half states with `,n(a.code,{children:`data-filled`}),` and `,n(a.code,{children:`data-half`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Clearing ratings`}),`: Enable `,n(a.code,{children:`allowClear`}),` to let users reset the rating back to `,n(a.code,{children:`0`}),` by clicking the currently selected value or pressing `,n(a.code,{children:`Backspace`}),`, `,n(a.code,{children:`Delete`}),`, or `,n(a.code,{children:`0`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Form submission & reset`}),`: Pass `,n(a.code,{children:`name`}),` (or nest inside `,n(a.code,{children:`Field.Root`}),` with `,n(a.code,{children:`name`}),`) to submit the selected rating via the built-in hidden input and restore `,n(a.code,{children:`defaultValue`}),` on native `,n(a.code,{children:`<form>`}),` reset.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component parts and compose them inside `,n(a.code,{children:`Rating.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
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
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`half-star-precision`,children:`Half-star precision`}),`
`,e(a.p,{children:[`Enable `,n(a.code,{children:`allowHalf`}),` for `,n(a.code,{children:`0.5`}),` increments with controlled `,n(a.code,{children:`value`}),` and `,n(a.code,{children:`hoverValue`}),` preview.`]}),`
`,n(s,{preview:n(Re,{}),title:`RatingHalf.tsx`,code:`import { Rating } from '@subf/ui/rating'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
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
`,n(a.h3,{id:`clearable-rating`,children:`Clearable rating`}),`
`,e(a.p,{children:[`Enable `,n(a.code,{children:`allowClear`}),` to let users reset the rating to `,n(a.code,{children:`0`}),` by clicking the currently selected star again or pressing `,n(a.code,{children:`Backspace`}),`, `,n(a.code,{children:`Delete`}),`, or `,n(a.code,{children:`0`}),`.`]}),`
`,n(s,{preview:n(we,{}),title:`RatingClear.tsx`,code:`import { Rating } from '@subf/ui/rating'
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
                  class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Rating } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/rating'</span></span>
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
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-[color,transform] duration-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400"</span></span>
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
`,n(a.h3,{id:`read-only-and-form-integration`,children:`Read-only and form integration`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`readOnly`}),` for static rating summaries, or integrate `,n(a.code,{children:`Rating.Root`}),` with `,n(a.code,{children:`Field`}),` and `,n(a.code,{children:`Form`}),` for native form submission and reset.`]}),`
`,n(s,{preview:n(Me,{}),title:`RatingForm.tsx`,code:`import { Field } from '@subf/ui/field'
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
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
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
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`label`,children:`Label`}),`
`,n($.Label,{}),`
`,n(a.h3,{id:`control`,children:`Control`}),`
`,n($.Control,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,n($.ItemIndicator,{}),`
`,n(a.h3,{id:`value`,children:`Value`}),`
`,n($.Value,{})]})}function Ve(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Be,e)})):Be(e)}function He(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ue=e=>n(Ve,Object.assign({frontmatter:Ge,headings:Ke,routePath:`/components/rating`,path:`components/rating/index`},e)),We={info:{title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`},metadata:{title:`Rating — @subf/ui`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,meta:[{property:`og:title`,content:`Rating — @subf/ui`},{property:`og:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{property:`og:url`,content:`https://ui.subf.dev/components/rating`},{name:`twitter:title`,content:`Rating — @subf/ui`},{name:`twitter:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/rating`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/rating`},{rel:`alternate`,href:`/preview/feat-p0-shared-foundations/components/rating.md`}]}},Ge={title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`,package:`@subf/ui/rating`},Ke=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Half-star precision`,slug:`half-star-precision`},{depth:3,text:`Clearable rating`,slug:`clearable-rating`},{depth:3,text:`Read-only and form integration`,slug:`read-only-and-form-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Label`,slug:`label`},{depth:3,text:`Control`,slug:`control`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Value`,slug:`value`}];export{Ue as default,Ge as frontmatter,Ke as headings,We as route};