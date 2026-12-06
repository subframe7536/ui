import{$ as e,D as t,N as n,Ot as r,Y as i,at as a,g as o,h as s,ot as c,q as l,st as u,tt as d,w as f,z as p}from"./base-DkqqqTY3.js";import{i as m,n as h,r as g,t as _}from"./mdx-CNRsa41O.js";import{t as v}from"./useFieldValidation-CGFCliqc.js";import{n as y}from"./FieldsetRootContext-DTr60emP.js";import{t as b}from"./composite-Cw846sAX.js";import{t as ee}from"./controllable-value-CEVK3T42.js";import{n as x}from"./direction-context-CkKck2RT.js";import{t as te}from"./event-details-bAch4_7V.js";import{t as S}from"./events-DBoLG75p.js";import{o as ne,r as re,s as C,t as w}from"./form-reset-CqQt0Ike.js";import{a as ie,i as ae,n as T}from"./labelable-provider-B8LYTUox.js";import{t as E}from"./reasons-9a1L_1WR.js";import{a as oe,i as D,t as O}from"./render-C4vmXNBA.js";import{t as k}from"./create-context-provider-dViKbuMc.js";import{t as A}from"./createTypes-CDp_WRWC.js";import{t as j}from"./FieldItemContext-zNgmj68c.js";import{t as se}from"./button-behavior-B7VzTS-w.js";import{t as ce}from"./hidden-input-D97ybliT.js";import{t as M}from"./transition-status-WneMpzbx.js";var[le,,ue]=k(`RadioGroup`),[N,,P]=k(`RadioRoot`);function F(){let e=P();if(e===void 0)throw Error(`@subf/ui: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.`);return e}function I(e,t){t.altKey||t.ctrlKey||t.metaKey||t.shiftKey?e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,altKey:t.altKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,shiftKey:t.shiftKey})):e.click()}function L(e){return typeof e==`string`?e:String(e)}var de=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())};function R(n){let o=ue(),s=ne(!0),d=j(),f=ae(),p=()=>!!(s.disabled()||d.disabled()||o?.disabled()||n.disabled),m=()=>!!(o?.readOnly()||n.readOnly),h=()=>!!(o?.required()||n.required),g=()=>o?.form(),_=()=>o?.name(),v=()=>n.nativeButton??n.render===`button`,y=()=>o?Object.is(o.checkedValue(),n.value):n.value===``,[b,ee]=e(null),[x,re]=e(null),w={current:null},k={current:null},A=C(p,b),M=oe(void 0,`radio`),le=o?.registerControlId!==f.registerControlId,P=ie({id:()=>typeof n.id==`string`&&n.id?n.id:void 0,enabled:()=>le}),F=()=>v()?void 0:P(),R=()=>v()?P():M(),z={element:()=>b()??void 0,disabled:()=>p()&&!y(),checked:y};i(b,e=>{if(e&&o)return o.registerItem(z)});let B=o?.validation??s.validation;i(x,e=>{if(!e)return;let t=B.registerInput(e,{controlRef:w,value:void 0});return()=>{t?.()}}),i(()=>[x(),y(),p()],([e,t,n])=>{if(!e||(e.checked!==t&&(e.checked=t),t&&s.setFilled(!0),!o))return;if(n&&t){o.registerInputRef(null);return}let r=o.registerInputRef(e);return()=>{r?.()}}),u(()=>{w.current=null,k.current=null});let V=()=>typeof n.tabindex==`number`||typeof n.tabindex==`string`?n.tabindex:o?o.disabled()?-1:y()?0:o.getItemTabIndex(z):p()?-1:0,H=se({disabled:p,focusableWhenDisabled:()=>!(!y()||o?.disabled()),nativeButton:v,tabIndex:V}),U=T(()=>typeof n[`aria-labelledby`]==`string`?n[`aria-labelledby`]:void 0,f.labelId,x,()=>!v(),F,()=>typeof n[`aria-label`]==`string`?n[`aria-label`]:w.current?.getAttribute(`aria-label`)??void 0),W=()=>({...s.state(),checked:y(),disabled:p(),readOnly:m(),required:h()}),G=e=>{w.current=e,ee(e)},K=e=>{k.current=e,e.checked=r(y),re(e)},q=e=>{if(e.defaultPrevented||r(p)||r(m))return;e.preventDefault();let t=k.current;t&&I(t,e)},J=e=>{A(!0),o&&o.setActiveItem(z),e.defaultPrevented||r(p)||r(m)||!o||!r(o.touched)||(k.current?.click(),o.setTouched(!1))},Y=()=>{o||A(!1)},X=e=>{(r(m)||r(p))&&e.preventDefault(),e.stopPropagation()},Z=e=>{if(e.defaultPrevented)return;if(r(p)||r(m)||n.value===void 0){e.preventDefault(),e.currentTarget.checked=r(y);return}let t=te(E.none,e);o?.setCheckedValue(n.value,t),t.isCanceled?e.currentTarget.checked=r(y):s.setTouched(!0)},Q=()=>typeof n[`aria-describedby`]==`string`?n[`aria-describedby`]:void 0,$=()=>B.getValidationProps(p(),{"aria-invalid":n[`aria-invalid`],"aria-describedby":f.getAriaDescribedBy(Q())}),fe=()=>{let e=$()[`aria-invalid`];return e===void 0?n[`aria-invalid`]===void 0?W().valid===!1&&!p()?`true`:void 0:n[`aria-invalid`]:e===!0?`true`:e},pe=()=>{let e=$()[`aria-describedby`];return typeof e==`string`&&e?e:f.getAriaDescribedBy(Q())},me=c(n,`render`,`class`,`style`,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return l(N,{value:W,get children(){return[l(O,a({defaultTag:`span`,get render(){return n.render},get state(){return D(W,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`checked`,`readOnly`,`required`])},get id(){return R()},role:`radio`},()=>v()?{type:H.type(),disabled:H.disabled()}:{},{get tabindex(){return V()},get"aria-checked"(){return y()?`true`:`false`},get"aria-disabled"(){return H.ariaDisabled()},get"aria-readonly"(){return m()?`true`:void 0},get"aria-required"(){return h()?`true`:void 0},get"aria-labelledby"(){return U()},get"aria-invalid"(){return fe()},get"aria-describedby"(){return pe()},get"data-checked"(){return y()?``:void 0},get"data-unchecked"(){return y()?void 0:``},get"data-disabled"(){return p()?``:void 0},get"data-readonly"(){return m()?``:void 0},get"data-required"(){return h()?``:void 0},get"data-valid"(){return W().valid===!0?``:void 0},get"data-invalid"(){return W().valid===!1?``:void 0},get"data-dirty"(){return W().dirty?``:void 0},get"data-touched"(){return W().touched?``:void 0},get"data-filled"(){return W().filled?``:void 0},get"data-focused"(){return W().focused?``:void 0}},me,{ref:[n.ref,G],get class(){return t(()=>typeof n.class==`function`)()?n.class(W()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(W()):n.style},get onClick(){return S(n.onClick,q)},get onFocus(){return S(n.onFocus,J)},get onBlur(){return S(n.onBlur,Y)},get onKeyDown(){return S(n.onKeyDown,S(de,H.handleKeyDown))},get onKeyUp(){return S(n.onKeyUp,H.handleKeyUp)}})),l(ce,a({type:`radio`,get checked(){return y()},get disabled(){return p()},get form(){return g()},get id(){return F()},get name(){return _()},get required(){return h()},get readonly(){return m()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return fe()},get"aria-describedby"(){return pe()}},()=>n.value===void 0?{}:{value:L(n.value)},{ref:[n.inputRef,K],onChange:Z,onClick:X,onFocus:()=>w.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function z(n){let r=F(),o=M({open:()=>r().checked}),[s,u]=e(null);i(s,e=>{if(e)return o.registerElement(e)});let d=()=>({...r(),transitionStatus:o.transitionStatus()}),f=c(n,`render`,`class`,`style`,`keepMounted`,`ref`);return t(()=>t(()=>!!(n.keepMounted||o.mounted()))()?l(O,a({defaultTag:`span`,get render(){return n.render},get state(){return D(d,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`checked`,`readOnly`,`required`,`transitionStatus`])},get"data-checked"(){return d().checked?``:void 0},get"data-unchecked"(){return d().checked?void 0:``},get"data-disabled"(){return d().disabled?``:void 0},get"data-readonly"(){return d().readOnly?``:void 0},get"data-required"(){return d().required?``:void 0},get"data-valid"(){return d().valid===!0?``:void 0},get"data-invalid"(){return d().valid===!1?``:void 0},get"data-dirty"(){return d().dirty?``:void 0},get"data-touched"(){return d().touched?``:void 0},get"data-filled"(){return d().filled?``:void 0},get"data-focused"(){return d().focused?``:void 0},get"data-starting-style"(){return o.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return o.transitionStatus()===`ending`?``:void 0}},f,{ref:[n.ref,e=>u(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(d()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(d()):n.style}})):void 0)}function B(e,t){typeof e==`function`&&e(t)}function V(n){let o=ne(!0),s=ae(),u=re(),d=y(!0),f=x(),p=()=>!!(o.disabled()||d?.disabled()||n.disabled),m=()=>!!n.readOnly,h=()=>!!n.required,g=()=>o.name()??n.name,_=()=>n.form,[C,T]=ee({value:()=>n.value,defaultValue:()=>n.defaultValue,onChange:(e,t)=>n.onValueChange?.(e,t)}),k=!1,A=()=>k,j=e=>(k=typeof e==`function`?e(k):e,k),se=(e,t)=>{T(e,t)};ie({id:null});let ce=oe(()=>typeof n.id==`string`?n.id:void 0,`radio-group`),[M,ue]=e(null),N=Symbol(`radio-group-control`),P={get current(){return o.validation.getInputControl()},set current(e){}},F=null,I=null,L=e=>{F!==e&&(F=e,B(n.inputRef,e))},de=e=>{if(e)return e.disabled||(I||=e,(e.checked||F==null||F.disabled)&&L(e)),()=>{I===e&&(I=null),F===e&&L(null)}},R=()=>{let e=r(C),t=u.elementRef.current;if(!t)return e??null;for(let n of o.validation.registeredInputs.keys())if(n.checked&&v(n,t))return e??null;return null};i(()=>({enabled:!p(),id:ce(),name:n.name,value:C()}),({enabled:e,id:t,name:n,value:r})=>{if(!e)o.registerFieldControl(N,void 0);else return o.registerFieldControl(N,{controlRef:P,id:t,name:n,getValue:R,value:r??null}),()=>{o.registerFieldControl(N,void 0)}}),i(()=>C(),e=>{o.setFilled(e!=null)});let z=r(C);i(()=>C(),e=>{Object.is(z,e)||(z=e,u.clearErrors(r(g)),o.setDirty(!Object.is(e,r(o.validityData).initialValue)),o.validation.change(e),e==null&&I&&!I.disabled&&L(I))}),w(M,e=>{if(r(()=>n.value!==void 0))return;let t=r(()=>n.defaultValue),i=te(E.none,e);T(t,i),i.isCanceled&&e.preventDefault()});let[V,H]=e(!1),U=b({orientation:()=>`both`,direction:f,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>e.findIndex(e=>e.checked()),preserveActiveIndex:V}),W=e=>{H(!0);let t=r(U.items).indexOf(e);t>=0&&U.setActiveIndex(t)},G=e=>{e.defaultPrevented||r(p)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(j(!0),U.handleKeyDown(e))},K=e=>{e.currentTarget.contains(e.relatedTarget)||(H(!1),j(!1),o.setTouched(!0),o.setFocused(!1),r(o.validationMode)===`onBlur`&&o.validation.commit(r(C)))},q=()=>({...o.state(),disabled:p(),readOnly:m(),required:h()}),J={disabled:p,readOnly:m,required:h,form:_,name:g,checkedValue:C,setCheckedValue:se,touched:A,setTouched:j,validation:o.validation,registerInputRef:de,registerItem:U.registerItem,getItemTabIndex:U.getItemTabIndex,setActiveItem:W,registerControlId:s.registerControlId},Y=()=>typeof n[`aria-describedby`]==`string`?n[`aria-describedby`]:void 0,X=()=>o.validation.getValidationProps(p(),{"aria-invalid":n[`aria-invalid`],"aria-describedby":s.getAriaDescribedBy(Y())}),Z=()=>{let e=X()[`aria-invalid`];return e===void 0?n[`aria-invalid`]===void 0?q().valid===!1&&!p()?`true`:void 0:n[`aria-invalid`]:e===!0?`true`:e},Q=()=>{let e=X()[`aria-describedby`];return typeof e==`string`&&e?e:s.getAriaDescribedBy(Y())},$=c(n,`render`,`class`,`style`,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`);return l(le,{value:J,get children(){return l(O,a({defaultTag:`div`,get render(){return n.render},get state(){return D(q,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`readOnly`,`required`])},get id(){return n.id},role:`radiogroup`,get"aria-required"(){return h()?`true`:void 0},get"aria-disabled"(){return p()?`true`:void 0},get"aria-readonly"(){return m()?`true`:void 0},get"aria-labelledby"(){return n[`aria-labelledby`]??s.labelId()??d?.legendId()},get"aria-describedby"(){return Q()},get"aria-invalid"(){return Z()},get"data-disabled"(){return p()?``:void 0},get"data-readonly"(){return m()?``:void 0},get"data-required"(){return h()?``:void 0},get"data-valid"(){return q().valid===!0?``:void 0},get"data-invalid"(){return q().valid===!1?``:void 0},get"data-touched"(){return q().touched?``:void 0},get"data-dirty"(){return q().dirty?``:void 0},get"data-filled"(){return q().filled?``:void 0},get"data-focused"(){return q().focused?``:void 0}},$,{ref:[n.ref,e=>ue(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(q()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(q()):n.style},get onKeyDown(){return S(n.onKeyDown,G)},get onBlur(){return S(n.onBlur,K)}}))}})}var H=p(`<div class="text-sm font-bold">Best apple`),U=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),W=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),G=p(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`);function K(){let e=d();return l(V,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=s(H);return n(t,`id`,e),t})(),(()=>{var e=s(U),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(R,{value:`fuji-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(z,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=s(W),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(R,{value:`gala-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(z,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=s(G),t=e.firstChild,[n,r]=o(t.nextSibling);return f(e,l(R,{value:`granny-smith-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return l(z,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})()]}})}var q=A(`# Radio Group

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
`,[`RadioGroup`,`Root`,`Indicator`]);function J(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},m(),e.components),{CodeBlock:n,Demo:r}=t;return r||X(`Demo`,!0),n||X(`CodeBlock`,!0),g(_,{children:[h(r,{preview:h(K,{}),title:`RadioGroup.tsx`,children:h(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
`,h(q.RadioGroup,{}),`
`,h(t.h3,{id:`root`,children:`Root`}),`
`,h(q.Root,{}),`
`,h(t.h3,{id:`indicator`,children:`Indicator`}),`
`,h(q.Indicator,{})]})}function Y(e={}){let{wrapper:t}=Object.assign({},m(),e.components);return t?h(t,Object.assign({},e,{children:h(J,e)})):J(e)}function X(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Z=e=>{let t=m();return l(t.DocPage,{routePath:`/components/radio-group`,title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,packagePath:`@subf/ui/radio-group`,baseUiHref:`https://base-ui.com/react/components/radio`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}],get children(){return l(Y,e)}})},Q={},$={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`};export{Z as default,$ as frontmatter,Q as route};