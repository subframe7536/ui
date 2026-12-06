import{$ as e,D as t,I as n,N as r,Ot as i,Y as a,at as o,g as s,h as c,j as l,ot as u,p as d,q as f,st as p,tt as m,w as h,z as g}from"./base-CtiRzem-.js";import{i as _,n as v,r as y,t as b}from"./mdx-0y01ATTS.js";import{t as ee}from"./useFieldValidation-BfP8eV9x.js";import{n as x}from"./FieldsetRootContext-bcLCA2EE.js";import{t as S}from"./composite-CZ9XNnpV.js";import{t as C}from"./controllable-value-Ce51zEPh.js";import{n as te}from"./direction-context-F__om4HR.js";import{t as ne}from"./event-details-bAch4_7V.js";import{t as w}from"./events-BWBjnaDp.js";import{o as re,r as T,s as ie,t as ae}from"./form-reset-PDBNSGVf.js";import{a as oe,i as se,n as E}from"./labelable-provider-CYsB7O1G.js";import{t as ce}from"./reasons-9a1L_1WR.js";import{r as le}from"./utils-DVz5acw5.js";import{t as D}from"./create-context-provider-BfYNfVM-.js";import{t as O}from"./createTypes-Bh5tgg1Z.js";import{t as ue}from"./FieldItemContext-BPaNaDS1.js";import{t as k}from"./button-behavior-B7VzTS-w.js";import{t as de}from"./hidden-input-BMeDSowo.js";import{t as A}from"./transition-status-DPZFcWue.js";var[fe,,pe]=D(`RadioGroup`),[me,,j]=D(`RadioRoot`);function M(){let e=j();if(e===void 0)throw Error(`@subf/ui: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>.`);return e}var N=g(`<span>`);function P(e,t){t.altKey||t.ctrlKey||t.metaKey||t.shiftKey?e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,altKey:t.altKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,shiftKey:t.shiftKey})):e.click()}function F(e){return typeof e==`string`?e:String(e)}var he=e=>{e.key===`Enter`&&(e.preventBaseUIHandler?.(),e.preventDefault())};function I(r){let s=pe(),m=re(!0),h=ue(),g=se(),_=()=>!!(m.disabled()||h.disabled()||s?.disabled()||r.disabled),v=()=>!!(s?.readOnly()||r.readOnly),y=()=>!!(s?.required()||r.required),b=()=>s?.form(),ee=()=>s?.name(),x=()=>r.nativeButton??r.render===`button`,S=()=>s?Object.is(s.checkedValue(),r.value):r.value===``,[C,te]=e(null),[T,ae]=e(null),D={current:null},O={current:null},A=ie(_,C),fe=le(void 0,`radio`),j=s?.registerControlId!==g.registerControlId,M=oe({id:()=>typeof r.id==`string`&&r.id?r.id:void 0,enabled:()=>j}),I=()=>x()?void 0:M(),L=()=>x()?M():fe(),R={element:()=>C()??void 0,disabled:()=>_()&&!S(),checked:S};a(C,e=>{if(e&&s)return s.registerItem(R)});let z=s?.validation??m.validation;a(T,e=>{if(!e)return;let t=z.registerInput(e,{controlRef:D,value:void 0});return()=>{t?.()}}),a(()=>[T(),S(),_()],([e,t,n])=>{if(!e||(e.checked!==t&&(e.checked=t),t&&m.setFilled(!0),!s))return;if(n&&t){s.registerInputRef(null);return}let r=s.registerInputRef(e);return()=>{r?.()}}),p(()=>{D.current=null,O.current=null});let B=()=>typeof r.tabindex==`number`||typeof r.tabindex==`string`?r.tabindex:s?s.disabled()?-1:S()?0:s.getItemTabIndex(R):_()?-1:0,V=k({disabled:_,focusableWhenDisabled:()=>!(!S()||s?.disabled()),nativeButton:x,tabIndex:B}),H=E(()=>typeof r[`aria-labelledby`]==`string`?r[`aria-labelledby`]:void 0,g.labelId,T,()=>!x(),I,()=>typeof r[`aria-label`]==`string`?r[`aria-label`]:D.current?.getAttribute(`aria-label`)??void 0),U=()=>({...m.state(),checked:S(),disabled:_(),readOnly:v(),required:y()}),W=e=>{D.current=e,te(e)},G=e=>{O.current=e,e.checked=i(S),ae(e)},K=e=>{if(e.defaultPrevented||i(_)||i(v))return;e.preventDefault();let t=O.current;t&&P(t,e)},q=e=>{A(!0),s&&s.setActiveItem(R),e.defaultPrevented||i(_)||i(v)||!s||!i(s.touched)||(O.current?.click(),s.setTouched(!1))},J=()=>{s||A(!1)},Y=e=>{(i(v)||i(_))&&e.preventDefault(),e.stopPropagation()},X=e=>{if(e.defaultPrevented)return;if(i(_)||i(v)||r.value===void 0){e.preventDefault(),e.currentTarget.checked=i(S);return}let t=ne(ce.none,e);s?.setCheckedValue(r.value,t),t.isCanceled?e.currentTarget.checked=i(S):m.setTouched(!0)},Z=()=>typeof r[`aria-describedby`]==`string`?r[`aria-describedby`]:void 0,Q=()=>z.getValidationProps(_(),{"aria-invalid":r[`aria-invalid`],"aria-describedby":g.getAriaDescribedBy(Z())}),$=()=>{let e=Q()[`aria-invalid`];return e===void 0?r[`aria-invalid`]===void 0?U().valid===!1&&!_()?`true`:void 0:r[`aria-invalid`]:e===!0?`true`:e},ge=()=>{let e=Q()[`aria-describedby`];return typeof e==`string`&&e?e:g.getAriaDescribedBy(Z())},_e=u(r,`render`,`class`,`style`,`ref`,`nativeButton`,`id`,`value`,`disabled`,`readOnly`,`required`,`inputRef`,`tabindex`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`),ve=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,new Proxy({},{get:(e,t)=>U()[t]})));if(typeof r.render==`string`){let t=d(()=>r.render);return f(t,e)}var t=c(N);return n(t,e,!1),l(),t};return f(me,{value:U,get children(){return[f(ve,o({get id(){return L()},role:`radio`},()=>x()?{type:V.type(),disabled:V.disabled()}:{},{get tabindex(){return B()},get"aria-checked"(){return S()?`true`:`false`},get"aria-disabled"(){return V.ariaDisabled()},get"aria-readonly"(){return v()?`true`:void 0},get"aria-required"(){return y()?`true`:void 0},get"aria-labelledby"(){return H()},get"aria-invalid"(){return $()},get"aria-describedby"(){return ge()},get"data-checked"(){return S()?``:void 0},get"data-unchecked"(){return S()?void 0:``},get"data-disabled"(){return _()?``:void 0},get"data-readonly"(){return v()?``:void 0},get"data-required"(){return y()?``:void 0},get"data-valid"(){return U().valid===!0?``:void 0},get"data-invalid"(){return U().valid===!1?``:void 0},get"data-dirty"(){return U().dirty?``:void 0},get"data-touched"(){return U().touched?``:void 0},get"data-filled"(){return U().filled?``:void 0},get"data-focused"(){return U().focused?``:void 0}},_e,{ref:[r.ref,W],get class(){return t(()=>typeof r.class==`function`)()?r.class(U()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(U()):r.style},get onClick(){return w(r.onClick,K)},get onFocus(){return w(r.onFocus,q)},get onBlur(){return w(r.onBlur,J)},get onKeyDown(){return w(r.onKeyDown,w(he,V.handleKeyDown))},get onKeyUp(){return w(r.onKeyUp,V.handleKeyUp)}})),f(de,o({type:`radio`,get checked(){return S()},get disabled(){return _()},get form(){return b()},get id(){return I()},get name(){return ee()},get required(){return y()},get readonly(){return v()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return $()},get"aria-describedby"(){return ge()}},()=>r.value===void 0?{}:{value:F(r.value)},{ref:[r.inputRef,G],onChange:X,onClick:Y,onFocus:()=>D.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}var L=g(`<span>`);function R(r){let s=M(),p=A({open:()=>s().checked}),[m,h]=e(null);a(m,e=>{if(e)return p.registerElement(e)});let g=()=>({...s(),transitionStatus:p.transitionStatus()}),_=u(r,`render`,`class`,`style`,`keepMounted`,`ref`),v=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,new Proxy({},{get:(e,t)=>g()[t]})));if(typeof r.render==`string`){let t=d(()=>r.render);return f(t,e)}var t=c(L);return n(t,e,!1),l(),t};return t(()=>t(()=>!!(r.keepMounted||p.mounted()))()?f(v,o({get"data-checked"(){return g().checked?``:void 0},get"data-unchecked"(){return g().checked?void 0:``},get"data-disabled"(){return g().disabled?``:void 0},get"data-readonly"(){return g().readOnly?``:void 0},get"data-required"(){return g().required?``:void 0},get"data-valid"(){return g().valid===!0?``:void 0},get"data-invalid"(){return g().valid===!1?``:void 0},get"data-dirty"(){return g().dirty?``:void 0},get"data-touched"(){return g().touched?``:void 0},get"data-filled"(){return g().filled?``:void 0},get"data-focused"(){return g().focused?``:void 0},get"data-starting-style"(){return p.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return p.transitionStatus()===`ending`?``:void 0}},_,{ref:[r.ref,e=>h(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(g()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(g()):r.style}})):void 0)}var z=g(`<div>`);function B(e,t){typeof e==`function`&&e(t)}function V(r){let s=re(!0),p=se(),m=T(),h=x(!0),g=te(),_=()=>!!(s.disabled()||h?.disabled()||r.disabled),v=()=>!!r.readOnly,y=()=>!!r.required,b=()=>s.name()??r.name,ie=()=>r.form,[E,D]=C({value:()=>r.value,defaultValue:()=>r.defaultValue,onChange:(e,t)=>r.onValueChange?.(e,t)}),O=!1,ue=()=>O,k=e=>(O=typeof e==`function`?e(O):e,O),de=(e,t)=>{D(e,t)};oe({id:null});let A=le(()=>typeof r.id==`string`?r.id:void 0,`radio-group`),[pe,me]=e(null),j=Symbol(`radio-group-control`),M={get current(){return s.validation.getInputControl()},set current(e){}},N=null,P=null,F=e=>{N!==e&&(N=e,B(r.inputRef,e))},he=e=>{if(e)return e.disabled||(P||=e,(e.checked||N==null||N.disabled)&&F(e)),()=>{P===e&&(P=null),N===e&&F(null)}},I=()=>{let e=i(E),t=m.elementRef.current;if(!t)return e??null;for(let n of s.validation.registeredInputs.keys())if(n.checked&&ee(n,t))return e??null;return null};a(()=>({enabled:!_(),id:A(),name:r.name,value:E()}),({enabled:e,id:t,name:n,value:r})=>{if(!e)s.registerFieldControl(j,void 0);else return s.registerFieldControl(j,{controlRef:M,id:t,name:n,getValue:I,value:r??null}),()=>{s.registerFieldControl(j,void 0)}}),a(()=>E(),e=>{s.setFilled(e!=null)});let L=i(E);a(()=>E(),e=>{Object.is(L,e)||(L=e,m.clearErrors(i(b)),s.setDirty(!Object.is(e,i(s.validityData).initialValue)),s.validation.change(e),e==null&&P&&!P.disabled&&F(P))}),ae(pe,e=>{if(i(()=>r.value!==void 0))return;let t=i(()=>r.defaultValue),n=ne(ce.none,e);D(t,n),n.isCanceled&&e.preventDefault()});let[R,V]=e(!1),H=S({orientation:()=>`both`,direction:g,loop:()=>!0,manageFocus:()=>!0,defaultActiveIndex:e=>e.findIndex(e=>e.checked()),preserveActiveIndex:R}),U=e=>{V(!0);let t=i(H.items).indexOf(e);t>=0&&H.setActiveIndex(t)},W=e=>{e.defaultPrevented||i(_)||e.key!==`Home`&&e.key!==`End`&&e.key.startsWith(`Arrow`)&&(k(!0),H.handleKeyDown(e))},G=e=>{e.currentTarget.contains(e.relatedTarget)||(V(!1),k(!1),s.setTouched(!0),s.setFocused(!1),i(s.validationMode)===`onBlur`&&s.validation.commit(i(E)))},K=()=>({...s.state(),disabled:_(),readOnly:v(),required:y()}),q={disabled:_,readOnly:v,required:y,form:ie,name:b,checkedValue:E,setCheckedValue:de,touched:ue,setTouched:k,validation:s.validation,registerInputRef:he,registerItem:H.registerItem,getItemTabIndex:H.getItemTabIndex,setActiveItem:U,registerControlId:p.registerControlId},J=()=>typeof r[`aria-describedby`]==`string`?r[`aria-describedby`]:void 0,Y=()=>s.validation.getValidationProps(_(),{"aria-invalid":r[`aria-invalid`],"aria-describedby":p.getAriaDescribedBy(J())}),X=()=>{let e=Y()[`aria-invalid`];return e===void 0?r[`aria-invalid`]===void 0?K().valid===!1&&!_()?`true`:void 0:r[`aria-invalid`]:e===!0?`true`:e},Z=()=>{let e=Y()[`aria-describedby`];return typeof e==`string`&&e?e:p.getAriaDescribedBy(J())},Q=u(r,`render`,`class`,`style`,`ref`,`id`,`disabled`,`readOnly`,`required`,`name`,`form`,`value`,`defaultValue`,`onValueChange`,`inputRef`,`aria-labelledby`,`aria-describedby`,`aria-invalid`,`onBlur`,`onKeyDown`),$=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,K()));if(typeof r.render==`string`){let t=d(()=>r.render);return f(t,e)}var t=c(z);return n(t,e,!1),l(),t};return f(fe,{value:q,get children(){return f($,o({get id(){return r.id},role:`radiogroup`,get"aria-required"(){return y()?`true`:void 0},get"aria-disabled"(){return _()?`true`:void 0},get"aria-readonly"(){return v()?`true`:void 0},get"aria-labelledby"(){return r[`aria-labelledby`]??p.labelId()??h?.legendId()},get"aria-describedby"(){return Z()},get"aria-invalid"(){return X()},get"data-disabled"(){return _()?``:void 0},get"data-readonly"(){return v()?``:void 0},get"data-required"(){return y()?``:void 0},get"data-valid"(){return K().valid===!0?``:void 0},get"data-invalid"(){return K().valid===!1?``:void 0},get"data-touched"(){return K().touched?``:void 0},get"data-dirty"(){return K().dirty?``:void 0},get"data-filled"(){return K().filled?``:void 0},get"data-focused"(){return K().focused?``:void 0}},Q,{ref:[r.ref,e=>me(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(K()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(K()):r.style},get onKeyDown(){return w(r.onKeyDown,W)},get onBlur(){return w(r.onBlur,G)}}))}})}var H=g(`<div class="text-sm font-bold">Best apple`),U=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Fuji`),W=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Gala`),G=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Granny Smith`);function K(){let e=m();return f(V,{"aria-labelledby":e,defaultValue:`fuji-apple`,class:`flex flex-col items-start gap-1 text-neutral-950 dark:text-white`,get children(){return[(()=>{var t=c(H);return r(t,`id`,e),t})(),(()=>{var e=c(U),t=e.firstChild,[n,r]=s(t.nextSibling);return h(e,f(I,{value:`fuji-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(R,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=c(W),t=e.firstChild,[n,r]=s(t.nextSibling);return h(e,f(I,{value:`gala-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(R,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})(),(()=>{var e=c(G),t=e.firstChild,[n,r]=s(t.nextSibling);return h(e,f(I,{value:`granny-smith-apple`,class:`flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-[checked]:bg-neutral-950 data-[checked]:text-white dark:data-[checked]:bg-white dark:data-[checked]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(R,{class:`flex items-center justify-center data-[unchecked]:hidden before:content-[''] before:size-2 before:rounded-full before:bg-current`})}}),n,r),e})()]}})}var q=O(`# Radio Group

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
`,[`RadioGroup`,`Root`,`Indicator`]);function J(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||X(`Demo`,!0),n||X(`CodeBlock`,!0),y(b,{children:[v(r,{preview:v(K,{}),title:`RadioGroup.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using `,v(t.code,{children:`<label>`}),` elements, or the `,v(t.code,{children:`Field`}),` and `,v(t.code,{children:`Fieldset`}),` components. See `,v(t.a,{href:`#labeling-a-radio-group`,children:`Labeling a radio group`}),` and the `,v(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:[`Import `,v(t.code,{children:`RadioGroup`}),` from `,v(t.code,{children:`@subf/ui/radio-group`}),` and `,v(t.code,{children:`Radio`}),` from `,v(t.code,{children:`@subf/ui/radio`}),`:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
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
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`labeling-a-radio-group`,children:`Labeling a radio group`}),`
`,y(t.p,{children:[`Label the group with `,v(t.code,{children:`aria-labelledby`}),` and a sibling label element:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_29s5v0"> aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div id="storage-type-label">Storage type</div>
<RadioGroup aria-labelledby="storage-type-label">{/* ... */}</RadioGroup>`,lang:`tsx`,title:`Using aria-labelledby to label a radio group`}),`
`,y(t.p,{children:[`An enclosing `,v(t.code,{children:`<label>`}),` is the simplest labeling pattern for each radio:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Radio.Root value="ssd" />
  SSD
</label>`,lang:`tsx`,title:`Using an enclosing label to label a radio button`}),`
`,v(t.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,y(t.p,{children:[`By default, `,v(t.code,{children:`<Radio.Root>`}),` renders a `,v(t.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering each radio as a native button when using sibling labels (`,v(t.code,{children:`for`}),`/`,v(t.code,{children:`id`}),`).`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,y(t.p,{children:[`Native buttons with wrapping labels are supported by using the `,v(t.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"storage-type"</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`radio-group`,children:`RadioGroup`}),`
`,v(q.RadioGroup,{}),`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(q.Root,{}),`
`,v(t.h3,{id:`indicator`,children:`Indicator`}),`
`,v(q.Indicator,{})]})}function Y(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(J,e)})):J(e)}function X(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Z=e=>{let t=_();return f(t.DocPage,{routePath:`/components/radio-group`,title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,packagePath:`@subf/ui/radio-group`,baseUiHref:`https://base-ui.com/react/components/radio`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a radio group`,slug:`labeling-a-radio-group`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Indicator`,slug:`indicator`}],get children(){return f(Y,e)}})},Q={},$={title:`Radio Group`,description:`Provides shared single-selection state, roving focus, and form integration for a series of radio buttons.`,section:`Components`,package:`@subf/ui/radio-group`,baseUi:`https://base-ui.com/react/components/radio`};export{Z as default,$ as frontmatter,Q as route};