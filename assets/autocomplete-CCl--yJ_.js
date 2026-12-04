import{D as e,Et as t,G as n,J as r,R as i,Z as a,g as o,h as s,it as c,q as l,rt as u,w as d}from"./base-BHr6HL0H.js";import{i as f,n as p,r as m,t as h}from"./mdx-DGXvCLax.js";import{c as g,t as _}from"./filter-NezRKTDA.js";import{a as v,c as y,i as b,l as x,n as S,o as C,p as w,s as T,t as E,u as D}from"./ComboboxEmpty-Ck-y0moA.js";import{t as O}from"./reasons-9a1L_1WR.js";var k=_;function A(i){let o=r(()=>i.mode??`list`),s=r(()=>(o()===`inline`||o()===`both`)&&!i.readOnly),d=r(()=>o()===`inline`||o()===`none`),f=()=>i.value!==void 0,[p,m]=a(t(()=>i.defaultValue??``)),[h,_]=a(``);l(()=>({val:i.value,controlled:f(),inline:s()}),({controlled:e,inline:n})=>{(e||!n)&&t(h)!==``&&_(``)});let v=r(()=>s()&&h()!==``?h():f()?i.value??``:p()),y=r(()=>k({locale:i.locale})),b=r(()=>String((f()?i.value:p())??``).trim()),x=r(()=>d()||i.filter===null?null:i.filter??y().contains);function S(e,t){_(``),f()||m(e),i.onValueChange?.(e,t)}function C(e,n){i.onItemHighlighted?.(e,n),n.reason!==O.pointer&&_(t(s)&&e!=null?g(e,i.itemToStringValue):``)}let T=c(i,`openOnInputClick`,`value`,`defaultValue`,`onValueChange`,`mode`,`itemToStringValue`,`onItemHighlighted`,`filter`);return n(w,u(T,{get itemToStringLabel(){return i.itemToStringValue},get openOnInputClick(){return i.openOnInputClick??!1},selectionMode:`none`,fillInputOnItemPress:!0,get filter(){return x()},get filterQuery(){return e(()=>o()===`both`)()?b():void 0},get autoComplete(){return o()},get inputValue(){return v()},get defaultInputValue(){return i.defaultValue},onInputValueChange:S,onItemHighlighted:C}))}var j=x,M=S,N=i(`<span class="i-lucide:x size-3.5">`),P=i(`<div class="flex flex-col gap-1.5"><label class="text-xs font-medium text-[var(--fg-muted)]">Search ecosystem</label><!$><!/>`),F=[`SolidJS`,`TypeScript`,`Vite`,`Vitest`,`Floating UI`,`UnoCSS`,`Oxlint`,`Oxfmt`];function I(){return n(A,{items:F,get children(){return[(()=>{var e=s(P),t=e.firstChild.nextSibling,[r,i]=o(t.nextSibling);return d(e,n(j,{class:`relative inline-flex h-9 w-64 items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] focus-within:outline-2 focus-within:outline-[var(--ring)] focus-within:outline-offset-2`,get children(){return[n(D,{placeholder:`e.g. SolidJS`,class:`h-full w-full bg-transparent px-3 pr-8 text-sm text-[var(--fg)] outline-none placeholder:text-[var(--fg-muted)]`}),n(y,{"aria-label":`Clear search`,class:`absolute right-1.5 inline-flex size-6 cursor-pointer items-center justify-center rounded text-[var(--fg-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--fg)]`,get children(){return s(N)}})]}}),r,i),e})(),n(C,{get children(){return n(v,{sideOffset:6,class:`z-50 outline-none`,get children(){return n(b,{class:`min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[n(E,{class:`px-2.5 py-2 text-sm text-[var(--fg-muted)] empty:hidden`,children:`No matching suggestions.`}),n(T,{class:`max-h-60 overflow-y-auto outline-none`,children:e=>n(M,{value:e,class:`flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-[var(--accent)] data-[highlighted]:text-[var(--accent-fg)]`,children:e})})]}})}})}})]}})}function L(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},f(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||z(`Demo`,!0),n||z(`CodeBlock`,!0),o||z(`PropsTable`,!0),i||z(`DataAttributesTable`,!0),r||z(`CssVarsTable`,!0),m(h,{children:[p(a,{preview:p(I,{}),title:`BasicAutocomplete.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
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
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:[`Import the `,p(t.code,{children:`Autocomplete`}),` namespace and compose the parts:`]}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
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
`,p(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,p(t.h3,{id:`root`,children:`Root`}),`
`,p(t.p,{children:`Groups all parts of the autocomplete. Doesn't render its own HTML element.`}),`
`,p(o,{rows:[{name:`items`,type:`readonly ItemValue[] | readonly Group<ItemValue>[]`,description:`The items to be displayed and filtered in the suggestion list.`},{name:`filteredItems`,type:`readonly ItemValue[] | readonly Group<ItemValue>[]`,description:`Externally filtered items to display instead of internal filtering.`},{name:`mode`,type:`'list' | 'both' | 'inline' | 'none'`,defaultValue:`'list'`,description:`Controls list filtering and temporary inline completion on keyboard highlight.`},{name:`value`,type:`string`,description:`Controlled input value.`},{name:`defaultValue`,type:`string`,description:`Uncontrolled initial input value.`},{name:`onValueChange`,type:`(value: string, eventDetails: AutocompleteRoot.ChangeEventDetails) => void`,description:`Event handler called when the input value changes.`},{name:`open`,type:`boolean`,description:`Controlled open state of the popup.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Uncontrolled initial open state.`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: AutocompleteRoot.OpenChangeEventDetails) => void`,description:`Callback fired when the popup opens or closes.`},{name:`openOnInputClick`,type:`boolean`,defaultValue:`false`,description:`Whether clicking the input opens the popup.`},{name:`autoHighlight`,type:`boolean | 'always'`,defaultValue:`false`,description:`Whether the first matching item is highlighted automatically.`},{name:`keepHighlight`,type:`boolean`,defaultValue:`false`,description:`Whether the highlighted item is preserved when the pointer leaves the list.`},{name:`submitOnItemClick`,type:`boolean`,defaultValue:`false`,description:`Whether clicking an item submits the owning form.`},{name:`itemToStringValue`,type:`(itemValue: ItemValue) => string`,description:`Converts an object item value to a string for display and form submission.`},{name:`inline`,type:`boolean`,defaultValue:`false`,description:`Whether the list is rendered inline without a popup.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the autocomplete ignores user interaction.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Whether the user is prevented from editing the value.`}]}),`
`,p(t.h3,{id:`input-trigger`,children:`Input & Trigger`}),`
`,p(t.p,{children:`The autocomplete input and trigger expose popup, validation, and empty-list state attributes.`}),`
`,p(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding popup is open.`},{name:`data-pressed`,description:`Present when pressed.`},{name:`data-disabled`,description:`Present when disabled.`},{name:`data-readonly`,description:`Present when read-only.`},{name:`data-popup-side`,description:`Resolved side of the popup relative to its anchor.`},{name:`data-required`,description:`Present when required.`},{name:`data-list-empty`,description:`Present when the filtered items list is empty.`},{name:`data-valid / data-invalid / data-touched / data-dirty / data-filled / data-focused`,description:`Field states when wrapped in Field.Root.`}]}),`
`,p(t.h3,{id:`positioner`,children:`Positioner`}),`
`,p(t.p,{children:`Positions the suggestion popup against the input or anchor element.`}),`
`,p(r,{rows:[{name:`--anchor-width`,description:`The anchor element's width.`},{name:`--anchor-height`,description:`The anchor element's height.`},{name:`--available-width`,description:`Available width between the anchor and viewport edge.`},{name:`--available-height`,description:`Available height between the anchor and viewport edge.`},{name:`--transform-origin`,description:`Computed transform origin pointing toward the anchor.`}]}),`
`,p(t.h3,{id:`item`,children:`Item`}),`
`,p(t.p,{children:`An individual suggestion in the list.`}),`
`,p(i,{rows:[{name:`data-highlighted`,description:`Present when the item is highlighted.`},{name:`data-disabled`,description:`Present when the item is disabled.`}]})]})}function R(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(L,e)})):L(e)}function z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var B=e=>{let t=f();return n(t.DocPage,{routePath:`/components/autocomplete`,title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/autocomplete`,baseUiHref:`https://base-ui.com/react/components/autocomplete`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Input & Trigger`,slug:`input-trigger`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Item`,slug:`item`}],get children(){return n(R,e)}})},V={},H={title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,package:`@subf/ui/autocomplete`,baseUi:`https://base-ui.com/react/components/autocomplete`};export{B as default,H as frontmatter,V as route};