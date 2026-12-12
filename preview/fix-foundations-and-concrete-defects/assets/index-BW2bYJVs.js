import{c as e,o as t,s as n,t as r}from"./mdx-components-DhAyenjs.js";import{D as i,Nt as a,Q as o,X as s,ft as c,g as l,h as u,lt as d,pt as f,q as p,rt as m,ut as h,w as g,z as _}from"./base-C12oLAEZ.js";import{$t as v,Ar as y,Cr as b,Gt as x,Ot as S,Ut as C,Vt as w,Wt as T,Xt as E,Zt as D,dr as O,fr as k,hr as A}from"./DocsLayout-CS8dMxlM.js";import{n as j}from"./createTypes-BV0LMTuF.js";import{t as M}from"./FieldDescription-CB2-ZeYy.js";import{n as N,t as P}from"./FieldRoot-CmuvWyUd.js";function F(e){return e==null?void 0:String(e)}function I(e){return typeof e==`string`?e:void 0}function L(){return typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`field-sizing`,`content`)}function R(e){if(L())return e.style.setProperty(`field-sizing`,`content`),()=>{e.style.removeProperty(`field-sizing`)};let t=-1,n=()=>{e.style.height=`auto`;let t=e.offsetHeight-e.clientHeight;e.style.height=`${e.scrollHeight+t}px`};n();let r=Object.getOwnPropertyDescriptor(e,`value`),i=r??Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),`value`),a;if(i?.get&&i.set){let t=i.get,r=i.set;a=t=>{r.call(e,t),n()},Object.defineProperty(e,"value",{configurable:!0,enumerable:i.enumerable,get(){return t.call(e)},set:a})}let o=()=>{n()};e.addEventListener(`input`,o);let s=e.ownerDocument,c,l=t=>{t.target===e.form&&(c!==void 0&&clearTimeout(c),c=setTimeout(()=>{c=void 0,t.defaultPrevented||n()},0))};s.addEventListener(`reset`,l,!0);let u=typeof ResizeObserver>`u`?void 0:new ResizeObserver(e=>{let r=e[0];r&&r.contentRect.width!==t&&(t=r.contentRect.width,n())});return u?.observe(e),()=>{e.removeEventListener(`input`,o),s.removeEventListener(`reset`,l,!0),c!==void 0&&clearTimeout(c),u?.disconnect(),a&&Object.getOwnPropertyDescriptor(e,`value`)?.set===a&&(r?Object.defineProperty(e,"value",r):delete e.value),e.style.removeProperty(`height`)}}function z(e){let t=C(!0),n=v(),r=E(),i=()=>!!(t.disabled()||e.disabled),l=()=>I(e.name),u=()=>t.name()??l(),g=D({id:()=>e.id}),_=()=>e.value!==void 0,j=()=>F(e.value),[M,N]=m(null),P=null,L=!1;c(()=>{L=!0});let z=F(a(()=>e.defaultValue))??``,B=a(j)??z,V=x(i,M),H=y(t.state,{get disabled(){return i()}});T({field:t,enabled:()=>!i(),id:g,name:l,value:j,getControlElement:()=>P,getValue:()=>P?.value,onCleanup(){P&&t.validation.getInputElement()===P&&t.validation.setInputElement(null),P=null}}),o(()=>[j(),M()],([e,t])=>{e!==void 0&&t&&(t.defaultValue!==e&&(t.defaultValue=e),t.value!==e&&(t.value=e))}),o(()=>[!!e.autoResize,M()],([e,t])=>{if(e&&t)return R(t)}),f(()=>{if(!t.hasProvider)return;let e=a(j)??P?.value;e!==void 0&&t.setFilled(e!==``)});let U=a(j);o(()=>j(),e=>{e===void 0?U=void 0:(B=e,e!==U&&(U=e,t.hasProvider&&(t.setFilled(e!==``),t.setDirty(e!==(a(t.validityData).initialValue??``))),n.clearErrors(a(u)),t.validation.change(e)))},{defer:!0}),S(M,r=>{if(a(_)){let e=a(M);e&&(e.defaultValue=a(j)??``);return}let i=a(M),o=F(a(()=>e.defaultValue))??i?.defaultValue??``,s=A(O.none,r);e.onValueChange?.(o,s),s.isCanceled?r.preventDefault():(z=o,B=o,t.setDirty(o!==(a(t.validityData).initialValue??``)),t.setFilled(o!==``),n.clearErrors(a(u)))});let W=n=>{if(P=n,t.validation.setInputElement(n),a(_)){let e=a(j)??``;n.value=e,B=e}else{let t=F(a(()=>e.defaultValue));t===void 0?(z=n.value,B=n.value):(n.defaultValue!==t&&(n.defaultValue=t,n.value=t),z=n.value,B=n.value)}N(n)},G=r=>{let i=r.currentTarget.value,o=A(O.none,r);if(e.onValueChange?.(i,o),a(_)){let e=a(j)??``;(o.isCanceled||r.currentTarget.value!==e)&&(r.currentTarget.value=e),B=e}else o.isCanceled?r.currentTarget.value=z:(z=i,B=i,t.setDirty(i!==(a(t.validityData).initialValue??``)),t.setFilled(i!==``),r.defaultPrevented||(n.clearErrors(a(u)),t.validation.change(i)))},K=e=>{e.currentTarget.value!==B&&G(e)},q=()=>{V(!0)},J=e=>{if(t.setTouched(!0),V(!1),a(t.validationMode)===`onBlur`){let n=e.currentTarget.value;t.validation.commit(n),a(_)&&queueMicrotask(()=>{if(L)return;let e=P?.value;e!==void 0&&e!==n&&e!==(a(t.validityData).initialValue??``)&&t.validation.commit(e)})}},{ariaInvalid:Y,ariaDescribedBy:X}=w({validation:t.validation,disabled:i,stateInvalid:()=>H.valid===!1,externalAriaInvalid:()=>e[`aria-invalid`],externalAriaDescribedBy:()=>e[`aria-describedby`],getAriaDescribedBy:r.getAriaDescribedBy}),Z=h(e,`ref`,`id`,`name`,`disabled`,`value`,`defaultValue`,`children`,`onValueChange`,`autoResize`,`aria-invalid`,`aria-describedby`,`aria-labelledby`,`onInput`,`onChange`,`onFocus`,`onBlur`);return s(b,d({defaultTag:`textarea`,state:H,get id(){return g()},get name(){return u()},get disabled(){return i()},get"aria-labelledby"(){return e[`aria-labelledby`]??r.labelId()},get"aria-invalid"(){return Y()},get"aria-describedby"(){return X()},get"data-disabled"(){return i()},get"data-valid"(){return H.valid===!0},get"data-invalid"(){return H.valid===!1},get"data-dirty"(){return H.dirty},get"data-touched"(){return H.touched},get"data-filled"(){return H.filled},get"data-focused"(){return H.focused}},Z,{ref:[e.ref,W],get onInput(){return k(e.onInput,G)},get onChange(){return k(e.onChange,K)},get onFocus(){return k(e.onFocus,q)},get onBlur(){return k(e.onBlur,J)},get children(){return s(p,{get when(){return!1},get fallback(){return e.children},children:void 0})}}))}function B(){return s(P,{name:`notes`,class:`flex w-full max-w-72 flex-col items-start gap-1`,get children(){return[s(N,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Notes`}),s(z,{autoResize:!0,rows:2,placeholder:`Add delivery notes… type multiple lines to grow`,class:`min-h-16 max-h-40 w-full resize-none overflow-y-auto border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),s(M,{class:`text-sm text-neutral-600 dark:text-neutral-400`,children:`Grows with your text up to max-height, then scrolls.`})]}})}var V=_(`<label class="flex w-full max-w-72 flex-col items-start gap-1 text-sm font-bold text-neutral-950 dark:text-white">Message<!$><!/>`);function H(){var e=u(V),t=e.firstChild.nextSibling,[n,r]=l(t.nextSibling);return g(e,s(z,{rows:3,placeholder:`Type your message here…`,class:`w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),n,r),e}function U(){let[e,t]=m(`Product designer in Lisbon. I write about type and interfaces.`);return s(P,{name:`bio`,class:`flex w-full max-w-72 flex-col items-start gap-1`,get children(){return[s(N,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Bio`}),s(z,{get value(){return e()},onValueChange:t,maxlength:160,rows:3,class:`w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white`}),s(M,{class:`text-sm text-neutral-600 dark:text-neutral-400`,get children(){return[i(()=>e().length),` / 160 characters`]}})]}})}var W=j(`# Textarea

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Textarea

A native multi-line textarea element that automatically works with [Field](/components/field)
and supports optional content-based auto-resizing.
Renders a \`<textarea>\` element.

**Textarea Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| onValueChange | \`((value: string, eventDetails: Textarea.ChangeEventDetails) => void)\` | - | Callback fired when the \`value\` changes. Use when controlled. |
| defaultValue | \`ElementPropsOf<'textarea'>['value']\` | - | The default value of the textarea. Use when uncontrolled. |
| value | \`ElementPropsOf<'textarea'>['value']\` | - | The value of the textarea. Use when controlled. |
| autoResize | \`boolean\` | \`false\` | Whether the textarea automatically grows and shrinks to fit its text content. Bound its height with CSS \`min-height\` and \`max-height\`; past \`max-height\`, the text scrolls. Uses native CSS \`field-sizing: content\` when supported, falling back to measuring \`scrollHeight\`. |
| class | \`ClassValue \\| ((state: TextareaState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: TextareaState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, TextareaState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Textarea Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the textarea is disabled. |
| data-valid | - | Present when the textarea is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the textarea is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the textarea has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the textarea's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the textarea is filled (when wrapped in Field.Root). |
| data-focused | - | Present when the textarea is focused (when wrapped in Field.Root). |
`,`Textarea`);function G(i){let a=Object.assign({a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||q(`Demo`,!0),o||q(`CodeBlock`,!0),e(t,{children:[e(a.blockquote,{children:[`
`,e(a.p,{children:[n(a.strong,{children:`Note:`}),` Textarea is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,n(s,{preview:n(H,{}),title:`Textarea.tsx`,code:`import { Textarea } from '@subf/ui/textarea'

export function TextareaBasicDemo() {
  return (
    <label class="flex w-full max-w-72 flex-col items-start gap-1 text-sm font-bold text-neutral-950 dark:text-white">
      Message
      <Textarea
        rows={3}
        placeholder="Type your message here…"
        class="w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"
      />
    </label>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Textarea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/textarea'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TextareaBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-72 flex-col items-start gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Message</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Textarea</span></span>
<span class="line"><span class="__shiki_29s5v0">        rows</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Type your message here…"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,n(a.code,{children:`<label>`}),` element or the `,n(a.code,{children:`Field`}),` component. See the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Bound auto-resize with CSS`}),`: When using `,n(a.code,{children:`autoResize`}),`, set CSS `,n(a.code,{children:`min-height`}),` and `,n(a.code,{children:`max-height`}),` to bound growth. Browsers supporting `,n(a.code,{children:`field-sizing: content`}),` size the textarea natively; other browsers measure `,n(a.code,{children:`scrollHeight`}),` on input, value updates, form resets, and width changes.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the component and render it directly or inside `,n(a.code,{children:`Field.Root`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Textarea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/textarea'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> &#x3C;</span><span class="__shiki_xbrvme">Textarea</span><span class="__shiki_1mh1ba"> /></span></span></code></pre>`,lang:`tsx`,code:`import { Textarea } from '@subf/ui/textarea'

export default () => <Textarea />`,title:`Anatomy`}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`auto-resize`,children:`Auto resize`}),`
`,e(a.p,{children:[`Set `,n(a.code,{children:`autoResize`}),` to grow and shrink the textarea with its text content. Combine it with CSS `,n(a.code,{children:`min-height`}),` and `,n(a.code,{children:`max-height`}),` so long content scrolls past the maximum height.`]}),`
`,n(s,{preview:n(B,{}),title:`TextareaAutoResize.tsx`,code:`import { Field } from '@subf/ui/field'
import { Textarea } from '@subf/ui/textarea'

export function TextareaAutoResizeDemo() {
  return (
    <Field.Root name="notes" class="flex w-full max-w-72 flex-col items-start gap-1">
      <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">Notes</Field.Label>
      <Textarea
        autoResize
        rows={2}
        placeholder="Add delivery notes… type multiple lines to grow"
        class="min-h-16 max-h-40 w-full resize-none overflow-y-auto border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"
      />
      <Field.Description class="text-sm text-neutral-600 dark:text-neutral-400">
        Grows with your text up to max-height, then scrolls.
      </Field.Description>
    </Field.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Textarea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/textarea'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TextareaAutoResizeDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"notes"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-72 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">>Notes&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Textarea</span></span>
<span class="line"><span class="__shiki_29s5v0">        autoResize</span></span>
<span class="line"><span class="__shiki_29s5v0">        rows</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Add delivery notes… type multiple lines to grow"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-h-16 max-h-40 w-full resize-none overflow-y-auto border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Grows with your text up to max-height, then scrolls.</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`controlled`,children:`Controlled`}),`
`,e(a.p,{children:[`Keep `,n(a.code,{children:`value`}),` in a signal and update it with `,n(a.code,{children:`onValueChange`}),`. Native attributes like `,n(a.code,{children:`maxlength`}),` and `,n(a.code,{children:`required`}),` forward directly to the underlying `,n(a.code,{children:`<textarea>`}),`.`]}),`
`,n(s,{preview:n(U,{}),title:`TextareaControlled.tsx`,code:`import { Field } from '@subf/ui/field'
import { Textarea } from '@subf/ui/textarea'
import { createSignal } from 'solid-js'

export function TextareaControlledDemo() {
  const [bio, setBio] = createSignal(
    'Product designer in Lisbon. I write about type and interfaces.',
  )

  return (
    <Field.Root name="bio" class="flex w-full max-w-72 flex-col items-start gap-1">
      <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">Bio</Field.Label>
      <Textarea
        value={bio()}
        onValueChange={setBio}
        maxlength={160}
        rows={3}
        class="w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"
      />
      <Field.Description class="text-sm text-neutral-600 dark:text-neutral-400">
        {bio().length} / 160 characters
      </Field.Description>
    </Field.Root>
  )
}`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Textarea } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/textarea'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> TextareaControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">bio</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setBio</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_141hbl">    'Product designer in Lisbon. I write about type and interfaces.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bio"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-72 flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">>Bio&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Textarea</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">bio</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setBio</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        maxlength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">160</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        rows</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full border border-neutral-950 dark:border-white bg-white dark:bg-neutral-950 px-2.5 py-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_27bdsv">bio</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> / 160 characters</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(W,{})]})}function K(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(G,e)})):G(e)}function q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var J=e=>n(K,Object.assign({frontmatter:X,headings:Z,routePath:`/components/textarea`,path:`components/textarea/index`},e)),Y={info:{title:`Textarea`,description:`A native multi-line textarea element that automatically works with Field and Form, with optional auto-resizing.`,section:`Components`},metadata:{title:`Textarea — @subf/ui`,description:`A native multi-line textarea element that automatically works with Field and Form, with optional auto-resizing.`,meta:[{property:`og:title`,content:`Textarea — @subf/ui`},{property:`og:description`,content:`A native multi-line textarea element that automatically works with Field and Form, with optional auto-resizing.`},{property:`og:url`,content:`https://ui.subf.dev/components/textarea`},{name:`twitter:title`,content:`Textarea — @subf/ui`},{name:`twitter:description`,content:`A native multi-line textarea element that automatically works with Field and Form, with optional auto-resizing.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/textarea`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/textarea`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/textarea.md`}]}},X={title:`Textarea`,description:`A native multi-line textarea element that automatically works with Field and Form, with optional auto-resizing.`,section:`Components`,package:`@subf/ui/textarea`},Z=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Auto resize`,slug:`auto-resize`},{depth:3,text:`Controlled`,slug:`controlled`},{depth:2,text:`API reference`,slug:`api-reference`}];export{J as default,X as frontmatter,Z as headings,Y as route};