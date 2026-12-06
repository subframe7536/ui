import{D as e,F as t,U as n,X as r,Y as i,at as a,h as o,m as s,ot as c,q as l,st as u,w as d,z as f}from"./base-DkqqqTY3.js";import{i as p,n as m,r as h,t as g}from"./mdx-CNRsa41O.js";import{t as _}from"./createTypes-CDp_WRWC.js";import{t as v}from"./events-DBoLG75p.js";import{i as y,t as b}from"./render-C4vmXNBA.js";import{a as x,i as S,n as C,o as w,r as T,s as E,t as D}from"./SliderIndicator-BZHfkymP.js";var O=e=>{!e.defaultPrevented&&e.detail>1&&e.preventDefault()};function k(t){let{state:n,setLabelId:r,controlRef:o,rootLabelId:s}=w();i(()=>s(),e=>{r(e)}),u(()=>{r(void 0)});let d=()=>{let e=o.current?.querySelectorAll(`input[type="range"]`),t=e?.length===1?e[0]:null;t instanceof HTMLElement&&t.focus()},f=c(t,`render`,`class`,`style`,`onClick`,`onMouseDown`,`id`);return l(b,a({defaultTag:`div`,get render(){return t.render},get state(){return y(n,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`activeThumbIndex`,`dragging`,`max`,`min`,`minStepsBetweenValues`,`orientation`,`step`,`values`])},get id(){return s()},get"data-dragging"(){return n().dragging?``:void 0},get"data-orientation"(){return n().orientation},get"data-disabled"(){return n().disabled?``:void 0},get"data-valid"(){return n().valid===!0?``:void 0},get"data-invalid"(){return n().valid===!1?``:void 0},get"data-touched"(){return n().touched?``:void 0},get"data-dirty"(){return n().dirty?``:void 0},get"data-focused"(){return n().focused?``:void 0}},f,{get class(){return e(()=>typeof t.class==`function`)()?t.class(n()):t.class},get style(){return e(()=>typeof t.style==`function`)()?t.style(n()):t.style},get onMouseDown(){return v(t.onMouseDown,O)},get onClick(){return v(t.onClick,d)}}))}function A(t){let{thumbEntries:n,state:i,values:o,format:s,locale:u}=w(),d=()=>u()??void 0,f=r(()=>n().map(e=>e.inputId).filter(e=>!!e).join(` `).trim()||void 0),p=r(()=>{let e=d(),t=s();return o().map(n=>E(n,e,t))}),m=()=>typeof t.children==`function`?t.children(p(),o()):p().join(` – `),h=c(t,`aria-live`,`render`,`class`,`style`,`children`);return l(b,a({defaultTag:`output`,get render(){return t.render},get state(){return y(i,[`disabled`,`touched`,`dirty`,`valid`,`filled`,`focused`,`activeThumbIndex`,`dragging`,`max`,`min`,`minStepsBetweenValues`,`orientation`,`step`,`values`])},get"aria-live"(){return t[`aria-live`]??`off`},get for(){return f()},get"data-dragging"(){return i().dragging?``:void 0},get"data-orientation"(){return i().orientation},get"data-disabled"(){return i().disabled?``:void 0},get"data-valid"(){return i().valid===!0?``:void 0},get"data-invalid"(){return i().valid===!1?``:void 0},get"data-touched"(){return i().touched?``:void 0},get"data-dirty"(){return i().dirty?``:void 0},get"data-focused"(){return i().focused?``:void 0}},h,{get class(){return e(()=>typeof t.class==`function`)()?t.class(i()):t.class},get style(){return e(()=>typeof t.style==`function`)()?t.style(i()):t.style},get children(){return m()}}))}function j(){return l(x,{defaultValue:25,get children(){return l(S,{class:`flex w-56 touch-none items-center py-3 select-none`,get children(){return l(T,{class:`h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(C,{"aria-label":`Volume`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}})}})}function M(){return l(x,{defaultValue:[25,45],get children(){return l(S,{class:`flex w-56 touch-none items-center py-3 select-none`,get children(){return l(T,{class:`h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(C,{index:0,"aria-label":`Minimum value`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`}),l(C,{index:1,"aria-label":`Maximum value`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}})}})}function N(){return l(x,{orientation:`vertical`,defaultValue:35,get children(){return l(S,{class:`flex touch-none select-none data-[orientation=vertical]:h-32 data-[orientation=vertical]:px-3`,get children(){return l(T,{class:`bg-neutral-200 select-none dark:bg-neutral-800 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(C,{"aria-label":`Volume`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}})}})}function P(){return l(x,{thumbAlignment:`edge`,defaultValue:25,get children(){return l(S,{class:`flex w-56 touch-none items-center py-3 select-none`,get children(){return l(T,{class:`h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(C,{"aria-label":`Volume`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}})}})}function F(){return l(x,{class:`grid w-56 grid-cols-2`,defaultValue:400,min:100,max:900,step:100,largeStep:200,get children(){return[l(k,{class:`cursor-default text-sm text-neutral-950 dark:text-white`,children:`Playback speed`}),l(A,{class:`text-end text-sm text-neutral-950 dark:text-white`}),l(S,{class:`col-span-2 flex touch-none items-center py-3 select-none`,get children(){return l(T,{class:`h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(C,{class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}})]}})}var I=f(`<div class="relative h-4 select-none"aria-hidden=true>`),L=f(`<div aria-hidden=true class="absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-950 dark:bg-white">`),R=f(`<span class="absolute -translate-x-1/2 text-xs whitespace-nowrap text-neutral-600 dark:text-neutral-400">`),z=0,B=100,V=[0,25,50,75,100];function H(){return l(x,{class:`w-56`,defaultValue:40,min:z,max:B,get children(){return[l(S,{class:`flex touch-none items-center py-2.5 select-none`,get children(){return l(T,{class:`h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800`,get children(){return[l(D,{class:`bg-neutral-950 select-none dark:bg-white`}),l(n,{each:V,children:e=>(()=>{var n=o(L);return s(()=>`${U(e)}%`,e=>{t(n,`left`,e)}),n})()}),l(C,{"aria-label":`Volume`,class:`size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950`})]}})}}),(()=>{var e=o(I);return d(e,l(n,{each:V,children:e=>(()=>{var n=o(R);return d(n,e),s(()=>`${U(e)}%`,e=>{t(n,`left`,e)}),n})()})),e})()]}})}function U(e){return(e-z)/100*100}var W=_(`# Slider

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the slider.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| defaultValue | \`Value\` | - | The uncontrolled value of the slider when it's initially rendered. To render a controlled slider, use the \`value\` prop instead. |
| disabled | \`boolean\` | \`false\` | Whether the slider should ignore user interaction. |
| format | \`Intl.NumberFormatOptions\` | - | Options to format the value. |
| locale | \`Intl.LocalesArgument\` | - | The locale used by \`Intl.NumberFormat\` when formatting the value. Defaults to the user's runtime locale. When server rendering, \`en-US\` is used until hydration. |
| max | \`number\` | \`100\` | The maximum allowed value of the slider. Should not be equal to min. |
| min | \`number\` | \`0\` | The minimum allowed value of the slider. Should not be equal to max. |
| minStepsBetweenValues | \`number\` | \`0\` | The minimum steps between values in a range slider. |
| name | \`string\` | - | Identifies the field when a form is submitted. |
| form | \`string\` | - | Identifies the form that owns the slider inputs. Useful when the slider is rendered outside the form. |
| orientation | \`Orientation\` | \`'horizontal'\` | The component orientation. |
| step | \`number\` | \`1\` | The granularity with which the slider can step through values. (A "discrete" slider.) The \`min\` prop serves as the origin for the valid values. We recommend (max - min) to be evenly divisible by the step. |
| largeStep | \`number\` | \`10\` | The granularity with which the slider can step through values when using Page Up/Page Down or Shift + Arrow Up/Arrow Down. |
| thumbAlignment | \`'center' \\| 'edge' \\| 'edge-client-only'\` | \`'center'\` | How the thumb(s) are aligned relative to \`Slider.Control\` when the value is at \`min\` or \`max\`: - \`center\`: The center of the thumb is aligned with the control edge - \`edge\`: The thumb is inset within the control such that its edge is aligned with the control edge - \`edge-client-only\`: Same as \`edge\` but renders after hydration on the client |
| thumbCollisionBehavior | \`ThumbCollisionBehavior\` | \`'push'\` | Controls how thumbs behave when they collide during pointer interactions. - \`'push'\` (default): Thumbs push each other without restoring their previous positions when dragged back. - \`'swap'\`: Thumbs swap places when dragged past each other. - \`'none'\`: Thumbs cannot move past each other; excess movement is ignored. |
| value | \`Value\` | - | The value of the slider. For range sliders, provide an array with one value per thumb. |
| onValueChange | \`(( value: Value extends number ? number : Value, eventDetails: SliderRoot.ChangeEventDetails, ) => void)\` | - | Callback function that is fired when the slider's value changed. |
| onValueCommitted | \`(( value: Value extends number ? number : Value, eventDetails: SliderRoot.CommitEventDetails, ) => void)\` | - | Callback function that is fired when a value change is committed. Does not fire if the value did not change, or if the change was canceled. **Warning**: This is a generic event, not a change event. |
| class | \`ClassValue \\| ((state: SliderRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |

### Label

An accessible label that is automatically associated with the slider thumbs.
Renders a \`<div>\` element.

**Label Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SliderLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Value

Displays the current value of the slider as text.
Renders an \`<output>\` element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`null \\| ((formattedValues: ReadonlyArray<string>, values: ReadonlyArray<number>) => JSX.Element)\` | - | - |
| class | \`ClassValue \\| ((state: SliderValueState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderValueState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderValueState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Value Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |

### Control

The clickable, interactive part of the slider.
Renders a \`<div>\` element.

**Control Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SliderControlState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderControlState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderControlState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Control Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |

### Track

Contains the slider indicator and represents the entire range of the slider.
Renders a \`<div>\` element.

**Track Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SliderTrackState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderTrackState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderTrackState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Track Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |

### Thumb

The draggable part of the slider at the tip of the indicator.
Renders a \`<div>\` element and a nested \`<input type="range">\`.

**Thumb Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the thumb should ignore user interaction. |
| aria-valuetext | \`JSX.AriaAttributes['aria-valuetext']\` | - | A string value forwarded to the \`aria-valuetext\` attribute of the \`input\`. Ignored when \`getAriaValueText\` is provided. |
| getAriaLabel | \`((index: number) => string) \\| null\` | - | A function which returns a string value for the \`aria-label\` attribute of the \`input\`. |
| getAriaValueText | \`((formattedValue: string, value: number, index: number) => string) \\| null\` | - | A function which returns a string value for the \`aria-valuetext\` attribute of the \`input\`. |
| index | \`number\` | - | The index of the thumb which corresponds to the index of its value in the \`value\` or \`defaultValue\` array. |
| inputRef | \`JSX.Ref<HTMLInputElement>\` | - | A ref to access the nested input element. |
| onBlur | \`JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>\` | - | A blur handler forwarded to the \`input\`. |
| onFocus | \`JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>>\` | - | A focus handler forwarded to the \`input\`. |
| onKeyDown | \`JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<KeyboardEvent>>\` | - | A keydown handler forwarded to the \`input\`. |
| tabIndex | \`number\` | - | Optional tab index attribute forwarded to the \`input\`. |
| class | \`ClassValue \\| ((state: SliderThumbState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderThumbState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderThumbState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Thumb Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | - | Indicates the index of the thumb in range sliders. |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the thumb or the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |

### Indicator

Visualizes the current value of the slider.
Renders a \`<div>\` element.

**Indicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: SliderIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: SliderIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, SliderIndicatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Indicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-dragging | - | Present while the user is dragging. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the slider. |
| data-disabled | - | Present when the slider is disabled. |
| data-valid | - | Present when the slider is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the slider is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the slider has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the slider's value has changed (when wrapped in Field.Root). |
| data-focused | - | Present when the slider is focused (when wrapped in Field.Root). |
`,[`Root`,`Label`,`Value`,`Control`,`Track`,`Thumb`,`Indicator`]);function G(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`},p(),e.components),{CodeBlock:n,Demo:r}=t;return r||q(`Demo`,!0),n||q(`CodeBlock`,!0),h(g,{children:[m(r,{preview:m(j,{}),title:`Slider.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-56 touch-none items-center py-3 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Volume"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Slider } from '@subf/ui/slider'

export function SliderBasicDemo() {
  return (
    <Slider.Root defaultValue={25}>
      <Slider.Control class="flex w-56 touch-none items-center py-3 select-none">
        <Slider.Track class="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <Slider.Thumb
            aria-label="Volume"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}`,lang:`tsx`,title:`Slider.tsx`})}),`
`,m(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,h(t.ul,{children:[`
`,h(t.li,{children:[m(t.strong,{children:`Form controls must have an accessible name`}),`: Prefer `,m(t.code,{children:`<Slider.Label>`}),`, or provide an `,m(t.code,{children:`aria-label`}),` on each `,m(t.code,{children:`<Slider.Thumb>`}),` when no visible label is rendered. See `,m(t.a,{href:`#labeling-a-slider`,children:`Labeling a slider`}),` and the `,m(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`]}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Slider } from '@subf/ui/slider'

export default () => (
  <Slider.Root>
    <Slider.Label />
    <Slider.Value />
    <Slider.Control>
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb />
      </Slider.Track>
    </Slider.Control>
  </Slider.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`examples`,children:`Examples`}),`
`,m(t.h3,{id:`labeling-a-slider`,children:`Labeling a slider`}),`
`,h(t.p,{children:[`A single-thumb slider without a visible label (such as a volume control) can be labeled using `,m(t.code,{children:`aria-label`}),` on `,m(t.code,{children:`<Slider.Thumb>`}),`:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Volume"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Slider.Root>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb aria-label="Volume" />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>`,lang:`tsx`,title:`Slider with invisible label`}),`
`,h(t.p,{children:[`A visible label can be created using `,m(t.code,{children:`<Slider.Label>`}),`:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">>Volume&#x3C;/</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Slider.Root>
  <Slider.Label>Volume</Slider.Label>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>`,lang:`tsx`,title:`Slider with visible label`}),`
`,h(t.p,{children:[`For a multi-thumb range slider with a visible label, add `,m(t.code,{children:`aria-label`}),` on each `,m(t.code,{children:`<Slider.Thumb>`}),` to distinguish them:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">75</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">>Price range&#x3C;/</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Minimum price"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Maximum price"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Slider.Root defaultValue={[25, 75]}>
  <Slider.Label>Price range</Slider.Label>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb index={0} aria-label="Minimum price" />
      <Slider.Thumb index={1} aria-label="Maximum price" />
    </Slider.Track>
  </Slider.Control>
</Slider.Root>`,lang:`tsx`,title:`Labeling multi-thumb range sliders`}),`
`,m(t.h3,{id:`range-slider`,children:`Range slider`}),`
`,m(t.p,{children:`To create a range slider:`}),`
`,h(t.ol,{children:[`
`,h(t.li,{children:[`Pass an array of values and place a `,m(t.code,{children:`<Slider.Thumb>`}),` for each value in the array`]}),`
`,h(t.li,{children:[`Additionally for server-side rendering, specify a numeric `,m(t.code,{children:`index`}),` for each thumb that corresponds to the index of its value in the value array`]}),`
`]}),`
`,h(t.p,{children:[`Thumbs can be configured to behave differently when they collide during pointer interactions using the `,m(t.code,{children:`thumbCollisionBehavior`}),` prop on `,m(t.code,{children:`<Slider.Root>`}),`.`]}),`
`,m(r,{preview:m(M,{}),title:`SliderRange.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderRangeDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">45</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-56 touch-none items-center py-3 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Minimum value"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Maximum value"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Slider } from '@subf/ui/slider'

export function SliderRangeDemo() {
  return (
    <Slider.Root defaultValue={[25, 45]}>
      <Slider.Control class="flex w-56 touch-none items-center py-3 select-none">
        <Slider.Track class="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <Slider.Thumb
            index={0}
            aria-label="Minimum value"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
          <Slider.Thumb
            index={1}
            aria-label="Maximum value"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}`,lang:`tsx`,title:`SliderRange.tsx`})}),`
`,m(t.h3,{id:`thumb-alignment`,children:`Thumb alignment`}),`
`,h(t.p,{children:[`Set `,m(t.code,{children:`thumbAlignment="edge"`}),` to inset the thumb such that its edge aligns with the edge of the control when the value is at `,m(t.code,{children:`min`}),` or `,m(t.code,{children:`max`}),`, without overflowing the control like the default `,m(t.code,{children:`"center"`}),` alignment.`]}),`
`,h(t.p,{children:[`A client-only alternative `,m(t.code,{children:`thumbAlignment="edge-client-only"`}),` can be used to reduce bundle size but only renders after hydration.`]}),`
`,m(r,{preview:m(P,{}),title:`SliderEdgeAlignment.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderEdgeAlignmentDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> thumbAlignment</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"edge"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-56 touch-none items-center py-3 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Volume"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Slider } from '@subf/ui/slider'

export function SliderEdgeAlignmentDemo() {
  return (
    <Slider.Root thumbAlignment="edge" defaultValue={25}>
      <Slider.Control class="flex w-56 touch-none items-center py-3 select-none">
        <Slider.Track class="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <Slider.Thumb
            aria-label="Volume"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}`,lang:`tsx`,title:`SliderEdgeAlignment.tsx`})}),`
`,m(t.h3,{id:`vertical`,children:`Vertical`}),`
`,h(t.p,{children:[`Set `,m(t.code,{children:`orientation="vertical"`}),` on `,m(t.code,{children:`<Slider.Root>`}),` to build a vertical slider.`]}),`
`,m(r,{preview:m(N,{}),title:`SliderVertical.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderVerticalDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> orientation</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"vertical"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">35</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex touch-none select-none data-[orientation=vertical]:h-32 data-[orientation=vertical]:px-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-200 select-none dark:bg-neutral-800 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Volume"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Slider } from '@subf/ui/slider'

export function SliderVerticalDemo() {
  return (
    <Slider.Root orientation="vertical" defaultValue={35}>
      <Slider.Control class="flex touch-none select-none data-[orientation=vertical]:h-32 data-[orientation=vertical]:px-3">
        <Slider.Track class="bg-neutral-200 select-none dark:bg-neutral-800 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <Slider.Thumb
            aria-label="Volume"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}`,lang:`tsx`,title:`SliderVertical.tsx`})}),`
`,m(t.h3,{id:`steps`,children:`Steps`}),`
`,h(t.p,{children:[`Use `,m(t.code,{children:`step`}),` and `,m(t.code,{children:`largeStep`}),` to control the increment granularity for pointer and keyboard adjustments.`]}),`
`,m(r,{preview:m(F,{}),title:`SliderSteps.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderStepsDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid w-56 grid-cols-2"</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">400</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      max</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">900</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      step</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      largeStep</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">200</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"cursor-default text-sm text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Playback speed</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Value</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-end text-sm text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-span-2 flex touch-none items-center py-3 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Slider } from '@subf/ui/slider'

export function SliderStepsDemo(): JSX.Element {
  return (
    <Slider.Root
      class="grid w-56 grid-cols-2"
      defaultValue={400}
      min={100}
      max={900}
      step={100}
      largeStep={200}
    >
      <Slider.Label class="cursor-default text-sm text-neutral-950 dark:text-white">
        Playback speed
      </Slider.Label>
      <Slider.Value class="text-end text-sm text-neutral-950 dark:text-white" />
      <Slider.Control class="col-span-2 flex touch-none items-center py-3 select-none">
        <Slider.Track class="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <Slider.Thumb class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}`,lang:`tsx`,title:`SliderSteps.tsx`})}),`
`,m(t.h3,{id:`marks`,children:`Marks`}),`
`,h(t.p,{children:[`Render tick marks and labels aligned to specific values along `,m(t.code,{children:`<Slider.Track>`}),`.`]}),`
`,m(r,{preview:m(H,{}),title:`SliderMarks.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Slider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/slider'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MIN</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MAX</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 100</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MARKS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">25</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">50</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">75</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SliderMarksDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-56"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> min</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MIN</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> max</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MAX</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex touch-none items-center py-2.5 select-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Indicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bg-neutral-950 select-none dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MARKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">mark</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-950 dark:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ left: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_27bdsv">valueToPercent</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">mark</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">}%\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Slider.Thumb</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Volume"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Slider.Track</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Slider.Control</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-4 select-none"</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MARKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">mark</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute -translate-x-1/2 text-xs whitespace-nowrap text-neutral-600 dark:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_29s5v0">              style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ left: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_27bdsv">valueToPercent</span><span class="__shiki_141hbl">(</span><span class="__shiki_1zt9fc">mark</span><span class="__shiki_141hbl">)</span><span class="__shiki_141hbl">}%\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">mark</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Slider.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> valueToPercent</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> ((value </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3"> MIN</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">/</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1xjoh3">MAX</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> MIN</span><span class="__shiki_1zt9fc">)) </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 100</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Slider } from '@subf/ui/slider'
import { For } from 'solid-js'

const MIN = 0
const MAX = 100
const MARKS = [0, 25, 50, 75, 100]

export function SliderMarksDemo(): JSX.Element {
  return (
    <Slider.Root class="w-56" defaultValue={40} min={MIN} max={MAX}>
      <Slider.Control class="flex touch-none items-center py-2.5 select-none">
        <Slider.Track class="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
          <Slider.Indicator class="bg-neutral-950 select-none dark:bg-white" />
          <For each={MARKS}>
            {(mark) => (
              <div
                aria-hidden="true"
                class="absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-950 dark:bg-white"
                style={{ left: \`\${valueToPercent(mark)}%\` }}
              />
            )}
          </For>
          <Slider.Thumb
            aria-label="Volume"
            class="size-4 border border-neutral-950 bg-white select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
      <div class="relative h-4 select-none" aria-hidden="true">
        <For each={MARKS}>
          {(mark) => (
            <span
              class="absolute -translate-x-1/2 text-xs whitespace-nowrap text-neutral-600 dark:text-neutral-400"
              style={{ left: \`\${valueToPercent(mark)}%\` }}
            >
              {mark}
            </span>
          )}
        </For>
      </div>
    </Slider.Root>
  )
}

function valueToPercent(value: number) {
  return ((value - MIN) / (MAX - MIN)) * 100
}`,lang:`tsx`,title:`SliderMarks.tsx`})}),`
`,m(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(W.Root,{}),`
`,m(t.h3,{id:`label`,children:`Label`}),`
`,m(W.Label,{}),`
`,m(t.h3,{id:`value`,children:`Value`}),`
`,m(W.Value,{}),`
`,m(t.h3,{id:`control`,children:`Control`}),`
`,m(W.Control,{}),`
`,m(t.h3,{id:`track`,children:`Track`}),`
`,m(W.Track,{}),`
`,m(t.h3,{id:`indicator`,children:`Indicator`}),`
`,m(W.Indicator,{}),`
`,m(t.h3,{id:`thumb`,children:`Thumb`}),`
`,m(W.Thumb,{})]})}function K(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(G,e)})):G(e)}function q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var J=e=>{let t=p();return l(t.DocPage,{routePath:`/components/slider`,title:`Slider`,description:`An easily stylable single-thumb or range slider component with keyboard, pointer, touch, and RTL support.`,section:`Components`,packagePath:`@subf/ui/slider`,baseUiHref:`https://base-ui.com/react/components/slider`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Labeling a slider`,slug:`labeling-a-slider`},{depth:3,text:`Range slider`,slug:`range-slider`},{depth:3,text:`Thumb alignment`,slug:`thumb-alignment`},{depth:3,text:`Vertical`,slug:`vertical`},{depth:3,text:`Steps`,slug:`steps`},{depth:3,text:`Marks`,slug:`marks`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Label`,slug:`label`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Control`,slug:`control`},{depth:3,text:`Track`,slug:`track`},{depth:3,text:`Indicator`,slug:`indicator`},{depth:3,text:`Thumb`,slug:`thumb`}],get children(){return l(K,e)}})},Y={},X={title:`Slider`,description:`An easily stylable single-thumb or range slider component with keyboard, pointer, touch, and RTL support.`,section:`Components`,package:`@subf/ui/slider`,baseUi:`https://base-ui.com/react/components/slider`};export{J as default,X as frontmatter,Y as route};