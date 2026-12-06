import{$ as e,D as t,G as n,I as r,N as i,Ot as a,P as ee,V as o,Y as s,at as c,g as l,h as u,j as d,m as te,ot as f,p,q as m,st as ne,w as h,z as g}from"./base-DkqqqTY3.js";import{i as _,n as v,r as y,t as b}from"./mdx-CNRsa41O.js";import{t as x}from"./createTypes-CDp_WRWC.js";import{t as S}from"./create-context-provider-dViKbuMc.js";import{t as re}from"./button-behavior-B7VzTS-w.js";import{t as ie}from"./controllable-value-CEVK3T42.js";import{t as C}from"./event-details-bAch4_7V.js";import{t as w}from"./events-oAW4gp05.js";import{o as ae,r as T,s as E,t as D}from"./form-reset-CqQt0Ike.js";import{t as O}from"./hidden-input-D97ybliT.js";import{a as k,i as oe,n as se}from"./labelable-provider-DqavxWJ8.js";import{t as A}from"./reasons-9a1L_1WR.js";import{r as ce}from"./utils-C5qus9F2.js";var[le,j]=S(`SwitchRoot`),ue=g(`<span>`),de=g(`<input type=hidden>`);function fe(e,t){t.altKey||t.ctrlKey||t.metaKey||t.shiftKey?e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,altKey:t.altKey,ctrlKey:t.ctrlKey,metaKey:t.metaKey,shiftKey:t.shiftKey})):e.click()}function M(l){let h=ae(!0),g=T(),_=oe(),v=()=>!!(h.disabled()||l.disabled),y=()=>!!l.readOnly,b=()=>!!l.required,x=()=>l.nativeButton??l.render===`button`,S=()=>l.name,j=()=>h.name()??S(),M=ce(void 0,`switch`),N=k({id:()=>l.id}),P=()=>x()?void 0:N(),F=()=>x()?N():M(),[I,L]=ie({value:()=>l.checked,defaultValue:()=>!!l.defaultChecked,onChange:(e,t)=>l.onCheckedChange?.(e,t)}),[R,z]=e(null),[B,V]=e(null),H={current:null},U={current:null},W=Symbol(`switch-control`),G=E(v,R),K=re({disabled:v,nativeButton:x,tabIndex:()=>typeof l.tabindex==`number`||typeof l.tabindex==`string`?l.tabindex:void 0}),pe=se(()=>typeof l[`aria-labelledby`]==`string`?l[`aria-labelledby`]:void 0,_.labelId,B,()=>!x(),P,()=>typeof l[`aria-label`]==`string`?l[`aria-label`]:void 0),q=()=>({...h.state(),checked:I(),disabled:v(),readOnly:y(),required:b()});s(()=>({enabled:!v(),id:F(),name:S(),value:I()}),({enabled:e,id:t,name:n,value:r})=>{e?h.registerFieldControl(W,{controlRef:H,id:t,name:n,getValue:()=>a(I),value:r}):h.registerFieldControl(W,void 0)}),ne(()=>{h.registerFieldControl(W,void 0),U.current&&h.validation.inputRef.current===U.current&&(h.validation.inputRef.current=null),H.current=null,U.current=null}),s(()=>I(),e=>{h.setFilled(e)}),s(()=>[I(),B()],([e,t])=>{t&&t.checked!==e&&(t.checked=e)});let J=a(I);s(()=>I(),e=>{e!==J&&(J=e,g.clearErrors(a(j)),h.setDirty(e!==!!a(h.validityData).initialValue),h.validation.change(e))}),D(B,e=>{if(a(()=>l.checked)!==void 0)return;let t=!!a(()=>l.defaultChecked),n=C(A.none,e);if(L(t,n),n.isCanceled){e.preventDefault();return}let r=a(B);r&&(r.checked=a(I))});let me=e=>{H.current=e,z(e)},he=e=>{U.current=e,h.validation.inputRef.current=e,e.defaultChecked=!!a(()=>l.defaultChecked),e.checked=a(I),V(e)},ge=()=>{G(!0)},_e=()=>{let e=U.current;e&&!a(v)&&(h.setTouched(!0),G(!1),a(h.validationMode)===`onBlur`&&h.validation.commit(e.checked))},Y=e=>{if(a(y)||a(v))return;e.preventDefault();let t=U.current;t&&fe(t,e)},ve=e=>{(a(y)||a(v))&&e.preventDefault(),e.stopPropagation()},ye=e=>{if(e.defaultPrevented)return;if(a(y)||a(v)){e.preventDefault(),e.currentTarget.checked=a(I);return}let t=e.currentTarget.checked,n=C(A.none,e);L(t,n),e.currentTarget.checked!==a(I)&&(e.currentTarget.checked=a(I))},X=()=>typeof l[`aria-describedby`]==`string`?l[`aria-describedby`]:void 0,Z=()=>h.validation.getValidationProps(v(),{"aria-invalid":l[`aria-invalid`],"aria-describedby":_.getAriaDescribedBy(X())}),Q=()=>{let e=Z()[`aria-invalid`];return e===void 0?l[`aria-invalid`]===void 0?q().valid===!1&&!v()?`true`:void 0:l[`aria-invalid`]:e===!0?`true`:e},$=()=>{let e=Z()[`aria-describedby`];return typeof e==`string`&&e?e:_.getAriaDescribedBy(X())},be=f(l,`render`,`class`,`style`,`ref`,`nativeButton`,`id`,`checked`,`defaultChecked`,`disabled`,`inputRef`,`name`,`form`,`onCheckedChange`,`readOnly`,`required`,`value`,`uncheckedValue`,`tabindex`,`role`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`),xe=e=>{if(typeof l.render==`function`)return a(()=>l.render(e,new Proxy({},{get:(e,t)=>q()[t]})));if(typeof l.render==`string`){let t=p(()=>l.render);return m(t,e)}var t=u(ue);return r(t,e,!1),d(),t};return m(le,{value:{state:q},get children(){return[m(xe,c({get id(){return F()},get role(){return l.role??`switch`}},()=>x()?{type:K.type(),disabled:K.disabled()}:{},{get tabindex(){return K.tabIndex()},get"aria-checked"(){return I()?`true`:`false`},get"aria-disabled"(){return K.ariaDisabled()},get"aria-readonly"(){return y()?`true`:void 0},get"aria-required"(){return b()?`true`:void 0},get"aria-labelledby"(){return pe()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return I()?``:void 0},get"data-unchecked"(){return I()?void 0:``},get"data-disabled"(){return v()?``:void 0},get"data-readonly"(){return y()?``:void 0},get"data-required"(){return b()?``:void 0},get"data-valid"(){return q().valid===!0?``:void 0},get"data-invalid"(){return q().valid===!1?``:void 0},get"data-dirty"(){return q().dirty?``:void 0},get"data-touched"(){return q().touched?``:void 0},get"data-filled"(){return q().filled?``:void 0},get"data-focused"(){return q().focused?``:void 0}},be,{ref:[l.ref,me],get class(){return t(()=>typeof l.class==`function`)()?l.class(q()):l.class},get style(){return t(()=>typeof l.style==`function`)()?l.style(q()):l.style},onClick:(e=>{a(v)?e.preventDefault():w(l.onClick,Y)(e)}),get onFocus(){return w(l.onFocus,ge)},get onBlur(){return w(l.onBlur,_e)},get onKeyDown(){return w(l.onKeyDown,K.handleKeyDown)},get onKeyUp(){return w(l.onKeyUp,K.handleKeyUp)}})),m(n,{get when(){return t(()=>!(I()||!j()))()?l.uncheckedValue!==void 0:!I()&&j()},fallback:null,get children(){var e=u(de);return te(()=>({e:l.form,t:j(),a:l.uncheckedValue,o:v(),i:o()}),({e:t,t:n,a:r,o:a,i:o},s)=>{t!==s?.e&&i(e,`form`,t),n!==s?.t&&i(e,`name`,n),r===s?.a&&o||ee(e,`value`,r),a!==s?.o&&i(e,`disabled`,a)}),e}}),m(O,c({type:`checkbox`,get checked(){return I()},get disabled(){return v()},get form(){return l.form},get id(){return P()},get name(){return j()},get required(){return b()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>l.value===void 0?{}:{value:l.value},{ref:[l.inputRef,he],onChange:ye,onClick:ve,onFocus:()=>H.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}var N=g(`<span>`);function P(e){let n=j(),i=f(e,`render`,`class`,`style`);return m(t=>{if(typeof e.render==`function`)return a(()=>e.render(t,new Proxy({},{get:(e,t)=>n.state()[t]})));if(typeof e.render==`string`){let n=p(()=>e.render);return m(n,t)}var i=u(N);return r(i,t,!1),d(),i},c({get"data-checked"(){return n.state().checked?``:void 0},get"data-unchecked"(){return n.state().checked?void 0:``},get"data-disabled"(){return n.state().disabled?``:void 0},get"data-readonly"(){return n.state().readOnly?``:void 0},get"data-required"(){return n.state().required?``:void 0},get"data-valid"(){return n.state().valid===!0?``:void 0},get"data-invalid"(){return n.state().valid===!1?``:void 0},get"data-dirty"(){return n.state().dirty?``:void 0},get"data-touched"(){return n.state().touched?``:void 0},get"data-filled"(){return n.state().filled?``:void 0},get"data-focused"(){return n.state().focused?``:void 0}},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n.state()):e.style}}))}var F=g(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Notifications`);function I(){var e=u(F),t=e.firstChild,[n,r]=l(t.nextSibling);return h(e,m(M,{defaultChecked:!0,class:`flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return m(P,{class:`size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950`})}}),n,r),e}var L=x(`# Switch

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
`,[`Root`,`Thumb`]);function R(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||B(`Demo`,!0),n||B(`CodeBlock`,!0),y(b,{children:[v(r,{preview:v(I,{}),title:`Switch.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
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
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,v(t.code,{children:`<label>`}),` element or the `,v(t.code,{children:`Field`}),` component. See `,v(t.a,{href:`#labeling-a-switch`,children:`Labeling a switch`}),` and the `,v(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,v(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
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
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`labeling-a-switch`,children:`Labeling a switch`}),`
`,y(t.p,{children:[`An enclosing `,v(t.code,{children:`<label>`}),` is the simplest labeling pattern:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<label>
  <Switch.Root />
  Notifications
</label>`,lang:`tsx`,title:`Wrapping a label around a switch`}),`
`,v(t.h3,{id:`rendering-as-a-native-button`,children:`Rendering as a native button`}),`
`,y(t.p,{children:[`By default, `,v(t.code,{children:`<Switch.Root>`}),` renders a `,v(t.code,{children:`<span>`}),` element to support enclosing labels. Prefer rendering the switch as a native button when using sibling labels (`,v(t.code,{children:`for`}),`/`,v(t.code,{children:`id`}),`).`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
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
`,y(t.p,{children:[`Native buttons with wrapping labels are supported by using the `,v(t.code,{children:`render`}),` callback to avoid invalid HTML, so the hidden input is placed outside the label:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span></span>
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
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(L.Root,{}),`
`,v(t.h3,{id:`thumb`,children:`Thumb`}),`
`,v(L.Thumb,{})]})}function z(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(R,e)})):R(e)}function B(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var V=e=>{let t=_();return m(t.DocPage,{routePath:`/components/switch`,title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,packagePath:`@subf/ui/switch`,baseUiHref:`https://base-ui.com/react/components/switch`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a switch`,slug:`labeling-a-switch`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Thumb`,slug:`thumb`}],get children(){return m(z,e)}})},H={},U={title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,package:`@subf/ui/switch`,baseUi:`https://base-ui.com/react/components/switch`};export{V as default,U as frontmatter,H as route};