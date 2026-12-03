import{$ as e,E as t,F as n,N as r,Q as i,R as a,U as o,V as s,f as c,k as l,m as u,q as d,rt as f}from"./base-ChxezXkn.js";import{i as p,n as m,r as h,t as g}from"./mdx-oyUqY8u-.js";import{a as _,c as v,d as y,f as b,i as x,l as S,m as C,n as w,o as T,p as E,r as D,s as O,t as k,u as A}from"./basic-BYP0MEBD.js";import{_ as j,g as M}from"./transition-status-xkuyzjGJ.js";var N=n(`<div>`);function P(n){let[a,o]=d(void 0),p=e(n,`render`,`class`,`style`),m=e=>{if(typeof n.render==`function`)return f(()=>n.render(e,M));if(typeof n.render==`string`){let t=c(()=>n.render);return s(t,e)}var t=u(N);return r(t,e,!1),l(),t};return s(E,{value:{labelId:a,setLabelId:o},get children(){return s(m,i({role:`group`,get"aria-labelledby"(){return n[`aria-labelledby`]??a()}},p,{get class(){return t(()=>typeof n.class==`function`)()?n.class(M):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(M):n.style}}))}})}var F=n(`<div>`);function I(n){let a=C(),p=j(()=>n.id,`select-group-label`),[m,h]=d();o(()=>({node:m(),propId:p()}),({node:e})=>{let t=e?.getAttribute(`id`)||void 0;return t&&a.setLabelId(t),()=>{t&&f(a.labelId)===t&&a.setLabelId(void 0)}});let g=e(n,`render`,`class`,`style`,`id`,`ref`);return s(e=>{if(typeof n.render==`function`)return f(()=>n.render(e,M));if(typeof n.render==`string`){let t=c(()=>n.render);return s(t,e)}var t=u(F);return r(t,e,!1),l(),t},i({role:`presentation`,get"aria-hidden"(){return n[`aria-hidden`]??`true`}},g,{get id(){return p()},ref:[n.ref,e=>h(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(M):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(M):n.style}}))}var L=n(`<div>`);function R(n){let a=e(n,`render`,`class`,`style`);return s(e=>{if(typeof n.render==`function`)return f(()=>n.render(e,M));if(typeof n.render==`string`){let t=c(()=>n.render);return s(t,e)}var t=u(L);return r(t,e,!1),l(),t},i({role:`separator`},a,{get class(){return t(()=>typeof n.class==`function`)()?n.class(M):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(M):n.style}}))}var z=n(`<span class="i-lucide:chevrons-up-down size-4">`),B=n(`<span class="i-lucide:check size-3.5">`),V={solid:`SolidJS 2.0`,svelte:`Svelte 5`,react:`React`,legacy:`Legacy (Disabled)`};function H(){return s(x,{items:V,defaultValue:`solid`,get children(){return[s(D,{class:`inline-flex h-9 min-w-52 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[s(w,{placeholder:`Select a framework`}),s(b,{class:`flex text-[var(--fg-muted)]`,get children(){return u(z)}})]}}),s(T,{get children(){return s(_,{sideOffset:6,class:`z-50 outline-none`,get children(){return s(O,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return s(v,{class:`outline-none`,get children(){return[s(P,{get children(){return[s(I,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Fine-grained`}),s(y,{value:`solid`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(A,{class:`col-start-1 flex items-center justify-center`,get children(){return u(B)}}),s(S,{class:`col-start-2`,get children(){return V.solid}})]}}),s(y,{value:`svelte`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(A,{class:`col-start-1 flex items-center justify-center`,get children(){return u(B)}}),s(S,{class:`col-start-2`,get children(){return V.svelte}})]}})]}}),s(R,{class:`my-1 h-px bg-[var(--border)]`}),s(P,{get children(){return[s(I,{class:`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]`,children:`Virtual DOM`}),s(y,{value:`react`,class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(A,{class:`col-start-1 flex items-center justify-center`,get children(){return u(B)}}),s(S,{class:`col-start-2`,get children(){return V.react}})]}}),s(y,{value:`legacy`,disabled:!0,class:`grid cursor-not-allowed grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm opacity-45 outline-none select-none`,get children(){return s(S,{class:`col-start-2`,get children(){return V.legacy}})}})]}})]}})}})}})}})]}})}var U=n(`<span class="i-lucide:chevron-down size-4">`),W=n(`<span class=text-[var(--fg-subtle)]>Select languages`),G=n(`<span class="i-lucide:check size-3.5">`),K=[{label:`TypeScript`,value:`ts`},{label:`Rust`,value:`rs`},{label:`Go`,value:`go`},{label:`Zig`,value:`zig`}],q=Object.fromEntries(K.map(e=>[e.value,e.label]));function J(){let[e,t]=d([`ts`,`rs`]);return s(x,{multiple:!0,items:K,get value(){return e()},onValueChange:e=>t(e),get children(){return[s(D,{class:`inline-flex h-9 min-w-56 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`,get children(){return[s(w,{placeholder:`Select languages`,children:e=>{let t=Array.isArray(e)?e:[];return t.length===0?u(W):t.length<=2?t.map(e=>q[e]??e).join(`, `):`${q[t[0]]??t[0]} (+${t.length-1} more)`}}),s(b,{class:`flex text-[var(--fg-muted)]`,get children(){return u(U)}})]}}),s(T,{get children(){return s(_,{sideOffset:6,class:`z-50 outline-none`,get children(){return s(O,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return s(v,{class:`outline-none`,get children(){return s(a,{each:K,children:e=>s(y,{get value(){return e.value},class:`grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[s(A,{class:`col-start-1 flex items-center justify-center`,get children(){return u(G)}}),s(S,{class:`col-start-2`,get children(){return e.label}})]}})})}})}})}})}})]}})}function Y(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},p(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||Z(`Demo`,!0),n||Z(`CodeBlock`,!0),o||Z(`PropsTable`,!0),i||Z(`DataAttributesTable`,!0),r||Z(`CssVarsTable`,!0),h(g,{children:[m(a,{preview:m(k,{}),title:`BasicSelect.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FONTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Sans-serif'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'sans'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Serif'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'serif'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Monospace'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mono'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Cursive'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'cursive'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FONTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sans"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs font-medium"</span><span class="__shiki_1zt9fc">>Font family&#x3C;/</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-44 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Choose a font"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"transition-transform data-[popup-open]:rotate-180"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:chevron-down size-4"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FONTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-black data-[highlighted]:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:check size-3.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const FONTS = [
  { label: 'Sans-serif', value: 'sans' },
  { label: 'Serif', value: 'serif' },
  { label: 'Monospace', value: 'mono' },
  { label: 'Cursive', value: 'cursive' },
] as const

export function BasicSelectDemo() {
  return (
    <Select.Root items={FONTS} defaultValue="sans">
      <Select.Label class="text-xs font-medium">Font family</Select.Label>
      <Select.Trigger class="inline-flex h-9 min-w-44 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Choose a font" />
        <Select.Icon class="transition-transform data-[popup-open]:rotate-180">
          <span class="i-lucide:chevron-down size-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} class="z-50 outline-none">
          <Select.Popup class="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border bg-white p-1 shadow-lg transition-all data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            <Select.List class="outline-none">
              <For each={FONTS}>
                {(item) => (
                  <Select.Item
                    value={item.value}
                    class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-black data-[highlighted]:text-white"
                  >
                    <Select.ItemIndicator class="col-start-1">
                      <span class="i-lucide:check size-3.5" />
                    </Select.ItemIndicator>
                    <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`BasicSelect.tsx`})}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,h(t.p,{children:[`Import the `,m(t.code,{children:`Select`}),` namespace and compose the parts:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

export default () => (
  <Select.Root>
    <Select.Label />
    <Select.Trigger>
      <Select.Value />
      <Select.Icon />
    </Select.Trigger>
    <Select.Portal>
      <Select.Backdrop />
      <Select.Positioner>
        <Select.Popup>
          <Select.Arrow />
          <Select.List>
            <Select.Group>
              <Select.GroupLabel />
              <Select.Item>
                <Select.ItemIndicator />
                <Select.ItemText />
              </Select.Item>
            </Select.Group>
            <Select.Separator />
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`examples`,children:`Examples`}),`
`,m(t.h3,{id:`grouped-disabled-items`,children:`Grouped & disabled items`}),`
`,h(t.p,{children:[`Organize related options using `,m(t.code,{children:`Select.Group`}),`, `,m(t.code,{children:`Select.GroupLabel`}),`, and `,m(t.code,{children:`Select.Separator`}),`. Disabled items are automatically skipped during keyboard navigation.`]}),`
`,m(a,{preview:m(H,{}),title:`GroupedSelect.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FRAMEWORKS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  solid: </span><span class="__shiki_141hbl">'SolidJS 2.0'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  svelte: </span><span class="__shiki_141hbl">'Svelte 5'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  react: </span><span class="__shiki_141hbl">'React'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  legacy: </span><span class="__shiki_141hbl">'Legacy (Disabled)'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FRAMEWORKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-52 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select a framework"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1.5 text-xs font-semibold uppercase"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Fine-grained</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"solid"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>SolidJS 2.0&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"svelte"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Svelte 5&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"my-1 h-px bg-gray-200"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-2.5 py-1.5 text-xs font-semibold uppercase"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  Virtual DOM</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"react"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>React&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"legacy"</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">>Legacy (Disabled)&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'

const FRAMEWORKS = {
  solid: 'SolidJS 2.0',
  svelte: 'Svelte 5',
  react: 'React',
  legacy: 'Legacy (Disabled)',
} as const

export function GroupedSelectDemo() {
  return (
    <Select.Root items={FRAMEWORKS} defaultValue="solid">
      <Select.Trigger class="inline-flex h-9 min-w-52 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Select a framework" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6}>
          <Select.Popup class="min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg">
            <Select.List>
              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-xs font-semibold uppercase">
                  Fine-grained
                </Select.GroupLabel>
                <Select.Item value="solid">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>SolidJS 2.0</Select.ItemText>
                </Select.Item>
                <Select.Item value="svelte">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>Svelte 5</Select.ItemText>
                </Select.Item>
              </Select.Group>
              <Select.Separator class="my-1 h-px bg-gray-200" />
              <Select.Group>
                <Select.GroupLabel class="px-2.5 py-1.5 text-xs font-semibold uppercase">
                  Virtual DOM
                </Select.GroupLabel>
                <Select.Item value="react">
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                  <Select.ItemText>React</Select.ItemText>
                </Select.Item>
                <Select.Item value="legacy" disabled>
                  <Select.ItemText>Legacy (Disabled)</Select.ItemText>
                </Select.Item>
              </Select.Group>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`GroupedSelect.tsx`})}),`
`,m(t.h3,{id:`multiple-selection`,children:`Multiple selection`}),`
`,h(t.p,{children:[`Pass `,m(t.code,{children:`multiple`}),` to `,m(t.code,{children:`Select.Root`}),` to allow choosing multiple values, and provide a function child to `,m(t.code,{children:`Select.Value`}),` to format the selected summary.`]}),`
`,m(a,{preview:m(J,{}),title:`MultipleSelect.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LANGUAGES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'ts'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Rust'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'rs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Go'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'go'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Zig'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'zig'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MultipleSelectDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selected</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelected</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'ts'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'rs'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LANGUAGES</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSelected</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Select languages"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            const</span><span class="__shiki_1xjoh3"> list</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">isArray</span><span class="__shiki_1zt9fc">(value) </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> value </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> list.</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'Select languages'</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LANGUAGES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">>✓&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Select } from '@subf/ui/select'
import { For, createSignal } from 'solid-js'

const LANGUAGES = [
  { label: 'TypeScript', value: 'ts' },
  { label: 'Rust', value: 'rs' },
  { label: 'Go', value: 'go' },
  { label: 'Zig', value: 'zig' },
] as const

export function MultipleSelectDemo() {
  const [selected, setSelected] = createSignal<Array<string>>(['ts', 'rs'])

  return (
    <Select.Root
      multiple
      items={LANGUAGES}
      value={selected()}
      onValueChange={(next) => setSelected(next)}
    >
      <Select.Trigger class="inline-flex h-9 min-w-56 items-center justify-between rounded-lg border px-3 text-sm">
        <Select.Value placeholder="Select languages">
          {(value) => {
            const list = Array.isArray(value) ? value : []
            return list.length > 0 ? list.join(', ') : 'Select languages'
          }}
        </Select.Value>
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6}>
          <Select.Popup class="min-w-[var(--anchor-width)] rounded-xl border bg-white p-1 shadow-lg">
            <Select.List>
              <For each={LANGUAGES}>
                {(item) => (
                  <Select.Item value={item.value}>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                    <Select.ItemText>{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}`,lang:`tsx`,title:`MultipleSelect.tsx`})}),`
`,m(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(t.p,{children:`Groups all parts of the select. Does not render its own HTML element.`}),`
`,m(o,{rows:[{name:`value`,type:`Value | null | Array<Value>`,description:`Controlled value (single value or array when multiple is true).`},{name:`defaultValue`,type:`Value | null | Array<Value>`,description:`Uncontrolled initial value.`},{name:`onValueChange`,type:`(value, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the selected value changes.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Allows selecting multiple items simultaneously.`},{name:`open`,type:`boolean`,description:`Whether the popup is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the popup is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: SelectRootChangeEventDetails) => void`,description:`Callback fired when the popup opens or closes.`},{name:`onOpenChangeComplete`,type:`(open: boolean) => void`,description:`Callback fired after open or close animations finish.`},{name:`items`,type:`Record<string, string> | ReadonlyArray<{ label: string; value: Value }>`,description:`Item label map used by Select.Value before the popup mounts.`},{name:`isItemEqualToValue`,type:`(itemValue: Value, value: Value) => boolean`,description:`Custom equality comparator for object values.`},{name:`itemToStringLabel`,type:`(itemValue: Value) => string`,description:`Converts an item value to its display label.`},{name:`itemToStringValue`,type:`(itemValue: Value) => string`,description:`Converts an item value to its form submission value.`},{name:`highlightItemOnHover`,type:`boolean`,defaultValue:`true`,description:`Whether pointer hover highlights options.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Whether the select enters a modal state when open.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables user interaction.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Prevents changing the selected option.`},{name:`required`,type:`boolean`,defaultValue:`false`,description:`Marks the select as required for form validation.`}]}),`
`,m(t.h3,{id:`trigger`,children:`Trigger`}),`
`,h(t.p,{children:[`A button that toggles the select popup. Renders a `,m(t.code,{children:`<button>`}),` element.`]}),`
`,m(i,{rows:[{name:`data-popup-open`,description:`Present when the select popup is open.`},{name:`data-disabled`,description:`Present when the select or trigger is disabled.`},{name:`data-readonly`,description:`Present when the select is read-only.`},{name:`data-required`,description:`Present when the select is required.`},{name:`data-placeholder`,description:`Present when no value is selected and a placeholder is shown.`}]}),`
`,m(t.h3,{id:`value`,children:`Value`}),`
`,h(t.p,{children:[`Displays the selected item label or placeholder. Renders a `,m(t.code,{children:`<span>`}),` element.`]}),`
`,m(o,{rows:[{name:`placeholder`,type:`JSX.Element`,description:`Fallback content rendered when no value is selected.`},{name:`children`,type:`JSX.Element | ((value: unknown) => JSX.Element)`,description:`Custom content or render function receiving the current selected value.`}]}),`
`,m(i,{rows:[{name:`data-placeholder`,description:`Present when displaying the placeholder.`}]}),`
`,m(t.h3,{id:`positioner`,children:`Positioner`}),`
`,h(t.p,{children:[`Positions the popup against the trigger using `,m(t.code,{children:`@floating-ui/dom`}),`. Renders a `,m(t.code,{children:`<div>`}),` element.`]}),`
`,m(o,{rows:[{name:`side`,type:`'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`,defaultValue:`'bottom'`,description:`Side of the anchor element to position against.`},{name:`align`,type:`'start' | 'center' | 'end'`,defaultValue:`'center'`,description:`Alignment along the specified side.`},{name:`sideOffset`,type:`number`,defaultValue:`0`,description:`Distance between the anchor and popup in pixels.`},{name:`alignOffset`,type:`number`,defaultValue:`0`,description:`Additional offset along the alignment axis in pixels.`},{name:`collisionPadding`,type:`number`,defaultValue:`5`,description:`Space maintained from the collision boundary in pixels.`},{name:`anchor`,type:`ReferenceElement | (() => ReferenceElement | undefined)`,description:`Custom anchor element to position against.`}]}),`
`,m(i,{rows:[{name:`data-open`,description:`Present when the popup is open.`},{name:`data-closed`,description:`Present when the popup is closed.`},{name:`data-starting-style`,description:`Present when animating in.`},{name:`data-ending-style`,description:`Present when animating out.`},{name:`data-side`,description:`Resolved side relative to the anchor.`},{name:`data-align`,description:`Resolved alignment relative to the side.`}]}),`
`,m(r,{rows:[{name:`--anchor-width`,description:`The anchor element's width.`},{name:`--anchor-height`,description:`The anchor element's height.`},{name:`--available-width`,description:`Available width between the trigger and viewport edge.`},{name:`--available-height`,description:`Available height between the trigger and viewport edge.`},{name:`--transform-origin`,description:`Computed transform origin pointing toward the anchor.`}]}),`
`,m(t.h3,{id:`item-item-indicator`,children:`Item & ItemIndicator`}),`
`,h(t.p,{children:[m(t.code,{children:`Select.Item`}),` renders an individual option (`,m(t.code,{children:`role="option"`}),`). `,m(t.code,{children:`Select.ItemIndicator`}),` renders only when selected (unless `,m(t.code,{children:`keepMounted`}),` is set).`]}),`
`,m(o,{rows:[{name:`value`,type:`Value`,required:!0,description:`Unique value identifying this select item.`},{name:`label`,type:`string`,description:`Explicit text label matched during keyboard typeahead navigation.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the item ignores pointer and keyboard interaction.`}]}),`
`,m(i,{rows:[{name:`data-selected`,description:`Present when the item is currently selected.`},{name:`data-highlighted`,description:`Present when the item is keyboard- or pointer-highlighted.`},{name:`data-disabled`,description:`Present when the item is disabled.`}]}),`
`,m(t.h3,{id:`additional-parts`,children:`Additional parts`}),`
`,h(t.ul,{children:[`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Label`})}),` — Accessible label linked to the trigger and listbox (`,m(t.code,{children:`data-disabled`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Icon`})}),` — Indicator icon inside the trigger (`,m(t.code,{children:`data-popup-open`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Portal`})}),` — Renders popup into `,m(t.code,{children:`document.body`}),` or a custom `,m(t.code,{children:`container`}),` (supports `,m(t.code,{children:`keepMounted`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Backdrop`})}),` — Backdrop overlay beneath the popup (`,m(t.code,{children:`data-open`}),`, `,m(t.code,{children:`data-closed`}),`, `,m(t.code,{children:`data-starting-style`}),`, `,m(t.code,{children:`data-ending-style`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Popup`})}),` — Popup surface wrapping the list (`,m(t.code,{children:`data-open`}),`, `,m(t.code,{children:`data-closed`}),`, `,m(t.code,{children:`data-starting-style`}),`, `,m(t.code,{children:`data-ending-style`}),`, `,m(t.code,{children:`data-side`}),`, `,m(t.code,{children:`data-align`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.List`})}),` — `,m(t.code,{children:`role="listbox"`}),` container for items.`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.ItemText`})}),` — Text label inside `,m(t.code,{children:`Select.Item`}),`.`]}),`
`,h(t.li,{children:[h(t.strong,{children:[m(t.code,{children:`Select.Group`}),` & `,m(t.code,{children:`Select.GroupLabel`})]}),` — Accessible option grouping (`,m(t.code,{children:`role="group"`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Separator`})}),` — Visual and screen-reader separator (`,m(t.code,{children:`role="separator"`}),`).`]}),`
`,h(t.li,{children:[m(t.strong,{children:m(t.code,{children:`Select.Arrow`})}),` — Floating arrow element (`,m(t.code,{children:`data-open`}),`, `,m(t.code,{children:`data-closed`}),`, `,m(t.code,{children:`data-side`}),`, `,m(t.code,{children:`data-align`}),`).`]}),`
`]})]})}function X(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(Y,e)})):Y(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Q=e=>{let t=p();return s(t.DocPage,{routePath:`/components/select`,title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,packagePath:`@subf/ui/select`,baseUiHref:`https://base-ui.com/react/components/select`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Grouped & disabled items`,slug:`grouped-disabled-items`},{depth:3,text:`Multiple selection`,slug:`multiple-selection`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Item & ItemIndicator`,slug:`item-item-indicator`},{depth:3,text:`Additional parts`,slug:`additional-parts`}],get children(){return s(X,e)}})},$={},ee={title:`Select`,description:`A common form component for choosing one or more predefined values in a dropdown menu with Floating UI positioning and typeahead navigation.`,section:`Components`,package:`@subf/ui/select`,baseUi:`https://base-ui.com/react/components/select`};export{Q as default,ee as frontmatter,$ as route};