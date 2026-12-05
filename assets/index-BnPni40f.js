import{q as e}from"./base-CtiRzem-.js";import{i as t,n,r,t as i}from"./mdx-cVbaT4iO.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[n(a.h2,{id:`naming-form-controls`,children:`Naming form controls`}),`
`,r(a.p,{children:[`Pass a `,n(a.code,{children:`name`}),` prop on `,n(a.code,{children:`<Field.Root>`}),` (or directly on any form control such as `,n(a.code,{children:`Input`}),`, `,n(a.code,{children:`Checkbox.Root`}),`, `,n(a.code,{children:`Switch.Root`}),`, `,n(a.code,{children:`Select.Root`}),`, `,n(a.code,{children:`Slider.Root`}),`, `,n(a.code,{children:`NumberField.Root`}),`, `,n(a.code,{children:`OTPField.Root`}),`, `,n(a.code,{children:`PasswordField.Root`}),`, or `,n(a.code,{children:`RadioGroup`}),`) so native `,n(a.code,{children:`<form>`}),` submission and `,n(a.code,{children:`FormData`}),` automatically include its value:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ProfileForm</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Submitted values:'</span><span class="__shiki_1zt9fc">, values)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_29s5v0"> minlength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"subframe7536"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"role"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"engineer"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">>Role&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"engineer"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Engineer&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"designer"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Designer&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_1zt9fc">>Save&#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { Select } from '@subf/ui/select'

export function ProfileForm() {
  return (
    <Form
      onFormSubmit={(values) => {
        console.log('Submitted values:', values)
      }}
    >
      <Field.Root name="username">
        <Field.Label>Username</Field.Label>
        <Field.Control required minlength={3} placeholder="subframe7536" />
        <Field.Error />
      </Field.Root>

      <Field.Root name="role">
        <Select.Root defaultValue="engineer">
          <Select.Label>Role</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  <Select.Item value="engineer">
                    <Select.ItemText>Engineer</Select.ItemText>
                  </Select.Item>
                  <Select.Item value="designer">
                    <Select.ItemText>Designer</Select.ItemText>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </Field.Root>

      <button type="submit">Save</button>
    </Form>
  )
}`,lang:`tsx`,title:`Named form controls`}),`
`,n(a.h2,{id:`building-form-fields`,children:`Building form fields`}),`
`,r(a.p,{children:[n(a.code,{children:`<Field.Root>`}),` automatically links `,n(a.code,{children:`<Field.Label>`}),`, `,n(a.code,{children:`<Field.Description>`}),`, and `,n(a.code,{children:`<Field.Error>`}),` to the nested control via `,n(a.code,{children:`id`}),`, `,n(a.code,{children:`aria-labelledby`}),`, and `,n(a.code,{children:`aria-describedby`}),`, and propagates field state (`,n(a.code,{children:`disabled`}),`, `,n(a.code,{children:`invalid`}),`, `,n(a.code,{children:`dirty`}),`, `,n(a.code,{children:`touched`}),`, `,n(a.code,{children:`filled`}),`, `,n(a.code,{children:`focused`}),`) as `,n(a.code,{children:`data-*`}),` attributes and state callback arguments.`]}),`
`,r(a.p,{children:[`Use `,n(a.code,{children:`<Fieldset.Root>`}),` with `,n(a.code,{children:`<Fieldset.Legend>`}),` to group related controls (such as a `,n(a.code,{children:`CheckboxGroup`}),` or `,n(a.code,{children:`RadioGroup`}),`).`]}),`
`,n(a.h2,{id:`constraint-validation`,children:`Constraint validation`}),`
`,r(a.p,{children:[n(a.code,{children:`<Form>`}),` integrates with native HTML5 constraint validation (`,n(a.code,{children:`required`}),`, `,n(a.code,{children:`minlength`}),`, `,n(a.code,{children:`maxlength`}),`, `,n(a.code,{children:`pattern`}),`, `,n(a.code,{children:`min`}),`, `,n(a.code,{children:`max`}),`, `,n(a.code,{children:`type="email"`}),`, `,n(a.code,{children:`type="url"`}),`). Choose when validation runs via `,n(a.code,{children:`validationMode`}),` on `,n(a.code,{children:`<Form>`}),` or `,n(a.code,{children:`<Field.Root>`}),`:`]}),`
`,r(a.ul,{children:[`
`,r(a.li,{children:[n(a.code,{children:`'onSubmit'`}),` (default): Validates on submit, then re-validates on change until valid.`]}),`
`,r(a.li,{children:[n(a.code,{children:`'onBlur'`}),`: Validates when the control loses focus.`]}),`
`,r(a.li,{children:[n(a.code,{children:`'onChange'`}),`: Validates on every value change.`]}),`
`]}),`
`,n(a.h2,{id:`custom-validation`,children:`Custom validation`}),`
`,r(a.p,{children:[`Pass a synchronous or asynchronous `,n(a.code,{children:`validate`}),` function to `,n(a.code,{children:`<Field.Root>`}),` returning an error message string, an array of strings, or `,n(a.code,{children:`null`}),` when valid:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> EmailField</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span></span>
<span class="line"><span class="__shiki_29s5v0">      validationMode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"onBlur"</span></span>
<span class="line"><span class="__shiki_29s5v0">      validate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'string'</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">value.</span><span class="__shiki_27bdsv">endsWith</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'@example.com'</span><span class="__shiki_1zt9fc">)) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span><span class="__shiki_141hbl"> 'Please use a company @example.com address.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1k5ro0">        return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Work email&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"email"</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'

