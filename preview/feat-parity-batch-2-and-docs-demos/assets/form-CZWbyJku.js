import{D as e,Et as t,F as n,G as r,M as i,N as a,R as o,W as s,Z as c,g as l,h as u,it as d,j as f,m as p,p as m,q as h,rt as g,w as _}from"./base-BR8VIg1r.js";import{i as v,n as y,r as b,t as x}from"./mdx-CJGk-9D5.js";import{t as S}from"./Button-BZIDtuj8.js";import{n as C}from"./event-details-bAch4_7V.js";import{t as w}from"./events-P4Pi-JVt.js";import{n as T}from"./form-reset-BOgJAY4A.js";import{t as E}from"./reasons-9a1L_1WR.js";import{t as D}from"./utils-D01x0eNl.js";import{n as O,r as k,t as A}from"./FieldRoot-BZZTI_ZC.js";import{t as j}from"./FieldError-7ZQ9NuBP.js";var M=o(`<form>`),N=Object.freeze({});function P(i){let a={current:{fields:new Map}},o={current:null},s={current:!1},l={current:0},[p,_]=c(!1),[v,y]=c(t(()=>i.errors)??N),b=()=>i.validationMode??`onSubmit`;function x(){let e=!1,n=null,r=t(v);for(let t of a.current.fields.values()){let i=t.name!==void 0&&Object.hasOwn(r,t.name)&&!!r[t.name];if(t.validityData.state.valid!==!1&&!i)continue;e=!0;let a=t.controlRef.current;a&&(!n||F(a,n))&&(n=a)}return n?(n.focus(),n.tagName===`INPUT`&&n.select(),!0):e}h(()=>i.errors,e=>{y(e??N)}),h(()=>v(),()=>{s.current&&(s.current=!1,x())});let S={validate(e){e?Array.from(a.current.fields.values()).find(t=>t.name===e)?.validate():a.current.fields.forEach(e=>{e.validate()})}};t(()=>{let e=i.actionsRef;typeof e==`function`?e(S):e&&(e.current=S)});let O={elementRef:o,formRef:a,validationMode:b,errors:v,clearErrors:e=>{let t;y(n=>{if(!e)return Object.keys(n).length===0?n:(t={},N);if(!Object.hasOwn(n,e))return n;let r={...n};return delete r[e],t=r,r}),t!==void 0&&i.onClearErrors?.(t)},submitAttempted:p,submitCountRef:l},k=d(i,`render`,`class`,`style`,`ref`,`validationMode`,`errors`,`onClearErrors`,`onSubmit`,`onFormSubmit`,`noValidate`,`novalidate`,`actionsRef`),A=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,D));if(typeof i.render==`string`){let t=m(()=>i.render);return r(t,e)}var a=u(M);return n(a,e,!1),f(),a};return r(T,{value:O,get children(){return r(A,g({get novalidate(){return i.noValidate??i.novalidate??!0}},k,{ref:[i.ref,e=>{o.current=e}],get class(){return e(()=>typeof i.class==`function`)()?i.class(D):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(D):i.style},onSubmit:e=>{l.current+=1,_(!0),a.current.fields.forEach(e=>{e.validate()}),x()?e.preventDefault():(s.current=!0,w(i.onSubmit,e=>{if(i.onFormSubmit){e.preventDefault();let t={};a.current.fields.forEach(e=>{e.name&&(t[e.name]=e.getValue())}),i.onFormSubmit(t,C(E.none,e))}})(e))}}))}})}function F(e,t){let n=e.compareDocumentPosition(t);return(n&Node.DOCUMENT_POSITION_DISCONNECTED)===0&&(n&Node.DOCUMENT_POSITION_FOLLOWING)!==0}var I=o(`<p class="text-xs text-zinc-600 dark:text-zinc-400">Submitted: <!$><!/>`);function L(){let[e,t]=c(null);return r(P,{class:`flex w-full max-w-xs flex-col gap-4`,onFormSubmit:e=>t(e.url),get children(){return[r(A,{name:`url`,validate:e=>e?String(e).startsWith(`https://`)?null:`URL must start with https://`:`Please enter a URL.`,class:`flex flex-col gap-1.5`,get children(){return[r(O,{class:`text-sm font-medium text-zinc-900 dark:text-zinc-100`,children:`Homepage`}),r(k,{type:`url`,placeholder:`https://example.com`,class:`h-9 rounded-md border border-zinc-300 bg-transparent px-3 text-sm dark:border-zinc-700`}),r(j,{class:`text-xs text-red-600 dark:text-red-400`})]}}),r(S,{type:`submit`,class:`h-9 rounded-md bg-zinc-900 px-3 text-sm font-medium text-white cursor-pointer dark:bg-zinc-100 dark:text-zinc-900`,children:`Submit`}),r(s,{get when(){return e()},get children(){var t=u(I),n=t.firstChild.nextSibling,[r,a]=l(n.nextSibling);return _(t,i(()=>e()),r,a),t}})]}})}var R=o(`<button type=submit class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900">`),z=o(`<p class="text-xs text-emerald-600 dark:text-emerald-400">`);async function B(e){return await new Promise(e=>{setTimeout(e,400)}),e.trim().toLowerCase()===`admin`?{errors:{username:`The username "admin" is reserved.`}}:{ok:!0}}function V(){let[e,t]=c({}),[n,o]=c(!1),[l,d]=c(``);async function f(e){o(!0),d(``);let n=await B(e.username??``);o(!1),n.errors?t(n.errors):d(`Saved username "${e.username}".`)}return r(P,{get errors(){return e()},onClearErrors:e=>t(e),onFormSubmit:e=>{f(e)},class:`flex w-full max-w-xs flex-col gap-3`,get children(){return[r(A,{name:`username`,class:`flex flex-col gap-1`,get children(){return[r(O,{class:`text-sm font-medium text-neutral-900 dark:text-neutral-100`,children:`Username`}),r(k,{required:!0,placeholder:`Try 'admin' or any other name`,class:`h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300`}),r(j,{class:`text-xs text-red-600 dark:text-red-400`})]}}),(()=>{var e=u(R);return _(e,()=>n()?`Submitting...`:`Submit`),p(()=>n(),t=>{a(e,`disabled`,t)}),e})(),r(s,{get when(){return l()},get children(){var e=u(z);return _(e,i(()=>l())),e}})]}})}var H=o(`<button type=submit class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">Validate & Submit`),U=o(`<p class="text-xs text-emerald-600 dark:text-emerald-400">`);function W(e){let t={};(!e.name||e.name.trim().length<2)&&(t.name=`Name must be at least 2 characters.`);let n=Number(e.age);return(!e.age||Number.isNaN(n)||n<18)&&(t.age=`Age must be 18 or older.`),t}function G(){let[e,t]=c({}),[n,a]=c(``);return r(P,{get errors(){return e()},onClearErrors:e=>t(e),onFormSubmit:e=>{let n=W(e);Object.keys(n).length>0?(t(n),a(``)):a(`Validated: ${e.name} (${e.age})`)},class:`flex w-full max-w-xs flex-col gap-3`,get children(){return[r(A,{name:`name`,class:`flex flex-col gap-1`,get children(){return[r(O,{class:`text-sm font-medium text-neutral-900 dark:text-neutral-100`,children:`Name`}),r(k,{placeholder:`Ada Lovelace`,class:`h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300`}),r(j,{class:`text-xs text-red-600 dark:text-red-400`})]}}),r(A,{name:`age`,class:`flex flex-col gap-1`,get children(){return[r(O,{class:`text-sm font-medium text-neutral-900 dark:text-neutral-100`,children:`Age`}),r(k,{type:`number`,placeholder:`21`,class:`h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300`}),r(j,{class:`text-xs text-red-600 dark:text-red-400`})]}}),u(H),r(s,{get when(){return n()},get children(){var e=u(U);return _(e,i(()=>n())),e}})]}})}function K(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},v(),e.components),{CodeBlock:n,Demo:r,PropsTable:i}=t;return r||J(`Demo`,!0),n||J(`CodeBlock`,!0),i||J(`PropsTable`,!0),b(x,{children:[y(r,{preview:y(L,{}),title:`Form.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_29s5v0"> onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(values)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"url"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Homepage&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"url"</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_1zt9fc">>Submit&#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'
import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'

export function FormBasicDemo() {
  return (
    <Form onFormSubmit={(values) => console.log(values)}>
      <Field.Root name="url">
        <Field.Label>Homepage</Field.Label>
        <Field.Control type="url" required />
        <Field.Error />
      </Field.Root>
      <Button type="submit">Submit</Button>
    </Form>
  )
}`,lang:`tsx`,title:`Form.tsx`})}),`
`,y(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,b(t.p,{children:[`Import `,y(t.code,{children:`Form`}),` and compose it with `,y(t.code,{children:`Field`}),` components:`]}),`
`,y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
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
`,y(t.h2,{id:`examples`,children:`Examples`}),`
`,y(t.h3,{id:`async-submission-and-server-errors`,children:`Async submission and server errors`}),`
`,b(t.p,{children:[`Use `,y(t.code,{children:`onFormSubmit`}),` with reactive `,y(t.code,{children:`errors`}),` and `,y(t.code,{children:`onClearErrors`}),` to run async validation and map server errors directly back to fields by `,y(t.code,{children:`name`}),`.`]}),`
`,y(r,{preview:y(V,{}),title:`FormAction.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormErrors } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> submitUsername</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">errors</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">ok</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setTimeout</span><span class="__shiki_1zt9fc">(resolve, </span><span class="__shiki_1xjoh3">400</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (username.</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">toLowerCase</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'admin'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> { errors: { username: </span><span class="__shiki_141hbl">'The username "admin" is reserved.'</span><span class="__shiki_1zt9fc"> } }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> { ok: </span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormActionDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormErrors</span><span class="__shiki_1zt9fc">>({})</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">pending</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setPending</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">status</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setStatus</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }></span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setErrors</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">async</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> result</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> await</span><span class="__shiki_27bdsv"> submitUsername</span><span class="__shiki_1zt9fc">(values.username </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (result.errors) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setErrors</span><span class="__shiki_1zt9fc">(result.errors)</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">\`Saved username "\${</span><span class="__shiki_1zt9fc">values</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">username</span><span class="__shiki_141hbl">}".\`</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Username</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          required</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Try 'admin' or any other name"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-600 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">        disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">pending</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_27bdsv">pending</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Submitting...'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Submit'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">status</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-emerald-600 dark:text-emerald-400"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">status</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { Show, createSignal } from 'solid-js'

async function submitUsername(username: string): Promise<{ errors?: FormErrors; ok?: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  if (username.trim().toLowerCase() === 'admin') {
    return { errors: { username: 'The username "admin" is reserved.' } }
  }
  return { ok: true }
}

export function FormActionDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [pending, setPending] = createSignal(false)
  const [status, setStatus] = createSignal('')

  return (
    <Form<{ username: string }>
      errors={errors()}
      onClearErrors={(next) => setErrors(next)}
      onFormSubmit={async (values) => {
        setPending(true)
        setStatus('')
        const result = await submitUsername(values.username ?? '')
        setPending(false)
        if (result.errors) {
          setErrors(result.errors)
          return
        }
        setStatus(\`Saved username "\${values.username}".\`)
      }}
      class="flex w-full max-w-xs flex-col gap-3"
    >
      <Field.Root name="username" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Username
        </Field.Label>
        <Field.Control
          required
          placeholder="Try 'admin' or any other name"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>
      <button
        type="submit"
        disabled={pending()}
        class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {pending() ? 'Submitting...' : 'Submit'}
      </button>
      <Show when={status()}>
        <p class="text-xs text-emerald-600 dark:text-emerald-400">{status()}</p>
      </Show>
    </Form>
  )
}`,lang:`tsx`,title:`FormAction.tsx`})}),`
`,y(t.h3,{id:`schema-validation`,children:`Schema validation`}),`
`,b(t.p,{children:[`Validate the collected `,y(t.code,{children:`formValues`}),` object (for example with Zod or a custom validator) and pass field error messages to `,y(t.code,{children:`<Form errors={errors()}>`}),`.`]}),`
`,y(r,{preview:y(G,{}),title:`FormSchemaValidation.tsx`,children:y(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { FormErrors } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> validateSchema</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">name</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">age</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> })</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> errs</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FormErrors</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">values.name </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1zt9fc"> values.name.</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> &#x3C;</span><span class="__shiki_1xjoh3"> 2</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    errs.name </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl"> 'Name must be at least 2 characters.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> age</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> Number</span><span class="__shiki_1zt9fc">(values.age)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">values.age </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1zt9fc"> Number.</span><span class="__shiki_27bdsv">isNaN</span><span class="__shiki_1zt9fc">(age) </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1zt9fc"> age </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> 18</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    errs.age </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl"> 'Age must be 18 or older.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> errs</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FormSchemaValidationDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">FormErrors</span><span class="__shiki_1zt9fc">>({})</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">submitted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSubmitted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">; </span><span class="__shiki_2c9pt5">age</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }></span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setErrors</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> nextErrors</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> validateSchema</span><span class="__shiki_1zt9fc">(values)</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (Object.</span><span class="__shiki_27bdsv">keys</span><span class="__shiki_1zt9fc">(nextErrors).</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setErrors</span><span class="__shiki_1zt9fc">(nextErrors)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSubmitted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">\`Validated: \${</span><span class="__shiki_1zt9fc">values</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">name</span><span class="__shiki_141hbl">} (\${</span><span class="__shiki_1zt9fc">values</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">age</span><span class="__shiki_141hbl">})\`</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-xs flex-col gap-3"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"name"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Name</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Ada Lovelace"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-600 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"age"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm font-medium text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Age</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"number"</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"21"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-red-600 dark:text-red-400"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">        type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Validate &#x26; Submit</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-emerald-600 dark:text-emerald-400"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">submitted</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import type { FormErrors } from '@subf/ui/form'
import { Show, createSignal } from 'solid-js'

function validateSchema(values: { name?: string; age?: string }): FormErrors {
  const errs: FormErrors = {}
  if (!values.name || values.name.trim().length < 2) {
    errs.name = 'Name must be at least 2 characters.'
  }
  const age = Number(values.age)
  if (!values.age || Number.isNaN(age) || age < 18) {
    errs.age = 'Age must be 18 or older.'
  }
  return errs
}

export function FormSchemaValidationDemo() {
  const [errors, setErrors] = createSignal<FormErrors>({})
  const [submitted, setSubmitted] = createSignal('')

  return (
    <Form<{ name: string; age: string }>
      errors={errors()}
      onClearErrors={(next) => setErrors(next)}
      onFormSubmit={(values) => {
        const nextErrors = validateSchema(values)
        if (Object.keys(nextErrors).length > 0) {
          setErrors(nextErrors)
          setSubmitted('')
          return
        }
        setSubmitted(\`Validated: \${values.name} (\${values.age})\`)
      }}
      class="flex w-full max-w-xs flex-col gap-3"
    >
      <Field.Root name="name" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Name
        </Field.Label>
        <Field.Control
          placeholder="Ada Lovelace"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>

      <Field.Root name="age" class="flex flex-col gap-1">
        <Field.Label class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
          Age
        </Field.Label>
        <Field.Control
          type="number"
          placeholder="21"
          class="h-9 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-300"
        />
        <Field.Error class="text-xs text-red-600 dark:text-red-400" />
      </Field.Root>

      <button
        type="submit"
        class="inline-flex h-9 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        Validate & Submit
      </button>
      <Show when={submitted()}>
        <p class="text-xs text-emerald-600 dark:text-emerald-400">{submitted()}</p>
      </Show>
    </Form>
  )
}`,lang:`tsx`,title:`FormSchemaValidation.tsx`})}),`
`,y(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,y(t.h3,{id:`form`,children:`Form`}),`
`,b(t.p,{children:[`A native form element with consolidated validation and error handling. Renders a `,y(t.code,{children:`<form>`}),` element.`]}),`
`,y(i,{rows:[{name:`validationMode`,type:`'onSubmit' | 'onBlur' | 'onChange'`,defaultValue:`'onSubmit'`,description:"Determines when fields validate. Can be overridden per field via `<Field.Root validationMode>`."},{name:`errors`,type:`Record<string, string | string[]>`,description:"External validation errors keyed by `<Field.Root name>`."},{name:`onClearErrors`,type:`(errors: FormErrors) => void`,description:`Event handler called when field errors are cleared on edit.`},{name:`onFormSubmit`,type:`(formValues: FormValues, eventDetails: Form.SubmitEventDetails) => void`,description:"Called with collected field values when validation passes. Calls `preventDefault()` on the native submit event."},{name:`noValidate`,type:`boolean`,defaultValue:`true`,description:"Disables native browser constraint validation when `true`. Alias for the native `novalidate` attribute."},{name:`actionsRef`,type:`((actions: Form.Actions) => void) | { current: Form.Actions | null }`,description:"Imperative actions ref exposing `{ validate(fieldName?) }`."},{name:`render`,type:`ComponentRenderProp<Form.Props<FormValues>, Form.State>`,description:"Replaces the default `<form>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: Form.State) => ClassValue)`,description:`CSS class value or function receiving component state.`},{name:`style`,type:`JSX.CSSProperties | string | ((state: Form.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]})]})}function q(e={}){let{wrapper:t}=Object.assign({},v(),e.components);return t?y(t,Object.assign({},e,{children:y(K,e)})):K(e)}function J(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Y=e=>{let t=v();return r(t.DocPage,{routePath:`/components/form`,title:`Form`,description:`A native form element with consolidated validation and error handling.`,section:`Components`,packagePath:`@subf/ui/form`,baseUiHref:`https://base-ui.com/react/components/form`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Async submission and server errors`,slug:`async-submission-and-server-errors`},{depth:3,text:`Schema validation`,slug:`schema-validation`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Form`,slug:`form`}],get children(){return r(q,e)}})},X={},Z={title:`Form`,description:`A native form element with consolidated validation and error handling.`,section:`Components`,package:`@subf/ui/form`,baseUi:`https://base-ui.com/react/components/form`};export{Y as default,Z as frontmatter,X as route};