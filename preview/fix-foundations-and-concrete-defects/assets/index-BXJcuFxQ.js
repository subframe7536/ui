import{c as e,o as t,s as n,t as r}from"./mdx-components-CnhmAPZ9.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),e(t,{children:[e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` form controls extend the native `,n(a.a,{href:`https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#the-constraint-validation-api`,children:`constraint validation API`}),` so you can build accessible forms for collecting user input with built-in labeling, error reporting, and validation.`]}),`
`,n(a.h2,{id:`naming-form-controls`,children:`Naming form controls`}),`
`,n(a.p,{children:`Form controls must have an accessible name to be recognized by assistive technologies. Use the label strategy below for each control type.`}),`
`,n(a.h3,{id:`input-controls`,children:`Input controls`}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`<Field.Label>`}),` or a native `,n(a.code,{children:`<label>`}),` to label the following controls:`]}),`
`,e(a.ul,{children:[`
`,n(a.li,{children:n(a.code,{children:`Input`})}),`
`,n(a.li,{children:n(a.code,{children:`NumberField`})}),`
`,n(a.li,{children:n(a.code,{children:`OTPField`})}),`
`,n(a.li,{children:n(a.code,{children:`PasswordField`})}),`
`,n(a.li,{children:n(a.code,{children:`Autocomplete`})}),`
`,e(a.li,{children:[n(a.code,{children:`Combobox`}),` (input outside popup)`]}),`
`,n(a.li,{children:n(a.code,{children:`Checkbox`})}),`
`,n(a.li,{children:n(a.code,{children:`Radio`})}),`
`,n(a.li,{children:n(a.code,{children:`Switch`})}),`
`]}),`
`,e(a.p,{children:[`You can implicitly label `,n(a.code,{children:`<Checkbox>`}),`, `,n(a.code,{children:`<Radio>`}),`, and `,n(a.code,{children:`<Switch>`}),` by enclosing them with `,n(a.code,{children:`<Field.Label>`}),`:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DeveloperModeField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Developer mode</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">>Enables extra tools for web developers&#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Switch } from '@subf/ui/switch'

export default function DeveloperModeField() {
  return (
    <Field.Root>
      <Field.Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        Developer mode
      </Field.Label>
      <Field.Description>Enables extra tools for web developers</Field.Description>
    </Field.Root>
  )
}`,title:`Implicitly labeling a switch`}),`
`,n(a.h3,{id:`trigger-based-controls`,children:`Trigger-based controls`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.code,{children:`Select`}),` (including filterable Select): use `,n(a.code,{children:`<Select.Label>`}),`.`]}),`
`,e(a.li,{children:[n(a.code,{children:`Slider`}),`: use `,n(a.code,{children:`<Slider.Label>`}),`. For multi-thumb sliders, also add `,n(a.code,{children:`aria-label`}),` on each `,n(a.code,{children:`<Slider.Thumb>`}),` to distinguish the thumbs.`]}),`
`]}),`
`,n(a.h3,{id:`fallback`,children:`Fallback`}),`
`,e(a.p,{children:[`If no visible label is rendered, provide `,n(a.code,{children:`aria-label`}),` directly on the form control.`]}),`
`,n(a.h3,{id:`describing-the-control`,children:`Describing the control`}),`
`,e(a.p,{children:[n(a.code,{children:`<Field.Description>`}),` automatically associates an accessible description with its control:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PreferencesForm</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">>Time zone&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">>Used for notifications and reminders&#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">>Zoom level&#x3C;/</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">>Adjust the size of the user interface&#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { Select } from '@subf/ui/select'
import { Slider } from '@subf/ui/slider'

export default function PreferencesForm() {
  return (
    <Form>
      <Field.Root>
        <Select.Root>
          <Select.Label>Time zone</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
        </Select.Root>
        <Field.Description>Used for notifications and reminders</Field.Description>
      </Field.Root>

      <Field.Root>
        <Slider.Root defaultValue={50}>
          <Slider.Label>Zoom level</Slider.Label>
          <Field.Description>Adjust the size of the user interface</Field.Description>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </Field.Root>
    </Form>
  )
}`,title:`Labeling select and slider`}),`
`,n(a.h3,{id:`labeling-control-groups`,children:`Labeling control groups`}),`
`,e(a.p,{children:[`Compose `,n(a.code,{children:`<Fieldset>`}),` when labeling a group of controls, such as a multi-thumb range slider or a group of radios/checkboxes. Keep the group label in `,n(a.code,{children:`<Fieldset.Legend>`}),` and wrap each checkbox or radio option in `,n(a.code,{children:`<Field.Item>`}),` so every control gets its own label and description:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Fieldset } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/fieldset'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Radio } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { RadioGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/radio-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedControlsForm</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">75</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">>Price range&#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Minimum price"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Maximum price"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">RadioGroup</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">>Storage type&#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"ssd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              SSD</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Radio.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"hdd"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              HDD</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Fieldset } from '@subf/ui/fieldset'
import { Form } from '@subf/ui/form'
import { Radio } from '@subf/ui/radio'
import { RadioGroup } from '@subf/ui/radio-group'
import { Slider } from '@subf/ui/slider'

