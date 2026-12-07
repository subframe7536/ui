import{$ as e,D as t,N as n,Ot as r,Y as i,at as a,g as o,h as s,ot as c,q as l,st as u,tt as d,w as f,z as p}from"./base-B47FTTmd.js";import{i as m,n as h,r as g,t as _}from"./mdx-B4mN24d5.js";import{t as v}from"./useFieldValidation-gtm5KXSS.js";import{n as y}from"./FieldsetRootContext-Cpxqt_md.js";import{t as ee}from"./composite-ztYi-5kz.js";import{t as b}from"./controllable-value-CwYCmevB.js";import{n as x}from"./direction-context-BZJwLFdc.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./events-BSuDMjNG.js";import{a as w,d as T,g as te,h as E,l as ne,p as re,s as D,t as O,u as k,v as ie}from"./form-reset-Bj3xlgVG.js";import{t as ae}from"./reasons-9a1L_1WR.js";import{o as A,s as j,t as M}from"./render-B2Oj0fJs.js";import{t as N}from"./create-context-provider-nNkGrks_.js";import{t as P}from"./createTypes-BCRAg8cw.js";import{t as oe}from"./FieldItemContext-C3uROyc2.js";import{t as se}from"./button-behavior-DHhXHQdh.js";import{n as ce,t as F}from"./hidden-input-BKu3eZ9i.js";import{t as I}from"./transition-status-DyZRR_0r.js";var[le,L]=N(`RadioGroup`);function R(){return L(!0)}var[z,B]=N(`RadioRoot`,{missingMessage:`@subf/ui: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.`});function V(e){return typeof e==`string`?e:String(e)}var H=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())};function U(t){let n=R(),o=ne(!0),s=oe(),d=E(),f=()=>!!(o.disabled()||s.disabled()||n?.disabled()||t.disabled),p=()=>!!(n?.readOnly()||t.readOnly),m=()=>!!(n?.required()||t.required),h=()=>n?.form(),g=()=>n?.name(),_=()=>t.nativeButton??t.render===`button`,v=()=>n?Object.is(n.checkedValue(),t.value):t.value===``,[y,ee]=e(null),[b,x]=e(null),w={current:null},O={current:null},k=T(f,y),ie=A(void 0,`radio`),N=n?.registerControlId!==d.registerControlId,P=te({id:()=>typeof t.id==`string`&&t.id?t.id:void 0,enabled:()=>N}),I=()=>_()?void 0:P(),le=()=>_()?P():ie(),L={element:()=>y()??void 0,disabled:()=>f()&&!v(),checked:v};i(y,e=>{if(e&&n)return n.registerItem(L)});let B=n?.validation??o.validation;i(b,e=>{if(!e)return;let t=B.registerInput(e,{controlRef:w,value:void 0});return()=>{t?.()}}),i(()=>[b(),v(),f()],([e,t,r])=>{if(!e||(e.checked!==t&&(e.checked=t),t&&o.setFilled(!0),!n))return;if(r&&t){n.registerInputRef(null);return}let i=n.registerInputRef(e);return()=>{i?.()}}),u(()=>{w.current=null,O.current=null});let U=()=>typeof t.tabindex==`number`||typeof t.tabindex==`string`?t.tabindex:n?n.disabled()?-1:v()?0:n.getItemTabIndex(L):f()?-1:0,W=se({disabled:f,focusableWhenDisabled:()=>!(!v()||n?.disabled()),nativeButton:_,tabIndex:U}),ue=re(()=>typeof t[`aria-labelledby`]==`string`?t[`aria-labelledby`]:void 0,d.labelId,b,()=>!_(),I,()=>typeof t[`aria-label`]==`string`?t[`aria-label`]:w.current?.getAttribute(`aria-label`)??void 0),G=j(o.state,{get checked(){return v()},get disabled(){return f()},get readOnly(){return p()},get required(){return m()}}),K=e=>{w.current=e,ee(e)},q=e=>{O.current=e,e.checked=r(v),x(e)},J=e=>{if(e.defaultPrevented||r(f)||r(p))return;e.preventDefault();let t=O.current;t&&ce(t,e)},Y=e=>{k(!0),n&&n.setActiveItem(L),e.defaultPrevented||r(f)||r(p)||!n||!r(n.touched)||(O.current?.click(),n.setTouched(!1))},de=()=>{n||k(!1)},X=e=>{(r(p)||r(f))&&e.preventDefault(),e.stopPropagation()},Z=e=>{if(e.defaultPrevented)return;if(r(f)||r(p)||t.value===void 0){e.preventDefault(),e.currentTarget.checked=r(v);return}let i=S(ae.none,e);n?.setCheckedValue(t.value,i),i.isCanceled?e.currentTarget.checked=r(v):o.setTouched(!0)},{ariaInvalid:Q,ariaDescribedBy:$}=D({validation:B,disabled:f,stateInvalid:()=>G.valid===!1,externalAriaInvalid:()=>t[`aria-invalid`],externalAriaDescribedBy:()=>t[`aria-describedby`],getAriaDescribedBy:d.getAriaDescribedBy}),fe=c(t,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return l(z,{value:G,get children(){return[l(M,a({defaultTag:`span`,state:G,get id(){return le()},role:`radio`},()=>_()?{type:W.type(),disabled:W.disabled()}:{},{get tabindex(){return U()},get"aria-checked"(){return v()?`true`:`false`},get"aria-disabled"(){return W.ariaDisabled()},get"aria-readonly"(){return p()?`true`:void 0},get"aria-required"(){return m()?`true`:void 0},get"aria-labelledby"(){return ue()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return v()?``:void 0},get"data-unchecked"(){return v()?void 0:``},get"data-disabled"(){return f()?``:void 0},get"data-readonly"(){return p()?``:void 0},get"data-required"(){return m()?``:void 0},get"data-valid"(){return G.valid===!0?``:void 0},get"data-invalid"(){return G.valid===!1?``:void 0},get"data-dirty"(){return G.dirty?``:void 0},get"data-touched"(){return G.touched?``:void 0},get"data-filled"(){return G.filled?``:void 0},get"data-focused"(){return G.focused?``:void 0}},fe,{ref:[t.ref,K],get onClick(){return C(t.onClick,J)},get onFocus(){return C(t.onFocus,Y)},get onBlur(){return C(t.onBlur,de)},get onKeyDown(){return C(t.onKeyDown,C(H,W.handleKeyDown))},get onKeyUp(){return C(t.onKeyUp,W.handleKeyUp)}})),l(F,a({type:`radio`,get checked(){return v()},get disabled(){return f()},get form(){return h()},get id(){return I()},get name(){return g()},get required(){return m()},get readonly(){return p()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>t.value===void 0?{}:{value:V(t.value)},{ref:[t.inputRef,q],onChange:Z,onClick:X,onFocus:()=>w.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function W(n){let r=B(),o=I({open:()=>r.checked}),[s,u]=e(null);i(s,e=>{if(e)return o.registerElement(e)});let d=j(r,{get transitionStatus(){return o.transitionStatus()}}),f=c(n,`keepMounted`,`ref`);return t(()=>t(()=>!!(n.keepMounted||o.mounted()))()?l(M,a({defaultTag:`span`,state:d,get"data-checked"(){return d.checked?``:void 0},get"data-unchecked"(){return d.checked?void 0:``},get"data-disabled"(){return d.disabled?``:void 0},get"data-readonly"(){return d.readOnly?``:void 0},get"data-required"(){return d.required?``:void 0},get"data-valid"(){return d.valid===!0?``:void 0},get"data-invalid"(){return d.valid===!1?``:void 0},get"data-dirty"(){return d.dirty?``:void 0},get"data-touched"(){return d.touched?``:void 0},get"data-filled"(){return d.filled?``:void 0},get"data-focused"(){return d.focused?``:void 0},get"data-starting-style"(){return o.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return o.transitionStatus()===`ending`?``:void 0}},f,{ref:[n.ref,e=>u(e)]})):void 0)}function ue(e,t){typeof e==`function`&&e(t)}function G(t){let n=ne(!0),i=E(),o=ie(),s=y(!0),u=x(),d=()=>!!(n.disabled()||s?.disabled()||t.disabled),f=()=>!!t.readOnly,p=()=>!!t.required,m=()=>n.name()??t.name,h=()=>t.form,[g,_]=b({value:()=>t.value,defaultValue:()=>t.defaultValue,onChange:(e,n)=>t.onValueChange?.(e,n)}),T=!1,re=()=>T,N=e=>(T=typeof e==`function`?e(T):e,T);te({id:null});let P=A(()=>typeof t.id==`string`?t.id:void 0,`radio-group`),[oe,se]=e(null),ce={get current(){return n.validation.getInputControl()},set current(e){}},F=null,I=null,L=e=>{F!==e&&(F=e,ue(t.inputRef,e))},R=e=>{if(e)return e.disabled||(I||=e,(e.checked||F==null||F.disabled)&&L(e)),()=>{I===e&&(I=null),F===e&&L(null)}};k({field:n,enabled:()=>!d(),id:P,name:()=>t.name,value:()=>g()??null,controlRef:ce,getValue:()=>{let e=r(g),t=o.elementRef.current;if(!t)return e??null;for(let r of n.validation.registeredInputs.keys())if(r.checked&&v(r,t))return e??null;return null}}),w({field:n,value:g,name:m,isFilled:e=>e!=null,isDirty:(e,t)=>!Object.is(e,t),onValueUpdated(e){e==null&&I&&!I.disabled&&L(I)}}),O(oe,e=>{if(r(()=>t.value!==void 0))return;let n=r(()=>t.defaultValue),i=S(ae.none,e);_(n,i),i.isCanceled&&e.preventDefault()});let[z,B]=e(!1),V=ee({orientation:()=>`both`,direction:u,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>e.findIndex(e=>e.checked()),preserveActiveIndex:z}),H=e=>{B(!0);let t=r(V.items).indexOf(e);t>=0&&V.setActiveIndex(t)},U=e=>{e.defaultPrevented||r(d)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(N(!0),V.handleKeyDown(e))},W=e=>{e.currentTarget.contains(e.relatedTarget)||(B(!1),N(!1),n.setTouched(!0),n.setFocused(!1),r(n.validationMode)===`onBlur`&&n.validation.commit(r(g)))},G=j(n.state,{get disabled(){return d()},get readOnly(){return f()},get required(){return p()}}),K={disabled:d,readOnly:f,required:p,form:h,name:m,checkedValue:g,setCheckedValue:_,touched:re,setTouched:N,validation:n.validation,registerInputRef:R,registerItem:V.registerItem,getItemTabIndex:V.getItemTabIndex,setActiveItem:H,registerControlId:i.registerControlId},{ariaInvalid:q,ariaDescribedBy:J}=D({validation:n.validation,disabled:d,stateInvalid:()=>G.valid===!1,externalAriaInvalid:()=>t[`aria-invalid`],externalAriaDescribedBy:()=>t[`aria-describedby`],getAriaDescribedBy:i.getAriaDescribedBy}),Y=c(t,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return l(le,{value:K,get children(){return l(M,a({defaultTag:`div`,state:G,get id(){return t.id},role:`radiogroup`,get"aria-required"(){return p()?`true`:void 0},get"aria-disabled"(){return d()?`true`:void 0},get"aria-readonly"(){return f()?`true`:void 0},get"aria-labelledby"(){return t[`aria-labelledby`]??i.labelId()??s?.legendId()},get"aria-describedby"(){return J()},get"aria-invalid"(){return q()},get"data-disabled"(){return d()?``:void 0},get"data-readonly"(){return f()?``:void 0},get"data-required"(){return p()?``:void 0},get"data-valid"(){return G.valid===!0?``:void 0},get"data-invalid"(){return G.valid===!1?``:void 0},get"data-touched"(){return G.touched?``:void 0},get"data-dirty"(){return G.dirty?``:void 0},get"data-filled"(){return G.filled?``:void 0},get"data-focused"(){return G.focused?``:void 0}},Y,{ref:[t.ref,e=>se(e)],get onKeyDown(){return C(t.onKeyDown,U)},get onBlur(){return C(t.onBlur,W)}}))}})}var K=p(`<div class="text-sm font-bold">Best apple`),q=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),J=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),Y=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`);function de(){let e=d();return l(G,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=s(K);return n(t,`id`,e),t})(),(()=>{var e=s(q),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(U,{value:`fuji-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(W,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=s(J),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(U,{value:`gala-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(W,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=s(Y),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(U,{value:`granny-smith-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(W,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})()]}})}var X=P(`# Radio Group

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### RadioGroup

Provides shared state to a series of radio buttons.
Renders a \`<div>\` element.

**RadioGroup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| readOnly | \`boolean\` | \`false\` | Whether the user should be unable to select a different radio button in the group. |
| required | \`boolean\` | \`false\` | Whether the user must choose a value before submitting a form. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| form | \`string\` | - | Identifies the form that owns the radio inputs. Useful when the radio group is rendered outside the form. |
| value | \`Value\` | - | The controlled value of the radio item that should be currently selected. To render an uncontrolled radio group, use the \`defaultValue\` prop instead. |
| defaultValue | \`Value\` | - | The uncontrolled value of the radio button that should be initially selected. To render a controlled radio group, use the \`value\` prop instead. |
| onValueChange | \`((value: Value, eventDetails: RadioGroupChangeEventDetails) => void)\` | - | Callback fired when the value changes. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden input element. |
| class | \`ClassValue \\| ((state: RadioGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RadioGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RadioGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**RadioGroup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the radio group is disabled. |

### Root

Represents the radio button itself.
Renders a \`<span>\` element and a hidden \`<input>\` beside.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value* | \`Value\` | - | The unique identifying value of the radio in a group. |
| nativeButton | \`boolean\` | \`false\` | Whether the component renders a native \`<button>\` element. Set to \`true\` when rendering a native \`<button>\` via \`render\`. |
| disabled | \`boolean\` | - | Whether the component should ignore user interaction. |
| required | \`boolean\` | - | Whether the user must choose a value before submitting a form. |
| readOnly | \`boolean\` | - | Whether the user should be unable to select the radio button. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden input element. |
| class | \`ClassValue \\| ((state: RadioRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RadioRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RadioRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-checked | - | Present when the radio is checked. |
| data-unchecked | - | Present when the radio is not checked. |
| data-disabled | - | Present when the radio is disabled. |
| data-readonly | - | Present when the radio is readonly. |
| data-required | - | Present when the radio is required. |
| data-valid | - | Present when the radio is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the radio is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the radio has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the radio's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the radio is checked (when wrapped in Field.Root). |
| data-focused | - | Present when the radio is focused (when wrapped in Field.Root). |

### Indicator

Indicates whether the radio button is selected.
Renders a \`<span>\` element.

**Indicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the element in the DOM when the radio is not checked. |
| class | \`ClassValue \\| ((state: RadioIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: RadioIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, RadioIndicatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Indicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-checked | - | Present when the radio is checked. |
| data-unchecked | - | Present when the radio is not checked. |
| data-disabled | - | Present when the radio is disabled. |
| data-readonly | - | Present when the radio is readonly. |
| data-required | - | Present when the radio is required. |
| data-valid | - | Present when the radio is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the radio is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the radio has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the radio's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the radio is checked (when wrapped in Field.Root). |
| data-focused | - | Present when the radio is focused (when wrapped in Field.Root). |
| data-starting-style | - | Present when the indicator is animating in. |
| data-ending-style | - | Present when the indicator is animating out. |
`,[`RadioGroup`,`Root`,`Indicator`]);function Z(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},m(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),g(_,{children:[h(r,{preview:h(de,{}),title:`RadioGroup.tsx`,children:h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { RadioGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RadioGroupBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fuji-apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold"</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Best apple</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fuji-apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Fuji</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"gala-apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Gala</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"granny-smith-apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Granny Smith</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Radio } from '@subf/ui/radio'
import { RadioGroup } from '@subf/ui/radio-group'
import { createUniqueId } from 'solid-js'

export function RadioGroupBasicDemo() {
  const id = createUniqueId()
  return (
    <RadioGroup
      aria-labelledby={id}
      defaultValue="fuji-apple"
      class="flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
    >
      <div class="text-sm font-bold" id={id}>
        Best apple
      </div>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="fuji-apple"
          class="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator class="flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Fuji
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="gala-apple"
          class="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator class="flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Gala
      </label>

      <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="granny-smith-apple"
          class="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator class="flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Granny Smith
      </label>
    </RadioGroup>
  )
}`,lang:`tsx`,title:`RadioGroup.tsx`})}),`
`,h(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,g(t.ul,{children:[`
`,g(t.li,{children:[h(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,h(t.code,{children:`<label>`}),` elements, or the `,h(t.code,{children:`Field`}),` and `,h(t.code,{children:`Fieldset`}),` components. See `,h(t.a,{href:`#labeling-a-radio-group`,children:`Labeling a radio group`}),` and the `,h(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,h(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,g(t.p,{children:[`Import `,h(t.code,{children:`RadioGroup`}),` from `,h(t.code,{children:`@subf/ui/radio-group`}),` and `,h(t.code,{children:`Radio`}),` from `,h(t.code,{children:`@subf/ui/radio`}),`:`]}),`
`,h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { RadioGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"a"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"b"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Radio } from '@subf/ui/radio'
import { RadioGroup } from '@subf/ui/radio-group'

export default () => (
  <RadioGroup>
    <Radio.Root value="a">
      <Radio.Indicator />
    </Radio.Root>
    <Radio.Root value="b">
      <Radio.Indicator />
    </Radio.Root>
  </RadioGroup>
)`,lang:`tsx`,title:`Anatomy`}),`
`,h(t.h2,{id:`examples`,children:`Examples`}),`
`,h(t.h3,{id:`labeling-a-radio-group`,children:`Labeling a radio group`}),`
`,g(t.p,{children:[`Label the group with `,h(t.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="storage-type-label">Storage type</div>
<RadioGroup aria-labelledby="storage-type-label">{/* ... */}</RadioGroup>`,lang:`tsx`,title:`Using aria-labelledby to label a radio group`}),`
`,g(t.p,{children:[`An enclosing `,h(t.code,{children:`<label>`}),` is the simplest labeling pattern for each radio:`]}),`
`,h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Radio.Root value="ssd" />
  SSD
</label>`,lang:`tsx`,title:`Using an enclosing label to label a radio button`}),`
`,h(t.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,g(t.p,{children:[`By default, `,h(t.code,{children:`<Radio.Root>`}),` renders a `,h(t.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each radio as a native button when using sibling labels (`,h(t.code,{children:`for`}),`/`,h(t.code,{children:`id`}),`).`]}),`
`,h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-ssd"</span><span class="__shiki_1zt9fc">>SSD&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-ssd"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="storage-type">Storage type</div>
<RadioGroup defaultValue="ssd" aria-labelledby="storage-type">
  <div>
    <label for="storage-type-ssd">SSD</label>
    <Radio.Root value="ssd" id="storage-type-ssd" nativeButton render="button">
      <Radio.Indicator />
    </Radio.Root>
  </div>
</RadioGroup>`,lang:`tsx`,title:`Sibling label pattern with a native button`}),`
`,g(t.p,{children:[`Native buttons with wrapping labels are supported by using the `,h(t.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span></span>
<span class="line"><span class="__shiki_29s5v0">    nativeButton</span></span>
<span class="line"><span class="__shiki_29s5v0">    render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">buttonProps</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">buttonProps</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">  /></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="storage-type">Storage type</div>
<RadioGroup defaultValue="ssd" aria-labelledby="storage-type">
  <Radio.Root
    value="ssd"
    nativeButton
    render={(buttonProps) => (
      <label>
        <button {...buttonProps} />
        SSD
      </label>
    )}
  />
</RadioGroup>`,lang:`tsx`,title:`Render callback`}),`
`,h(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,h(t.h3,{id:`radio-group`,children:`RadioGroup`}),`
`,h(X.RadioGroup,{}),`
`,h(t.h3,{id:`root`,children:`Root`}),`
`,h(X.Root,{}),`
`,h(t.h3,{id:`indicator`,children:`Indicator`}),`
`,h(X.Indicator,{})]})}function Q(e={}){let{wrapper:t}=Object.assign({},m(),e.components);return t?h(t,Object.assign({},e,{children:h(Z,e)})):Z(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var fe=e=>{let t=m();return l(t.DocPage,{routePath:`/components/radio-group`,title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,packagePath:`@subf/ui/radio-group`,baseUiHref:`https://base-ui.com/react/components/radio`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}],get children(){return l(Q,e)}})},pe={},me={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`};export{fe as default,me as frontmatter,pe as route};