export function EmailField() {
  return (
    <Field.Root
      name="email"
      validationMode="onBlur"
      validate={(value) => {
        if (typeof value === 'string' && !value.endsWith('@example.com')) {
          return 'Please use a company @example.com address.'
        }
        return null
      }}
    >
      <Field.Label>Work email</Field.Label>
      <Field.Control type="email" required />
      <Field.Error />
    </Field.Root>
  )
}`,lang:`tsx`,title:`Custom validator`}),`
`,n(a.h2,{id:`server-side-validation`,children:`Server-side validation`}),`
`,r(a.p,{children:[`Pass an `,n(a.code,{children:`errors`}),` object (`,n(a.code,{children:`Record<string, string | string[]>`}),`) to `,n(a.code,{children:`<Form>`}),` to display errors returned by your backend. Editing a field automatically clears its server error via `,n(a.code,{children:`onClearErrors`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ServerValidatedForm</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">errors</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setErrors</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>({})</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      errors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">errors</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClearErrors</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setErrors</span><span class="__shiki_1zt9fc">(next </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">async</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">values</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (values.username </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'admin'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setErrors</span><span class="__shiki_1zt9fc">({ username: </span><span class="__shiki_141hbl">'That username is already taken.'</span><span class="__shiki_1zt9fc"> })</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_1zt9fc">>Create account&#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { createSignal } from 'solid-js'

export function ServerValidatedForm() {
  const [errors, setErrors] = createSignal<Record<string, string>>({})

  return (
    <Form
      errors={errors()}
      onClearErrors={(next) => setErrors(next as Record<string, string>)}
      onFormSubmit={async (values) => {
        if (values.username === 'admin') {
          setErrors({ username: 'That username is already taken.' })
        }
      }}
    >
      <Field.Root name="username">
        <Field.Label>Username</Field.Label>
        <Field.Control required />
        <Field.Error />
      </Field.Root>
      <button type="submit">Create account</button>
    </Form>
  )
}`,lang:`tsx`,title:`Server-side errors`}),`
`,n(a.h2,{id:`native-form-reset`,children:`Native form reset`}),`
`,r(a.p,{children:[`Calling `,n(a.code,{children:`form.reset()`}),` or clicking `,n(a.code,{children:`<button type="reset">`}),` resets uncontrolled `,n(a.code,{children:`@subf/ui`}),` form controls back to their `,n(a.code,{children:`defaultValue`}),` / `,n(a.code,{children:`defaultChecked`}),` values, clears `,n(a.code,{children:`data-dirty`}),`, and clears form errors.`]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/forms`,title:`Forms`,description:`Build accessible forms with @subf/ui using Field, Fieldset, Form, native constraint validation, custom validators, and server-side error reporting.`,section:`Handbook`,packagePath:``,baseUiHref:`https://base-ui.com/react/handbook/forms`,headings:[{depth:2,text:`Naming form controls`,slug:`naming-form-controls`},{depth:2,text:`Building form fields`,slug:`building-form-fields`},{depth:2,text:`Constraint validation`,slug:`constraint-validation`},{depth:2,text:`Custom validation`,slug:`custom-validation`},{depth:2,text:`Server-side validation`,slug:`server-side-validation`},{depth:2,text:`Native form reset`,slug:`native-form-reset`}],get children(){return e(o,n)}})},l={},u={title:`Forms`,description:`Build accessible forms with @subf/ui using Field, Fieldset, Form, native constraint validation, custom validators, and server-side error reporting.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/forms`};export{c as default,u as frontmatter,l as route};