import{a as e,o as t,s as n,t as r}from"./mdx-components-C2GT_r2l.js";import{$ as i,D as a,M as o,Nt as s,O as c,Q as l,U as u,X as d,g as f,h as p,lt as m,m as h,rt as g,u as _,ut as v,w as y,z as b}from"./base-DZqkhlnf.js";import{t as x}from"./Form-CvV5NBRi.js";import{t as S}from"./createTypes-BOHXaB0_.js";import{$ as C,$n as w,At as T,Cr as E,Ft as D,Mt as O,Nt as k,Ot as A,Rt as j,Vt as M,_r as N,_t as ee,dr as P,er as F,gr as te,hr as I,ht as ne,rr as L,un as R,zt as re}from"./DocsLayout-D2QZpbmX.js";import{t as ie}from"./FieldDescription-Jcz8LIVj.js";import{n as z,t as B}from"./FieldRoot-D9kHUxwz.js";import{n as ae}from"./FieldsetRootContext-DYHyqJ2F.js";var[oe,V]=E(`RatingRoot`);function se(e){return e===void 0||!Number.isFinite(e)?5:Math.max(1,Math.floor(e))}function H(e,t,n){if(e===void 0||!Number.isFinite(e)||e<=0)return 0;let r=I(e,0,t);return n?Math.round(r*2)/2:Math.round(r)}function U(e){let t=O(!0),n=ae(!0),r=M();re({id:null});let o=te(()=>e.id,`rating`),c=i(()=>se(e.count)),l=()=>!!e.allowHalf,u=()=>!!e.allowClear,f=()=>e.orientation??`horizontal`,p=()=>!!(n?.disabled()||t.disabled()||e.disabled),h=()=>!!e.readOnly,_=()=>!!e.required,y=()=>t.name()??e.name,b=()=>e.form,[x,S]=g(void 0),[C,T]=g(null),[E,D]=g(null),[j,F]=g(null),[ie,z]=R({value:()=>e.value,defaultValue:()=>H(e.defaultValue,s(c),s(l)),onChange:(t,n)=>e.onValueChange?.(t,n)}),B=i(()=>H(ie(),c(),l())),[V,U]=g(null),W=i(()=>e.hoverValue===void 0?p()||h()?null:V():e.hoverValue===null?null:H(e.hoverValue,c(),l())),G=t=>{let n=t===null?null:H(t,s(c),s(l));Object.is(s(W),n)||(e.hoverValue===void 0&&U(n),e.onHoverValueChange?.(n))},K=i(()=>{let e=W();return e===null?B():e}),q=new Set,ce=e=>(q.add(e),()=>{q.delete(e)}),J=e=>{let t=I(Math.round(e),1,s(c)),n;for(let e of q)if(s(e.index)===t&&!s(e.disabled)){n=s(e.element);break}n?.focus()},Y=i(()=>{let e=j();if(e!==null&&e>=1&&e<=c())return e;let t=B();return t>0?I(Math.ceil(t),1,c()):1}),X=()=>{J(s(Y))},Z=(e,n,i,a)=>{let o=L(n,i,a),c=z(e,o);return o.isCanceled||!c?!1:(t.setTouched(!0),r.clearErrors(s(y)),s(t.validationMode)===`onChange`&&t.validation.commit(e),!0)},le=(e,t,n,r)=>{if(s(p)||s(h))return!1;let i=H(e,s(c),s(l)),a=s(B);return s(u)&&(t===w.itemPress||t===w.keyboard)&&i===a&&a>0?Z(0,w.clearPress,n,r):Z(i,t,n,r)},ue=(e,t)=>s(p)||s(h)||!s(u)||s(B)===0?!1:Z(0,w.clearPress,e,t);k({field:t,enabled:()=>!p(),id:o,name:()=>e.name,value:B,getControlElement:()=>C()??E(),getValue:()=>s(B)}),A({field:t,value:B,name:y,isFilled:e=>e>0,isDirty:(e,t)=>!Object.is(e,t)}),ee(()=>C()??E(),t=>{if(s(()=>e.value!==void 0))return;let n=H(s(()=>e.defaultValue),s(c),s(l)),i=L(w.none,t);z(n,i),i.isCanceled?t.preventDefault():(G(null),r.clearErrors(s(y)))},b);let Q=N(t.state,{get value(){return B()},get hoverValue(){return W()},get count(){return c()},get allowHalf(){return l()},get allowClear(){return u()},get orientation(){return f()},get disabled(){return p()},get readOnly(){return h()},get required(){return _()},get filled(){return B()>0}}),de={state:Q,rootId:o,labelId:x,setLabelId:S,value:B,hoverValue:W,displayValue:K,count:c,allowHalf:l,allowClear:u,orientation:f,disabled:p,readOnly:h,required:_,activeTabIndex:Y,setFocusedIndex:F,setHoverValue:G,selectValue:le,clearValue:ue,registerItem:ce,focusItemByIndex:J,focusActiveItem:X,field:t},fe=e=>{e.defaultPrevented||t.validation.commit(s(B))},pe=v(e,`ref`,`id`,`value`,`defaultValue`,`onValueChange`,`hoverValue`,`onHoverValueChange`,`count`,`allowHalf`,`allowClear`,`orientation`,`disabled`,`readOnly`,`required`,`name`,`form`,`inputRef`);return d(oe,{value:de,get children(){return[d(P,m({defaultTag:`div`,state:Q,get id(){return e.id},get"data-orientation"(){return f()},get"data-disabled"(){return p()},get"data-readonly"(){return h()},get"data-required"(){return _()},get"data-valid"(){return Q.valid===!0},get"data-invalid"(){return Q.valid===!1},get"data-touched"(){return Q.touched},get"data-dirty"(){return Q.dirty},get"data-filled"(){return Q.filled},get"data-focused"(){return Q.focused}},pe,{ref:[e.ref,e=>D(e)]})),d(ne,{ref:[e.inputRef,e=>{t.validation.setInputElement(e),T(e)}],type:`text`,get name(){return y()},get form(){return b()},get value(){return a(()=>B()>0)()?String(B()):``},get disabled(){return p()},get readonly(){return h()},get required(){return _()},"aria-hidden":`true`,tabindex:-1,onFocus:X,onInvalid:fe})]}})}function W(e){let t=j();return a(()=>a(()=>!!t.hasProvider)()?d(U,e):d(D,{get children(){return d(U,e)}}))}var G=e=>{!e.defaultPrevented&&e.detail>1&&e.preventDefault()};function K(e){let{state:t,rootId:n,setLabelId:r,focusActiveItem:a}=V(),o=j(),s=i(()=>typeof e.id==`string`&&e.id?e.id:o.defaultLabelId??`${n()}-label`);l(()=>s(),e=>(r(e),o.setLabelId(e),()=>{r(void 0),o.setLabelId(void 0)}));let c=()=>{a()},u=v(e,`id`,`onClick`,`onMouseDown`);return d(P,m({defaultTag:`div`,state:t,get id(){return s()},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},u,{get onMouseDown(){return F(e.onMouseDown,G)},get onClick(){return F(e.onClick,c)}}))}function q(e){let{state:t,labelId:n,value:r,count:i,allowHalf:a,allowClear:o,orientation:c,disabled:l,readOnly:u,required:f,setHoverValue:p,setFocusedIndex:h,selectValue:g,clearValue:_,focusItemByIndex:y,field:b}=V(),x=j(),S=ae(!0),E=C(),{ariaInvalid:D,ariaDescribedBy:O}=T({validation:b.validation,disabled:l,stateInvalid:()=>t.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:x.getAriaDescribedBy}),k=()=>{s(l)||s(u)||p(null)},A=()=>{s(l)||b.setFocused(!0)},M=e=>{e.currentTarget.contains(e.relatedTarget)||(h(null),b.setFocused(!1),b.setTouched(!0),s(b.validationMode)===`onBlur`&&b.validation.commit(s(r)))},N=e=>{if(e.defaultPrevented||s(l)||s(u))return;let t=s(r),n=s(i),c=s(a),d=s(o),f=c?.5:1,p=d?0:f,m=s(E)===`rtl`,h;switch(e.key){case`ArrowRight`:{let e=m?-f:f;h=I(t+e,p,n);break}case`ArrowLeft`:{let e=m?f:-f;h=I(t+e,p,n);break}case`ArrowUp`:h=I(t+f,p,n);break;case`ArrowDown`:h=I(t-f,p,n);break;case`Home`:h=f;break;case`End`:h=n;break;case`Backspace`:case`Delete`:case`0`:d&&(e.preventDefault(),_(e,e.target),y(1));return;default:return}e.preventDefault(),h!==t&&g(h,w.keyboard,e,e.target),y(h>0?Math.ceil(h):1)},ee=v(e,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onPointerLeave`,`onFocusIn`,`onFocusOut`,`onKeyDown`);return d(P,m({defaultTag:`div`,state:t,role:`radiogroup`,get"aria-orientation"(){return c()},get"aria-disabled"(){return l()?`true`:void 0},get"aria-readonly"(){return u()?`true`:void 0},get"aria-required"(){return f()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n()??x.labelId()??S?.legendId()},get"aria-describedby"(){return O()},get"aria-invalid"(){return D()},get"data-orientation"(){return c()},get"data-disabled"(){return l()},get"data-readonly"(){return u()},get"data-required"(){return f()},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},ee,{get onPointerLeave(){return F(e.onPointerLeave,k)},get onFocusIn(){return F(e.onFocusIn,A)},get onFocusOut(){return F(e.onFocusOut,M)},get onKeyDown(){return F(e.onKeyDown,N)}}))}var[ce,J]=E(`RatingItem`);function Y(e){let{value:t,hoverValue:n,displayValue:r,count:i,allowHalf:a,orientation:o,disabled:c,readOnly:u,required:f,activeTabIndex:p,setFocusedIndex:h,setHoverValue:_,selectValue:y,registerItem:b}=V(),x=C(),[S,T]=g(void 0),E=()=>e.index,D=()=>!!(c()||e.disabled),O=()=>r()>=E(),k=()=>{if(!a())return!1;let e=r();return e>=E()-.5&&e<E()},A=()=>{let e=n();return e===null?!1:e>=E()||a()&&e>=E()-.5},j=()=>{let e=t();return e>E()-1&&e<=E()};l(()=>S(),e=>{if(e)return b({index:E,element:()=>e,disabled:D})});let M=(e,t)=>{let n=s(E);if(!s(a))return n;let r=t.getBoundingClientRect();return s(o)===`vertical`?r.height<=0?n:e.clientY-r.top<r.height/2?n-.5:n:r.width<=0?n:(s(x)===`rtl`?r.right-e.clientX:e.clientX-r.left)<r.width/2?n-.5:n},N=e=>{s(D)||s(u)||_(M(e,e.currentTarget))},ee=e=>{if(e.defaultPrevented||s(D)||s(u))return;let r=M(e,e.currentTarget);y(r,w.itemPress,e,e.currentTarget),s(n)!==null&&_(s(t)===0?null:r),e.currentTarget.focus()},te=()=>{s(D)||h(s(E))},I=e=>{e.defaultPrevented||s(D)||s(u)||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),y(s(E),w.keyboard,e,e.currentTarget))},ne=()=>{if(!D())return e.tabindex===void 0?E()===p()?0:-1:e.tabindex},L=()=>{if(e[`aria-label`]!==void 0||e[`aria-labelledby`]!==void 0)return e[`aria-label`];let t=E();return`${t} ${t===1?`star`:`stars`}`},R={get index(){return E()},get filled(){return O()},get half(){return k()},get highlighted(){return A()},get checked(){return j()},get disabled(){return D()},get readOnly(){return u()},get required(){return f()},get orientation(){return o()}},re=v(e,`ref`,`index`,`disabled`,`tabindex`,`aria-label`,`onPointerEnter`,`onPointerMove`,`onClick`,`onFocus`,`onKeyDown`);return d(ce,{value:{state:R},get children(){return d(P,m({defaultTag:`span`,state:R,role:`radio`,get tabindex(){return ne()},get"aria-checked"(){return j()?`true`:`false`},get"aria-disabled"(){return D()?`true`:void 0},get"aria-readonly"(){return u()?`true`:void 0},get"aria-setsize"(){return i()},get"aria-posinset"(){return E()},get"aria-label"(){return L()},get"data-filled"(){return O()},get"data-half"(){return k()},get"data-highlighted"(){return A()},get"data-checked"(){return j()},get"data-disabled"(){return D()},get"data-readonly"(){return u()},get"data-required"(){return f()},get"data-orientation"(){return o()}},re,{ref:[e.ref,e=>T(e)],get onPointerEnter(){return F(e.onPointerEnter,N)},get onPointerMove(){return F(e.onPointerMove,N)},get onClick(){return F(e.onClick,ee)},get onFocus(){return F(e.onFocus,te)},get onKeyDown(){return F(e.onKeyDown,I)}}))}})}function X(e){let{state:t}=J();return d(P,m({defaultTag:`span`,state:t,"aria-hidden":`true`,get"data-filled"(){return t.filled},get"data-half"(){return t.half},get"data-highlighted"(){return t.highlighted},get"data-checked"(){return t.checked},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-orientation"(){return t.orientation}},e))}function Z(e){let{state:t}=V(),n=()=>typeof e.children==`function`?e.children(t.value,t):e.children===void 0?String(t.value):e.children,r=v(e,`aria-live`,`children`);return d(P,m({defaultTag:`output`,state:t,get"aria-live"(){return e[`aria-live`]??`off`},get"data-orientation"(){return t.orientation},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-touched"(){return t.touched},get"data-dirty"(){return t.dirty},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},r,{get children(){return n()}}))}var le=b(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),ue=b(`<svg width=22 height=22 viewBox="0 0 24 24"fill=currentColor aria-hidden=true class="block shrink-0"><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),Q=[1,2,3,4,5];function de(){return d(W,{defaultValue:3,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=p(le),t=e.firstChild,[n,r]=f(t.nextSibling),i=n.nextSibling,[a,o]=f(i.nextSibling);return y(e,d(K,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Rate this component`}),n,r),y(e,d(Z,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e} / ${t.count}`}),a,o),e})(),d(q,{class:`inline-flex items-center gap-1`,get children(){return d(u,{each:Q,children:e=>d(Y,{index:e,class:`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none text-neutral-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 data-[highlighted]:scale-110 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return d(X,{class:`inline-flex items-center justify-center`,get children(){return d(fe,{})}})}})})}})]}})}function fe(){return p(ue)}var pe=b(`<div class="flex items-center gap-2"><button type=submit class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-neutral-950 px-3 text-xs font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white">Submit</button><button type=reset class="inline-flex h-8 items-center justify-center border border-neutral-950 bg-white px-3 text-xs font-medium text-neutral-950 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:outline-white">Reset</button><!$><!/>`),me=b(`<div class="flex flex-col items-start gap-6"><div class="flex flex-col items-start gap-1.5"><span class="text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">Read-only summary</span><!$><!/></div><!$><!/>`),he=b(`<span class="pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),ge=b(`<span class="text-xs font-mono text-neutral-600 dark:text-neutral-400">Submitted: <!$><!/>`),_e=b(`<svg width=20 height=20 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),ve=[1,2,3,4,5];function ye(){let[e,t]=g(null);var n=p(me),r=n.firstChild,i=r.firstChild.nextSibling,[s,c]=f(i.nextSibling),l=r.nextSibling,[m,h]=f(l.nextSibling);return y(r,d(W,{defaultValue:4.5,allowHalf:!0,readOnly:!0,class:`flex items-center gap-2`,get children(){return[d(q,{"aria-label":`Average customer rating`,class:`inline-flex items-center gap-0.5`,get children(){return d(u,{each:ve,children:e=>d(Y,{index:e,class:`group relative inline-flex h-5 w-5 items-center justify-center`,get children(){return d(X,{class:`relative inline-flex h-5 w-5 items-center justify-center`,get children(){return[d(be,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=p(he);return y(e,d(be,{class:`shrink-0`})),e})()]}})}})})}}),d(Z,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,children:(e,t)=>`${e.toFixed(1)} / ${t.count}`})]}}),s,c),y(n,d(x,{onSubmit:e=>{e.preventDefault();let n=new FormData(e.currentTarget);t(String(n.get(`reviewRating`)??``))},onReset:()=>t(null),class:`flex flex-col items-start gap-3`,get children(){return[d(B,{name:`reviewRating`,class:`flex flex-col items-start gap-1.5`,get children(){return[d(z,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Your review rating`}),d(W,{defaultValue:4,required:!0,get children(){return d(q,{class:`inline-flex items-center gap-1`,get children(){return d(u,{each:ve,children:e=>d(Y,{index:e,class:`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-none text-neutral-300 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[filled]:text-amber-500 dark:text-neutral-700 dark:focus-visible:outline-white dark:data-[filled]:text-amber-400`,get children(){return d(X,{class:`inline-flex items-center justify-center`,get children(){return d(be,{})}})}})})}})}}),d(ie,{class:`text-xs text-neutral-600 dark:text-neutral-400`,children:`Select a score and submit or reset the form.`})]}}),(()=>{var t=p(pe),n=t.firstChild.nextSibling.nextSibling,[r,i]=f(n.nextSibling);return y(t,o((()=>{var t=a(()=>e()!==null);return()=>t()?(()=>{var t=p(ge),n=t.firstChild.nextSibling,[r,i]=f(n.nextSibling);return y(t,o(()=>e()),r,i),t})():void 0})()),r,i),t})()]}}),m,h),n}function be(e){var t=p(_e);return h(()=>c([`block shrink-0`,e.class]),(e,n)=>{_(t,e,n)}),t}var xe=b(`<div class="flex items-center gap-3"><!$><!/><!$><!/>`),Se=b(`<span class="pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">`),Ce=b(`<svg width=24 height=24 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.15l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z">`),we=[1,2,3,4,5];function Te(){let[e,t]=g(3.5),[n,r]=g(null),i=()=>`${(n()??e()).toFixed(1)} / 5.0`;return d(W,{get value(){return e()},onValueChange:t,get hoverValue(){return n()},onHoverValueChange:r,allowHalf:!0,allowClear:!0,class:`flex flex-col items-start gap-2`,get children(){return[(()=>{var e=p(xe),t=e.firstChild,[n,r]=f(t.nextSibling),a=n.nextSibling,[o,s]=f(a.nextSibling);return y(e,d(K,{class:`text-sm font-bold text-neutral-950 select-none dark:text-white`,children:`Half-star precision`}),n,r),y(e,d(Z,{class:`text-xs font-mono text-neutral-600 dark:text-neutral-400`,get children(){return i()}}),o,s),e})(),d(q,{class:`inline-flex items-center gap-1`,get children(){return d(u,{each:we,children:e=>d(Y,{index:e,class:`group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return d(X,{class:`relative inline-flex h-6 w-6 items-center justify-center`,get children(){return[d(Ee,{class:`text-neutral-300 dark:text-neutral-700`}),(()=>{var e=p(Se);return y(e,d(Ee,{class:`shrink-0`})),e})()]}})}})})}})]}})}function Ee(e){var t=p(Ce);return h(()=>c([`block shrink-0`,e.class]),(e,n)=>{_(t,e,n)}),t}var $=S(`# Rating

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
`,[`Root`,`Label`,`Control`,`Item`,`ItemIndicator`,`Value`]);function De(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||ke(`Demo`,!0),o||ke(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Rating is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(de,{}),title:`Rating.tsx`,code:`import { Rating } from '@subf/ui/rating'
import { For } from 'solid-js'

const ITEMS = [1, 2, 3, 4, 5] as const

export function RatingBasicDemo() {
  return (
    <Rating.Root defaultValue={3} allowClear class="flex flex-col items-start gap-2">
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
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Rating.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> allowClear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-2"</span><span class="__shiki_1zt9fc">></span></span>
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
`,t(s,{preview:t(Te,{}),title:`RatingHalf.tsx`,code:`import { Rating } from '@subf/ui/rating'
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
                <span class="pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">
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
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400"</span><span class="__shiki_1zt9fc">></span></span>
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
`,t(a.h3,{id:`read-only-and-form-integration`,children:`Read-only and form integration`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`readOnly`}),` for static rating summaries, or integrate `,t(a.code,{children:`Rating.Root`}),` with `,t(a.code,{children:`Field`}),` and `,t(a.code,{children:`Form`}),` for native form submission and reset.`]}),`
`,t(s,{preview:t(ye,{}),title:`RatingForm.tsx`,code:`import { Field } from '@subf/ui/field'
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
                    <span class="pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400">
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
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-hidden text-amber-500 opacity-0 group-data-[filled]:w-full group-data-[filled]:opacity-100 group-data-[half]:w-1/2 group-data-[half]:opacity-100 dark:text-amber-400"</span><span class="__shiki_1zt9fc">></span></span>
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
`,t($.Root,{}),`
`,t(a.h3,{id:`label`,children:`Label`}),`
`,t($.Label,{}),`
`,t(a.h3,{id:`control`,children:`Control`}),`
`,t($.Control,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,t($.ItemIndicator,{}),`
`,t(a.h3,{id:`value`,children:`Value`}),`
`,t($.Value,{})]})}function Oe(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(De,e)})):De(e)}function ke(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ae=e=>t(Oe,Object.assign({frontmatter:Me,headings:Ne,routePath:`/components/rating`,path:`components/rating/index`},e)),je={info:{title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`},metadata:{title:`Rating — @subf/ui`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,meta:[{property:`og:title`,content:`Rating — @subf/ui`},{property:`og:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{property:`og:url`,content:`https://ui.subf.dev/components/rating`},{name:`twitter:title`,content:`Rating — @subf/ui`},{name:`twitter:description`,content:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/rating`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/rating`},{rel:`alternate`,href:`/preview/feat-rating/components/rating.md`}]}},Me={title:`Rating`,description:`A headless star rating primitive with half-unit precision, hover preview, keyboard navigation, and form integration.`,section:`Components`,package:`@subf/ui/rating`},Ne=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Half-star precision`,slug:`half-star-precision`},{depth:3,text:`Read-only and form integration`,slug:`read-only-and-form-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Label`,slug:`label`},{depth:3,text:`Control`,slug:`control`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Value`,slug:`value`}];export{Ae as default,Me as frontmatter,Ne as headings,je as route};