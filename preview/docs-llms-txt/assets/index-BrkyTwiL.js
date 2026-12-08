import{a as e,o as t,s as n,t as r}from"./mdx-components-BnVQrU4X.js";import{$ as i,D as a,N as o,Ot as s,Y as c,at as l,g as u,h as d,ot as f,q as p,st as m,tt as h,w as g,z as _}from"./base-CrKWo1QU.js";import{t as v}from"./useFieldValidation-CW_K-fxQ.js";import{n as y}from"./FieldsetRootContext-B6RC3ciZ.js";import{t as ee}from"./composite-Cc6gws2V.js";import{t as b}from"./controllable-value-4VF1g7zF.js";import{n as x}from"./direction-context-CKPHalJh.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./events-CQz-kK_J.js";import{a as w,d as T,g as te,h as E,l as ne,p as D,s as re,t as O,u as k,v as ie}from"./form-reset-D0qsfVsB.js";import{t as ae}from"./reasons-9a1L_1WR.js";import{o as A,s as j,t as M}from"./render-DsG7Ouuf.js";import{t as N}from"./create-context-provider-D5HaCQHY.js";import{t as P}from"./createTypes-CzdY_tIm.js";import{t as oe}from"./FieldItemContext-JZgiS6Ku.js";import{t as se}from"./button-behavior-DyeY-BSl.js";import{n as ce,t as F}from"./hidden-input-CGYNb01t.js";import{t as I}from"./transition-status-BlekfTSt.js";var[le,L]=N(`RadioGroup`,{optional:!0}),[ue,R]=N(`RadioRoot`);function z(e){return typeof e==`string`?e:String(e)}var B=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())};function V(e){let t=L(),n=ne(!0),r=oe(),a=E(),o=()=>!!(n.disabled()||r.disabled()||t?.disabled()||e.disabled),u=()=>!!(t?.readOnly()||e.readOnly),d=()=>!!(t?.required()||e.required),h=()=>t?.form(),g=()=>t?.name(),_=()=>e.nativeButton??!1,v=()=>t?Object.is(t.checkedValue(),e.value):e.value===``,[y,ee]=i(null),[b,x]=i(null),w={current:null},O={current:null},k=T(o,y),ie=A(void 0,`radio`),N=t?.registerControlId!==a.registerControlId,P=te({id:()=>e.id,enabled:()=>N}),I=()=>_()?void 0:P(),le=()=>_()?P():ie(),R={element:()=>y()??void 0,disabled:()=>o()&&!v(),checked:v};c(y,e=>{if(e&&t)return t.registerItem(R)});let V=t?.validation??n.validation;c(b,e=>{if(!e)return;let t=V.registerInput(e,{controlRef:w,value:void 0});return()=>{t?.()}}),c(()=>[b(),v(),o()],([e,r,i])=>{if(!e||(e.checked!==r&&(e.checked=r),r&&n.setFilled(!0),!t))return;if(i&&r){t.registerInputRef(null);return}let a=t.registerInputRef(e);return()=>{a?.()}}),m(()=>{w.current=null,O.current=null});let H=()=>typeof e.tabindex==`number`||typeof e.tabindex==`string`?e.tabindex:t?t.disabled()?-1:v()?0:t.getItemTabIndex(R):o()?-1:0,U=se({disabled:o,focusableWhenDisabled:()=>!(!v()||t?.disabled()),nativeButton:_,tabIndex:H}),W=D(()=>e[`aria-labelledby`],a.labelId,b,()=>!_(),I,()=>e[`aria-label`]||(w.current?.getAttribute(`aria-label`)??void 0)),G=j(n.state,{get checked(){return v()},get disabled(){return o()},get readOnly(){return u()},get required(){return d()}}),K=e=>{w.current=e,ee(e)},q=e=>{O.current=e,e.checked=s(v),x(e)},J=e=>{if(e.defaultPrevented||s(o)||s(u))return;e.preventDefault();let t=O.current;t&&ce(t,e)},Y=e=>{k(!0),t&&t.setActiveItem(R),e.defaultPrevented||s(o)||s(u)||!t||!s(t.touched)||(O.current?.click(),t.setTouched(!1))},X=()=>{t||k(!1)},Z=e=>{(s(u)||s(o))&&e.preventDefault(),e.stopPropagation()},de=r=>{if(r.defaultPrevented)return;if(s(o)||s(u)||e.value===void 0){r.preventDefault(),r.currentTarget.checked=s(v);return}let i=S(ae.none,r);t?.setCheckedValue(e.value,i),i.isCanceled?r.currentTarget.checked=s(v):n.setTouched(!0)},{ariaInvalid:Q,ariaDescribedBy:$}=re({validation:V,disabled:o,stateInvalid:()=>G.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:a.getAriaDescribedBy}),fe=f(e,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return p(ue,{value:G,get children(){return[p(M,l({defaultTag:`span`,state:G,get id(){return le()},role:`radio`},()=>_()?{type:U.type(),disabled:U.disabled()}:{},{get tabindex(){return H()},get"aria-checked"(){return v()?`true`:`false`},get"aria-disabled"(){return U.ariaDisabled()},get"aria-readonly"(){return u()?`true`:void 0},get"aria-required"(){return d()?`true`:void 0},get"aria-labelledby"(){return W()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return v()},get"data-unchecked"(){return!v()},get"data-disabled"(){return o()},get"data-readonly"(){return u()},get"data-required"(){return d()},get"data-valid"(){return G.valid===!0},get"data-invalid"(){return G.valid===!1},get"data-dirty"(){return G.dirty},get"data-touched"(){return G.touched},get"data-filled"(){return G.filled},get"data-focused"(){return G.focused}},fe,{ref:[e.ref,K],get onClick(){return C(e.onClick,J)},get onFocus(){return C(e.onFocus,Y)},get onBlur(){return C(e.onBlur,X)},get onKeyDown(){return C(e.onKeyDown,C(B,U.handleKeyDown))},get onKeyUp(){return C(e.onKeyUp,U.handleKeyUp)}})),p(F,l({type:`radio`,get checked(){return v()},get disabled(){return o()},get form(){return h()},get id(){return I()},get name(){return g()},get required(){return d()},get readonly(){return u()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>e.value===void 0?{}:{value:z(e.value)},{ref:[e.inputRef,q],onChange:de,onClick:Z,onFocus:()=>w.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function H(e){let t=R(),n=I({open:()=>t.checked}),r=n.createElementRef(),i=j(t,{get transitionStatus(){return n.transitionStatus()}}),o=f(e,`keepMounted`,`ref`);return a(()=>a(()=>!!(e.keepMounted||n.mounted()))()?p(M,l({defaultTag:`span`,state:i,get"data-checked"(){return i.checked},get"data-unchecked"(){return!i.checked},get"data-disabled"(){return i.disabled},get"data-readonly"(){return i.readOnly},get"data-required"(){return i.required},get"data-valid"(){return i.valid===!0},get"data-invalid"(){return i.valid===!1},get"data-dirty"(){return i.dirty},get"data-touched"(){return i.touched},get"data-filled"(){return i.filled},get"data-focused"(){return i.focused},get"data-starting-style"(){return n.transitionStatus()===`starting`},get"data-ending-style"(){return n.transitionStatus()===`ending`}},o,{ref:[e.ref,r]})):void 0)}function U(e,t){if(Array.isArray(e))for(let n of e)U(n,t);else typeof e==`function`&&e(t)}function W(e){let t=ne(!0),n=E(),r=ie(),a=y(!0),o=x(),c=()=>!!(t.disabled()||a?.disabled()||e.disabled),u=()=>!!e.readOnly,d=()=>!!e.required,m=()=>t.name()??e.name,h=()=>e.form,[g,_]=b({value:()=>e.value,defaultValue:()=>e.defaultValue,onChange:(t,n)=>e.onValueChange?.(t,n)}),T=!1,D=()=>T,N=e=>(T=typeof e==`function`?e(T):e,T);te({id:null});let P=A(()=>e.id,`radio-group`),[oe,se]=i(null),ce={get current(){return t.validation.getInputControl()},set current(e){}},F=null,I=null,L=t=>{F!==t&&(F=t,U(e.inputRef,t))},ue=e=>{if(e)return e.disabled||(I||=e,(e.checked||F==null||F.disabled)&&L(e)),()=>{if(I===e&&(I=null),F===e){let n=I;if(!n){for(let r of t.validation.registeredInputs.keys())if(r!==e&&r instanceof HTMLInputElement&&!r.disabled){n=r;break}}L(n)}}};k({field:t,enabled:()=>!c(),id:P,name:()=>e.name,value:()=>g()??null,controlRef:ce,getValue:()=>{let e=s(g),n=r.elementRef.current;if(!n)return e??null;for(let r of t.validation.registeredInputs.keys())if(r.checked&&v(r,n))return e??null;return null}}),w({field:t,value:g,name:m,isFilled:e=>e!=null,isDirty:(e,t)=>!Object.is(e,t),onValueUpdated(e){e==null&&I&&!I.disabled&&L(I)}}),O(oe,t=>{if(s(()=>e.value!==void 0))return;let n=s(()=>e.defaultValue),r=S(ae.none,t);_(n,r),r.isCanceled&&t.preventDefault()});let[R,z]=i(!1),B=ee({orientation:()=>`both`,direction:o,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>e.findIndex(e=>e.checked()),preserveActiveIndex:R}),V=e=>{z(!0);let t=s(B.items).indexOf(e);t>=0&&B.setActiveIndex(t)},H=e=>{e.defaultPrevented||s(c)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(N(!0),B.handleKeyDown(e))},W=e=>{e.currentTarget.contains(e.relatedTarget)||(z(!1),N(!1),t.setTouched(!0),t.setFocused(!1),s(t.validationMode)===`onBlur`&&t.validation.commit(s(g)))},G=j(t.state,{get disabled(){return c()},get readOnly(){return u()},get required(){return d()}}),K={disabled:c,readOnly:u,required:d,form:h,name:m,checkedValue:g,setCheckedValue:_,touched:D,setTouched:N,validation:t.validation,registerInputRef:ue,registerItem:B.registerItem,getItemTabIndex:B.getItemTabIndex,setActiveItem:V,registerControlId:n.registerControlId},{ariaInvalid:q,ariaDescribedBy:J}=re({validation:t.validation,disabled:c,stateInvalid:()=>G.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),Y=f(e,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return p(le,{value:K,get children(){return p(M,l({defaultTag:`div`,state:G,get id(){return e.id},role:`radiogroup`,get"aria-required"(){return d()?`true`:void 0},get"aria-disabled"(){return c()?`true`:void 0},get"aria-readonly"(){return u()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??a?.legendId()},get"aria-describedby"(){return J()},get"aria-invalid"(){return q()},get"data-disabled"(){return c()},get"data-readonly"(){return u()},get"data-required"(){return d()},get"data-valid"(){return G.valid===!0},get"data-invalid"(){return G.valid===!1},get"data-touched"(){return G.touched},get"data-dirty"(){return G.dirty},get"data-filled"(){return G.filled},get"data-focused"(){return G.focused}},Y,{ref:[e.ref,e=>se(e)],get onKeyDown(){return C(e.onKeyDown,H)},get onBlur(){return C(e.onBlur,W)}}))}})}var G=_(`<div class="text-sm font-bold">Best apple`),K=_(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),q=_(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),J=_(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`);function Y(){let e=h();return p(W,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=d(G);return o(t,`id`,e),t})(),(()=>{var e=d(K),t=e.firstChild,[n,r]=u(t.nextSibling);return g(e,p(V,{value:`fuji-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return p(H,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=d(q),t=e.firstChild,[n,r]=u(t.nextSibling);return g(e,p(V,{value:`gala-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return p(H,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=d(J),t=e.firstChild,[n,r]=u(t.nextSibling);return g(e,p(V,{value:`granny-smith-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return p(H,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})()]}})}var X=P(`# Radio Group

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
| render | \`ComponentRenderProp<HTMLProps, RadioGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, RadioRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, RadioIndicatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
`,[`RadioGroup`,`Root`,`Indicator`]);function Z(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Q(`Demo`,!0),o||Q(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Y,{}),title:`RadioGroup.tsx`,code:`import { Radio } from '@subf/ui/radio'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,t(a.code,{children:`<label>`}),` elements, or the `,t(a.code,{children:`Field`}),` and `,t(a.code,{children:`Fieldset`}),` components. See `,t(a.a,{href:`#labeling-a-radio-group`,children:`Labeling a radio group`}),` and the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import `,t(a.code,{children:`RadioGroup`}),` from `,t(a.code,{children:`@subf/ui/radio-group`}),` and `,t(a.code,{children:`Radio`}),` from `,t(a.code,{children:`@subf/ui/radio`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Radio } from '@subf/ui/radio'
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
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`labeling-a-radio-group`,children:`Labeling a radio group`}),`
`,n(a.p,{children:[`Label the group with `,t(a.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="storage-type-label">Storage type</div>
<RadioGroup aria-labelledby="storage-type-label">{/* ... */}</RadioGroup>`,title:`Using aria-labelledby to label a radio group`}),`
`,n(a.p,{children:[`An enclosing `,t(a.code,{children:`<label>`}),` is the simplest labeling pattern for each radio:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<label>
  <Radio.Root value="ssd" />
  SSD
</label>`,title:`Using an enclosing label to label a radio button`}),`
`,t(a.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,n(a.p,{children:[`By default, `,t(a.code,{children:`<Radio.Root>`}),` renders a `,t(a.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each radio as a native button when using sibling labels (`,t(a.code,{children:`for`}),`/`,t(a.code,{children:`id`}),`).`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-ssd"</span><span class="__shiki_1zt9fc">>SSD&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-ssd"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="storage-type">Storage type</div>
<RadioGroup defaultValue="ssd" aria-labelledby="storage-type">
  <div>
    <label for="storage-type-ssd">SSD</label>
    <Radio.Root value="ssd" id="storage-type-ssd" nativeButton render={(props) => <button {...props} />}>
      <Radio.Indicator />
    </Radio.Root>
  </div>
</RadioGroup>`,title:`Sibling label pattern with a native button`}),`
`,n(a.p,{children:[`Native buttons with wrapping labels are supported by using the `,t(a.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="storage-type">Storage type</div>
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
</RadioGroup>`,title:`Render callback`}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`radio-group`,children:`RadioGroup`}),`
`,t(X.RadioGroup,{}),`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(X.Root,{}),`
`,t(a.h3,{id:`indicator`,children:`Indicator`}),`
`,t(X.Indicator,{})]})}function de(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Z,e)})):Z(e)}function Q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var $=e=>t(de,Object.assign({frontmatter:pe,headings:me,routePath:`/components/radio-group`,path:`components/radio-group/index`},e)),fe={info:{title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`},metadata:{title:`Radio Group — @subf/ui`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,links:[{rel:`alternate`,href:`/preview/docs-llms-txt/components/radio-group.md`}]}},pe={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`},me=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}];export{$ as default,pe as frontmatter,me as headings,fe as route};