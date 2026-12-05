import{D as e,Et as t,G as n,J as r,R as i,Z as a,g as o,h as s,it as ee,q as c,rt as te,w as l}from"./base-BHr6HL0H.js";import{i as u,n as d,r as f,t as p}from"./mdx-BO9lBY3V.js";import{l as m,t as h}from"./filter-DpI0QPNY.js";import{a as g,c as _,d as v,f as y,i as b,l as x,m as S,n as C,o as w,s as T,t as E,u as D,x as O}from"./ComboboxEmpty-XuFXIgdg.js";import{t as k}from"./reasons-9a1L_1WR.js";var A=h;function j(i){let o=r(()=>i.mode??`list`),s=r(()=>(o()===`inline`||o()===`both`)&&!i.readOnly),l=r(()=>o()===`inline`||o()===`none`),u=()=>i.value!==void 0,[d,f]=a(t(()=>i.defaultValue??``)),[p,h]=a(``);c(()=>({val:i.value,controlled:u(),inline:s()}),({controlled:e,inline:n})=>{(e||!n)&&t(p)!==``&&h(``)});let g=r(()=>s()&&p()!==``?p():u()?i.value??``:d()),_=r(()=>A({locale:i.locale})),v=r(()=>String((u()?i.value:d())??``).trim()),y=r(()=>l()||i.filter===null?null:i.filter??_().contains);function b(e,t){h(``),u()||f(e),i.onValueChange?.(e,t)}function x(e,n){i.onItemHighlighted?.(e,n),n.reason!==k.pointer&&h(t(s)&&e!=null?m(e,i.itemToStringValue):``)}let S=ee(i,`openOnInputClick`,`value`,`defaultValue`,`onValueChange`,`mode`,`itemToStringValue`,`onItemHighlighted`,`filter`);return n(O,te(S,{get itemToStringLabel(){return i.itemToStringValue},get openOnInputClick(){return i.openOnInputClick??!1},selectionMode:`none`,fillInputOnItemPress:!0,get filter(){return y()},get filterQuery(){return e(()=>o()===`both`)()?v():void 0},get autoComplete(){return e(()=>!!i.readOnly)()?`none`:o()},get inputValue(){return g()},get defaultInputValue(){return i.defaultValue},onInputValueChange:b,onItemHighlighted:x}))}var M=y;function N(e){return M(e)}var P=C;function F(e){return P(e)}var I=i(`<span class="i-lucide:x size-3.5">`),L=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">Search ecosystem</label><!$><!/>`),R=[`SolidJS`,`TypeScript`,`Vite`,`Vitest`,`Floating UI`,`UnoCSS`,`Oxlint`,`Oxfmt`];function z(){return n(j,{items:R,get children(){return[(()=>{var e=s(L),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return l(e,n(N,{class:`relative inline-flex h-9 w-64 items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] focus-within:outline-2 focus-within:outline-[var(--ring)] focus-within:outline-offset-2`,get children(){return[n(S,{placeholder:`e.g. SolidJS`,class:`h-full w-full bg-transparent px-3 pr-8 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]`}),n(v,{"aria-label":`Clear search`,class:`absolute right-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]`,get children(){return s(I)}})]}}),r,i),e})(),n(_,{get children(){return n(T,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(w,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No matching suggestions.`}),n(x,{class:`max-h-60 overflow-y-auto outline-none`,children:e=>n(F,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,children:e})})]}})}})}})]}})}var B=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">Quick command</label><!$><!/>`),V=[`Create pull request`,`Run unit tests`,`Build documentation`,`Format workspace`,`Check parity`];function H(){return n(j,{items:V,autoHighlight:!0,get children(){return[(()=>{var e=s(B),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return l(e,n(S,{placeholder:`Type a command...`,class:`h-9 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] outline-none placeholder:text-[var(--fg-muted)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`}),r,i),e})(),n(_,{get children(){return n(T,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(w,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No matching command.`}),n(x,{class:`max-h-56 overflow-y-auto outline-none`,children:e=>n(F,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,children:e})})]}})}})}})]}})}var U=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">City (inline completion)</label><!$><!/>`),W=[`Austin`,`Berlin`,`Kyoto`,`London`,`San Francisco`,`Seattle`,`Tokyo`,`Zurich`];function G(){return n(j,{items:W,mode:`both`,get children(){return[(()=>{var e=s(U),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return l(e,n(S,{placeholder:`Try typing To...`,class:`h-9 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] outline-none placeholder:text-[var(--fg-muted)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`}),r,i),e})(),n(_,{get children(){return n(T,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(w,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No matching city.`}),n(x,{class:`max-h-56 overflow-y-auto outline-none`,children:e=>n(F,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,children:e})})]}})}})}})]}})}var K=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">Jump to component</label><!$><!/>`),q=[{value:`Overlays`,items:[`Dialog`,`Drawer`,`Popover`,`Tooltip`]},{value:`Inputs`,items:[`Autocomplete`,`Combobox`,`OTP Field`,`Slider`]}];function J(){return n(j,{items:q,get children(){return[(()=>{var e=s(K),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return l(e,n(S,{placeholder:`Search components...`,class:`h-9 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] outline-none placeholder:text-[var(--fg-muted)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`}),r,i),e})(),n(_,{get children(){return n(T,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(w,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No components found.`}),n(x,{class:`max-h-60 overflow-y-auto outline-none`,children:e=>n(g,{get items(){return e.items},class:`py-1 first:pt-0 last:pb-0`,get children(){return[n(b,{class:`px-2.5 py-1 text-xs font-semibold tracking-wider text-[var(--fg-muted)] uppercase`,get children(){return e.value}}),n(D,{children:e=>n(F,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,children:e})})]}})})]}})}})}})]}})}var Y=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">Tags (limited to 5)</label><!$><!/>`),X=[`accessibility`,`animation`,`aria`,`combobox`,`dialog`,`drawer`,`floating`,`focus`,`keyboard`,`popover`,`solidjs`,`typescript`];function Z(){return n(j,{items:X,limit:5,get children(){return[(()=>{var e=s(Y),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return l(e,n(S,{placeholder:`Filter tags...`,class:`h-9 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] outline-none placeholder:text-[var(--fg-muted)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] focus-visible:outline-offset-2`}),r,i),e})(),n(_,{get children(){return n(T,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(w,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No tags found.`}),n(x,{class:`max-h-56 overflow-y-auto outline-none`,children:e=>n(F,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,get children(){return[`#`,e]}})})]}})}})}})]}})}function Q(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},u(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||$(`Demo`,!0),n||$(`CodeBlock`,!0),o||$(`PropsTable`,!0),i||$(`DataAttributesTable`,!0),r||$(`CssVarsTable`,!0),f(p,{children:[d(a,{preview:d(z,{}),title:`BasicAutocomplete.tsx`,children:d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FRAMEWORKS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'SolidJS'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Vite'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Vitest'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Floating UI'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicAutocompleteDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FRAMEWORKS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. SolidJS"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Clear</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Clear search"</span><span class="__shiki_1zt9fc">>×&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">>No matching suggestions.&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

