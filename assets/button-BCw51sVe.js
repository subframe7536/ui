import{D as e,G as t,R as n,Z as r,at as i,g as a,h as o,w as s}from"./base-BHr6HL0H.js";import{i as c,n as l,r as u,t as d}from"./mdx-BO9lBY3V.js";import{t as f}from"./Button-DuLUFgak.js";var p=n(`<div class="flex flex-wrap items-center gap-3"><!$><!/><!$><!/>`);function m(){let[n,i]=r(0),[c,l]=r(!1);var u=o(p),d=u.firstChild,[m,h]=a(d.nextSibling),g=m.nextSibling,[_,v]=a(g.nextSibling);return s(u,t(f,{get disabled(){return c()},focusableWhenDisabled:!0,onClick:()=>i(e=>e+1),class:e=>[`px-3.5 py-2 rounded-md text-sm font-medium border transition-colors`,e.disabled?`bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed dark:bg-zinc-800 dark:text-zinc-500 dark:border-zinc-700`:`bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800 cursor-pointer dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100`],get children(){return[`Clicked `,e(()=>n()),` times`]}}),m,h),s(u,t(f,{onClick:()=>l(e=>!e),class:`px-3 py-2 rounded-md text-sm border border-zinc-300 hover:bg-zinc-100 cursor-pointer dark:border-zinc-700 dark:hover:bg-zinc-800`,get children(){return c()?`Enable`:`Disable`}}),_,v),u}var h=n(`<span id=loading-button-label>`);function g(){let[e,n]=r(!1),a;i(()=>{a&&clearTimeout(a)});function c(){n(!0),a=setTimeout(()=>{n(!1)},1500)}return t(f,{get disabled(){return e()},focusableWhenDisabled:!0,"aria-labelledby":`loading-button-label`,onClick:c,class:`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 data-[disabled]:opacity-60 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200`,get children(){var t=o(h);return s(t,()=>e()?`Submitting...`:`Submit`),t}})}function _(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},c(),e.components),{CodeBlock:n,DataAttributesTable:r,Demo:i,PropsTable:a}=t;return i||y(`Demo`,!0),n||y(`CodeBlock`,!0),a||y(`PropsTable`,!0),r||y(`DataAttributesTable`,!0),u(d,{children:[l(i,{preview:l(m,{}),title:`Button.tsx`,children:l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ButtonBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">count</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setCount</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">disabled</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDisabled</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">disabled</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> focusableWhenDisabled</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setCount</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">c</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> c </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Clicked </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">count</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> times</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDisabled</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">d</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">d)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">disabled</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Enable'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Disable'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'
import { createSignal } from 'solid-js'

export function ButtonBasicDemo() {
  const [count, setCount] = createSignal(0)
  const [disabled, setDisabled] = createSignal(false)

  return (
    <div class="flex items-center gap-3">
      <Button disabled={disabled()} focusableWhenDisabled onClick={() => setCount((c) => c + 1)}>
        Clicked {count()} times
      </Button>
      <Button onClick={() => setDisabled((d) => !d)}>{disabled() ? 'Enable' : 'Disable'}</Button>
    </div>
  )
}`,lang:`tsx`,title:`Button.tsx`})}),`
`,l(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,l(t.p,{children:`Import the component and render it directly:`}),`
`,l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> &#x3C;</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1mh1ba">></span><span class="__shiki_1zt9fc">Submit</span><span class="__shiki_1mh1ba">&#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1mh1ba">></span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'

export default () => <Button>Submit</Button>`,lang:`tsx`,title:`Anatomy`}),`
`,l(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,u(t.ul,{children:[`
`,u(t.li,{children:[l(t.strong,{children:`Submit buttons`}),`: Unlike the native `,l(t.code,{children:`<button>`}),` element, `,l(t.code,{children:`type="submit"`}),` must be specified on `,l(t.code,{children:`Button`}),` for it to act as a submit button.`]}),`
`,u(t.li,{children:[l(t.strong,{children:`Links`}),`: `,l(t.code,{children:`Button`}),` enforces button semantics (`,l(t.code,{children:`role="button"`}),`, keyboard activation, disabled state). Do not render `,l(t.code,{children:`<a>`}),` links via `,l(t.code,{children:`Button`}),`; style `,l(t.code,{children:`<a>`}),` directly instead.`]}),`
`]}),`
`,l(t.h2,{id:`examples`,children:`Examples`}),`
`,l(t.h3,{id:`rendering-as-another-tag`,children:`Rendering as another tag`}),`
`,u(t.p,{children:[`Keep keyboard accessibility while rendering as another element such as a `,l(t.code,{children:`<div>`}),` by setting `,l(t.code,{children:`nativeButton={false}`}),`:`]}),`
`,l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">;</span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1zt9fc">Button render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"div"</span><span class="__shiki_1zt9fc"> nativeButton</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc">{false}</span><span class="__shiki_1k5ro0">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Button that can contain complex children</span></span>
<span class="line"><span class="__shiki_1k5ro0">&#x3C;/</span><span class="__shiki_1zt9fc">Button</span><span class="__shiki_1k5ro0">></span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'

;<Button render="div" nativeButton={false}>
  Button that can contain complex children
</Button>`,lang:`tsx`,title:`CustomTagButton.tsx`}),`
`,l(t.h3,{id:`loading-states`,children:`Loading states`}),`
`,u(t.p,{children:[`For buttons that enter a loading state after activation, specify `,l(t.code,{children:`focusableWhenDisabled`}),` so focus remains on the button while disabled, and use `,l(t.code,{children:`aria-labelledby`}),` so assistive technology announces the changing label text.`]}),`
`,l(i,{preview:l(g,{}),title:`ButtonLoading.tsx`,children:l(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Button } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/button'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, onCleanup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ButtonLoadingDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">loading</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setLoading</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> timer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ReturnType</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1zt9fc"> setTimeout> </span><span class="__shiki_1k5ro0">|</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  onCleanup</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (timer) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      clearTimeout</span><span class="__shiki_1zt9fc">(timer)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  function</span><span class="__shiki_27bdsv"> handleClick</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    timer </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">      setLoading</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }, </span><span class="__shiki_1xjoh3">1500</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Button</span></span>
<span class="line"><span class="__shiki_29s5v0">      disabled</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">loading</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      focusableWhenDisabled</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-labelledby</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"loading-button-label"</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleClick</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 data-[disabled]:opacity-60 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"loading-button-label"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">loading</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'Submitting...'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Submit'</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Button } from '@subf/ui/button'
import { createSignal, onCleanup } from 'solid-js'

export function ButtonLoadingDemo() {
  const [loading, setLoading] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  onCleanup(() => {
    if (timer) {
      clearTimeout(timer)
    }
  })

  function handleClick() {
    setLoading(true)
    timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
  }

  return (
    <Button
      disabled={loading()}
      focusableWhenDisabled
      aria-labelledby="loading-button-label"
      onClick={handleClick}
      class="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 data-[disabled]:opacity-60 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
    >
      <span id="loading-button-label">{loading() ? 'Submitting...' : 'Submit'}</span>
    </Button>
  )
}`,lang:`tsx`,title:`ButtonLoading.tsx`})}),`
`,l(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,l(t.h3,{id:`button`,children:`Button`}),`
`,u(t.p,{children:[`A button component that can be used to trigger actions. Renders a `,l(t.code,{children:`<button>`}),` element.`]}),`
`,l(a,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the button should ignore user interaction.`},{name:`focusableWhenDisabled`,type:`boolean`,defaultValue:`false`,description:"Whether the button remains focusable when disabled (uses `aria-disabled`)."},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:"Whether the rendered element is a native `<button>`. Automatically defaults to `false` for non-button string `render` tags."},{name:`render`,type:`ComponentRenderProp<Button.Props, Button.State>`,description:"Replaces the default `<button>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: Button.State) => ClassValue)`,description:"CSS class value or function receiving `{ disabled }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: Button.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,l(r,{rows:[{name:`data-disabled`,description:`Present when the button is disabled.`}]})]})}function v(e={}){let{wrapper:t}=Object.assign({},c(),e.components);return t?l(t,Object.assign({},e,{children:l(_,e)})):_(e)}function y(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var b=e=>{let n=c();return t(n.DocPage,{routePath:`/components/button`,title:`Button`,description:`A button component that can be used to trigger actions with native and custom-element keyboard parity.`,section:`Components`,packagePath:`@subf/ui/button`,baseUiHref:`https://base-ui.com/react/components/button`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Rendering as another tag`,slug:`rendering-as-another-tag`},{depth:3,text:`Loading states`,slug:`loading-states`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Button`,slug:`button`}],get children(){return t(v,e)}})},x={},S={title:`Button`,description:`A button component that can be used to trigger actions with native and custom-element keyboard parity.`,section:`Components`,package:`@subf/ui/button`,baseUi:`https://base-ui.com/react/components/button`};export{b as default,S as frontmatter,x as route};