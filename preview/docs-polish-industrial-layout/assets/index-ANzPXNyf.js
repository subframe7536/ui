import{a as e,o as t,s as n,t as r}from"./mdx-components-CKNCanL3.js";import{D as i,M as a,N as o,Nt as s,Q as c,U as l,X as u,at as d,et as ee,ft as te,g as f,h as p,lt as m,rt as h,ut as g,w as _,z as v}from"./base-ByIlFwwl.js";import{t as ne}from"./useFieldValidation-zPlPq76Y.js";import{n as y}from"./FieldsetRootContext-BRP7TR82.js";import{$ as re,Bn as b,En as ie,Et as x,I as S,Kn as C,L as ae,On as w,Pn as T,R as E,Sn as oe,Tn as D,Y as O,Z as se,at as ce,b as le,ct as ue,et as k,jt as A,lt as de,ot as fe,rt as pe,tt as j,zn as me}from"./DocsLayout-DIXseR9s.js";import{t as M}from"./createTypes-BRIWdmB7.js";import{t as he}from"./FieldItemContext-Bd2o5XWI.js";var[N,ge]=C(`RadioGroup`,{optional:!0}),[P,F]=C(`RadioRoot`);function I(e){return typeof e==`string`?e:String(e)}var _e=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())},L=e=>{e.preventDefault()};function R(e){let t=ge(),n=re(!0),r=he(),a=ce(),o=()=>!!(n.disabled()||r.disabled()||t?.disabled()||e.disabled),l=()=>!!(t?.readOnly()||e.readOnly),d=()=>!!(t?.required()||e.required),ee=()=>t?.form(),f=()=>t?.name(),p=()=>e.nativeButton??!1,_=()=>t?t.isChecked(e.value):e.value===``,[v,ne]=h(null),[y,x]=h(null),C=null,E=null,O=j(o,v),le=me(void 0,`radio`),ue=t?.registerControlId!==a.registerControlId,k=fe({id:()=>e.id,enabled:()=>ue}),A=()=>p()?void 0:k(),de=()=>p()?k():le(),M={element:()=>v()??void 0,disabled:()=>o()&&!_(),checked:_,value:()=>e.value};c(v,e=>{if(e&&t)return t.registerItem(M)});let N=t?.validation??n.validation;c(y,e=>{if(!e)return;let t=N.registerInput(e,{getControlElement:()=>C,value:void 0});return()=>{t?.()}}),c(()=>[y(),_(),o()],([e,r,i])=>{if(!e||(e.checked!==r&&(e.checked=r),r&&n.setFilled(!0),!t))return;if(i&&r){t.registerInputRef(null);return}let a=t.registerInputRef(e);return()=>{a?.()}}),te(()=>{C=null,E=null});let F=()=>typeof e.tabindex==`number`||typeof e.tabindex==`string`?e.tabindex:t?t.disabled()?-1:_()?0:t.getItemTabIndex(M):o()?-1:0,R=w({disabled:o,focusableWhenDisabled:()=>!(!_()||t?.disabled()),nativeButton:p,tabIndex:F}),z=pe(()=>e[`aria-labelledby`],a.labelId,y,()=>!p(),A,()=>e[`aria-label`]||(C?.getAttribute(`aria-label`)??void 0)),B=b(n.state,{get checked(){return _()},get disabled(){return o()},get readOnly(){return l()},get required(){return d()}}),V=(e,t)=>{if(Array.isArray(e))for(let n of e)V(n,t);else typeof e==`function`&&e(t)},H=t=>{C=t,ne(t),V(e.ref,t)},U=t=>{E=t,t.checked=s(_),x(t),V(e.inputRef,t)},W=e=>{if(e.defaultPrevented||s(o)||s(l))return;e.preventDefault();let t=E;t&&ae(t,e)},G=e=>{O(!0),t&&t.setActiveItem(M),e.defaultPrevented||s(o)||s(l)||!t||!s(t.touched)||(E?.click(),t.setTouched(!1))},K=()=>{t||O(!1)},q=e=>{(s(l)||s(o))&&e.preventDefault(),e.stopPropagation()},J=r=>{if(r.defaultPrevented)return;if(s(o)||s(l)||e.value===void 0){r.preventDefault(),r.currentTarget.checked=s(_);return}let i=ie(oe.none,r);t?.setCheckedValue(e.value,i),i.isCanceled?r.currentTarget.checked=s(_):n.setTouched(!0)},{ariaInvalid:Y,ariaDescribedBy:X}=se({validation:N,disabled:o,stateInvalid:()=>B.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:a.getAriaDescribedBy}),Z=t=>{D(t,e.onClick,W)},ve=t=>{D(t,e.onFocus,G)},Q=t=>{D(t,e.onBlur,K)},$=t=>{D(t,e.onKeyDown,e=>{_e(e),e.baseUIHandlerPrevented||R.handleKeyDown(e)})},ye=t=>{D(t,e.onKeyUp,R.handleKeyUp)},be=()=>{C?.focus()},xe=g(e,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return u(P,{value:B,get children(){return[u(T,m({defaultTag:`span`,state:B,get id(){return de()},role:`radio`},()=>p()?{type:R.type(),disabled:R.disabled()}:{},{get tabindex(){return F()},get"aria-checked"(){return _()?`true`:`false`},get"aria-disabled"(){return R.ariaDisabled()},get"aria-readonly"(){return l()?`true`:void 0},get"aria-required"(){return d()?`true`:void 0},get"aria-labelledby"(){return z()},get"aria-invalid"(){return Y()},get"aria-describedby"(){return X()},get"data-checked"(){return _()},get"data-unchecked"(){return!_()},get"data-disabled"(){return o()},get"data-readonly"(){return l()},get"data-required"(){return d()},get"data-valid"(){return B.valid===!0},get"data-invalid"(){return B.valid===!1},get"data-dirty"(){return B.dirty},get"data-touched"(){return B.touched},get"data-filled"(){return B.filled},get"data-focused"(){return B.focused}},xe,{ref:H,onClick:Z,onFocus:ve,onBlur:Q,onKeyDown:$,onKeyUp:ye})),u(S,{type:`radio`,get checked(){return _()},get disabled(){return o()},get form(){return ee()},get id(){return A()},get name(){return f()},get required(){return d()},get readonly(){return l()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Y()},get"aria-describedby"(){return X()},get value(){return i(()=>e.value!==void 0)()?I(e.value):void 0},ref:U,onChange:J,onClick:q,onFocus:be,onInvalid:L})]}})}function z(e){let t=F(),n=x({open:()=>t.checked}),r=n.createElementRef(),a=b(t,{get transitionStatus(){return n.transitionStatus()}}),o=g(e,`keepMounted`,`ref`);return i(()=>i(()=>!!(e.keepMounted||n.mounted()))()?u(T,m({defaultTag:`span`,state:a,get"data-checked"(){return a.checked},get"data-unchecked"(){return!a.checked},get"data-disabled"(){return a.disabled},get"data-readonly"(){return a.readOnly},get"data-required"(){return a.required},get"data-valid"(){return a.valid===!0},get"data-invalid"(){return a.valid===!1},get"data-dirty"(){return a.dirty},get"data-touched"(){return a.touched},get"data-filled"(){return a.filled},get"data-focused"(){return a.focused},get"data-starting-style"(){return n.transitionStatus()===`starting`},get"data-ending-style"(){return n.transitionStatus()===`ending`}},o,{ref:[e.ref,r]})):void 0)}function B(e,t){if(Array.isArray(e))for(let n of e)B(n,t);else typeof e==`function`&&e(t)}function V(e){let t=re(!0),n=ce(),r=ue(),i=y(!0),a=le(),o=()=>!!(t.disabled()||i?.disabled()||e.disabled),c=()=>!!e.readOnly,l=()=>!!e.required,d=()=>t.name()??e.name,te=()=>e.form,[f,p]=A({value:()=>e.value,defaultValue:()=>e.defaultValue,onChange:(t,n)=>e.onValueChange?.(t,n)}),_=new WeakMap,v=1,x=e=>{if(e===null)return`null`;let t=typeof e;if(t===`string`)return`s:${e}`;if(t===`number`)return Object.is(e,-0)?`n:-0`:`n:${e}`;if(t===`boolean`)return e?`b:1`:`b:0`;if(t===`bigint`)return`bi:${e}`;if(t===`symbol`)return e;let n=e,r=_.get(n);return r===void 0&&(r=`o:${v}`,v+=1,_.set(n,r)),r},S,C=ee(e=>{let t=f(),n=t===void 0?void 0:x(t);S!==void 0&&S!==n&&delete e[S],n!==void 0&&(e[n]=!0),S=n},{}),ae=e=>e===void 0?f()===void 0:C[x(e)]===!0,w=!1,pe=()=>w,j=e=>(w=typeof e==`function`?e(w):e,w);fe({id:null});let M=me(()=>e.id,`radio-group`),[he,ge]=h(null),P=null,F=null,I=t=>{P!==t&&(P=t,B(e.inputRef,t))},_e=e=>{if(e)return e.disabled||(F||=e,(e.checked||P==null||P.disabled)&&I(e)),()=>{if(F===e&&(F=null),P===e){let n=F;if(!n){for(let r of t.validation.registeredInputs.keys())if(r!==e&&r instanceof HTMLInputElement&&!r.disabled){n=r;break}}I(n)}}};k({field:t,enabled:()=>!o(),id:M,name:()=>e.name,value:()=>f()??null,getControlElement:()=>t.validation.getInputControl(),getValue:()=>{let e=s(f),n=r.getElement();if(!n)return e??null;for(let r of t.validation.registeredInputs.keys())if(r.checked&&ne(r,n))return e??null;return null}}),O({field:t,value:f,name:d,isFilled:e=>e!=null,isDirty:(e,t)=>!Object.is(e,t),onValueUpdated(e){e==null&&F&&!F.disabled&&I(F)}}),E(he,t=>{if(s(()=>e.value!==void 0))return;let n=s(()=>e.defaultValue),r=ie(oe.none,t);p(n,r),r.isCanceled&&t.preventDefault()});let[L,R]=h(!1),z=de({orientation:()=>`both`,direction:a,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>{let t=f();return e.findIndex(e=>Object.is(t,e.value()))},preserveActiveIndex:L}),V=e=>{R(!0);let t=s(z.items).indexOf(e);t>=0&&z.setActiveIndex(t)},H=e=>{e.defaultPrevented||s(o)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(j(!0),z.handleKeyDown(e))},U=e=>{e.currentTarget.contains(e.relatedTarget)||(R(!1),j(!1),t.setTouched(!0),t.setFocused(!1),s(t.validationMode)===`onBlur`&&t.validation.commit(s(f)))},W=b(t.state,{get disabled(){return o()},get readOnly(){return c()},get required(){return l()}}),G={disabled:o,readOnly:c,required:l,form:te,name:d,checkedValue:f,isChecked:ae,setCheckedValue:p,touched:pe,setTouched:j,validation:t.validation,registerInputRef:_e,registerItem:z.registerItem,getItemTabIndex:z.getItemTabIndex,setActiveItem:V,registerControlId:n.registerControlId},{ariaInvalid:K,ariaDescribedBy:q}=se({validation:t.validation,disabled:o,stateInvalid:()=>W.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),J=t=>{ge(t),B(e.ref,t)},Y=t=>{D(t,e.onKeyDown,H)},X=t=>{D(t,e.onBlur,U)},Z=g(e,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return u(N,{value:G,get children(){return u(T,m({defaultTag:`div`,state:W,get id(){return e.id},role:`radiogroup`,get"aria-required"(){return l()?`true`:void 0},get"aria-disabled"(){return o()?`true`:void 0},get"aria-readonly"(){return c()?`true`:void 0},get"aria-labelledby"(){return e[`aria-labelledby`]??n.labelId()??i?.legendId()},get"aria-describedby"(){return q()},get"aria-invalid"(){return K()},get"data-disabled"(){return o()},get"data-readonly"(){return c()},get"data-required"(){return l()},get"data-valid"(){return W.valid===!0},get"data-invalid"(){return W.valid===!1},get"data-touched"(){return W.touched},get"data-dirty"(){return W.dirty},get"data-filled"(){return W.filled},get"data-focused"(){return W.focused}},Z,{ref:J,onKeyDown:Y,onBlur:X}))}})}var H=v(`<div class="text-sm font-bold">Best apple`),U=v(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/><!$><!/>`),W=[{value:`fuji-apple`,label:`Fuji`},{value:`gala-apple`,label:`Gala`},{value:`granny-smith-apple`,label:`Granny Smith`}],G=`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`;function K(){let e=d();return u(V,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=p(H);return o(t,`id`,e),t})(),u(l,{each:W,children:e=>(()=>{var t=p(U),n=t.firstChild,[r,i]=f(n.nextSibling),o=r.nextSibling,[s,c]=f(o.nextSibling);return _(t,u(R,{get value(){return e.value},class:G,get children(){return u(z,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),r,i),_(t,a(()=>e.label),s,c),t})()})]}})}var q=M(`# Radio Group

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
`,[`RadioGroup`,`Root`,`Indicator`]);function J(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||X(`Demo`,!0),o||X(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(K,{}),title:`RadioGroup.tsx`,code:`import { Radio } from '@subf/ui/radio'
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
`,t(q.RadioGroup,{}),`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(q.Root,{}),`
`,t(a.h3,{id:`indicator`,children:`Indicator`}),`
`,t(q.Indicator,{})]})}function Y(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(J,e)})):J(e)}function X(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Z=e=>t(Y,Object.assign({frontmatter:Q,headings:$,routePath:`/components/radio-group`,path:`components/radio-group/index`},e)),ve={info:{title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`},metadata:{title:`Radio Group — @subf/ui`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,meta:[{property:`og:title`,content:`Radio Group — @subf/ui`},{property:`og:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{property:`og:url`,content:`https://ui.subf.dev/components/radio-group`},{name:`twitter:title`,content:`Radio Group — @subf/ui`},{name:`twitter:description`,content:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/radio-group`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/radio-group`},{rel:`alternate`,href:`/preview/docs-polish-industrial-layout/components/radio-group.md`}]}},Q={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}];export{Z as default,Q as frontmatter,$ as headings,ve as route};