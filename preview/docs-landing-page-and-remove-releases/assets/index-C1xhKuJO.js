import{a as e,o as t,s as n,t as r}from"./mdx-components-uLeXUOyU.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[t(a.h2,{id:`naming-form-controls`,children:`Naming form controls`}),`
`,n(a.p,{children:[`Pass a `,t(a.code,{children:`name`}),` prop on `,t(a.code,{children:`<Field.Root>`}),` (or directly on any form control such as `,t(a.code,{children:`Input`}),`, `,t(a.code,{children:`Checkbox.Root`}),`, `,t(a.code,{children:`Switch.Root`}),`, `,t(a.code,{children:`Select.Root`}),`, `,t(a.code,{children:`Slider.Root`}),`, `,t(a.code,{children:`NumberField.Root`}),`, `,t(a.code,{children:`OTPField.Root`}),`, `,t(a.code,{children:`PasswordField.Root`}),`, or `,t(a.code,{children:`RadioGroup`}),`) so native `,t(a.code,{children:`<form>`}),` submission and `,t(a.code,{children:`FormData`}),` automatically include its value:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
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
`,t(a.h2,{id:`building-form-fields`,children:`Building form fields`}),`
`,n(a.p,{children:[t(a.code,{children:`<Field.Root>`}),` automatically links `,t(a.code,{children:`<Field.Label>`}),`, `,t(a.code,{children:`<Field.Description>`}),`, and `,t(a.code,{children:`<Field.Error>`}),` to the nested control via `,t(a.code,{children:`id`}),`, `,t(a.code,{children:`aria-labelledby`}),`, and `,t(a.code,{children:`aria-describedby`}),`, and propagates field state (`,t(a.code,{children:`disabled`}),`, `,t(a.code,{children:`invalid`}),`, `,t(a.code,{children:`dirty`}),`, `,t(a.code,{children:`touched`}),`, `,t(a.code,{children:`filled`}),`, `,t(a.code,{children:`focused`}),`) as `,t(a.code,{children:`data-*`}),` attributes and state callback arguments.`]}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`<Fieldset.Root>`}),` with `,t(a.code,{children:`<Fieldset.Legend>`}),` to group related controls (such as a `,t(a.code,{children:`CheckboxGroup`}),` or `,t(a.code,{children:`RadioGroup`}),`).`]}),`
`,t(a.h2,{id:`constraint-validation`,children:`Constraint validation`}),`
`,n(a.p,{children:[t(a.code,{children:`<Form>`}),` integrates with native HTML5 constraint validation (`,t(a.code,{children:`required`}),`, `,t(a.code,{children:`minlength`}),`, `,t(a.code,{children:`maxlength`}),`, `,t(a.code,{children:`pattern`}),`, `,t(a.code,{children:`min`}),`, `,t(a.code,{children:`max`}),`, `,t(a.code,{children:`type="email"`}),`, `,t(a.code,{children:`type="url"`}),`). Choose when validation runs via `,t(a.code,{children:`validationMode`}),` on `,t(a.code,{children:`<Form>`}),` or `,t(a.code,{children:`<Field.Root>`}),`:`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`'onSubmit'`}),` (default): Validates on submit, then re-validates on change until valid.`]}),`
`,n(a.li,{children:[t(a.code,{children:`'onBlur'`}),`: Validates when the control loses focus.`]}),`
`,n(a.li,{children:[t(a.code,{children:`'onChange'`}),`: Validates on every value change.`]}),`
`]}),`
`,t(a.h2,{id:`custom-validation`,children:`Custom validation`}),`
`,n(a.p,{children:[`Pass a synchronous or asynchronous `,t(a.code,{children:`validate`}),` function to `,t(a.code,{children:`<Field.Root>`}),` returning an error message string, an array of strings, or `,t(a.code,{children:`null`}),` when valid:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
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
`,t(a.h2,{id:`server-side-validation`,children:`Server-side validation`}),`
`,n(a.p,{children:[`Pass an `,t(a.code,{children:`errors`}),` object (`,t(a.code,{children:`Record<string, string | string[]>`}),`) to `,t(a.code,{children:`<Form>`}),` to display errors returned by your backend. Editing a field automatically clears its server error via `,t(a.code,{children:`onClearErrors`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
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
`,t(a.h2,{id:`native-form-reset`,children:`Native form reset`}),`
`,n(a.p,{children:[`Calling `,t(a.code,{children:`form.reset()`}),` or clicking `,t(a.code,{children:`<button type="reset">`}),` resets uncontrolled `,t(a.code,{children:`@subf/ui`}),` form controls back to their `,t(a.code,{children:`defaultValue`}),` / `,t(a.code,{children:`defaultChecked`}),` values, clears `,t(a.code,{children:`data-dirty`}),`, and clears form errors.`]})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/forms`,path:`handbook/forms/index`},e)),c={info:{title:`Forms`,description:`Build accessible forms with @subf/ui using Field, Fieldset, Form, native constraint validation, custom validators, and server-side error reporting.`,section:`Handbook`},metadata:{title:`Forms — @subf/ui`,description:`Build accessible forms with @subf/ui using Field, Fieldset, Form, native constraint validation, custom validators, and server-side error reporting.`}},l={title:`Forms`,description:`Build accessible forms with @subf/ui using Field, Fieldset, Form, native constraint validation, custom validators, and server-side error reporting.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/forms`},u=[{depth:2,text:`Naming form controls`,slug:`naming-form-controls`},{depth:2,text:`Building form fields`,slug:`building-form-fields`},{depth:2,text:`Constraint validation`,slug:`constraint-validation`},{depth:2,text:`Custom validation`,slug:`custom-validation`},{depth:2,text:`Server-side validation`,slug:`server-side-validation`},{depth:2,text:`Native form reset`,slug:`native-form-reset`}];export{s as default,l as frontmatter,u as headings,c as route};