import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{D as i,M as a,Mt as o,N as s,Q as c,U as l,X as u,at as d,dt as ee,g as f,h as p,lt as m,rt as h,ut as g,w as _,z as v}from"./base-B64p495L.js";import{t as te}from"./useFieldValidation-CVtOnCVs.js";import{n as y}from"./FieldsetRootContext-DA-9YgjP.js";import{t as b}from"./composite-D9Do-sdj.js";import{t as x}from"./controllable-value-Dl3i6cHN.js";import{n as S}from"./direction-context-D5ktl5cs.js";import{t as ne}from"./event-details-bAch4_7V.js";import{t as C}from"./events-BSruqs-s.js";import{a as w,d as T,g as re,h as E,l as ie,p as ae,s as oe,t as se,u as ce,v as D}from"./form-reset-D8Yl_dWU.js";import{t as O}from"./reasons-9a1L_1WR.js";import{c as k,s as le,t as A}from"./render-BXvV9AM4.js";import{t as j}from"./create-context-provider-DpGELmUU.js";import{t as M}from"./createTypes-BZjX-te2.js";import{t as N}from"./FieldItemContext-DKbi9v5B.js";import{t as P}from"./button-behavior-DyeY-BSl.js";import{n as F,t as ue}from"./hidden-input-Du8DjgF1.js";import{t as I}from"./transition-status-CfXUQO0J.js";var[L,R]=j(`RadioGroup`,{optional:!0}),[z,B]=j(`RadioRoot`);function V(e){return typeof e==`string`?e:String(e)}var H=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())};function U(e){let t=R(),n=ie(!0),r=N(),i=E(),a=()=>!!(n.disabled()||r.disabled()||t?.disabled()||e.disabled),s=()=>!!(t?.readOnly()||e.readOnly),l=()=>!!(t?.required()||e.required),d=()=>t?.form(),f=()=>t?.name(),p=()=>e.nativeButton??!1,_=()=>t?Object.is(t.checkedValue(),e.value):e.value===``,[v,te]=h(null),[y,b]=h(null),x=null,S=null,w=T(a,v),se=le(void 0,`radio`),ce=t?.registerControlId!==i.registerControlId,D=re({id:()=>e.id,enabled:()=>ce}),j=()=>p()?void 0:D(),M=()=>p()?D():se(),I={element:()=>v()??void 0,disabled:()=>a()&&!_(),checked:_};c(v,e=>{if(e&&t)return t.registerItem(I)});let L=t?.validation??n.validation;c(y,e=>{if(!e)return;let t=L.registerInput(e,{getControlElement:()=>x,value:void 0});return()=>{t?.()}}),c(()=>[y(),_(),a()],([e,r,i])=>{if(!e||(e.checked!==r&&(e.checked=r),r&&n.setFilled(!0),!t))return;if(i&&r){t.registerInputRef(null);return}let a=t.registerInputRef(e);return()=>{a?.()}}),ee(()=>{x=null,S=null});let B=()=>typeof e.tabindex==`number`||typeof e.tabindex==`string`?e.tabindex:t?t.disabled()?-1:_()?0:t.getItemTabIndex(I):a()?-1:0,U=P({disabled:a,focusableWhenDisabled:()=>!(!_()||t?.disabled()),nativeButton:p,tabIndex:B}),W=ae(()=>e[`aria-labelledby`],i.labelId,y,()=>!p(),j,()=>e[`aria-label`]||(x?.getAttribute(`aria-label`)??void 0)),G=k(n.state,{get checked(){return _()},get disabled(){return a()},get readOnly(){return s()},get required(){return l()}}),K=e=>{x=e,te(e)},q=e=>{S=e,e.checked=o(_),b(e)},J=e=>{if(e.defaultPrevented||o(a)||o(s))return;e.preventDefault();let t=S;t&&F(t,e)},de=e=>{w(!0),t&&t.setActiveItem(I),e.defaultPrevented||o(a)||o(s)||!t||!o(t.touched)||(S?.click(),t.setTouched(!1))},Y=()=>{t||w(!1)},fe=e=>{(o(s)||o(a))&&e.preventDefault(),e.stopPropagation()},X=r=>{if(r.defaultPrevented)return;if(o(a)||o(s)||e.value===void 0){r.preventDefault(),r.currentTarget.checked=o(_);return}let i=ne(O.none,r);t?.setCheckedValue(e.value,i),i.isCanceled?r.currentTarget.checked=o(_):n.setTouched(!0)},{ariaInvalid:Z,ariaDescribedBy:Q}=oe({validation:L,disabled:a,stateInvalid:()=>G.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:i.getAriaDescribedBy}),$=g(e,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return u(z,{value:G,get children(){return[u(A,m({defaultTag:`span`,state:G,get id(){return M()},role:`radio`},()=>p()?{type:U.type(),disabled:U.disabled()}:{},{get tabindex(){return B()},get"aria-checked"(){return _()?`true`:`false`},get"aria-disabled"(){return U.ariaDisabled()},get"aria-readonly"(){return s()?`true`:void 0},get"aria-required"(){return l()?`true`:void 0},get"aria-labelledby"(){return W()},get"aria-invalid"(){return Z()},get"aria-describedby"(){return Q()},get"data-checked"(){return _()},get"data-unchecked"(){return!_()},get"data-disabled"(){return a()},get"data-readonly"(){return s()},get"data-required"(){return l()},get"data-valid"(){return G.valid===!0},get"data-invalid"(){return G.valid===!1},get"data-dirty"(){return G.dirty},get"data-touched"(){return G.touched},get"data-filled"(){return G.filled},get"data-focused"(){return G.focused}},$,{ref:[e.ref,K],get onClick(){return C(e.onClick,J)},get onFocus(){return C(e.onFocus,de)},get onBlur(){return C(e.onBlur,Y)},get onKeyDown(){return C(e.onKeyDown,C(H,U.handleKeyDown))},get onKeyUp(){return C(e.onKeyUp,U.handleKeyUp)}})),u(ue,m({type:`radio`,get checked(){return _()},get disabled(){return a()},get form(){return d()},get id(){return j()},get name(){return f()},get required(){return l()},get readonly(){return s()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Z()},get"aria-describedby"(){return Q()}},()=>e.value===void 0?{}:{value:V(e.value)},{ref:[e.inputRef,q],onChange:X,onClick:fe,onFocus:()=>x?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function W(e){let t=B(),n=I({open:()=>t.checked}),r=n.createElementRef(),a=k(t,{get transitionStatus(){return n.transitionStatus()}}),o=g(e,`keepMounted`,`ref`);return i(()=>i(()=>!!(e.keepMounted||n.mounted()))()?u(A,m({defaultTag:`span`,state:a,get"data-checked"(){return a.checked},get"data-unchecked"(){return!a.checked},get"data-disabled"(){return a.disabled},get"data-readonly"(){return a.readOnly},get"data-required"(){return a.required},get"data-valid"(){return a.valid===!0},get"data-invalid"(){return a.valid===!1},get"data-dirty"(){return a.dirty},get"data-touched"(){return a.touched},get"data-filled"(){return a.filled},get"data-focused"(){return a.focused},get"data-starting-style"(){return n.transitionStatus()===`starting`},get"data-ending-style"(){return n.transitionStatus()===`ending`}},o,{ref:[e.ref,r]})):void 0)}function G(e,t){if(Array.isArray(e))for(let n of e)G(n,t);else typeof e==`function`&&e(t)}function K(e){let t=ie(!0),n=E(),r=D(),i=y(!0),a=S(),s=()=>!!(t.disabled()||i?.disabled()||e.disabled),c=()=>!!e.readOnly,l=()=>!!e.required,d=()=>t.name()??e.name,ee=()=>e.form,[f,p]=x({value:()=>e.value,defaultValue:()=>e.defaultValue,onChange:(t,n)=>e.onValueChange?.(t,n)}),_=!1,v=()=>_,T=e=>(_=typeof e==`function`?e(_):e,_);re({id:null});let ae=le(()=>e.id,`radio-group`),[j,M]=h(null),N=null,P=null,F=t=>{N!==t&&(N=t,G(e.inputRef,t))},ue=e=>{if(e)return e.disabled||(P||=e,(e.checked||N==null||N.disabled)&&F(e)),()=>{if(P===e&&(P=null),N===e){let n=P;if(!n){for(let r of t.validation.registeredInputs.keys())if(r!==e&&r instanceof HTMLInputElement&&!r.disabled){n=r;break}}F(n)}}};ce({field:t,enabled:()=>!s(),id:ae,name:()=>e.name,value:()=>f()??null,getControlElement:()=>t.validation.getInputControl(),getValue:()=>{let e=o(f),n=r.getElement();if(!n)return e??null;for(let r of t.validation.registeredInputs.keys())if(r.checked&&te(r,n))return e??null;return null}}),w({field:t,value:f,name:d,isFilled:e=>e!=null,isDirty:(e,t)=>!Object.is(e,t),onValueUpdated(e){e==null&&P&&!P.disabled&&F(P)}}),se(j,t=>{if(o(()=>e.value!==void 0))return;let n=o(()=>e.defaultValue),r=ne(O.none,t);p(n,r),r.isCanceled&&t.preventDefault()});let[I,R]=h(!1),z=b({orientation:()=>`both`,direction:a,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>e.findIndex(e=>e.checked()),preserveActiveIndex:I}),B=e=>{R(!0);let t=o(z.items).indexOf(e);t>=0&&z.setActiveIndex(t)},V=e=>{e.defaultPrevented||o(s)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(T(!0),z.handleKeyDown(e))},H=e=>{e.currentTarget.contains(e.relatedTarget)||(R(!1),T(!1),t.setTouched(!0),t.setFocused(!1),o(t.validationMode)===`onBlur`&&t.validation.commit(o(f)))},U=k(t.state,{get disabled(){return s()},get readOnly(){return c()},get required(){return l()}}),W={disabled:s,readOnly:c,required:l,form:ee,name:d,checkedValue:f,setCheckedValue:p,touched:v,setTouched:T,validation:t.validation,registerInputRef:ue,registerItem:z.registerItem,getItemTabIndex:z.getItemTabIndex,setActiveItem:B,registerControlId:n.registerControlId},{ariaInvalid:K,ariaDescribedBy:q}=oe({validation:t.validation,disabled:s,stateInvalid:()=>U.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),J=g(e,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return u(L,{value:W,get children(){return u(A,m({defaultTag:`div`,state:U,get id(){return e.id},role:`radiogroup`,get"aria-required"(){return l()?`true`:void 0},get"aria-disabled"(){return s()?`true`:void 0},get"aria-readonly"(){return c()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??i?.legendId()},get"aria-describedby"(){return q()},get"aria-invalid"(){return K()},get"data-disabled"(){return s()},get"data-readonly"(){return c()},get"data-required"(){return l()},get"data-valid"(){return U.valid===!0},get"data-invalid"(){return U.valid===!1},get"data-touched"(){return U.touched},get"data-dirty"(){return U.dirty},get"data-filled"(){return U.filled},get"data-focused"(){return U.focused}},J,{ref:[e.ref,e=>M(e)],get onKeyDown(){return C(e.onKeyDown,V)},get onBlur(){return C(e.onBlur,H)}}))}})}var q=v(`<div class="text-sm font-bold">Best apple`),J=v(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/><!$><!/>`),de=[{value:`fuji-apple`,label:`Fuji`},{value:`gala-apple`,label:`Gala`},{value:`granny-smith-apple`,label:`Granny Smith`}],Y=`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function fe(){let e=d();return u(K,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=p(q);return s(t,`id`,e),t})(),u(l,{each:de,children:e=>(()=>{var t=p(J),n=t.firstChild,[r,i]=f(n.nextSibling),o=r.nextSibling,[s,c]=f(o.nextSibling);return _(t,u(U,{get value(){return e.value},class:Y,get children(){return u(W,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),r,i),_(t,a(()=>e.label),s,c),t})()})]}})}var X=M(`# Radio Group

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
`,[`RadioGroup`,`Root`,`Indicator`]);function Z(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||$(`Demo`,!0),o||$(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(fe,{}),title:`RadioGroup.tsx`,code:`import { Radio } from '@subf/ui/radio'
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
`,t(X.Indicator,{})]})}function Q(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Z,e)})):Z(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var pe=e=>t(Q,Object.assign({frontmatter:he,headings:ge,routePath:`/components/radio-group`,path:`components/radio-group/index`},e)),me={info:{title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`},metadata:{title:`Radio Group — @subf/ui`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,meta:[{property:`og:title`,content:`Radio Group — @subf/ui`},{property:`og:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{property:`og:url`,content:`https://ui.subf.dev/components/radio-group`},{name:`twitter:title`,content:`Radio Group — @subf/ui`},{name:`twitter:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/radio-group`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/radio-group`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/radio-group.md`}]}},he={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`},ge=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}];export{pe as default,he as frontmatter,ge as headings,me as route};