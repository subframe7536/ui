import{$ as e,D as t,I as n,Ot as r,Y as i,at as a,h as o,j as s,ot as c,p as l,q as u,z as d}from"./base-DkqqqTY3.js";import{i as f,n as p,r as m,t as h}from"./mdx-CNRsa41O.js";import{t as g}from"./Button-B0OXQlkP.js";import{n as _}from"./event-details-bAch4_7V.js";import{t as v}from"./events-oAW4gp05.js";import{n as y}from"./form-reset-CqQt0Ike.js";import{t as b}from"./reasons-9a1L_1WR.js";import{t as x}from"./utils-C5qus9F2.js";import{n as S}from"./createTypes-CDp_WRWC.js";import{n as C,r as w,t as T}from"./FieldRoot-vXJXyO2V.js";import{t as E}from"./FieldError-DS-E49PW.js";var D=d(`<form>`),O=Object.freeze({});function k(d){let f={current:{fields:new Map}},p={current:null},m={current:!1},h={current:0},[g,S]=e(!1),[C,w]=e(r(()=>d.errors)??O),T=()=>d.validationMode??`onSubmit`;function E(){let e=!1,t=null,n=r(C);for(let r of f.current.fields.values()){let i=r.name!==void 0&&Object.hasOwn(n,r.name)?n[r.name]:void 0,a=!!(Array.isArray(i)?i.length:i);if(r.validityData.state.valid!==!1&&!a)continue;e=!0;let o=r.controlRef.current;o&&(!t||A(o,t))&&(t=o)}return t?(t.focus(),t.tagName===`INPUT`&&t.select(),!0):e}i(()=>d.errors,e=>{w(e??O)}),i(()=>C(),()=>{m.current&&(m.current=!1,E())});let k={validate(e){if(e){for(let t of f.current.fields.values())if(t.name===e){t.validate();break}}else f.current.fields.forEach(e=>{e.validate()})}};i(()=>d.actionsRef,e=>{if(typeof e==`function`)e(k);else if(e)return e.current=k,()=>{e.current===k&&(e.current=null)}});let j={elementRef:p,formRef:f,validationMode:T,errors:C,clearErrors:e=>{let t;w(n=>{if(!e)return Object.keys(n).length===0?n:(t={},O);if(!Object.hasOwn(n,e))return n;let r={...n};return delete r[e],t=r,r}),t!==void 0&&d.onClearErrors?.(t)},submitAttempted:g,submitCountRef:h},M=c(d,`render`,`class`,`style`,`ref`,`validationMode`,`errors`,`onClearErrors`,`onSubmit`,`onFormSubmit`,`noValidate`,`novalidate`,`actionsRef`),N=e=>{if(typeof d.render==`function`)return r(()=>d.render(e,x));if(typeof d.render==`string`){let t=l(()=>d.render);return u(t,e)}var t=o(D);return n(t,e,!1),s(),t};return u(y,{value:j,get children(){return u(N,a({get novalidate(){return d.noValidate??d.novalidate??!0}},M,{ref:[d.ref,e=>{p.current=e}],get class(){return t(()=>typeof d.class==`function`)()?d.class(x):d.class},get style(){return t(()=>typeof d.style==`function`)()?d.style(x):d.style},onSubmit:e=>{h.current+=1,S(!0),f.current.fields.forEach(e=>{e.validate()}),E()?e.preventDefault():(m.current=!0,v(d.onSubmit,e=>{if(d.onFormSubmit){e.preventDefault();let t={};f.current.fields.forEach(e=>{e.name&&(t[e.name]=e.getValue())}),d.onFormSubmit(t,_(b.none,e))}})(e))}}))}})}function A(e,t){let n=e.compareDocumentPosition(t);return(n&Node.DOCUMENT_POSITION_DISCONNECTED)===0&&(n&Node.DOCUMENT_POSITION_FOLLOWING)!==0}async function j(e){await new Promise(e=>{setTimeout(e,1e3)});try{if(new URL(e).hostname.endsWith(`example.com`))return{error:`The example domain is not allowed`}}catch{return{error:`This is not a valid URL`}}return{success:!0}}function M(){let[t,n]=e({}),[r,i]=e(!1);async function a(e){i(!0);let t=await j(e),r=t.error?{url:t.error}:{};n(r),i(!1)}return u(k,{class:`flex w-full max-w-64 flex-col gap-4`,get errors(){return t()},onClearErrors:n,onSubmit:e=>{e.preventDefault(),a(new FormData(e.currentTarget).get(`url`))},get children(){return[u(T,{name:`url`,class:`flex flex-col items-start gap-1`,get children(){return[u(C,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Homepage`}),u(w,{type:`url`,required:!0,defaultValue:`https://example.com`,placeholder:`https://example.com`,pattern:`https?://.*`,class:`h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400`}),u(E,{class:`text-sm text-red-700 dark:text-red-400`})]}}),u(g,{get disabled(){return r()},focusableWhenDisabled:!0,type:`submit`,class:`flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Submit`})]}})}async function N(e){await new Promise(e=>{setTimeout(e,1e3)});try{if(e===`admin`)return{serverErrors:{username:`'admin' is reserved for system use`}};if(!(Math.random()>.5))return{serverErrors:{username:`${e} is unavailable`}}}catch{return{serverErrors:{username:`A server error has occurred`}}}return{}}function P(){let[t,n]=e({}),[r,i]=e(!1);async function a(e){i(!0);let t=await N(e.username??``);n(t.serverErrors??{}),i(!1)}return u(k,{get errors(){return t()},onClearErrors:n,onFormSubmit:e=>{a(e)},class:`flex w-full max-w-64 flex-col gap-4`,get children(){return[u(T,{name:`username`,class:`flex flex-col items-start gap-1`,get children(){return[u(C,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Username`}),u(w,{type:`text`,autocomplete:`username`,required:!0,defaultValue:`admin`,placeholder:`e.g. alice132`,class:`h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400`}),u(E,{class:`text-sm text-red-700 dark:text-red-400`})]}}),u(g,{type:`submit`,get disabled(){return r()},focusableWhenDisabled:!0,class:`flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Submit`})]}})}var F={safeParse(e){let t={},n=typeof e.name==`string`?e.name:``;n.trim().length<1&&(t.name=[`Name is required`]);let r=e.age,i=typeof r==`string`&&r.trim()===``?NaN:Number(r);return Number.isNaN(i)?t.age=[`Age must be a number`]:i<=0&&(t.age=[`Age must be a positive number`]),Object.keys(t).length>0?{success:!1,fieldErrors:t}:{success:!0,data:{name:n,age:i},fieldErrors:{}}}};async function I(e){let t=F.safeParse(e);return t.success?{errors:{}}:{errors:t.fieldErrors}}function L(){let[t,n]=e({});async function r(e){let t=await I(e);n(t.errors)}return u(k,{class:`flex w-full max-w-64 flex-col gap-4`,get errors(){return t()},onClearErrors:n,onFormSubmit:r,get children(){return[u(T,{name:`name`,class:`flex flex-col items-start gap-1`,get children(){return[u(C,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Name`}),u(w,{placeholder:`Enter name`,class:`h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400`}),u(E,{class:`text-sm text-red-700 dark:text-red-400`})]}}),u(T,{name:`age`,class:`flex flex-col items-start gap-1`,get children(){return[u(C,{class:`text-sm font-bold text-neutral-950 dark:text-white`,children:`Age`}),u(w,{placeholder:`Enter age`,class:`h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400`}),u(E,{class:`text-sm text-red-700 dark:text-red-400`})]}}),u(g,{type:`submit`,class:`flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,children:`Submit`})]}})}var R=S("# Form\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Form\n\nA native form element with consolidated error handling.\nRenders a `<form>` element.\n\n**Form Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| validationMode | `FormValidationMode` | `'onSubmit'` | Determines when the form should be validated. The `validationMode` prop on `<Field.Root>` takes precedence over this. - `onSubmit` (default): validates the field when the form is submitted, afterwards fields will re-validate on change. - `onBlur`: validates a field when it loses focus. - `onChange`: validates the field on every change to its value. |\n| errors | `FormErrors` | - | Validation errors returned externally, typically after submission by a server or a form action. This should be an object where keys correspond to the `name` attribute on `<Field.Root>`, and values correspond to error(s) related to that field. |\n| onClearErrors | `((errors: FormErrors) => void)` | - | Event handler called when errors are cleared. |\n| onFormSubmit | `((formValues: FormValues, eventDetails: FormSubmitEventDetails) => void)` | - | Event handler called when the form is submitted. `preventDefault()` is called on the native submit event when used. |\n| noValidate | `boolean` | `true` | Disables native browser constraint validation when `true`. Alias for Solid's native `novalidate` attribute. |\n| actionsRef | `((actions: FormActions) => void) \\| { current: FormActions \\| null }` | - | A ref to imperative actions. - `validate`: Validates all fields when called. Optionally pass a field name to validate a single field. |\n| class | `ClassValue \\| ((state: FormState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: FormState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, FormState>` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function `(props, state) => JSX.Element`. |\n",`Form`);function z(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`},f(),e.components),{CodeBlock:n,Demo:r}=t;return r||V(`Demo`,!0),n||V(`CodeBlock`,!0),m(h,{children:[p(r,{preview:p(M,{}),title:`Form.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormErrors } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1cd83c">  // Mimic a server response</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(resolve, </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  try</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> url</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> URL</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (url.hostname.</span><span class="__shiki_27bdsv">endsWith</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'example.com'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> { error: </span><span class="__shiki_141hbl">'The example domain is not allowed'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  } </span><span class="__shiki_1k5ro0">catch</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> { error: </span><span class="__shiki_141hbl">'This is not a valid URL'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> { success: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormErrors</span><span class="__shiki_1zt9fc">>({})</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">loading</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLoading</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> handleSubmit</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> response</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> await</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> serverErrors</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> response.error </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> { url: response.error } </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">    setErrors</span><span class="__shiki_1zt9fc">(serverErrors)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col gap-4"</span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setErrors</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> formData</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> FormData</span><span class="__shiki_1zt9fc">(event.currentTarget)</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> value</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> formData.</span><span class="__shiki_27bdsv">get</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'url'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1k5ro0">        void</span><span class="__shiki_27bdsv"> handleSubmit</span><span class="__shiki_1zt9fc">(value)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"url"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Homepage</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"url"</span></span>
<span class="line"><span class="__shiki_29s5v0">          required</span></span>
<span class="line"><span class="__shiki_29s5v0">          defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://example.com"</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://example.com"</span></span>
<span class="line"><span class="__shiki_29s5v0">          pattern</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https?://.*"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span></span>
<span class="line"><span class="__shiki_29s5v0">        disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">loading</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        focusableWhenDisabled</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { createSignal } from 'solid-js'

async function submitForm(value: string) {
  // Mimic a server response
  await new Promise((resolve) => {
    setTimeout(resolve, 1000)
  })

  try {
    const url = new URL(value)

    if (url.hostname.endsWith('example.com')) {
      return { error: 'The example domain is not allowed' }
    }
  } catch {
    return { error: 'This is not a valid URL' }
  }

  return { success: true }
}

export function FormBasicDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [loading, setLoading] = createSignal(false)

  async function handleSubmit(value: string) {
    setLoading(true)
    const response = await submitForm(value)
    const serverErrors: FormErrors = response.error ? { url: response.error } : {}

    setErrors(serverErrors)
    setLoading(false)
  }

  return (
    <Form
      class="flex w-full max-w-64 flex-col gap-4"
      errors={errors()}
      onClearErrors={setErrors}
      onSubmit={(event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const value = formData.get('url') as string
        void handleSubmit(value)
      }}
    >
      <Field.Root name="url" class="flex flex-col items-start gap-1">
        <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">
          Homepage
        </Field.Label>
        <Field.Control
          type="url"
          required
          defaultValue="https://example.com"
          placeholder="https://example.com"
          pattern="https?://.*"
          class="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"
        />
        <Field.Error class="text-sm text-red-700 dark:text-red-400" />
      </Field.Root>
      <Button
        disabled={loading()}
        focusableWhenDisabled
        type="submit"
        class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"
      >
        Submit
      </Button>
    </Form>
  )
}`,lang:`tsx`,title:`Form.tsx`})}),`
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:[`Form is composed together with `,p(t.a,{href:`/components/field`,children:`Field`}),`. Import the components and place them together:`]}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'

export default () => (
  <Form>
    <Field.Root name="email">
      <Field.Label />
      <Field.Control />
      <Field.Error />
    </Field.Root>
  </Form>
)`,lang:`tsx`,title:`Anatomy`}),`
`,p(t.h2,{id:`examples`,children:`Examples`}),`
`,p(t.h3,{id:`async-submission-and-server-errors`,children:`Async submission and server errors`}),`
`,m(t.p,{children:[`Use `,p(t.code,{children:`onFormSubmit`}),` with reactive `,p(t.code,{children:`errors`}),` and `,p(t.code,{children:`onClearErrors`}),` to run async validation and map server errors directly back to fields by `,p(t.code,{children:`name`}),`.`]}),`
`,p(r,{preview:p(P,{}),title:`FormAction.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormErrors } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">serverErrors</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1cd83c">  // Mimic a server response</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">void</span><span class="__shiki_1zt9fc">>((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(resolve, </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  try</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (username </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'admin'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> { serverErrors: { username: </span><span class="__shiki_141hbl">"'admin' is reserved for system use"</span><span class="__shiki_1zt9fc"> } }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1cd83c">    // 50% chance the username is taken</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> success</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0.5</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">success) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        serverErrors: { username: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">username</span><span class="__shiki_141hbl">} is unavailable\`</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  } </span><span class="__shiki_1k5ro0">catch</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> { serverErrors: { username: </span><span class="__shiki_141hbl">'A server error has occurred'</span><span class="__shiki_1zt9fc"> } }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormActionDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormErrors</span><span class="__shiki_1zt9fc">>({})</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">loading</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLoading</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> handleFormSubmit</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> result</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> await</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(values.username </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setErrors</span><span class="__shiki_1zt9fc">(result.serverErrors </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1zt9fc"> {})</span></span>
<span class="line"><span class="__shiki_27bdsv">    setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }></span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setErrors</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        void</span><span class="__shiki_27bdsv"> handleFormSubmit</span><span class="__shiki_1zt9fc">(values)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col gap-4"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Username</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text"</span></span>
<span class="line"><span class="__shiki_29s5v0">          autocomplete</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span></span>
<span class="line"><span class="__shiki_29s5v0">          required</span></span>
<span class="line"><span class="__shiki_29s5v0">          defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"admin"</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. alice132"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">        disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">loading</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        focusableWhenDisabled</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { createSignal } from 'solid-js'

async function submitForm(username: string): Promise<{ serverErrors?: FormErrors }> {
  // Mimic a server response
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 1000)
  })

  try {
    if (username === 'admin') {
      return { serverErrors: { username: "'admin' is reserved for system use" } }
    }

    // 50% chance the username is taken
    const success = Math.random() > 0.5

    if (!success) {
      return {
        serverErrors: { username: \`\${username} is unavailable\` },
      }
    }
  } catch {
    return { serverErrors: { username: 'A server error has occurred' } }
  }

  return {}
}

export function FormActionDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [loading, setLoading] = createSignal(false)

  async function handleFormSubmit(values: { username: string }) {
    setLoading(true)
    const result = await submitForm(values.username ?? '')
    setErrors(result.serverErrors ?? {})
    setLoading(false)
  }

  return (
    <Form<{ username: string }>
      errors={errors()}
      onClearErrors={setErrors}
      onFormSubmit={(values) => {
        void handleFormSubmit(values)
      }}
      class="flex w-full max-w-64 flex-col gap-4"
    >
      <Field.Root name="username" class="flex flex-col items-start gap-1">
        <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">
          Username
        </Field.Label>
        <Field.Control
          type="text"
          autocomplete="username"
          required
          defaultValue="admin"
          placeholder="e.g. alice132"
          class="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"
        />
        <Field.Error class="text-sm text-red-700 dark:text-red-400" />
      </Field.Root>
      <Button
        type="submit"
        disabled={loading()}
        focusableWhenDisabled
        class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"
      >
        Submit
      </Button>
    </Form>
  )
}`,lang:`tsx`,title:`FormAction.tsx`})}),`
`,p(t.h3,{id:`submit-form-values-as-a-java-script-object`,children:`Submit form values as a JavaScript object`}),`
`,m(t.p,{children:[`You can use `,p(t.code,{children:`onFormSubmit`}),` instead of the native `,p(t.code,{children:`onSubmit`}),` to access form values as a JavaScript object. This is useful when you need to transform the values before submission, or integrate with 3rd party APIs.`]}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">  onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">async</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">quantity</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> payload</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      product_id: formValues.id,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      order_quantity: formValues.quantity,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> response</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> await</span><span class="__shiki_27bdsv"> fetch</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'https://api.example.com'</span><span class="__shiki_1zt9fc">, {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      method: </span><span class="__shiki_141hbl">'POST'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      headers: { </span><span class="__shiki_141hbl">'Content-Type'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">'application/json'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      body: </span><span class="__shiki_1xjoh3">JSON</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_27bdsv">stringify</span><span class="__shiki_1zt9fc">(payload),</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">/></span></span></code></pre>`,code:`<Form
  onFormSubmit={async (formValues: { id: string; quantity: number }) => {
    const payload = {
      product_id: formValues.id,
      order_quantity: formValues.quantity,
    }

    const response = await fetch('https://api.example.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  }}
/>`,lang:`tsx`,title:`Submission using onFormSubmit`}),`
`,m(t.p,{children:[`When used, `,p(t.code,{children:`preventDefault`}),` is called on the native submit event.`]}),`
`,p(t.h3,{id:`schema-validation`,children:`Schema validation`}),`
`,m(t.p,{children:[`Validate the collected `,p(t.code,{children:`formValues`}),` object (for example with Zod or a custom validator) and pass field error messages to `,p(t.code,{children:`<Form errors={errors()}>`}),`.`]}),`
`,p(r,{preview:p(L,{}),title:`FormZod.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormErrors } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ValidationResult</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">T</span><span class="__shiki_1zt9fc">> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  success</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_2c9pt5">  data</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> T</span></span>
<span class="line"><span class="__shiki_2c9pt5">  fieldErrors</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> schema</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">  safeParse</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Form</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Values</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ValidationResult</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">age</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> fieldErrors</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> rawName</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> typeof</span><span class="__shiki_1zt9fc"> formValues.name </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'string'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> formValues.name </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> ''</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (rawName.</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> &#x3C;</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      fieldErrors.name </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Name is required'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> rawAge</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> formValues.age</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> coercedAge</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_1k5ro0">      typeof</span><span class="__shiki_1zt9fc"> rawAge </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'string'</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> rawAge.</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> Number.NaN </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_27bdsv"> Number</span><span class="__shiki_1zt9fc">(rawAge)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (Number.</span><span class="__shiki_27bdsv">isNaN</span><span class="__shiki_1zt9fc">(coercedAge)) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      fieldErrors.age </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Age must be a number'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1zt9fc">    } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1k5ro0"> if</span><span class="__shiki_1zt9fc"> (coercedAge </span><span class="__shiki_1k5ro0">&#x3C;=</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      fieldErrors.age </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Age must be a positive number'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (Object.</span><span class="__shiki_27bdsv">keys</span><span class="__shiki_1zt9fc">(fieldErrors).</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> { success: </span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">, fieldErrors }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      success: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">      data: { name: rawName, age: coercedAge },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      fieldErrors: {},</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Form</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Values</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">errors</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> result</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> schema.</span><span class="__shiki_27bdsv">safeParse</span><span class="__shiki_1zt9fc">(formValues)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">result.success) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      errors: result.fieldErrors,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    errors: {},</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormZodDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormErrors</span><span class="__shiki_1zt9fc">>({})</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> handleFormSubmit</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Form</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Values</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> response</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> await</span><span class="__shiki_27bdsv"> submitForm</span><span class="__shiki_1zt9fc">(formValues)</span></span>
<span class="line"><span class="__shiki_27bdsv">    setErrors</span><span class="__shiki_1zt9fc">(response.errors)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-64 flex-col gap-4"</span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setErrors</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleFormSubmit</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"name"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">>Name&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Enter name"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"age"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-start gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">>Age&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Enter age"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-red-700 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { createSignal } from 'solid-js'

interface ValidationResult<T> {
  success: boolean
  data?: T
  fieldErrors: Record<string, Array<string>>
}

const schema = {
  safeParse(formValues: Form.Values): ValidationResult<{ name: string; age: number }> {
    const fieldErrors: Record<string, Array<string>> = {}

    const rawName = typeof formValues.name === 'string' ? formValues.name : ''
    if (rawName.trim().length < 1) {
      fieldErrors.name = ['Name is required']
    }

    const rawAge = formValues.age
    const coercedAge =
      typeof rawAge === 'string' && rawAge.trim() === '' ? Number.NaN : Number(rawAge)
    if (Number.isNaN(coercedAge)) {
      fieldErrors.age = ['Age must be a number']
    } else if (coercedAge <= 0) {
      fieldErrors.age = ['Age must be a positive number']
    }

    if (Object.keys(fieldErrors).length > 0) {
      return { success: false, fieldErrors }
    }

    return {
      success: true,
      data: { name: rawName, age: coercedAge },
      fieldErrors: {},
    }
  },
}

async function submitForm(formValues: Form.Values): Promise<{ errors: FormErrors }> {
  const result = schema.safeParse(formValues)

  if (!result.success) {
    return {
      errors: result.fieldErrors,
    }
  }

  return {
    errors: {},
  }
}

export function FormZodDemo(): JSX.Element {
  const [errors, setErrors] = createSignal<FormErrors>({})

  async function handleFormSubmit(formValues: Form.Values) {
    const response = await submitForm(formValues)
    setErrors(response.errors)
  }

  return (
    <Form
      class="flex w-full max-w-64 flex-col gap-4"
      errors={errors()}
      onClearErrors={setErrors}
      onFormSubmit={handleFormSubmit}
    >
      <Field.Root name="name" class="flex flex-col items-start gap-1">
        <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">Name</Field.Label>
        <Field.Control
          placeholder="Enter name"
          class="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"
        />
        <Field.Error class="text-sm text-red-700 dark:text-red-400" />
      </Field.Root>
      <Field.Root name="age" class="flex flex-col items-start gap-1">
        <Field.Label class="text-sm font-bold text-neutral-950 dark:text-white">Age</Field.Label>
        <Field.Control
          placeholder="Enter age"
          class="h-8 w-full border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white dark:placeholder:text-neutral-400"
        />
        <Field.Error class="text-sm text-red-700 dark:text-red-400" />
      </Field.Root>
      <Button
        type="submit"
        class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"
      >
        Submit
      </Button>
    </Form>
  )
}`,lang:`tsx`,title:`FormZod.tsx`})}),`
`,p(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,p(R,{})]})}function B(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(z,e)})):z(e)}function V(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var H=e=>{let t=f();return u(t.DocPage,{routePath:`/components/form`,title:`Form`,description:`A native form element with consolidated validation and error handling.`,section:`Components`,packagePath:`@subf/ui/form`,baseUiHref:`https://base-ui.com/react/components/form`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Async submission and server errors`,slug:`async-submission-and-server-errors`},{depth:3,text:`Submit form values as a JavaScript object`,slug:`submit-form-values-as-a-java-script-object`},{depth:3,text:`Schema validation`,slug:`schema-validation`},{depth:2,text:`API reference`,slug:`api-reference`}],get children(){return u(B,e)}})},U={},W={title:`Form`,description:`A native form element with consolidated validation and error handling.`,section:`Components`,package:`@subf/ui/form`,baseUi:`https://base-ui.com/react/components/form`};export{H as default,W as frontmatter,U as route};