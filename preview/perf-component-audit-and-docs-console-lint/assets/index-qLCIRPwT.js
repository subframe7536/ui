import{$ as e,D as t,I as n,L as r,O as i,Ot as a,X as o,Y as s,at as c,h as l,j as u,m as d,ot as f,p,q as m,z as h}from"./base-CXRWd3Ml.js";import{i as g,n as _,r as v,t as y}from"./mdx-C4gIv_Dy.js";import{t as b}from"./createTypes-BHhFqR_o.js";import{t as x}from"./create-context-provider-Cumc36KT.js";import{r as S}from"./utils-CUXvymc7.js";var C=new Map;function w(e){return Array.isArray(e)?e.map(e=>w(e)).join(`,`):e==null?``:String(e)}function T(e,t){let n=JSON.stringify({locale:w(e),options:t}),r=C.get(n);if(r)return r;let i=new Intl.NumberFormat(e,t);return C.set(n,i),i}function E(e,t,n,r){return e==null||t==null?``:r?T(n,r).format(e):T(n,{style:`percent`}).format(t/100)}var[D,O]=x(`ProgressRoot`),k=h(`<div>`),A=h(`<span role=presentation>x`),j={"clip-path":`inset(50%)`,overflow:`hidden`,"white-space":`nowrap`,border:0,padding:0,width:`1px`,height:`1px`,position:`fixed`,margin:0,top:`-1px`,left:0};function M(e,t,n){return Math.max(t,Math.min(e,n))}function N(e,t,n){return(e-t)*100/(n-t)}function P(s){let[h,g]=e(void 0),_=()=>s.min??0,v=()=>s.max??100,y=o(()=>{let e=s.value,t=_(),n=v(),r=s.locale??void 0;if(e!=null&&Number.isFinite(e)){let i=N(e,t,n),a=M(Number.isNaN(i)?0:i,0,100),o=M(e,t,n),c=o===n?`complete`:`progressing`,l=E(o,a,r,s.format);return{status:c,percentageValue:a,clampedValue:o,formattedValue:l,defaultAriaValueText:l}}return{status:`indeterminate`,percentageValue:null,clampedValue:null,formattedValue:``,defaultAriaValueText:`indeterminate progress`}}),b=o(()=>y().status),x=()=>({status:b()}),S=()=>{let e=y();return s.getAriaValueText?s.getAriaValueText(e.formattedValue,s.value):e.defaultAriaValueText},C={clampedValue:()=>y().clampedValue,format:()=>s.format,locale:()=>s.locale,percentageValue:()=>y().percentageValue,value:()=>s.value,formattedValue:()=>y().formattedValue,status:b,labelId:h,setLabelId:g,state:x},w=f(s,`format`,`getAriaValueText`,`locale`,`max`,`min`,`value`,`render`,`class`,`style`,`children`),T=e=>{if(typeof s.render==`function`)return a(()=>s.render(e,x()));if(typeof s.render==`string`){let t=p(()=>s.render);return m(t,e)}var t=l(k);return n(t,e,!1),u(),t};return m(D,{value:C,get children(){return m(T,c({role:`progressbar`,get"aria-labelledby"(){return h()},get"aria-valuemax"(){return v()},get"aria-valuemin"(){return _()},get"aria-valuenow"(){return y().clampedValue??void 0},get"aria-valuetext"(){return S()},get"data-complete"(){return b()===`complete`?``:void 0},get"data-indeterminate"(){return b()===`indeterminate`?``:void 0},get"data-progressing"(){return b()===`progressing`?``:void 0}},w,{get class(){return t(()=>typeof s.class==`function`)()?s.class(x()):s.class},get style(){return t(()=>typeof s.style==`function`)()?s.style(x()):s.style},get children(){return[t(()=>s.children),(()=>{var e=l(A);return d(()=>i(j),(t,n)=>{r(e,t,n)}),e})()]}}))}})}var F=h(`<div>`);function I(e){let r=O(),i=f(e,`render`,`class`,`style`);return m(t=>{if(typeof e.render==`function`)return a(()=>e.render(t,r.state()));if(typeof e.render==`string`){let n=p(()=>e.render);return m(n,t)}var i=l(F);return n(i,t,!1),u(),i},c({get"data-complete"(){return r.status()===`complete`?``:void 0},get"data-indeterminate"(){return r.status()===`indeterminate`?``:void 0},get"data-progressing"(){return r.status()===`progressing`?``:void 0}},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(r.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(r.state()):e.style}}))}var L=h(`<div>`);function R(e){let r=O(),i=f(e,`render`,`class`,`style`),o=()=>{let t=r.percentageValue(),n=t==null?{}:{"inset-inline-start":0,height:`inherit`,width:`${t}%`},i=typeof e.style==`function`?e.style(r.state()):e.style;return typeof i==`string`?t==null?i:`inset-inline-start: 0; height: inherit; width: ${t}%; ${i}`:i?{...n,...i}:n};return m(t=>{if(typeof e.render==`function`)return a(()=>e.render(t,r.state()));if(typeof e.render==`string`){let n=p(()=>e.render);return m(n,t)}var i=l(L);return n(i,t,!1),u(),i},c({get"data-complete"(){return r.status()===`complete`?``:void 0},get"data-indeterminate"(){return r.status()===`indeterminate`?``:void 0},get"data-progressing"(){return r.status()===`progressing`?``:void 0}},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(r.state()):e.class},get style(){return o()}}))}var z=h(`<span>`);function B(e){let r=O(),i=f(e,`render`,`class`,`style`,`children`),o=()=>{let t=r.status()===`indeterminate`,n=t?`indeterminate`:r.formattedValue(),i=t?null:r.formattedValue();return typeof e.children==`function`?e.children(n,r.value()):i};return m(t=>{if(typeof e.render==`function`)return a(()=>e.render(t,r.state()));if(typeof e.render==`string`){let n=p(()=>e.render);return m(n,t)}var i=l(z);return n(i,t,!1),u(),i},c({"aria-hidden":`true`,get"data-complete"(){return r.status()===`complete`?``:void 0},get"data-indeterminate"(){return r.status()===`indeterminate`?``:void 0},get"data-progressing"(){return r.status()===`progressing`?``:void 0}},i,{get class(){return t(()=>typeof e.class==`function`)()?e.class(r.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(r.state()):e.style},get children(){return o()}}))}var V=h(`<span>`);function H(r){let i=O(),o=S(()=>r.id,`progress-label`),[d,h]=e();s(()=>({node:d(),propId:o(),render:r.render}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&i.setLabelId(t),()=>{t&&a(i.labelId)===t&&i.setLabelId(void 0)}});let g=f(r,`render`,`class`,`style`,`id`,`ref`);return m(e=>{if(typeof r.render==`function`)return a(()=>r.render(e,i.state()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=l(V);return n(t,e,!1),u(),t},c({role:`presentation`,get"data-complete"(){return i.status()===`complete`?``:void 0},get"data-indeterminate"(){return i.status()===`indeterminate`?``:void 0},get"data-progressing"(){return i.status()===`progressing`?``:void 0}},g,{get id(){return o()},ref:[r.ref,e=>h(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(i.state()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(i.state()):r.style}}))}function U(){let[t,n]=e(20);return s(()=>void 0,()=>{let e=setInterval(()=>{n(e=>Math.min(100,Math.round(e+Math.random()*25)))},1e3);return()=>clearInterval(e)}),m(P,{class:`grid max-w-full w-60 grid-cols-2 gap-y-2`,get value(){return t()},get children(){return[m(H,{class:`text-sm font-normal text-neutral-950 dark:text-white`,children:`Export data`}),m(B,{class:`text-right text-sm text-neutral-950 dark:text-white`}),m(I,{class:`col-span-2 h-1 overflow-hidden bg-neutral-200 dark:bg-neutral-800`,get children(){return m(R,{class:`bg-neutral-950 transition-[width] duration-500 dark:bg-white`})}})]}})}var W=b(`# Progress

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
`,[`Root`,`Track`,`Indicator`,`Value`,`Label`]);function G(e){let t=Object.assign({h2:`h2`,h3:`h3`,p:`p`},g(),e.components),{CodeBlock:n,Demo:r}=t;return r||q(`Demo`,!0),n||q(`CodeBlock`,!0),v(y,{children:[_(r,{preview:_(U,{}),title:`Progress.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Progress } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/progress'</span></span>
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
`,_(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,_(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Progress } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/progress'</span></span>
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
`,_(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,_(t.h3,{id:`root`,children:`Root`}),`
`,_(W.Root,{}),`
`,_(t.h3,{id:`track`,children:`Track`}),`
`,_(W.Track,{}),`
`,_(t.h3,{id:`indicator`,children:`Indicator`}),`
`,_(W.Indicator,{}),`
`,_(t.h3,{id:`value`,children:`Value`}),`
`,_(W.Value,{}),`
`,_(t.h3,{id:`label`,children:`Label`}),`
`,_(W.Label,{})]})}function K(e={}){let{wrapper:t}=Object.assign({},g(),e.components);return t?_(t,Object.assign({},e,{children:_(G,e)})):G(e)}function q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var J=e=>{let t=g();return m(t.DocPage,{routePath:`/components/progress`,title:`Progress`,description:`Displays the status of a task that takes a long time.`,section:`Components`,packagePath:`@subf/ui/progress`,baseUiHref:`https://base-ui.com/react/components/progress`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Track`,slug:`track`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Label`,slug:`label`}],get children(){return m(K,e)}})},Y={},X={title:`Progress`,description:`Displays the status of a task that takes a long time.`,section:`Components`,package:`@subf/ui/progress`,baseUi:`https://base-ui.com/react/components/progress`};export{J as default,X as frontmatter,Y as route};