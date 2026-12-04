import{A as e,L as t,M as n,W as r,X as i,d as a,g as o,h as s,j as c,m as l,q as u,w as d}from"./base-Bq4O_UgX.js";import{i as f,n as p,r as m,t as h}from"./mdx-CyzlixBK.js";import{n as g,t as _}from"./direction-context-pLxTgcbG.js";function v(e){let t=u(()=>e.direction??`ltr`);return r(_,{value:{direction:t},get children(){return e.children}})}var y=t(`<span class="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--fg)]">useDirection(): <!$><!/>`),b=t(`<div class="flex flex-wrap items-center gap-3"><button type=button class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]">Toggle direction (<!$><!/>)</button><!$><!/>`);function x(){let e=g();var t=s(y),n=t.firstChild.nextSibling,[r,i]=o(n.nextSibling);return d(t,c(()=>e()),r,i),t}function S(){let[t,a]=i(`ltr`);return r(v,{get direction(){return t()},get children(){var i=s(b),u=i.firstChild,f=u.firstChild.nextSibling,[p,m]=o(f.nextSibling),h=u.nextSibling,[g,_]=o(h.nextSibling);return u._$$click=()=>a(e=>e===`ltr`?`rtl`:`ltr`),d(u,c(()=>t().toUpperCase()),p,m),d(i,r(x,{}),g,_),l(()=>t(),e=>{n(i,`dir`,e)}),e(),i}})}a([`click`]);function C(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},f(),e.components),{CodeBlock:n,Demo:r,PropsTable:i}=t;return r||T(`Demo`,!0),n||T(`CodeBlock`,!0),i||T(`PropsTable`,!0),m(h,{children:[p(r,{preview:p(S,{}),title:`DirectionProvider.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { DirectionProvider, useDirection } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/direction-provider'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { TextDirection } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/direction-provider'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> DirectionBadge</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> direction</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> useDirection</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>useDirection(): </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">direction</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DirectionProviderDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">dir</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setDir</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TextDirection</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'ltr'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">DirectionProvider</span><span class="__shiki_29s5v0"> direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dir</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> dir</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dir</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span><span class="__shiki_29s5v0"> type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setDir</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">d</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (d </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'ltr'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'rtl'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'ltr'</span><span class="__shiki_1zt9fc">))</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Toggle direction (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">dir</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">toUpperCase</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">DirectionBadge</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">DirectionProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { DirectionProvider, useDirection } from '@subf/ui/direction-provider'
import type { TextDirection } from '@subf/ui/direction-provider'
import { createSignal } from 'solid-js'

function DirectionBadge() {
  const direction = useDirection()
  return <span>useDirection(): {direction()}</span>
}

export function DirectionProviderDemo() {
  const [dir, setDir] = createSignal<TextDirection>('ltr')

  return (
    <DirectionProvider direction={dir()}>
      <div dir={dir()} class="flex items-center gap-3">
        <button type="button" onClick={() => setDir((d) => (d === 'ltr' ? 'rtl' : 'ltr'))}>
          Toggle direction ({dir().toUpperCase()})
        </button>
        <DirectionBadge />
      </div>
    </DirectionProvider>
  )
}`,lang:`tsx`,title:`DirectionProvider.tsx`})}),`
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:[`Wrap your application (or an RTL subtree) with `,p(t.code,{children:`DirectionProvider`}),`, and call `,p(t.code,{children:`useDirection()`}),` in descendants to read a reactive `,p(t.code,{children:`Accessor<TextDirection>`}),`:`]}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { DirectionProvider, useDirection } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/direction-provider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">DirectionProvider</span><span class="__shiki_29s5v0"> direction</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rtl"</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">App</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">DirectionProvider</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { DirectionProvider, useDirection } from '@subf/ui/direction-provider'

export default () => (
  <DirectionProvider direction="rtl">
    <App />
  </DirectionProvider>
)`,lang:`tsx`,title:`Anatomy`}),`
`,p(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,p(t.h3,{id:`direction-provider`,children:`DirectionProvider`}),`
`,p(i,{rows:[{name:`direction`,type:`'ltr' | 'rtl'`,defaultValue:`'ltr'`,description:`The reading direction of the text.`},{name:`children`,type:`JSX.Element`,description:`Subtree that receives the configured text direction context.`}]}),`
`,p(t.h3,{id:`use-direction`,children:`useDirection`}),`
`,m(t.p,{children:[`Returns a reactive `,p(t.code,{children:`Accessor<'ltr' | 'rtl'>`}),` reading from the nearest `,p(t.code,{children:`DirectionProvider`}),`, defaulting to `,p(t.code,{children:`'ltr'`}),` outside a provider.`]})]})}function w(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(C,e)})):C(e)}function T(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var E=e=>{let t=f();return r(t.DocPage,{routePath:`/utils/direction-provider`,title:`DirectionProvider`,description:`Provides global LTR/RTL text direction context to Base UI primitives and floating positioning.`,section:`Utils`,packagePath:`@subf/ui/direction-provider`,baseUiHref:`https://base-ui.com/react/utils/direction-provider`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`DirectionProvider`,slug:`direction-provider`},{depth:3,text:`useDirection`,slug:`use-direction`}],get children(){return r(w,e)}})},D={},O={title:`DirectionProvider`,description:`Provides global LTR/RTL text direction context to Base UI primitives and floating positioning.`,section:`Utils`,package:`@subf/ui/direction-provider`,baseUi:`https://base-ui.com/react/utils/direction-provider`};export{E as default,O as frontmatter,D as route};