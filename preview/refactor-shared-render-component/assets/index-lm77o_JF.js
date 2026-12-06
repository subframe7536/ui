import{$ as e,D as t,L as n,O as r,Ot as i,X as a,Y as o,at as s,h as c,m as l,ot as u,q as d,z as f}from"./base-DkqqqTY3.js";import{i as p,n as m,r as h,t as g}from"./mdx-CNRsa41O.js";import{t as _}from"./createTypes-CDp_WRWC.js";import{t as v}from"./create-context-provider-dViKbuMc.js";import{t as y}from"./render-BqcrkZcY.js";import{r as b}from"./utils-C5qus9F2.js";var x=new Map;function S(e){return Array.isArray(e)?e.map(e=>S(e)).join(`,`):e==null?``:String(e)}function C(e,t){let n=JSON.stringify({locale:S(e),options:t}),r=x.get(n);if(r)return r;let i=new Intl.NumberFormat(e,t);return x.set(n,i),i}function w(e,t,n,r){return e==null||t==null?``:r?C(n,r).format(e):C(n,{style:`percent`}).format(t/100)}var[T,E]=v(`ProgressRoot`),D=f(`<span role=presentation>x`),O={"clip-path":`inset(50%)`,overflow:`hidden`,"white-space":`nowrap`,border:0,padding:0,width:`1px`,height:`1px`,position:`fixed`,margin:0,top:`-1px`,left:0};function k(e,t,n){return Math.max(t,Math.min(e,n))}function A(e,t,n){return(e-t)*100/(n-t)}function j(i){let[o,f]=e(void 0),p=()=>i.min??0,m=()=>i.max??100,h=a(()=>{let e=i.value,t=p(),n=m(),r=i.locale??void 0;if(e!=null&&Number.isFinite(e)){let a=A(e,t,n),o=k(Number.isNaN(a)?0:a,0,100),s=k(e,t,n),c=s===n?`complete`:`progressing`,l=w(s,o,r,i.format);return{status:c,percentageValue:o,clampedValue:s,formattedValue:l,defaultAriaValueText:l}}return{status:`indeterminate`,percentageValue:null,clampedValue:null,formattedValue:``,defaultAriaValueText:`indeterminate progress`}}),g=a(()=>h().status),_=()=>({status:g()}),v=()=>{let e=h();return i.getAriaValueText?i.getAriaValueText(e.formattedValue,i.value):e.defaultAriaValueText},b={clampedValue:()=>h().clampedValue,format:()=>i.format,locale:()=>i.locale,percentageValue:()=>h().percentageValue,value:()=>i.value,formattedValue:()=>h().formattedValue,status:g,labelId:o,setLabelId:f,state:_},x=u(i,`format`,`getAriaValueText`,`locale`,`max`,`min`,`value`,`render`,`class`,`style`,`children`);return d(T,{value:b,get children(){return d(y,s({defaultTag:`div`,get render(){return i.render},state:_,role:`progressbar`,get"aria-labelledby"(){return o()},get"aria-valuemax"(){return m()},get"aria-valuemin"(){return p()},get"aria-valuenow"(){return h().clampedValue??void 0},get"aria-valuetext"(){return v()},get"data-complete"(){return g()===`complete`?``:void 0},get"data-indeterminate"(){return g()===`indeterminate`?``:void 0},get"data-progressing"(){return g()===`progressing`?``:void 0}},x,{get class(){return t(()=>typeof i.class==`function`)()?i.class(_()):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style(_()):i.style},get children(){return[t(()=>i.children),(()=>{var e=c(D);return l(()=>r(O),(t,r)=>{n(e,t,r)}),e})()]}}))}})}function M(e){let n=E(),r=u(e,`render`,`class`,`style`);return d(y,s({defaultTag:`div`,get render(){return e.render},get state(){return n.state},get"data-complete"(){return n.status()===`complete`?``:void 0},get"data-indeterminate"(){return n.status()===`indeterminate`?``:void 0},get"data-progressing"(){return n.status()===`progressing`?``:void 0}},r,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n.state()):e.style}}))}function N(e){let n=E(),r=u(e,`render`,`class`,`style`),i=()=>{let t=n.percentageValue(),r=t==null?{}:{"inset-inline-start":0,height:`inherit`,width:`${t}%`},i=typeof e.style==`function`?e.style(n.state()):e.style;return typeof i==`string`?t==null?i:`inset-inline-start: 0; height: inherit; width: ${t}%; ${i}`:i?{...r,...i}:r};return d(y,s({defaultTag:`div`,get render(){return e.render},get state(){return n.state},get"data-complete"(){return n.status()===`complete`?``:void 0},get"data-indeterminate"(){return n.status()===`indeterminate`?``:void 0},get"data-progressing"(){return n.status()===`progressing`?``:void 0}},r,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return i()}}))}function P(e){let n=E(),r=u(e,`render`,`class`,`style`,`children`),i=()=>{let t=n.status()===`indeterminate`,r=t?`indeterminate`:n.formattedValue(),i=t?null:n.formattedValue();return typeof e.children==`function`?e.children(r,n.value()):i};return d(y,s({defaultTag:`span`,get render(){return e.render},get state(){return n.state},"aria-hidden":`true`,get"data-complete"(){return n.status()===`complete`?``:void 0},get"data-indeterminate"(){return n.status()===`indeterminate`?``:void 0},get"data-progressing"(){return n.status()===`progressing`?``:void 0}},r,{get class(){return t(()=>typeof e.class==`function`)()?e.class(n.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(n.state()):e.style},get children(){return i()}}))}function F(n){let r=E(),a=b(()=>n.id,`progress-label`),[c,l]=e();o(()=>({node:c(),propId:a(),render:n.render}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&r.setLabelId(t),()=>{t&&i(r.labelId)===t&&r.setLabelId(void 0)}});let f=u(n,`render`,`class`,`style`,`id`,`ref`);return d(y,s({defaultTag:`span`,get render(){return n.render},get state(){return r.state},role:`presentation`,get"data-complete"(){return r.status()===`complete`?``:void 0},get"data-indeterminate"(){return r.status()===`indeterminate`?``:void 0},get"data-progressing"(){return r.status()===`progressing`?``:void 0}},f,{get id(){return a()},ref:[n.ref,e=>l(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(r.state()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(r.state()):n.style}}))}function I(){let[t,n]=e(20);return o(()=>void 0,()=>{let e=setInterval(()=>{n(e=>Math.min(100,Math.round(e+Math.random()*25)))},1e3);return()=>clearInterval(e)}),d(j,{class:`grid max-w-full w-60 grid-cols-2 gap-y-2`,get value(){return t()},get children(){return[d(F,{class:`text-sm font-normal text-neutral-950 dark:text-white`,children:`Export data`}),d(P,{class:`text-right text-sm text-neutral-950 dark:text-white`}),d(M,{class:`col-span-2 h-1 overflow-hidden bg-neutral-200 dark:bg-neutral-800`,get children(){return d(N,{class:`bg-neutral-950 transition-[width] duration-500 dark:bg-white`})}})]}})}var L=_(`# Progress

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the progress bar and provides the task completion status to screen readers.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| aria-valuetext | \`JSX.AriaAttributes['aria-valuetext']\` | - | A string value that provides a user-friendly name for \`aria-valuenow\`, the current value of the progress bar. |
| format | \`Intl.NumberFormatOptions\` | - | Options to format the value. |
| getAriaValueText | \`((formattedValue: string, value: number \\| null) => string)\` | - | Accepts a function which returns a string value that provides a human-readable text alternative for the current value of the progress bar. |
| locale | \`Intl.LocalesArgument\` | - | The locale used by \`Intl.NumberFormat\` when formatting the value. Defaults to the user's runtime locale. When server rendering, \`en-US\` is used until hydration. |
| max | \`number\` | \`100\` | The maximum value. |
| min | \`number\` | \`0\` | The minimum value. |
| value* | \`number \\| null\` | - | The current value. The component is indeterminate when value is \`null\`. |
| class | \`ClassValue \\| ((state: ProgressRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ProgressRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ProgressRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-complete | - | Present when the progress has completed. |
| data-indeterminate | - | Present when the progress is in indeterminate state. |
| data-progressing | - | Present while the progress is progressing. |

### Track

Contains the progress bar indicator.
Renders a \`<div>\` element.

**Track Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ProgressTrackState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ProgressTrackState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ProgressTrackState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Track Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-complete | - | Present when the progress has completed. |
| data-indeterminate | - | Present when the progress is in indeterminate state. |
| data-progressing | - | Present while the progress is progressing. |

### Indicator

Visualizes the completion status of the task.
Renders a \`<div>\` element.

**Indicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ProgressIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ProgressIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ProgressIndicatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Indicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-complete | - | Present when the progress has completed. |
| data-indeterminate | - | Present when the progress is in indeterminate state. |
| data-progressing | - | Present while the progress is progressing. |

### Value

A text element displaying the current value.
Renders a \`<span>\` element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`null \\| ((formattedValue: string \\| null, value: number \\| null) => JSX.Element)\` | - | - |
| class | \`ClassValue \\| ((state: ProgressValueState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ProgressValueState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ProgressValueState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Value Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-complete | - | Present when the progress has completed. |
| data-indeterminate | - | Present when the progress is in indeterminate state. |
| data-progressing | - | Present while the progress is progressing. |

### Label

An accessible label for the progress bar.
Renders a \`<span>\` element.

**Label Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ProgressLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ProgressLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ProgressLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Label Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-complete | - | Present when the progress has completed. |
| data-indeterminate | - | Present when the progress is in indeterminate state. |
| data-progressing | - | Present while the progress is progressing. |
`,[`Root`,`Track`,`Indicator`,`Value`,`Label`]);function R(e){let t=Object.assign({h2:`h2`,h3:`h3`,p:`p`},p(),e.components),{CodeBlock:n,Demo:r}=t;return r||B(`Demo`,!0),n||B(`CodeBlock`,!0),h(g,{children:[m(r,{preview:m(I,{}),title:`Progress.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Progress } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/progress'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createEffect, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ProgressBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1cd83c">  // Simulate changes</span></span>
<span class="line"><span class="__shiki_27bdsv">  createEffect</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1zt9fc">    () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      const</span><span class="__shiki_1xjoh3"> interval</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> setInterval</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setValue</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">current</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">min</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1zt9fc">, Math.</span><span class="__shiki_27bdsv">round</span><span class="__shiki_1zt9fc">(current </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 25</span><span class="__shiki_1zt9fc">)))</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }, </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> clearInterval</span><span class="__shiki_1zt9fc">(interval)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Progress.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid max-w-full w-60 grid-cols-2 gap-y-2"</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Progress.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-normal text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Export data</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Progress.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Progress.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-right text-sm text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Progress.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-span-2 h-1 overflow-hidden bg-neutral-200 dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Progress.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 transition-[width] duration-500 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Progress.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Progress.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Progress } from '@subf/ui/progress'
import { createEffect, createSignal } from 'solid-js'

export function ProgressBasicDemo() {
  const [value, setValue] = createSignal(20)

  // Simulate changes
  createEffect(
    () => undefined,
    () => {
      const interval = setInterval(() => {
        setValue((current) => Math.min(100, Math.round(current + Math.random() * 25)))
      }, 1000)
      return () => clearInterval(interval)
    },
  )

  return (
    <Progress.Root class="grid max-w-full w-60 grid-cols-2 gap-y-2" value={value()}>
      <Progress.Label class="text-sm font-normal text-neutral-950 dark:text-white">
        Export data
      </Progress.Label>
      <Progress.Value class="text-right text-sm text-neutral-950 dark:text-white" />
      <Progress.Track class="col-span-2 h-1 overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        <Progress.Indicator class="bg-neutral-950 transition-[width] duration-500 dark:bg-white" />
      </Progress.Track>
    </Progress.Root>
  )
}`,lang:`tsx`,title:`Progress.tsx`})}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Progress } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/progress'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Progress.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Progress.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Progress.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Progress.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Progress.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Progress.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Progress.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Progress } from '@subf/ui/progress'

export default () => (
  <Progress.Root value={50}>
    <Progress.Label />
    <Progress.Track>
      <Progress.Indicator />
    </Progress.Track>
    <Progress.Value />
  </Progress.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(L.Root,{}),`
`,m(t.h3,{id:`track`,children:`Track`}),`
`,m(L.Track,{}),`
`,m(t.h3,{id:`indicator`,children:`Indicator`}),`
`,m(L.Indicator,{}),`
`,m(t.h3,{id:`value`,children:`Value`}),`
`,m(L.Value,{}),`
`,m(t.h3,{id:`label`,children:`Label`}),`
`,m(L.Label,{})]})}function z(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(R,e)})):R(e)}function B(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var V=e=>{let t=p();return d(t.DocPage,{routePath:`/components/progress`,title:`Progress`,description:`Displays the status of a task that takes a long time.`,section:`Components`,packagePath:`@subf/ui/progress`,baseUiHref:`https://base-ui.com/react/components/progress`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Track`,slug:`track`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Label`,slug:`label`}],get children(){return d(z,e)}})},H={},U={title:`Progress`,description:`Displays the status of a task that takes a long time.`,section:`Components`,package:`@subf/ui/progress`,baseUi:`https://base-ui.com/react/components/progress`};export{V as default,U as frontmatter,H as route};