const FRAMEWORKS = ['SolidJS', 'TypeScript', 'Vite', 'Vitest', 'Floating UI']

export function BasicAutocompleteDemo() {
  return (
    <Autocomplete.Root items={FRAMEWORKS}>
      <Autocomplete.InputGroup>
        <Autocomplete.Input placeholder="e.g. SolidJS" />
        <Autocomplete.Clear aria-label="Clear search">×</Autocomplete.Clear>
      </Autocomplete.InputGroup>

      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6}>
          <Autocomplete.Popup>
            <Autocomplete.Empty>No matching suggestions.</Autocomplete.Empty>
            <Autocomplete.List>
              {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}`,lang:`tsx`,title:`BasicAutocomplete.tsx`})}),`
`,d(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,f(t.p,{children:[`Import the `,d(t.code,{children:`Autocomplete`}),` namespace and compose the parts:`]}),`
`,d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Clear</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Status</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

export default () => (
  <Autocomplete.Root>
    <Autocomplete.Value />
    <Autocomplete.InputGroup>
      <Autocomplete.Input />
      <Autocomplete.Clear />
      <Autocomplete.Trigger>
        <Autocomplete.Icon />
      </Autocomplete.Trigger>
    </Autocomplete.InputGroup>
    <Autocomplete.Portal>
      <Autocomplete.Backdrop />
      <Autocomplete.Positioner>
        <Autocomplete.Popup>
          <Autocomplete.Arrow />
          <Autocomplete.Status />
          <Autocomplete.Empty />
          <Autocomplete.List>
            <Autocomplete.Group>
              <Autocomplete.GroupLabel />
              <Autocomplete.Collection>
                {(item) => <Autocomplete.Item value={item} />}
              </Autocomplete.Collection>
            </Autocomplete.Group>
            <Autocomplete.Row>
              <Autocomplete.Item />
            </Autocomplete.Row>
            <Autocomplete.Separator />
          </Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  </Autocomplete.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,d(t.h2,{id:`examples`,children:`Examples`}),`
`,d(t.h3,{id:`auto-highlight`,children:`Auto highlight`}),`
`,f(t.p,{children:[`Set `,d(t.code,{children:`autoHighlight`}),` on `,d(t.code,{children:`Autocomplete.Root`}),` to keep the first matching suggestion highlighted as the user types so pressing Enter selects it immediately.`]}),`
`,d(a,{preview:d(H,{}),title:`AutoHighlightAutocomplete.tsx`,children:d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> COMMANDS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'Create pull request'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Run unit tests'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Build documentation'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Format workspace'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AutoHighlightAutocompleteDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">COMMANDS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> autoHighlight</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Type a command..."</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

const COMMANDS = [
  'Create pull request',
  'Run unit tests',
  'Build documentation',
  'Format workspace',
]

export function AutoHighlightAutocompleteDemo() {
  return (
    <Autocomplete.Root items={COMMANDS} autoHighlight>
      <Autocomplete.Input placeholder="Type a command..." />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6}>
          <Autocomplete.Popup>
            <Autocomplete.List>
              {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}`,lang:`tsx`,title:`AutoHighlightAutocomplete.tsx`})}),`
`,d(t.h3,{id:`inline-autocomplete`,children:`Inline autocomplete`}),`
`,f(t.p,{children:[`Use `,d(t.code,{children:`mode="both"`}),` to pair list filtering with inline text completion as you navigate suggestions.`]}),`
`,d(a,{preview:d(G,{}),title:`InlineAutocomplete.tsx`,children:d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CITIES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'Austin'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Berlin'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Kyoto'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'London'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'San Francisco'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Seattle'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Tokyo'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Zurich'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> InlineAutocompleteDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">CITIES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> mode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"both"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Try typing To..."</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

const CITIES = [
  'Austin',
  'Berlin',
  'Kyoto',
  'London',
  'San Francisco',
  'Seattle',
  'Tokyo',
  'Zurich',
]

export function InlineAutocompleteDemo() {
  return (
    <Autocomplete.Root items={CITIES} mode="both">
      <Autocomplete.Input placeholder="Try typing To..." />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6}>
          <Autocomplete.Popup>
            <Autocomplete.List>
              {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}`,lang:`tsx`,title:`InlineAutocomplete.tsx`})}),`
`,d(t.h3,{id:`grouped`,children:`Grouped`}),`
`,f(t.p,{children:[`Organize suggestions into labeled sections with `,d(t.code,{children:`Autocomplete.Group`}),`, `,d(t.code,{children:`Autocomplete.GroupLabel`}),`, and `,d(t.code,{children:`Autocomplete.Collection`}),`.`]}),`
`,d(a,{preview:d(J,{}),title:`GroupedAutocomplete.tsx`,children:d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> GROUPS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'Overlays'</span><span class="__shiki_1zt9fc">, items: [</span><span class="__shiki_141hbl">'Dialog'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Drawer'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Popover'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Tooltip'</span><span class="__shiki_1zt9fc">] },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'Inputs'</span><span class="__shiki_1zt9fc">, items: [</span><span class="__shiki_141hbl">'Autocomplete'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Combobox'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'OTP Field'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Slider'</span><span class="__shiki_1zt9fc">] },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedAutocompleteDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">GROUPS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Search components..."</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1xjoh3"> GROUPS</span><span class="__shiki_1zt9fc">)[</span><span class="__shiki_1xjoh3">number</span><span class="__shiki_1zt9fc">]) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group.items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

const GROUPS = [
  { value: 'Overlays', items: ['Dialog', 'Drawer', 'Popover', 'Tooltip'] },
  { value: 'Inputs', items: ['Autocomplete', 'Combobox', 'OTP Field', 'Slider'] },
]

export function GroupedAutocompleteDemo() {
  return (
    <Autocomplete.Root items={GROUPS}>
      <Autocomplete.Input placeholder="Search components..." />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6}>
          <Autocomplete.Popup>
            <Autocomplete.List>
              {(group: (typeof GROUPS)[number]) => (
                <Autocomplete.Group items={group.items}>
                  <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}`,lang:`tsx`,title:`GroupedAutocomplete.tsx`})}),`
`,d(t.h3,{id:`limit-results`,children:`Limit results`}),`
`,f(t.p,{children:[`Cap the number of displayed suggestions using the `,d(t.code,{children:`limit`}),` prop on `,d(t.code,{children:`Autocomplete.Root`}),`.`]}),`
`,d(a,{preview:d(Z,{}),title:`LimitAutocomplete.tsx`,children:d(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> LimitAutocompleteDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">TAGS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> limit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">5</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_29s5v0"> placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter tags..."</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>#</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

export function LimitAutocompleteDemo() {
  return (
    <Autocomplete.Root items={TAGS} limit={5}>
      <Autocomplete.Input placeholder="Filter tags..." />
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={6}>
          <Autocomplete.Popup>
            <Autocomplete.List>
              {(item: string) => <Autocomplete.Item value={item}>#{item}</Autocomplete.Item>}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}`,lang:`tsx`,title:`LimitAutocomplete.tsx`})}),`
`,d(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,d(t.h3,{id:`root`,children:`Root`}),`
`,d(t.p,{children:`Groups all parts of the autocomplete. Doesn't render its own HTML element.`}),`
`,d(o,{rows:[{name:`items`,type:`readonly ItemValue[] | readonly Group<ItemValue>[]`,description:`The items to be displayed and filtered in the suggestion list.`},{name:`filteredItems`,type:`readonly ItemValue[] | readonly Group<ItemValue>[]`,description:`Externally filtered items to display instead of internal filtering.`},{name:`mode`,type:`'list' | 'both' | 'inline' | 'none'`,defaultValue:`'list'`,description:`Controls list filtering and temporary inline completion on keyboard highlight.`},{name:`value`,type:`string`,description:`Controlled input value.`},{name:`defaultValue`,type:`string`,description:`Uncontrolled initial input value.`},{name:`onValueChange`,type:`(value: string, eventDetails: AutocompleteRoot.ChangeEventDetails) => void`,description:`Event handler called when the input value changes.`},{name:`open`,type:`boolean`,description:`Controlled open state of the popup.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Uncontrolled initial open state.`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: AutocompleteRoot.OpenChangeEventDetails) => void`,description:`Callback fired when the popup opens or closes.`},{name:`openOnInputClick`,type:`boolean`,defaultValue:`false`,description:`Whether clicking the input opens the popup.`},{name:`autoHighlight`,type:`boolean | 'always'`,defaultValue:`false`,description:`Whether the first matching item is highlighted automatically.`},{name:`keepHighlight`,type:`boolean`,defaultValue:`false`,description:`Whether the highlighted item is preserved when the pointer leaves the list.`},{name:`submitOnItemClick`,type:`boolean`,defaultValue:`false`,description:`Whether clicking an item submits the owning form.`},{name:`itemToStringValue`,type:`(itemValue: ItemValue) => string`,description:`Converts an object item value to a string for display and form submission.`},{name:`inline`,type:`boolean`,defaultValue:`false`,description:`Whether the list is rendered inline without a popup.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the autocomplete ignores user interaction.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Whether the user is prevented from editing the value.`},{name:`name`,type:`string`,description:`Identifies the field when a form is submitted.`},{name:`highlightItemOnHover`,type:`boolean`,defaultValue:`true`,description:"Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state."},{name:`actionsRef`,type:`JSX.Ref<Autocomplete.Root.Actions | null>`,description:"A ref to imperative actions. `unmount`: Ends the closing phase of the autocomplete after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the autocomplete completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal.`close`: Closes the autocomplete imperatively when called."},{name:`filter`,type:`((item: ItemValue, query: string, itemToString?: ((item: ItemValue) => string)) => boolean) | null`,description:`AutocompleteFilter function used to match items against the input query.`},{name:`form`,type:`string`,description:`Identifies the form that owns the internal input. Useful when the autocomplete is rendered outside the form.`},{name:`grid`,type:`boolean`,defaultValue:`false`,description:`Whether list items are presented in a grid layout. When enabled, arrow keys navigate across rows and columns inferred from DOM rows.`},{name:`limit`,type:`number`,defaultValue:`-1`,description:`The maximum number of items to display in the list.`},{name:`locale`,type:`Intl.LocalesArgument`,description:`The locale to use for string comparison. Defaults to the user's runtime locale.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Whether to loop keyboard focus back to the input when the end of the list is reached while using the arrow keys. The first item can then be reached by pressing ArrowDown again from the input, or the last item can be reached by pressing ArrowUp from the input. The input is always included in the focus loop per ARIA Authoring Practices. When disabled, focus does not move when on the last element and the user presses ArrowDown, or when on the first element and the user presses ArrowUp.`},{name:`modal`,type:`boolean`,defaultValue:`false`,description:"Determines if the popup enters a modal state when open. `true`: user interaction is limited to the popup: document page scroll is locked and pointer interactions on outside elements are disabled.`false`: user interaction with the rest of the document is allowed. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior."},{name:`onItemHighlighted`,type:`((highlightedValue: ItemValue | undefined, eventDetails: Autocomplete.Root.HighlightEventDetails) => void)`,description:"Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item value (or `undefined` if no item is highlighted) and event details with a `reason` property describing why the highlight changed. The `reason` can be: `'keyboard'`: the highlight changed due to keyboard navigation.`'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`.`'none'`: the highlight changed for another reason, such as typing, `autoHighlight`, the item list changing, or the popup opening or closing."},{name:`onOpenChangeComplete`,type:`((open: boolean) => void)`,description:`Event handler called after any animations complete when the popup is opened or closed.`},{name:`virtualized`,type:`boolean`,defaultValue:`false`,description:`Whether the items are being externally virtualized.`},{name:`required`,type:`boolean`,defaultValue:`false`,description:`Whether the user must choose a value before submitting a form.`},{name:`inputRef`,type:`JSX.Ref<HTMLInputElement>`,description:`A ref to the hidden input element.`},{name:`id`,type:`string`,description:`The id of the component.`}]}),`
`,d(t.h3,{id:`input-trigger`,children:`Input & Trigger`}),`
`,d(t.p,{children:`The autocomplete input and trigger expose popup, validation, and empty-list state attributes.`}),`
`,d(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the component should ignore user interaction.`}]}),`
`,d(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding popup is open.`},{name:`data-pressed`,description:`Present when pressed.`},{name:`data-disabled`,description:`Present when disabled.`},{name:`data-readonly`,description:`Present when read-only.`},{name:`data-popup-side`,description:`Resolved side of the popup relative to its anchor.`},{name:`data-required`,description:`Present when required.`},{name:`data-list-empty`,description:`Present when the filtered items list is empty.`},{name:`data-valid / data-invalid / data-touched / data-dirty / data-filled / data-focused`,description:`Field states when wrapped in Field.Root.`}]}),`
`,d(t.h3,{id:`positioner`,children:`Positioner`}),`
`,d(t.p,{children:`Positions the suggestion popup against the input or anchor element.`}),`
`,d(o,{rows:[{name:`disableAnchorTracking`,type:`boolean`,defaultValue:`false`,description:`Whether to disable the popup from tracking any layout shift of its positioning anchor.`},{name:`align`,type:`Align`,defaultValue:`'center'`,description:`How to align the popup relative to the specified side.`},{name:`alignOffset`,type:`number | OffsetFunction`,defaultValue:`0`,description:"Additional offset along the alignment axis in pixels. Also accepts a function that returns the offset to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`.`data.positioner`: the dimensions of the positioner element with properties `width` and `height`.`data.side`: which side of the anchor element the positioner is aligned against.`data.align`: how the positioner is aligned relative to the specified side."},{name:`side`,type:`Side`,defaultValue:`'bottom'`,description:`Which side of the anchor element to align the popup against. May automatically change to avoid collisions.`},{name:`sideOffset`,type:`number | OffsetFunction`,defaultValue:`0`,description:"Distance between the anchor and the popup in pixels. Also accepts a function that returns the distance to read the dimensions of the anchor and positioner elements, along with its side and alignment. The function takes a `data` object parameter with the following properties: `data.anchor`: the dimensions of the anchor element with properties `width` and `height`.`data.positioner`: the dimensions of the positioner element with properties `width` and `height`.`data.side`: which side of the anchor element the positioner is aligned against.`data.align`: how the positioner is aligned relative to the specified side."},{name:`arrowPadding`,type:`number`,defaultValue:`5`,description:`Minimum distance to maintain between the arrow and the edges of the popup. Use it to prevent the arrow element from hanging out of the rounded corners of a popup.`},{name:`anchor`,type:`Element | VirtualElement | JSX.Ref<Element | null> | (() => Element | VirtualElement | null) | null`,description:`An element to position the popup against. By default, the popup will be positioned against the trigger.`},{name:`collisionAvoidance`,type:`CollisionAvoidance`,description:"Determines how to handle collisions when positioning the popup. `side` controls overflow on the preferred placement axis (`top`/`bottom` or `left`/`right`): `'flip'`: keep the requested side when it fits; otherwise try the opposite side (`top` and `bottom`, or `left` and `right`).`'shift'`: never change side; keep the requested side and move the popup within the clipping boundary so it stays visible.`'none'`: do not correct side-axis overflow. `align` controls overflow on the alignment axis (`start`/`center`/`end`): `'flip'`: keep side, but swap `start` and `end` when the requested alignment overflows.`'shift'`: keep side and requested alignment, then nudge the popup along the alignment axis to fit.`'none'`: do not correct alignment-axis overflow. `fallbackAxisSide` controls fallback behavior on the perpendicular axis when the preferred axis cannot fit: `'start'`: allow perpendicular fallback and try the logical start side first (`top` before `bottom`, or `left` before `right` in LTR).`'end'`: allow perpendicular fallback and try the logical end side first (`bottom` before `top`, or `right` before `left` in LTR).`'none'`: do not fallback to the perpendicular axis. When `side` is `'shift'`, explicitly setting `align` only supports `'shift'` or `'none'`. If `align` is omitted, it defaults to `'flip'`."},{name:`collisionBoundary`,type:`Boundary`,defaultValue:`'clipping-ancestors'`,description:`An element or a rectangle that delimits the area that the popup is confined to.`},{name:`collisionPadding`,type:`Padding`,defaultValue:`5`,description:`Additional space to maintain from the edge of the collision boundary.`},{name:`sticky`,type:`boolean`,defaultValue:`false`,description:`Whether to maintain the popup in the viewport after the anchor element was scrolled out of view.`},{name:`positionMethod`,type:`'absolute' | 'fixed'`,defaultValue:`'absolute'`,description:"Determines which CSS `position` property to use."}]}),`
`,d(r,{rows:[{name:`--anchor-width`,description:`The anchor element's width.`},{name:`--anchor-height`,description:`The anchor element's height.`},{name:`--available-width`,description:`Available width between the anchor and viewport edge.`},{name:`--available-height`,description:`Available height between the anchor and viewport edge.`},{name:`--transform-origin`,description:`Computed transform origin pointing toward the anchor.`}]}),`
`,d(t.h3,{id:`item`,children:`Item`}),`
`,d(t.p,{children:`An individual suggestion in the list.`}),`
`,d(o,{rows:[{name:`value`,type:`any`,defaultValue:`null`,description:`A unique value that identifies this item.`},{name:`onClick`,type:`((event: BaseUIEvent<MouseEvent>) => void)`,description:"An optional click handler for the item when selected. It fires when clicking the item with the pointer, as well as when pressing `Enter` with the keyboard if the item is highlighted when the `Input` or `List` element has focus."},{name:`index`,type:`number`,description:`The index of the item in the list. Improves performance when specified by avoiding the need to calculate the index automatically from the DOM.`},{name:`nativeButton`,type:`boolean`,defaultValue:`false`,description:"Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button."},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the component should ignore user interaction.`}]}),`
`,d(i,{rows:[{name:`data-highlighted`,description:`Present when the item is highlighted.`},{name:`data-disabled`,description:`Present when the item is disabled.`}]}),`
`,d(t.h3,{id:`trigger`,children:`Trigger`}),`
`,f(t.p,{children:[`A button that opens the popup. Renders a `,d(t.code,{children:`<button>`}),` element.`]}),`
`,d(o,{rows:[{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:"Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`)."},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the component should ignore user interaction.`}]}),`
`,d(i,{rows:[{name:`data-popup-side`,description:"`'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null`"}]}),`
`,d(t.h3,{id:`clear`,children:`Clear`}),`
`,f(t.p,{children:[`Clears the value when clicked. Renders a `,d(t.code,{children:`<button>`}),` element.`]}),`
`,d(o,{rows:[{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:"Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`)."},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the component should ignore user interaction.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether the component should remain mounted in the DOM when not visible.`}]}),`
`,d(t.h3,{id:`portal`,children:`Portal`}),`
`,f(t.p,{children:[`A portal element that moves the popup to a different part of the DOM. By default, the portal element is appended to `,d(t.code,{children:`<body>`}),`. Renders a `,d(t.code,{children:`<div>`}),` element.`]}),`
`,d(o,{rows:[{name:`container`,type:`HTMLElement | ShadowRoot | JSX.Ref<HTMLElement | ShadowRoot | null> | null`,description:`A parent element to render the portal element into.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Whether to keep the portal mounted in the DOM while the popup is hidden.`}]}),`
`,d(t.h3,{id:`popup`,children:`Popup`}),`
`,f(t.p,{children:[`A container for the list. Renders a `,d(t.code,{children:`<div>`}),` element.`]}),`
`,d(o,{rows:[{name:`initialFocus`,type:`boolean | JSX.Ref<HTMLElement | null> | ((openType: InteractionType) => boolean | void | HTMLElement | null)`,description:"Determines the element to focus when the popup is opened. `false`: Do not move focus.`true`: Move focus based on the default behavior (first tabbable element or popup).`RefObject`: Move focus to the ref element.`function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing."},{name:`finalFocus`,type:`boolean | JSX.Ref<HTMLElement | null> | ((closeType: InteractionType) => boolean | void | HTMLElement | null)`,description:"Determines the element to focus when the popup is closed. `false`: Do not move focus.`true`: Move focus based on the default behavior (trigger or previously focused element).`RefObject`: Move focus to the ref element.`function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing."}]}),`
`,d(i,{rows:[{name:`data-align`,description:"`'start' | 'center' | 'end'`"},{name:`data-instant`,description:"`'click' | 'dismiss'`"},{name:`data-side`,description:"`'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start'`"}]}),`
`,d(t.h3,{id:`separator`,children:`Separator`}),`
`,f(t.p,{children:[`A visual separator between items or groups. Renders a `,d(t.code,{children:`<div>`}),` element.`]}),`
`,d(o,{rows:[{name:`orientation`,type:`Orientation`,defaultValue:`'horizontal'`,description:`The orientation of the separator.`}]}),`
`,d(i,{rows:[{name:`data-orientation`,description:"`'horizontal' | 'vertical'`"}]}),`
`,d(t.h3,{id:`collection`,children:`Collection`}),`
`,f(t.p,{children:[`Renders filtered list items. Doesn't render its own HTML element. If rendering a flat list, pass a function child to the `,d(t.code,{children:`List`}),` component instead, which implicitly wraps it.`]}),`
`,d(o,{rows:[{name:`children`,type:`((item: any, index: number) => JSX.Element)`,required:!0,description:`Configures the children prop.`}]})]})}function ne(e={}){let{wrapper:t}=Object.assign({},u(),e.components);return t?d(t,Object.assign({},e,{children:d(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var re=e=>{let t=u();return n(t.DocPage,{routePath:`/components/autocomplete`,title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/autocomplete`,baseUiHref:`https://base-ui.com/react/components/autocomplete`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Auto highlight`,slug:`auto-highlight`},{depth:3,text:`Inline autocomplete`,slug:`inline-autocomplete`},{depth:3,text:`Grouped`,slug:`grouped`},{depth:3,text:`Limit results`,slug:`limit-results`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input & Trigger`,slug:`input-trigger`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Collection`,slug:`collection`}],get children(){return n(ne,e)}})},ie={},ae={title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,package:`@subf/ui/autocomplete`,baseUi:`https://base-ui.com/react/components/autocomplete`};export{re as default,ae as frontmatter,ie as route};