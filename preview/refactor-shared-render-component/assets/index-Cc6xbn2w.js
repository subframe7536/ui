import{$ as e,D as t,G as n,N as r,Ot as i,P as a,V as o,Y as s,at as c,g as l,h as u,m as ee,ot as d,q as f,st as te,w as p,z as m}from"./base-DkqqqTY3.js";import{i as h,n as g,r as _,t as v}from"./mdx-CNRsa41O.js";import{t as y}from"./createTypes-CDp_WRWC.js";import{t as b}from"./create-context-provider-dViKbuMc.js";import{t as ne}from"./button-behavior-B7VzTS-w.js";import{t as re}from"./controllable-value-CEVK3T42.js";import{t as x}from"./event-details-bAch4_7V.js";import{t as S}from"./events-oAW4gp05.js";import{o as C,r as w,s as ie,t as ae}from"./form-reset-CqQt0Ike.js";import{t as oe}from"./hidden-input-D97ybliT.js";import{a as se,i as ce,n as T}from"./labelable-provider-DqavxWJ8.js";import{t as E}from"./reasons-9a1L_1WR.js";import{t as D}from"./render-BqcrkZcY.js";import{r as O}from"./utils-C5qus9F2.js";var[le,k]=b(`SwitchRoot`),A=m(`<input type=hidden>`);function j(e,t){t.altKey||t.ctrlKey||t.metaKey||t.shiftKey?e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,altKey:t.altKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,shiftKey:t.shiftKey})):e.click()}function M(l){let p=C(!0),m=w(),h=ce(),g=()=>!!(p.disabled()||l.disabled),_=()=>!!l.readOnly,v=()=>!!l.required,y=()=>l.nativeButton??l.render===`button`,b=()=>l.name,k=()=>p.name()??b(),M=O(void 0,`switch`),N=se({id:()=>l.id}),P=()=>y()?void 0:N(),F=()=>y()?N():M(),[I,L]=re({value:()=>l.checked,defaultValue:()=>!!l.defaultChecked,onChange:(e,t)=>l.onCheckedChange?.(e,t)}),[R,z]=e(null),[B,V]=e(null),H={current:null},U={current:null},W=Symbol(`switch-control`),G=ie(g,R),K=ne({disabled:g,nativeButton:y,tabIndex:()=>typeof l.tabindex==`number`||typeof l.tabindex==`string`?l.tabindex:void 0}),ue=T(()=>typeof l[`aria-labelledby`]==`string`?l[`aria-labelledby`]:void 0,h.labelId,B,()=>!y(),P,()=>typeof l[`aria-label`]==`string`?l[`aria-label`]:void 0),q=()=>({...p.state(),checked:I(),disabled:g(),readOnly:_(),required:v()});s(()=>({enabled:!g(),id:F(),name:b(),value:I()}),({enabled:e,id:t,name:n,value:r})=>{e?p.registerFieldControl(W,{controlRef:H,id:t,name:n,getValue:()=>i(I),value:r}):p.registerFieldControl(W,void 0)}),te(()=>{p.registerFieldControl(W,void 0),U.current&&p.validation.inputRef.current===U.current&&(p.validation.inputRef.current=null),H.current=null,U.current=null}),s(()=>I(),e=>{p.setFilled(e)}),s(()=>[I(),B()],([e,t])=>{t&&t.checked!==e&&(t.checked=e)});let J=i(I);s(()=>I(),e=>{e!==J&&(J=e,m.clearErrors(i(k)),p.setDirty(e!==!!i(p.validityData).initialValue),p.validation.change(e))}),ae(B,e=>{if(i(()=>l.checked)!==void 0)return;let t=!!i(()=>l.defaultChecked),n=x(E.none,e);if(L(t,n),n.isCanceled){e.preventDefault();return}let r=i(B);r&&(r.checked=i(I))});let de=e=>{H.current=e,z(e)},Y=e=>{U.current=e,p.validation.inputRef.current=e,e.defaultChecked=!!i(()=>l.defaultChecked),e.checked=i(I),V(e)},fe=()=>{G(!0)},pe=()=>{let e=U.current;e&&!i(g)&&(p.setTouched(!0),G(!1),i(p.validationMode)===`onBlur`&&p.validation.commit(e.checked))},me=e=>{if(i(_)||i(g))return;e.preventDefault();let t=U.current;t&&j(t,e)},he=e=>{(i(_)||i(g))&&e.preventDefault(),e.stopPropagation()},ge=e=>{if(e.defaultPrevented)return;if(i(_)||i(g)){e.preventDefault(),e.currentTarget.checked=i(I);return}let t=e.currentTarget.checked,n=x(E.none,e);L(t,n),e.currentTarget.checked!==i(I)&&(e.currentTarget.checked=i(I))},X=()=>typeof l[`aria-describedby`]==`string`?l[`aria-describedby`]:void 0,Z=()=>p.validation.getValidationProps(g(),{"aria-invalid":l[`aria-invalid`],"aria-describedby":h.getAriaDescribedBy(X())}),Q=()=>{let e=Z()[`aria-invalid`];return e===void 0?l[`aria-invalid`]===void 0?q().valid===!1&&!g()?`true`:void 0:l[`aria-invalid`]:e===!0?`true`:e},$=()=>{let e=Z()[`aria-describedby`];return typeof e==`string`&&e?e:h.getAriaDescribedBy(X())},_e=d(l,`render`,`class`,`style`,`ref`,`nativeButton`,`id`,`checked`,`defaultChecked`,`disabled`,`inputRef`,`name`,`form`,`onCheckedChange`,`readOnly`,`required`,`value`,`uncheckedValue`,`tabindex`,`role`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return f(le,{value:{state:q},get children(){return[f(D,c({defaultTag:`span`,get render(){return l.render},state:new Proxy({},{get:(e,t)=>q()[t]}),get id(){return F()},get role(){return l.role??`switch`}},()=>y()?{type:K.type(),disabled:K.disabled()}:{},{get tabindex(){return K.tabIndex()},get"aria-checked"(){return I()?`true`:`false`},get"aria-disabled"(){return K.ariaDisabled()},get"aria-readonly"(){return _()?`true`:void 0},get"aria-required"(){return v()?`true`:void 0},get"aria-labelledby"(){return ue()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return I()?``:void 0},get"data-unchecked"(){return I()?void 0:``},get"data-disabled"(){return g()?``:void 0},get"data-readonly"(){return _()?``:void 0},get"data-required"(){return v()?``:void 0},get"data-valid"(){return q().valid===!0?``:void 0},get"data-invalid"(){return q().valid===!1?``:void 0},get"data-dirty"(){return q().dirty?``:void 0},get"data-touched"(){return q().touched?``:void 0},get"data-filled"(){return q().filled?``:void 0},get"data-focused"(){return q().focused?``:void 0}},_e,{ref:[l.ref,de],get class(){return t(()=>typeof l.class==`function`)()?l.class(q()):l.class},get style(){return t(()=>typeof l.style==`function`)()?l.style(q()):l.style},onClick:(e=>{i(g)?e.preventDefault():S(l.onClick,me)(e)}),get onFocus(){return S(l.onFocus,fe)},get onBlur(){return S(l.onBlur,pe)},get onKeyDown(){return S(l.onKeyDown,K.handleKeyDown)},get onKeyUp(){return S(l.onKeyUp,K.handleKeyUp)}})),f(n,{get when(){return t(()=>!(I()||!k()))()?l.uncheckedValue!==void 0:!I()&&k()},fallback:null,get children(){var e=u(A);return ee(()=>({e:l.form,t:k(),a:l.uncheckedValue,o:g(),i:o()}),({e:t,t:n,a:i,o,i:s},c)=>{t!==c?.e&&r(e,`form`,t),n!==c?.t&&r(e,`name`,n),i===c?.a&&s||a(e,`value`,i),o!==c?.o&&r(e,`disabled`,o)}),e}}),f(oe,c({type:`checkbox`,get checked(){return I()},get disabled(){return g()},get form(){return l.form},get id(){return P()},get name(){return k()},get required(){return v()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>l.value===void 0?{}:{value:l.value},{ref:[l.inputRef,Y],onChange:ge,onClick:he,onFocus:()=>H.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function N(e){let n=k(),r=d(e,`render`,`class`,`style`);return f(D,c({defaultTag:`span`,get render(){return e.render},state:new Proxy({},{get:(e,t)=>n.state()[t]}),get"data-checked"(){return n.state().checked?``:void 0},get"data-unchecked"(){return n.state().checked?void 0:``},get"data-disabled"(){return n.state().disabled?``:void 0},get"data-readonly"(){return n.state().readOnly?``:void 0},get"data-required"(){return n.state().required?``:void 0},get"data-valid"(){return n.state().valid===!0?``:void 0},get"data-invalid"(){return n.state().valid===!1?``:void 0},get"data-dirty"(){return n.state().dirty?``:void 0},get"data-touched"(){return n.state().touched?``:void 0},get"data-filled"(){return n.state().filled?``:void 0},get"data-focused"(){return n.state().focused?``:void 0}},r,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n.state()):e.style}}))}var P=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Notifications`);function F(){var e=u(P),t=e.firstChild,[n,r]=l(t.nextSibling);return p(e,f(M,{defaultChecked:!0,class:`flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(N,{class:`size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950`})}}),n,r),e}var I=y(`# Switch

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Represents the switch itself.
Renders a \`<span>\` element and a hidden \`<input>\` beside.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`false\` | Whether the component renders a native \`<button>\` element. Set to \`true\` when rendering a native \`<button>\` via \`render\`. |
| id | \`string\` | - | The id of the hidden input element. When \`nativeButton\` is \`true\`, the id is applied to the root element. |
| checked | \`boolean\` | - | Whether the switch is currently active. To render an uncontrolled switch, use the \`defaultChecked\` prop instead. |
| defaultChecked | \`boolean\` | \`false\` | Whether the switch is initially active. To render a controlled switch, use the \`checked\` prop instead. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the hidden \`<input>\` element. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| form | \`string\` | - | Identifies the form that owns the hidden input. Useful when the switch is rendered outside the form. |
| onCheckedChange | \`((checked: boolean, eventDetails: SwitchRoot.ChangeEventDetails) => void)\` | - | Event handler called when the switch is activated or deactivated. |
| readOnly | \`boolean\` | \`false\` | Whether the user should be unable to activate or deactivate the switch. |
| required | \`boolean\` | \`false\` | Whether the user must activate the switch before submitting a form. |
| value | \`string\` | - | The value submitted with the form when the switch is on. By default, switch submits the "on" value, matching native checkbox behavior. |
| uncheckedValue | \`string\` | - | The value submitted with the form when the switch is off. By default, unchecked switches do not submit any value, matching native checkbox behavior. |
| class | \`ClassValue \\| ((state: SwitchRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SwitchRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SwitchRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-checked | - | Present when the switch is checked. |
| data-unchecked | - | Present when the switch is not checked. |
| data-disabled | - | Present when the switch is disabled. |
| data-readonly | - | Present when the switch is readonly. |
| data-required | - | Present when the switch is required. |
| data-valid | - | Present when the switch is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the switch is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the switch has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the switch's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the switch is active (when wrapped in Field.Root). |
| data-focused | - | Present when the switch is focused (when wrapped in Field.Root). |

### Thumb

The movable part of the switch that indicates whether the switch is on or off.
Renders a \`<span>\`.

**Thumb Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SwitchThumbState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SwitchThumbState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SwitchThumbState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Thumb Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-checked | - | Present when the switch is checked. |
| data-unchecked | - | Present when the switch is not checked. |
| data-disabled | - | Present when the switch is disabled. |
| data-readonly | - | Present when the switch is readonly. |
| data-required | - | Present when the switch is required. |
| data-valid | - | Present when the switch is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the switch is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the switch has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the switch's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the switch is active (when wrapped in Field.Root). |
| data-focused | - | Present when the switch is focused (when wrapped in Field.Root). |
`,[`Root`,`Thumb`]);function L(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},h(),e.components),{CodeBlock:n,Demo:r}=t;return r||z(`Demo`,!0),n||z(`CodeBlock`,!0),_(v,{children:[g(r,{preview:g(F,{}),title:`Switch.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SwitchBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        defaultChecked</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Switch } from '@subf/ui/switch'

export function SwitchBasicDemo() {
  return (
    <label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
      <Switch.Root
        defaultChecked
        class="flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
      >
        <Switch.Thumb class="size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950" />
      </Switch.Root>
      Notifications
    </label>
  )
}`,lang:`tsx`,title:`Switch.tsx`})}),`
`,g(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,_(t.ul,{children:[`
`,_(t.li,{children:[g(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,g(t.code,{children:`<label>`}),` element or the `,g(t.code,{children:`Field`}),` component. See `,g(t.a,{href:`#labeling-a-switch`,children:`Labeling a switch`}),` and the `,g(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,g(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,g(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Switch } from '@subf/ui/switch'

export default () => (
  <Switch.Root>
    <Switch.Thumb />
  </Switch.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,g(t.h2,{id:`examples`,children:`Examples`}),`
`,g(t.h3,{id:`labeling-a-switch`,children:`Labeling a switch`}),`
`,_(t.p,{children:[`An enclosing `,g(t.code,{children:`<label>`}),` is the simplest labeling pattern:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Switch.Root />
  Notifications
</label>`,lang:`tsx`,title:`Wrapping a label around a switch`}),`
`,g(t.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,_(t.p,{children:[`By default, `,g(t.code,{children:`<Switch.Root>`}),` renders a `,g(t.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering the switch as a native button when using sibling labels (`,g(t.code,{children:`for`}),`/`,g(t.code,{children:`id`}),`).`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notifications-switch"</span><span class="__shiki_1zt9fc">>Notifications&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notifications-switch"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div>
  <label for="notifications-switch">Notifications</label>
  <Switch.Root id="notifications-switch" nativeButton render="button">
    <Switch.Thumb />
  </Switch.Root>
</div>`,lang:`tsx`,title:`Sibling label pattern with a native button`}),`
`,_(t.p,{children:[`Native buttons with wrapping labels are supported by using the `,g(t.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">  nativeButton</span></span>
<span class="line"><span class="__shiki_29s5v0">  render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">buttonProps</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">buttonProps</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">/></span></span></code></pre>`,code:`<Switch.Root
  nativeButton
  render={(buttonProps) => (
    <label>
      <button {...buttonProps} />
      Notifications
    </label>
  )}
/>`,lang:`tsx`,title:`Render callback`}),`
`,g(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,g(t.h3,{id:`root`,children:`Root`}),`
`,g(I.Root,{}),`
`,g(t.h3,{id:`thumb`,children:`Thumb`}),`
`,g(I.Thumb,{})]})}function R(e={}){let{wrapper:t}=Object.assign({},h(),e.components);return t?g(t,Object.assign({},e,{children:g(L,e)})):L(e)}function z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var B=e=>{let t=h();return f(t.DocPage,{routePath:`/components/switch`,title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,packagePath:`@subf/ui/switch`,baseUiHref:`https://base-ui.com/react/components/switch`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a switch`,slug:`labeling-a-switch`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Thumb`,slug:`thumb`}],get children(){return f(R,e)}})},V={},H={title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,package:`@subf/ui/switch`,baseUi:`https://base-ui.com/react/components/switch`};export{B as default,H as frontmatter,V as route};