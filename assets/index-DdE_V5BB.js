import{a as e,o as t,s as n,t as r}from"./mdx-components-BC29ptp8.js";import{$ as i,D as a,G as o,N as s,Ot as c,P as l,V as u,Y as ee,at as d,g as f,h as p,m,ot as h,q as g,w as _,z as v}from"./base-CtiRzem-.js";import{t as y}from"./createTypes-B4vTbKye.js";import{t as b}from"./create-context-provider-Be6PbZvQ.js";import{t as x}from"./button-behavior-CmQMHAfB.js";import{t as S}from"./controllable-value-Ce51zEPh.js";import{t as C}from"./event-details-bAch4_7V.js";import{t as w}from"./events-gx1fO_MW.js";import{a as T,d as E,g as D,h as O,l as k,p as A,s as te,t as ne,u as re}from"./form-reset-KWkqB3Q5.js";import{n as ie,t as ae}from"./hidden-input-BI6Aj8G8.js";import{t as j}from"./reasons-9a1L_1WR.js";import{o as oe,s as M,t as N}from"./render-BdgvNBoP.js";var[P,F]=b(`SwitchRoot`),I=v(`<input type=hidden>`);function L(e){let t=k(!0),n=O(),r=()=>!!(t.disabled()||e.disabled),f=()=>!!e.readOnly,_=()=>!!e.required,v=()=>e.nativeButton??!1,y=()=>e.name,b=()=>t.name()??y(),F=oe(void 0,`switch`),L=D({id:()=>e.id}),R=()=>v()?void 0:L(),z=()=>v()?L():F(),[B,V]=S({value:()=>e.checked,defaultValue:()=>!!e.defaultChecked,onChange:(t,n)=>e.onCheckedChange?.(t,n)}),[H,U]=i(null),[W,G]=i(null),K={current:null},q={current:null},J=E(r,H),Y=x({disabled:r,nativeButton:v,tabIndex:()=>e.tabindex}),se=A(()=>e[`aria-labelledby`],n.labelId,W,()=>!v(),R,()=>e[`aria-label`]),X=M(t.state,{get checked(){return B()},get disabled(){return r()},get readOnly(){return f()},get required(){return _()}});re({field:t,enabled:()=>!r(),id:z,name:y,value:B,controlRef:K,getValue:()=>c(B),onCleanup(){q.current&&t.validation.inputRef.current===q.current&&(t.validation.inputRef.current=null),K.current=null,q.current=null}}),ee(()=>[B(),W()],([e,t])=>{t&&t.checked!==e&&(t.checked=e)}),T({field:t,value:B,name:b,isFilled:e=>e,isDirty:(e,t)=>e!==!!t}),ne(W,t=>{if(c(()=>e.checked)!==void 0)return;let n=!!c(()=>e.defaultChecked),r=C(j.none,t);if(V(n,r),r.isCanceled){t.preventDefault();return}let i=c(W);i&&(i.checked=c(B))});let ce=e=>{K.current=e,U(e)},le=n=>{q.current=n,t.validation.inputRef.current=n,n.defaultChecked=!!c(()=>e.defaultChecked),n.checked=c(B),G(n)},ue=()=>{J(!0)},de=()=>{let e=q.current;e&&!c(r)&&(t.setTouched(!0),J(!1),c(t.validationMode)===`onBlur`&&t.validation.commit(e.checked))},Z=e=>{if(c(f)||c(r))return;e.preventDefault();let t=q.current;t&&ie(t,e)},fe=e=>{(c(f)||c(r))&&e.preventDefault(),e.stopPropagation()},pe=e=>{if(e.defaultPrevented)return;if(c(f)||c(r)){e.preventDefault(),e.currentTarget.checked=c(B);return}let t=e.currentTarget.checked,n=C(j.none,e);V(t,n),e.currentTarget.checked!==c(B)&&(e.currentTarget.checked=c(B))},{ariaInvalid:Q,ariaDescribedBy:$}=te({validation:t.validation,disabled:r,stateInvalid:()=>X.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:n.getAriaDescribedBy}),me=h(e,`ref`,`nativeButton`,`id`,`checked`,`defaultChecked`,`disabled`,`inputRef`,`name`,`form`,`onCheckedChange`,`readOnly`,`required`,`value`,`uncheckedValue`,`tabindex`,`role`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return g(P,{value:X,get children(){return[g(N,d({defaultTag:`span`,state:X,get id(){return z()},get role(){return e.role??`switch`}},()=>v()?{type:Y.type(),disabled:Y.disabled()}:{},{get tabindex(){return Y.tabIndex()},get"aria-checked"(){return B()?`true`:`false`},get"aria-disabled"(){return Y.ariaDisabled()},get"aria-readonly"(){return f()?`true`:void 0},get"aria-required"(){return _()?`true`:void 0},get"aria-labelledby"(){return se()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return B()},get"data-unchecked"(){return!B()},get"data-disabled"(){return r()},get"data-readonly"(){return f()},get"data-required"(){return _()},get"data-valid"(){return X.valid===!0},get"data-invalid"(){return X.valid===!1},get"data-dirty"(){return X.dirty},get"data-touched"(){return X.touched},get"data-filled"(){return X.filled},get"data-focused"(){return X.focused}},me,{ref:[e.ref,ce],onClick:(t=>{c(r)?t.preventDefault():w(e.onClick,Z)(t)}),get onFocus(){return w(e.onFocus,ue)},get onBlur(){return w(e.onBlur,de)},get onKeyDown(){return w(e.onKeyDown,Y.handleKeyDown)},get onKeyUp(){return w(e.onKeyUp,Y.handleKeyUp)}})),g(o,{get when(){return a(()=>!(B()||!b()))()?e.uncheckedValue!==void 0:!B()&&b()},fallback:null,get children(){var t=p(I);return m(()=>({e:e.form,t:b(),a:e.uncheckedValue,o:r(),i:u()}),({e,t:n,a:r,o:i,i:a},o)=>{e!==o?.e&&s(t,`form`,e),n!==o?.t&&s(t,`name`,n),r===o?.a&&a||l(t,`value`,r),i!==o?.o&&s(t,`disabled`,i)}),t}}),g(ae,d({type:`checkbox`,get checked(){return B()},get disabled(){return r()},get form(){return e.form},get id(){return R()},get name(){return b()},get required(){return _()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>e.value===void 0?{}:{value:e.value},{ref:[e.inputRef,le],onChange:pe,onClick:fe,onFocus:()=>K.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function R(e){let t=F();return g(N,d({defaultTag:`span`,state:t,get"data-checked"(){return t.checked},get"data-unchecked"(){return!t.checked},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-dirty"(){return t.dirty},get"data-touched"(){return t.touched},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},e))}var z=v(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Notifications`);function B(){var e=p(z),t=e.firstChild,[n,r]=f(t.nextSibling);return _(e,g(L,{defaultChecked:!0,class:`flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return g(R,{class:`size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950`})}}),n,r),e}var V=y(`# Switch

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
| render | \`ComponentRenderProp<HTMLProps, SwitchRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, SwitchThumbState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
`,[`Root`,`Thumb`]);function H(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||W(`Demo`,!0),o||W(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(B,{}),title:`Switch.tsx`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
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
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,t(a.code,{children:`<label>`}),` element or the `,t(a.code,{children:`Field`}),` component. See `,t(a.a,{href:`#labeling-a-switch`,children:`Labeling a switch`}),` and the `,t(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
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
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`labeling-a-switch`,children:`Labeling a switch`}),`
`,n(a.p,{children:[`An enclosing `,t(a.code,{children:`<label>`}),` is the simplest labeling pattern:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Switch.Root />
  Notifications
</label>`,lang:`tsx`,title:`Wrapping a label around a switch`}),`
`,t(a.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,n(a.p,{children:[`By default, `,t(a.code,{children:`<Switch.Root>`}),` renders a `,t(a.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering the switch as a native button when using sibling labels (`,t(a.code,{children:`for`}),`/`,t(a.code,{children:`id`}),`).`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notifications-switch"</span><span class="__shiki_1zt9fc">>Notifications&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notifications-switch"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div>
  <label for="notifications-switch">Notifications</label>
  <Switch.Root id="notifications-switch" nativeButton render={(props) => <button {...props} />}>
    <Switch.Thumb />
  </Switch.Root>
</div>`,lang:`tsx`,title:`Sibling label pattern with a native button`}),`
`,n(a.p,{children:[`Native buttons with wrapping labels are supported by using the `,t(a.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(V.Root,{}),`
`,t(a.h3,{id:`thumb`,children:`Thumb`}),`
`,t(V.Thumb,{})]})}function U(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(H,e)})):H(e)}function W(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var G=e=>t(U,Object.assign({frontmatter:q,headings:J,routePath:`/components/switch`,path:`components/switch/index`},e)),K={info:{title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`},metadata:{title:`Switch — @subf/ui`,description:`A control that indicates whether a setting is on or off.`}},q={title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,package:`@subf/ui/switch`,baseUi:`https://base-ui.com/react/components/switch`},J=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a switch`,slug:`labeling-a-switch`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Thumb`,slug:`thumb`}];export{G as default,q as frontmatter,J as headings,K as route};