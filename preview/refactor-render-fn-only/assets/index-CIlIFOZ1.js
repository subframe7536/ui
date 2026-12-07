import{$ as e,D as t,G as n,N as r,Ot as i,P as a,V as o,Y as s,at as c,g as l,h as u,m as d,ot as ee,q as f,w as p,z as m}from"./base-Ct-VKIit.js";import{i as h,n as g,r as _,t as v}from"./mdx-DdSQi0hM.js";import{t as y}from"./createTypes-U6XGPfth.js";import{t as b}from"./create-context-provider-ojrbeAJr.js";import{t as te}from"./button-behavior-DHhXHQdh.js";import{t as x}from"./controllable-value-CqEb9yBA.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./events-BY80vEM_.js";import{a as w,d as T,g as E,h as D,l as O,p as k,s as A,t as j,u as ne}from"./form-reset-m49AEDwV.js";import{n as re,t as ie}from"./hidden-input-AcbuHlmF.js";import{t as M}from"./reasons-9a1L_1WR.js";import{o as ae,s as oe,t as N}from"./render-z6fjLiNM.js";var[P,F]=b(`SwitchRoot`),I=m(`<input type=hidden>`);function L(l){let p=O(!0),m=D(),h=()=>!!(p.disabled()||l.disabled),g=()=>!!l.readOnly,_=()=>!!l.required,v=()=>l.nativeButton??l.render===`button`,y=()=>l.name,b=()=>p.name()??y(),F=ae(void 0,`switch`),L=E({id:()=>l.id}),R=()=>v()?void 0:L(),z=()=>v()?L():F(),[B,V]=x({value:()=>l.checked,defaultValue:()=>!!l.defaultChecked,onChange:(e,t)=>l.onCheckedChange?.(e,t)}),[H,U]=e(null),[W,G]=e(null),K={current:null},q={current:null},J=T(h,H),Y=te({disabled:h,nativeButton:v,tabIndex:()=>l.tabindex}),se=k(()=>l[`aria-labelledby`],m.labelId,W,()=>!v(),R,()=>l[`aria-label`]),X=oe(p.state,{get checked(){return B()},get disabled(){return h()},get readOnly(){return g()},get required(){return _()}});ne({field:p,enabled:()=>!h(),id:z,name:y,value:B,controlRef:K,getValue:()=>i(B),onCleanup(){q.current&&p.validation.inputRef.current===q.current&&(p.validation.inputRef.current=null),K.current=null,q.current=null}}),s(()=>[B(),W()],([e,t])=>{t&&t.checked!==e&&(t.checked=e)}),w({field:p,value:B,name:b,isFilled:e=>e,isDirty:(e,t)=>e!==!!t}),j(W,e=>{if(i(()=>l.checked)!==void 0)return;let t=!!i(()=>l.defaultChecked),n=S(M.none,e);if(V(t,n),n.isCanceled){e.preventDefault();return}let r=i(W);r&&(r.checked=i(B))});let ce=e=>{K.current=e,U(e)},le=e=>{q.current=e,p.validation.inputRef.current=e,e.defaultChecked=!!i(()=>l.defaultChecked),e.checked=i(B),G(e)},ue=()=>{J(!0)},de=()=>{let e=q.current;e&&!i(h)&&(p.setTouched(!0),J(!1),i(p.validationMode)===`onBlur`&&p.validation.commit(e.checked))},Z=e=>{if(i(g)||i(h))return;e.preventDefault();let t=q.current;t&&re(t,e)},fe=e=>{(i(g)||i(h))&&e.preventDefault(),e.stopPropagation()},pe=e=>{if(e.defaultPrevented)return;if(i(g)||i(h)){e.preventDefault(),e.currentTarget.checked=i(B);return}let t=e.currentTarget.checked,n=S(M.none,e);V(t,n),e.currentTarget.checked!==i(B)&&(e.currentTarget.checked=i(B))},{ariaInvalid:Q,ariaDescribedBy:$}=A({validation:p.validation,disabled:h,stateInvalid:()=>X.valid===!1,externalAriaInvalid:()=>l[`aria-invalid`],externalAriaDescribedBy:()=>l[`aria-describedby`],getAriaDescribedBy:m.getAriaDescribedBy}),me=ee(l,`ref`,`nativeButton`,`id`,`checked`,`defaultChecked`,`disabled`,`inputRef`,`name`,`form`,`onCheckedChange`,`readOnly`,`required`,`value`,`uncheckedValue`,`tabindex`,`role`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`onClick`,`onFocus`,`onBlur`,`onKeyDown`,`onKeyUp`);return f(P,{value:X,get children(){return[f(N,c({defaultTag:`span`,state:X,get id(){return z()},get role(){return l.role??`switch`}},()=>v()?{type:Y.type(),disabled:Y.disabled()}:{},{get tabindex(){return Y.tabIndex()},get"aria-checked"(){return B()?`true`:`false`},get"aria-disabled"(){return Y.ariaDisabled()},get"aria-readonly"(){return g()?`true`:void 0},get"aria-required"(){return _()?`true`:void 0},get"aria-labelledby"(){return se()},get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()},get"data-checked"(){return B()},get"data-unchecked"(){return!B()},get"data-disabled"(){return h()},get"data-readonly"(){return g()},get"data-required"(){return _()},get"data-valid"(){return X.valid===!0},get"data-invalid"(){return X.valid===!1},get"data-dirty"(){return X.dirty},get"data-touched"(){return X.touched},get"data-filled"(){return X.filled},get"data-focused"(){return X.focused}},me,{ref:[l.ref,ce],onClick:(e=>{i(h)?e.preventDefault():C(l.onClick,Z)(e)}),get onFocus(){return C(l.onFocus,ue)},get onBlur(){return C(l.onBlur,de)},get onKeyDown(){return C(l.onKeyDown,Y.handleKeyDown)},get onKeyUp(){return C(l.onKeyUp,Y.handleKeyUp)}})),f(n,{get when(){return t(()=>!(B()||!b()))()?l.uncheckedValue!==void 0:!B()&&b()},fallback:null,get children(){var e=u(I);return d(()=>({e:l.form,t:b(),a:l.uncheckedValue,o:h(),i:o()}),({e:t,t:n,a:i,o,i:s},c)=>{t!==c?.e&&r(e,`form`,t),n!==c?.t&&r(e,`name`,n),i===c?.a&&s||a(e,`value`,i),o!==c?.o&&r(e,`disabled`,o)}),e}}),f(ie,c({type:`checkbox`,get checked(){return B()},get disabled(){return h()},get form(){return l.form},get id(){return R()},get name(){return b()},get required(){return _()},tabindex:-1,"aria-hidden":`true`,get"aria-invalid"(){return Q()},get"aria-describedby"(){return $()}},()=>l.value===void 0?{}:{value:l.value},{ref:[l.inputRef,le],onChange:pe,onClick:fe,onFocus:()=>K.current?.focus(),onInvalid:e=>e.preventDefault()}))]}})}function R(e){let t=F();return f(N,c({defaultTag:`span`,state:t,get"data-checked"(){return t.checked},get"data-unchecked"(){return!t.checked},get"data-disabled"(){return t.disabled},get"data-readonly"(){return t.readOnly},get"data-required"(){return t.required},get"data-valid"(){return t.valid===!0},get"data-invalid"(){return t.valid===!1},get"data-dirty"(){return t.dirty},get"data-touched"(){return t.touched},get"data-filled"(){return t.filled},get"data-focused"(){return t.focused}},e))}var z=m(`<label class="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white"><!$><!/>Notifications`);function B(){var e=u(z),t=e.firstChild,[n,r]=l(t.nextSibling);return p(e,f(L,{defaultChecked:!0,class:`flex h-5 w-9 shrink-0 border border-neutral-950 bg-white p-0.5 transition-colors duration-150 ease-[ease] dark:border-white dark:bg-neutral-950 data-[checked]:bg-neutral-950 dark:data-[checked]:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return f(R,{class:`size-3.5 bg-neutral-950 transition-[translate,background-color] duration-150 ease-[ease] data-[checked]:translate-x-4 data-[checked]:bg-white dark:bg-white dark:data-[checked]:bg-neutral-950`})}}),n,r),e}var V=y(`# Switch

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
`,[`Root`,`Thumb`]);function H(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},h(),e.components),{CodeBlock:n,Demo:r}=t;return r||W(`Demo`,!0),n||W(`CodeBlock`,!0),_(v,{children:[g(r,{preview:g(B,{}),title:`Switch.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notifications-switch"</span><span class="__shiki_29s5v0"> nativeButton</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<div>
  <label for="notifications-switch">Notifications</label>
  <Switch.Root id="notifications-switch" nativeButton render={(props) => <button {...props} />}>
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
`,g(V.Root,{}),`
`,g(t.h3,{id:`thumb`,children:`Thumb`}),`
`,g(V.Thumb,{})]})}function U(e={}){let{wrapper:t}=Object.assign({},h(),e.components);return t?g(t,Object.assign({},e,{children:g(H,e)})):H(e)}function W(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var G=e=>{let t=h();return f(t.DocPage,{routePath:`/components/switch`,title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,packagePath:`@subf/ui/switch`,baseUiHref:`https://base-ui.com/react/components/switch`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a switch`,slug:`labeling-a-switch`},{depth:3,text:`Rendering as a native button`,slug:`rendering-as-a-native-button`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Thumb`,slug:`thumb`}],get children(){return f(U,e)}})},K={},q={title:`Switch`,description:`A control that indicates whether a setting is on or off.`,section:`Components`,package:`@subf/ui/switch`,baseUi:`https://base-ui.com/react/components/switch`};export{G as default,q as frontmatter,K as route};