export default function GroupedControlsForm() {
  return (
    <Form>
      <Field.Root>
        <Fieldset.Root render={(props) => <Slider.Root {...props} defaultValue={[25, 75]} />}>
          <Fieldset.Legend>Price range</Fieldset.Legend>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb index={0} aria-label="Minimum price" />
              <Slider.Thumb index={1} aria-label="Maximum price" />
            </Slider.Track>
          </Slider.Control>
        </Fieldset.Root>
      </Field.Root>

      <Field.Root>
        <Fieldset.Root render={(props) => <RadioGroup {...props} />}>
          <Fieldset.Legend>Storage type</Fieldset.Legend>
          <Field.Item>
            <Field.Label>
              <Radio.Root value="ssd" />
              SSD
            </Field.Label>
          </Field.Item>
          <Field.Item>
            <Field.Label>
              <Radio.Root value="hdd" />
              HDD
            </Field.Label>
          </Field.Item>
        </Fieldset.Root>
      </Field.Root>
    </Form>
  )
}`,title:`Composing range slider and radio group with fieldset`}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Checkbox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CheckboxGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/checkbox-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Fieldset } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/fieldset'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BackupScheduleField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">CheckboxGroup</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">>Backup schedule&#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Legend</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"daily"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Daily&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">>Daily at 00:00&#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Checkbox.Root</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"monthly"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Monthly&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">>On the 5th of every month at 23:59&#x3C;/</span><span class="__shiki_xbrvme">Field.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Field.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Fieldset.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Checkbox } from '@subf/ui/checkbox'
import { CheckboxGroup } from '@subf/ui/checkbox-group'
import { Field } from '@subf/ui/field'
import { Fieldset } from '@subf/ui/fieldset'

export default function BackupScheduleField() {
  return (
    <Field.Root>
      <Fieldset.Root render={(props) => <CheckboxGroup {...props} />}>
        <Fieldset.Legend>Backup schedule</Fieldset.Legend>
        <Field.Item>
          <Checkbox.Root value="daily" />
          <Field.Label>Daily</Field.Label>
          <Field.Description>Daily at 00:00</Field.Description>
        </Field.Item>
        <Field.Item>
          <Checkbox.Root value="monthly" />
          <Field.Label>Monthly</Field.Label>
          <Field.Description>On the 5th of every month at 23:59</Field.Description>
        </Field.Item>
      </Fieldset.Root>
    </Field.Root>
  )
}`,title:`Explicitly labeling checkboxes in a checkbox group`}),`
`,n(a.h2,{id:`building-form-fields`,children:`Building form fields`}),`
`,e(a.p,{children:[`Pass the `,n(a.code,{children:`name`}),` prop on `,n(a.code,{children:`<Field.Root>`}),` (or directly on a control) to include its value when a parent `,n(a.code,{children:`<Form>`}),` is submitted. `,n(a.code,{children:`<Field.Root>`}),` automatically links `,n(a.code,{children:`<Field.Label>`}),`, `,n(a.code,{children:`<Field.Description>`}),`, and `,n(a.code,{children:`<Field.Error>`}),` and propagates field state (`,n(a.code,{children:`disabled`}),`, `,n(a.code,{children:`invalid`}),`, `,n(a.code,{children:`dirty`}),`, `,n(a.code,{children:`touched`}),`, `,n(a.code,{children:`filled`}),`, `,n(a.code,{children:`focused`}),`) as `,n(a.code,{children:`data-*`}),` attributes:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ProfileForm</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_29s5v0"> minlength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"subframe7536"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_1zt9fc">>Save&#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'

export default function ProfileForm() {
  return (
    <Form>
      <Field.Root name="username">
        <Field.Label>Username</Field.Label>
        <Field.Control required minlength={3} placeholder="subframe7536" />
        <Field.Error />
      </Field.Root>
      <button type="submit">Save</button>
    </Form>
  )
}`,title:`Assigning a field name`}),`
`,n(a.h2,{id:`submitting-data`,children:`Submitting data`}),`
`,e(a.p,{children:[`Handle submission with either native `,n(a.code,{children:`onSubmit`}),` (using `,n(a.code,{children:`FormData`}),`) or `,n(a.code,{children:`onFormSubmit`}),` (which receives form values as a plain JavaScript object along with `,n(a.code,{children:`eventDetails`}),` and automatically calls `,n(a.code,{children:`event.preventDefault()`}),`):`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OrderForm</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Form</span></span>
<span class="line"><span class="__shiki_29s5v0">      onFormSubmit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">async</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">formValues</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        await</span><span class="__shiki_27bdsv"> fetch</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'https://api.example.com/orders'</span><span class="__shiki_1zt9fc">, {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          method: </span><span class="__shiki_141hbl">'POST'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">          body: </span><span class="__shiki_1xjoh3">JSON</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_27bdsv">stringify</span><span class="__shiki_1zt9fc">(formValues),</span></span>
<span class="line"><span class="__shiki_1zt9fc">        })</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"quantity"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Quantity&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"number"</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"submit"</span><span class="__shiki_1zt9fc">>Submit&#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Form</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'

export default function OrderForm() {
  return (
    <Form
      onFormSubmit={async (formValues) => {
        await fetch('https://api.example.com/orders', {
          method: 'POST',
          body: JSON.stringify(formValues),
        })
      }}
    >
      <Field.Root name="quantity">
        <Field.Label>Quantity</Field.Label>
        <Field.Control type="number" required min={1} />
        <Field.Error />
      </Field.Root>
      <button type="submit">Submit</button>
    </Form>
  )
}`,title:`Submission using onFormSubmit`}),`
`,n(a.h2,{id:`constraint-validation`,children:`Constraint validation`}),`
`,e(a.p,{children:[n(a.code,{children:`@subf/ui`}),` form components support native HTML validation attributes:`]}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.code,{children:`required`}),` specifies a required field.`]}),`
`,e(a.li,{children:[n(a.code,{children:`minlength`}),` and `,n(a.code,{children:`maxlength`}),` specify valid text lengths.`]}),`
`,e(a.li,{children:[n(a.code,{children:`pattern`}),` specifies a regular expression that the value must match.`]}),`
`,e(a.li,{children:[n(a.code,{children:`min`}),`, `,n(a.code,{children:`max`}),`, and `,n(a.code,{children:`step`}),` constrain numeric values.`]}),`
`]}),`
`,e(a.p,{children:[`Custom controls use a hidden input to participate in native form submission and validation. To anchor the hidden input near a trigger-based control so native validation tooltips point to the right place, give the field a `,n(a.code,{children:`name`}),` and wrap the trigger in a `,n(a.code,{children:`relative`}),` container:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AnchoredSelectField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"fruit"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">>Fruit&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose one"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Select } from '@subf/ui/select'

export default function AnchoredSelectField() {
  return (
    <Field.Root name="fruit">
      <Select.Root required>
        <Select.Label>Fruit</Select.Label>
        <div class="relative">
          <Select.Trigger>
            <Select.Value placeholder="Choose one" />
          </Select.Trigger>
        </div>
      </Select.Root>
    </Field.Root>
  )
}`,title:`Positioning hidden inputs`}),`
`,n(a.h2,{id:`custom-validation`,children:`Custom validation`}),`
`,e(a.p,{children:[`Pass a synchronous or asynchronous `,n(a.code,{children:`validate`}),` function to `,n(a.code,{children:`<Field.Root>`}),` (which runs after native constraint validation passes) returning an error string, an array of error strings, or `,n(a.code,{children:`null`}),` when valid.`]}),`
`,e(a.p,{children:[`Configure when validation runs via `,n(a.code,{children:`validationMode`}),` on `,n(a.code,{children:`<Form>`}),` or `,n(a.code,{children:`<Field.Root>`}),`:`]}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.code,{children:`'onSubmit'`}),` (default): Validates all fields on submit, then re-validates invalid fields on change.`]}),`
`,e(a.li,{children:[n(a.code,{children:`'onBlur'`}),`: Validates when focus moves away from the control.`]}),`
`,e(a.li,{children:[n(a.code,{children:`'onChange'`}),`: Validates on every value change.`]}),`
`]}),`
`,e(a.p,{children:[`Use `,n(a.code,{children:`validationDebounceTime`}),` to debounce asynchronous or `,n(a.code,{children:`onChange`}),` validators:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> UsernameField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span></span>
<span class="line"><span class="__shiki_29s5v0">      validationMode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"onChange"</span></span>
<span class="line"><span class="__shiki_29s5v0">      validationDebounceTime</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">300</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      validate</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1k5ro0">async</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (value </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'admin'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span><span class="__shiki_141hbl"> 'Reserved for system use.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1k5ro0">        return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_29s5v0"> minlength</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'

export default function UsernameField() {
  return (
    <Field.Root
      name="username"
      validationMode="onChange"
      validationDebounceTime={300}
      validate={async (value) => {
        if (value === 'admin') {
          return 'Reserved for system use.'
        }
        return null
      }}
    >
      <Field.Label>Username</Field.Label>
      <Field.Control required minlength={3} />
      <Field.Error />
    </Field.Root>
  )
}`,title:`Custom asynchronous validation`}),`
`,n(a.h2,{id:`server-side-validation`,children:`Server-side validation`}),`
`,e(a.p,{children:[`Pass an `,n(a.code,{children:`errors`}),` object (`,n(a.code,{children:`Record<string, string | string[]>`}),`) to `,n(a.code,{children:`<Form>`}),` to merge post-submission server errors into client-side field state. Once a field's value changes, its server error clears via `,n(a.code,{children:`onClearErrors`}),`:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Form } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/form'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ServerValidatedForm</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'
import { Form } from '@subf/ui/form'
import { createSignal } from 'solid-js'

export default function ServerValidatedForm() {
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
}`,title:`Server-side errors`}),`
`,n(a.h2,{id:`displaying-errors`,children:`Displaying errors`}),`
`,e(a.p,{children:[`Render `,n(a.code,{children:`<Field.Error />`}),` without `,n(a.code,{children:`children`}),` to automatically display the field's native or custom error message when invalid. Use the `,n(a.code,{children:`match`}),` prop to customize messages for specific validity states or localization:`]}),`
`,n(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Field } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomErrorMessageField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_29s5v0"> name</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"username"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">>Username&#x3C;/</span><span class="__shiki_xbrvme">Field.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Control</span><span class="__shiki_29s5v0"> required</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_29s5v0"> match</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"valueMissing"</span><span class="__shiki_1zt9fc">>You must create a username.&#x3C;/</span><span class="__shiki_xbrvme">Field.Error</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Field.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Field } from '@subf/ui/field'

export default function CustomErrorMessageField() {
  return (
    <Field.Root name="username">
      <Field.Label>Username</Field.Label>
      <Field.Control required />
      <Field.Error match="valueMissing">You must create a username.</Field.Error>
    </Field.Root>
  )
}`,title:`Customizing error messages`}),`
`,n(a.h2,{id:`native-form-reset`,children:`Native form reset`}),`
`,e(a.p,{children:[`Calling `,n(a.code,{children:`form.reset()`}),` or clicking `,n(a.code,{children:`<button type="reset">`}),` resets uncontrolled `,n(a.code,{children:`@subf/ui`}),` form controls back to their `,n(a.code,{children:`defaultValue`}),` / `,n(a.code,{children:`defaultChecked`}),` values, clears `,n(a.code,{children:`data-dirty`}),`, and clears form errors.`]})]})}function a(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>n(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/forms`,path:`handbook/forms/index`},e)),c={info:{title:`Forms`,description:`A guide to building accessible forms with @subf/ui using Field, Fieldset, Form, constraint validation, custom validators, and server-side errors.`,section:`Handbook`},metadata:{title:`Forms — @subf/ui`,description:`A guide to building accessible forms with @subf/ui using Field, Fieldset, Form, constraint validation, custom validators, and server-side errors.`,meta:[{property:`og:title`,content:`Forms — @subf/ui`},{property:`og:description`,content:`A guide to building accessible forms with @subf/ui using Field, Fieldset, Form, constraint validation, custom validators, and server-side errors.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/forms`},{name:`twitter:title`,content:`Forms — @subf/ui`},{name:`twitter:description`,content:`A guide to building accessible forms with @subf/ui using Field, Fieldset, Form, constraint validation, custom validators, and server-side errors.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/forms`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/forms`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/handbook/forms.md`}]}},l={title:`Forms`,description:`A guide to building accessible forms with @subf/ui using Field, Fieldset, Form, constraint validation, custom validators, and server-side errors.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/forms`},u=[{depth:2,text:`Naming form controls`,slug:`naming-form-controls`},{depth:3,text:`Input controls`,slug:`input-controls`},{depth:3,text:`Trigger-based controls`,slug:`trigger-based-controls`},{depth:3,text:`Fallback`,slug:`fallback`},{depth:3,text:`Describing the control`,slug:`describing-the-control`},{depth:3,text:`Labeling control groups`,slug:`labeling-control-groups`},{depth:2,text:`Building form fields`,slug:`building-form-fields`},{depth:2,text:`Submitting data`,slug:`submitting-data`},{depth:2,text:`Constraint validation`,slug:`constraint-validation`},{depth:2,text:`Custom validation`,slug:`custom-validation`},{depth:2,text:`Server-side validation`,slug:`server-side-validation`},{depth:2,text:`Displaying errors`,slug:`displaying-errors`},{depth:2,text:`Native form reset`,slug:`native-form-reset`}];export{s as default,l as frontmatter,u as headings,c as route};