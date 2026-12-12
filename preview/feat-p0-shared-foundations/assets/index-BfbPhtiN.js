import{c as e,o as t,s as n,t as r}from"./mdx-components-Bb-Zy3Qj.js";import{$ as i,D as a,M as o,N as s,Nt as c,Q as l,U as u,X as d,at as f,et as ee,ft as p,g as m,h,lt as g,rt as _,ut as v,w as y,z as b}from"./base-CW2dMjKM.js";import{t as te}from"./useFieldValidation-B_rwgimC.js";import{n as x}from"./FieldsetRootContext-DIG7GvUW.js";import{$t as ne,Bt as re,Dt as S,Et as C,Ht as ie,Mr as w,Qt as T,Rr as E,Rt as ae,Tr as D,Tt as oe,Ut as se,Wt as O,Xt as ce,Yt as le,_r as ue,gr as k,jr as de,lt as A,pr as fe,qt as pe,vn as j,wn as me,yr as he}from"./DocsLayout-CyzCH6Rf.js";import{t as M}from"./createTypes-6zAydhUa.js";import{t as ge}from"./FieldItemContext-C-XdAfni.js";var[N,P]=E(`RadioGroup`,{optional:!0}),[F,I]=E(`RadioRoot`);function _e(e){return typeof e==`string`?e:String(e)}var L=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())},R=e=>{e.preventDefault()};function z(e){let t=P(),n=ie(!0),r=ge(),o=le(),s=()=>!!(n.disabled()||r.disabled()||t?.disabled()||e.disabled),u=()=>!!(t?.readOnly()||e.readOnly),f=()=>!!(t?.required()||e.required),ee=()=>t?.form(),m=()=>t?.name(),h=()=>e.nativeButton??!1,y=()=>t?t.isChecked(e.value):e.value===``,[b,te]=_(null),[x,ne]=_(null),S=null,T=null,E=O(s,b),ae=de(void 0,`radio`),se=t?.registerControlId!==o.registerControlId,A=ce({id:()=>e.id,enabled:()=>se}),j=()=>h()?void 0:A(),me=()=>h()?A():ae(),M={element:()=>b()??void 0,disabled:()=>s()&&!y(),checked:y,value:()=>e.value};l(b,e=>{if(e&&t)return t.registerItem(M)});let N=t?.validation??n.validation;l(x,e=>{if(!e)return;let t=N.registerInput(e,{getControlElement:()=>S,value:void 0});return()=>{t?.()}}),l(()=>[x(),y(),s()],([e,n,r])=>{if(!e||(e.checked!==n&&(e.checked=n),!t))return;if(r&&n){t.registerInputRef(null);return}let i=t.registerInputRef(e);return()=>{i?.()}}),p(()=>{S=null,T=null});let I=i(()=>typeof e.tabindex==`number`||typeof e.tabindex==`string`?e.tabindex:t?t.disabled()?-1:y()?0:t.getItemTabIndex(M):s()?-1:0),z=he({disabled:s,focusableWhenDisabled:()=>!(!y()||t?.disabled()),nativeButton:h,tabIndex:I}),B=pe(()=>e[`aria-labelledby`],o.labelId,x,()=>!h(),j,()=>e[`aria-label`]||(S?.getAttribute(`aria-label`)??void 0)),V=w(n.state,{get checked(){return y()},get disabled(){return s()},get readOnly(){return u()},get required(){return f()}}),H=(e,t)=>{if(Array.isArray(e))for(let n of e)H(n,t);else typeof e==`function`&&e(t)},U=t=>{S=t,te(t),H(e.ref,t)},W=t=>{T=t,t.checked=c(y),ne(t),H(e.inputRef,t)},G=e=>{if(e.defaultPrevented||c(s)||c(u))return;e.preventDefault();let t=T;t&&C(t,e)},K=e=>{E(!0),t&&t.setActiveItem(M),e.defaultPrevented||c(s)||c(u)||!t||!c(t.touched)||(T?.click(),t.setTouched(!1))},q=()=>{t||E(!1)},J=e=>{(c(u)||c(s))&&e.preventDefault(),e.stopPropagation()},Y=r=>{if(r.defaultPrevented)return;if(c(s)||c(u)||e.value===void 0){r.preventDefault(),r.currentTarget.checked=c(y);return}let i=ue(fe.none,r);t?.setCheckedValue(e.value,i),i.isCanceled?r.currentTarget.checked=c(y):n.setTouched(!0)},{ariaInvalid:X,ariaDescribedBy:Z}=re({validation:N,disabled:s,stateInvalid:()=>V.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:o.getAriaDescribedBy}),ve=t=>{k(t,e.onClick,G)},ye=t=>{k(t,e.onFocus,K)},Q=t=>{k(t,e.onBlur,q)},$=t=>{k(t,e.onKeyDown,e=>{L(e),e.baseUIHandlerPrevented||z.handleKeyDown(e)})},be=t=>{k(t,e.onKeyUp,z.handleKeyUp)},xe=()=>{S?.focus()},Se=v(e,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return d(F,{value:V,get children(){return[d(D,g({defaultTag:`span`,state:V,get id(){return me()},role:`radio`},()=>h()?{type:z.type(),disabled:z.disabled()}:{},{get tabindex(){return I()},get"aria-checked"(){return y()?`true`:`false`},get"aria-disabled"(){return z.ariaDisabled()},get"aria-readonly"(){return u()?`true`:void 0},get"aria-required"(){return f()?`true`:void 0},get"aria-labelledby"(){return B()},get"aria-invalid"(){return X()},get"aria-describedby"(){return Z()},get"data-checked"(){return y()},get"data-unchecked"(){return!y()},get"data-disabled"(){return s()},get"data-readonly"(){return u()},get"data-required"(){return f()},get"data-valid"(){return V.valid===!0},get"data-invalid"(){return V.valid===!1},get"data-dirty"(){return V.dirty},get"data-touched"(){return V.touched},get"data-filled"(){return V.filled},get"data-focused"(){return V.focused}},Se,{ref:U,onClick:ve,onFocus:ye,onBlur:Q,onKeyDown:$,onKeyUp:be})),d(oe,{type:`radio`,get checked(){return y()},get disabled(){return s()},get form(){return ee()},get id(){return j()},get name(){return m()},get required(){return f()},get readonly(){return u()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return X()},get"aria-describedby"(){return Z()},get value(){return a(()=>e.value!==void 0)()?_e(e.value):void 0},ref:W,onChange:Y,onClick:J,onFocus:xe,onInvalid:R})]}})}function B(e){let t=I(),n=j({open:()=>t.checked}),r=n.createElementRef(),i=w(t,{get transitionStatus(){return n.transitionStatus()}}),o=v(e,`keepMounted`,`ref`);return a(()=>a(()=>!!(e.keepMounted||n.mounted()))()?d(D,g({defaultTag:`span`,state:i,get"data-checked"(){return i.checked},get"data-unchecked"(){return!i.checked},get"data-disabled"(){return i.disabled},get"data-readonly"(){return i.readOnly},get"data-required"(){return i.required},get"data-valid"(){return i.valid===!0},get"data-invalid"(){return i.valid===!1},get"data-dirty"(){return i.dirty},get"data-touched"(){return i.touched},get"data-filled"(){return i.filled},get"data-focused"(){return i.focused},get"data-starting-style"(){return n.transitionStatus()===`starting`},get"data-ending-style"(){return n.transitionStatus()===`ending`}},o,{ref:[e.ref,r]})):void 0)}function V(e,t){if(Array.isArray(e))for(let n of e)V(n,t);else typeof e==`function`&&e(t)}function H(e){let t=ie(!0),n=le(),r=T(),i=x(!0),a=A(),o=()=>!!(t.disabled()||i?.disabled()||e.disabled),s=()=>!!e.readOnly,l=()=>!!e.required,u=()=>t.name()??e.name,f=()=>e.form,[p,m]=me({value:()=>e.value,defaultValue:()=>e.defaultValue,onChange:(t,n)=>e.onValueChange?.(t,n)}),h=new WeakMap,y=1,b=e=>{if(e===null)return`null`;let t=typeof e;if(t===`string`)return`s:${e}`;if(t===`number`)return Object.is(e,-0)?`n:-0`:`n:${e}`;if(t===`boolean`)return e?`b:1`:`b:0`;if(t===`bigint`)return`bi:${e}`;if(t===`symbol`)return e;let n=e,r=h.get(n);return r===void 0&&(r=`o:${y}`,y+=1,h.set(n,r)),r},C,E=ee(e=>{let t=p(),n=t===void 0?void 0:b(t);C!==void 0&&C!==n&&delete e[C],n!==void 0&&(e[n]=!0),C=n},{}),oe=e=>e===void 0?p()===void 0:E[b(e)]===!0,O=!1,pe=()=>O,j=e=>O=typeof e==`function`?e(O):e;ce({id:null});let he=de(()=>e.id,`radio-group`),[M,ge]=_(null),P=null,F=null,I=t=>{P!==t&&(P=t,V(e.inputRef,t))},_e=e=>{if(e)return e.disabled||(F||=e,(e.checked||P==null||P.disabled)&&I(e)),()=>{if(F===e&&(F=null),P===e){let n=F;if(!n){for(let r of t.validation.registeredInputs.keys())if(r!==e&&r instanceof HTMLInputElement&&!r.disabled){n=r;break}}I(n)}}};se({field:t,enabled:()=>!o(),id:he,name:()=>e.name,value:()=>p()??null,getControlElement:()=>t.validation.getInputControl(),getValue:()=>{let e=c(p),n=r.getElement();if(!n)return e??null;for(let r of t.validation.registeredInputs.keys())if(r.checked&&te(r,n))return e??null;return null}}),ae({field:t,value:p,name:u,isFilled:e=>e!=null,isDirty:(e,t)=>!Object.is(e,t),onValueUpdated(e){e==null&&F&&!F.disabled&&I(F)}}),S(M,t=>{if(c(()=>e.value!==void 0))return;let n=c(()=>e.defaultValue);if(Object.is(c(p),n))return;let r=ue(fe.none,t);m(n,r),r.isCanceled&&t.preventDefault()});let[L,R]=_(!1),z=ne({orientation:()=>`both`,direction:a,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>{let t=p();return e.findIndex(e=>Object.is(t,e.value()))},preserveActiveIndex:L}),B=e=>{R(!0);let t=c(z.items).indexOf(e);t>=0&&z.setActiveIndex(t)},H=e=>{e.defaultPrevented||c(o)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(j(!0),z.handleKeyDown(e))},U=e=>{e.currentTarget.contains(e.relatedTarget)||(R(!1),j(!1),t.setTouched(!0),t.setFocused(!1),c(t.validationMode)===`onBlur`&&t.validation.commit(c(p)))},W=w(t.state,{get disabled(){return o()},get readOnly(){return s()},get required(){return l()}}),G={disabled:o,readOnly:s,required:l,form:f,name:u,checkedValue:p,isChecked:oe,setCheckedValue:m,touched:pe,setTouched:j,validation:t.validation,registerInputRef:_e,registerItem:z.registerItem,getItemTabIndex:z.getItemTabIndex,setActiveItem:B,registerControlId:n.registerControlId},{ariaInvalid:K,ariaDescribedBy:q}=re({validation:t.validation,disabled:o,stateInvalid:()=>W.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),J=t=>{ge(t),V(e.ref,t)},Y=t=>{k(t,e.onKeyDown,H)},X=t=>{k(t,e.onBlur,U)},Z=v(e,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return d(N,{value:G,get children(){return d(D,g({defaultTag:`div`,state:W,get id(){return e.id},role:`radiogroup`,get"aria-required"(){return l()?`true`:void 0},get"aria-disabled"(){return o()?`true`:void 0},get"aria-readonly"(){return s()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??i?.legendId()},get"aria-describedby"(){return q()},get"aria-invalid"(){return K()},get"data-disabled"(){return o()},get"data-readonly"(){return s()},get"data-required"(){return l()},get"data-valid"(){return W.valid===!0},get"data-invalid"(){return W.valid===!1},get"data-touched"(){return W.touched},get"data-dirty"(){return W.dirty},get"data-filled"(){return W.filled},get"data-focused"(){return W.focused}},Z,{ref:J,onKeyDown:Y,onBlur:X}))}})}var U=b(`<div class="text-sm font-bold">Best apple`),W=b(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/><!$><!/>`),G=[{value:`fuji-apple`,label:`Fuji`},{value:`gala-apple`,label:`Gala`},{value:`granny-smith-apple`,label:`Granny Smith`}],K=`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function q(){let e=f();return d(H,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=h(U);return s(t,`id`,e),t})(),d(u,{each:G,children:e=>(()=>{var t=h(W),n=t.firstChild,[r,i]=m(n.nextSibling),a=r.nextSibling,[s,c]=m(a.nextSibling);return y(t,d(z,{get value(){return e.value},class:K,get children(){return d(B,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),r,i),y(t,o(()=>e.label),s,c),t})()})]}})}var J=M(`# Radio Group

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
`,[`RadioGroup`,`Root`,`Indicator`]);function Y(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(q,{}),title:`RadioGroup.tsx`,code:`import { Radio } from '@subf/ui/radio'
import { RadioGroup } from '@subf/ui/radio-group'
import { For, createUniqueId } from 'solid-js'

const APPLES = [
  { value: 'fuji-apple', label: 'Fuji' },
  { value: 'gala-apple', label: 'Gala' },
  { value: 'granny-smith-apple', label: 'Granny Smith' },
] as const

const radioClass =
  'flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'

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

      <For each={APPLES}>
        {(apple) => (
          <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
            <Radio.Root value={apple.value} class={radioClass}>
              <Radio.Indicator class="flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current" />
            </Radio.Root>
            {apple.label}
          </label>
        )}
      </For>
    </RadioGroup>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { RadioGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> APPLES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'fuji-apple'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Fuji'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'gala-apple'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Gala'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'granny-smith-apple'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Granny Smith'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> radioClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RadioGroupBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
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
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">APPLES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">apple</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">apple.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">radioClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Radio.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">apple.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,n(a.code,{children:`<label>`}),` elements, or the `,n(a.code,{children:`Field`}),` and `,n(a.code,{children:`Fieldset`}),` components. See `,n(a.a,{href:`#labeling-a-radio-group`,children:`Labeling a radio group`}),` and the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import `,n(a.code,{children:`RadioGroup`}),` from `,n(a.code,{children:`@subf/ui/radio-group`}),` and `,n(a.code,{children:`Radio`}),` from `,n(a.code,{children:`@subf/ui/radio`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`labeling-a-radio-group`,children:`Labeling a radio group`}),`
`,e(a.p,{children:[`Label the group with `,n(a.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<div id="storage-type-label">Storage type</div>
<RadioGroup aria-labelledby="storage-type-label">{/* ... */}</RadioGroup>`,title:`Using aria-labelledby to label a radio group`}),`
`,e(a.p,{children:[`An enclosing `,n(a.code,{children:`<label>`}),` is the simplest labeling pattern for each radio:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<label>
  <Radio.Root value="ssd" />
  SSD
</label>`,title:`Using an enclosing label to label a radio button`}),`
`,n(a.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,e(a.p,{children:[`By default, `,n(a.code,{children:`<Radio.Root>`}),` renders a `,n(a.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each radio as a native button when using sibling labels (`,n(a.code,{children:`for`}),`/`,n(a.code,{children:`id`}),`).`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,e(a.p,{children:[`Native buttons with wrapping labels are supported by using the `,n(a.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`radio-group`,children:`RadioGroup`}),`
`,n(J.RadioGroup,{}),`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n(J.Root,{}),`
`,n(a.h3,{id:`indicator`,children:`Indicator`}),`
`,n(J.Indicator,{})]})}function X(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(Y,e)})):Y(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ve=e=>n(X,Object.assign({frontmatter:Q,headings:$,routePath:`/components/radio-group`,path:`components/radio-group/index`},e)),ye={info:{title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`},metadata:{title:`Radio Group — @subf/ui`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,meta:[{property:`og:title`,content:`Radio Group — @subf/ui`},{property:`og:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{property:`og:url`,content:`https://ui.subf.dev/components/radio-group`},{name:`twitter:title`,content:`Radio Group — @subf/ui`},{name:`twitter:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/radio-group`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/radio-group`},{rel:`alternate`,href:`/preview/feat-p0-shared-foundations/components/radio-group.md`}]}},Q={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}];export{ve as default,Q as frontmatter,$ as headings,ye as route};