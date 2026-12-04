import{A as e,D as t,L as n,P as r,Tt as i,W as a,X as o,h as s,nt as c,p as l,q as u,rt as d}from"./base-Bq4O_UgX.js";import{i as f,n as p,r as m,t as h}from"./mdx-CyzlixBK.js";import{i as g,r as _}from"./composite-DkfoQjRu.js";import{n as v}from"./direction-context-pLxTgcbG.js";import{t as y}from"./events-DDdsM24r.js";import{t as b}from"./reasons-BpRis0U9.js";import{r as x}from"./utils-BiypGBTf.js";import{a as S,i as C,n as w,r as T,t as E,u as D}from"./MenuItem-Cgq4PMUp.js";import{t as O}from"./MenuTrigger-DGyGtbik.js";var k=n(`<div>`);function A(n){let f=v(),p=u(()=>n.orientation??`horizontal`),m=u(()=>n.loopFocus??!0),h=u(()=>n.modal??!0),S=u(()=>!!n.disabled),C=x(()=>n.id,`menubar`),[w,T]=o(void 0),[E,O]=o(!1),A={current:!1},j=new Set,M=new Map;function N(){return Array.from(M.values()).filter(e=>{let t=i(e.element);return!!(t&&t.isConnected)}).sort((e,t)=>{let n=i(e.element),r=i(t.element);if(!n||!r||n===r)return 0;let a=n.compareDocumentPosition(r);return a&Node.DOCUMENT_POSITION_FOLLOWING?-1:a&Node.DOCUMENT_POSITION_PRECEDING?1:0})}function P(e){let t=i(e.element);return t?(M.set(t,e),()=>{M.get(t)===e&&M.delete(t)}):()=>{}}function F(e,t,n){for(let r of M.values())r.menuKey!==e&&r.closeMenu(t,n)}function I(e,t,n,r){t?(j.add(e),F(e,b.siblingOpen,r),i(E)||O(!0)):(j.delete(e),j.size===0&&n!==b.siblingOpen&&n!==b.listNavigation&&O(!1))}function L(e,t,n,r){let a=N();if(a.length===0)return;let o=e?a.findIndex(t=>i(t.element)===e):-1,s=-1;if(s=t===`first`?_(a,!1):t===`last`?_(a,!0):g(a,o,t===`next`?1:-1,i(m)),s<0)return;let c=a[s],l=c?i(c.element):void 0;c&&l&&(l.focus(),n&&(F(c.menuKey,b.siblingOpen,r),c.openMenu(b.listNavigation,r)))}function R(e){if(i(S))return;let t=i(p),n=i(f)===`rtl`,r=t===`horizontal`?n?`ArrowLeft`:`ArrowRight`:`ArrowDown`,a=t===`horizontal`?n?`ArrowRight`:`ArrowLeft`:`ArrowUp`,o;if(e.key===r?o=`next`:e.key===a?o=`prev`:e.key===`Home`?o=`first`:e.key===`End`&&(o=`last`),!o)return;let s=document.activeElement instanceof HTMLElement?document.activeElement:void 0,c=N();s&&c.some(e=>i(e.element)===s)&&(e.preventDefault(),L(s,o,i(E),e))}let z={modal:h,disabled:S,orientation:p,loopFocus:m,contentElement:w,setContentElement:T,hasSubmenuOpen:E,setHasSubmenuOpen:O,rootId:C,allowMouseUpTrigger:A,registerTrigger:P,navigateTriggers:L,onSubmenuOpenChange:I,closeOtherMenus:F},B=()=>({orientation:p(),modal:h(),hasSubmenuOpen:E()}),V=d(n,`orientation`,`loopFocus`,`modal`,`disabled`,`id`,`render`,`class`,`style`,`ref`,`onKeyDown`),H=t=>{if(typeof n.render==`function`)return i(()=>n.render(t,B()));if(typeof n.render==`string`){let e=l(()=>n.render);return a(e,t)}var o=s(k);return r(o,t,!1),e(),o};return a(D,{value:z,get children(){return a(H,c({role:`menubar`,get id(){return C()},get"aria-orientation"(){return p()},get"data-modal"(){return h()?``:void 0},get"data-orientation"(){return p()},get"data-has-submenu-open"(){return E()?``:void 0}},V,{ref:[n.ref,e=>T(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(B()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(B()):n.style},get onKeyDown(){return y(n.onKeyDown,R)}}))}})}function j(){return a(A,{class:`inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shadow-[var(--shadow-sm)]`,get children(){return[a(S,{get children(){return[a(O,{class:`inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-[var(--fg)] outline-none hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)]`,children:`File`}),a(C,{get children(){return a(T,{sideOffset:6,align:`start`,class:`z-50 outline-none`,get children(){return a(w,{class:`min-w-40 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]`,get children(){return[a(E,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`New`}),a(E,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Open`}),a(E,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Save`})]}})}})}})]}}),a(S,{get children(){return[a(O,{class:`inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-sm font-medium text-[var(--fg)] outline-none hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)]`,children:`Edit`}),a(C,{get children(){return a(T,{sideOffset:6,align:`start`,class:`z-50 outline-none`,get children(){return a(w,{class:`min-w-40 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)]`,get children(){return[a(E,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Undo`}),a(E,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Redo`})]}})}})}})]}})]}})}function M(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},f(),e.components),{CodeBlock:n,DataAttributesTable:r,Demo:i,PropsTable:a}=t;return i||P(`Demo`,!0),n||P(`CodeBlock`,!0),a||P(`PropsTable`,!0),r||P(`DataAttributesTable`,!0),m(h,{children:[p(i,{preview:p(j,{}),title:`BasicMenubar.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menubar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menubar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicMenubarDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menubar</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center gap-1 rounded-xl border bg-white p-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 rounded-lg px-3 text-sm font-medium"</span><span class="__shiki_1zt9fc">>File&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-40 rounded-xl border bg-white p-1 shadow-md"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>New&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>Open&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>Save&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 rounded-lg px-3 text-sm font-medium"</span><span class="__shiki_1zt9fc">>Edit&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-40 rounded-xl border bg-white p-1 shadow-md"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>Undo&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm"</span><span class="__shiki_1zt9fc">>Redo&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menubar</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Menu } from '@subf/ui/menu'
import { Menubar } from '@subf/ui/menubar'

export function BasicMenubarDemo() {
  return (
    <Menubar class="inline-flex items-center gap-1 rounded-xl border bg-white p-1">
      <Menu.Root>
        <Menu.Trigger class="h-8 rounded-lg px-3 text-sm font-medium">File</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start">
            <Menu.Popup class="min-w-40 rounded-xl border bg-white p-1 shadow-md">
              <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm">New</Menu.Item>
              <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm">Open</Menu.Item>
              <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm">Save</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <Menu.Root>
        <Menu.Trigger class="h-8 rounded-lg px-3 text-sm font-medium">Edit</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start">
            <Menu.Popup class="min-w-40 rounded-xl border bg-white p-1 shadow-md">
              <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm">Undo</Menu.Item>
              <Menu.Item class="rounded-lg px-2.5 py-1.5 text-sm">Redo</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  )
}`,lang:`tsx`,title:`BasicMenubar.tsx`})}),`
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:[`Import `,p(t.code,{children:`Menubar`}),` alongside `,p(t.code,{children:`Menu`}),` and wrap your top-level `,p(t.code,{children:`Menu.Root`}),` items:`]}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menubar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menubar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Menubar</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Menubar</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Menu } from '@subf/ui/menu'
import { Menubar } from '@subf/ui/menubar'

export default () => (
  <Menubar>
    <Menu.Root>
      <Menu.Trigger />
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.Item />
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  </Menubar>
)`,lang:`tsx`,title:`Anatomy`}),`
`,p(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,p(t.h3,{id:`menubar`,children:`Menubar`}),`
`,m(t.p,{children:[`The container for menus. Renders a `,p(t.code,{children:`<div>`}),` element with `,p(t.code,{children:`role="menubar"`}),`.`]}),`
`,p(a,{rows:[{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Whether menus opened from the menubar enter a modal state.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the entire menubar ignores user interaction.`},{name:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Orientation of the menubar controlling arrow-key navigation.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Whether arrow-key focus wraps from the last trigger back to the first.`}]}),`
`,p(r,{rows:[{name:`data-modal`,description:`Present when the menubar is modal.`},{name:`data-orientation`,description:`Orientation of the menubar ('horizontal' | 'vertical').`},{name:`data-has-submenu-open`,description:`Present when any menu within the menubar is open.`}]})]})}function N(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(M,e)})):M(e)}function P(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var F=e=>{let t=f();return a(t.DocPage,{routePath:`/components/menubar`,title:`Menubar`,description:`A menu bar providing commands and options for your application, coordinating keyboard navigation and hover switching across menus.`,section:`Components`,packagePath:`@subf/ui/menubar`,baseUiHref:`https://base-ui.com/react/components/menubar`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Menubar`,slug:`menubar`}],get children(){return a(N,e)}})},I={},L={title:`Menubar`,description:`A menu bar providing commands and options for your application, coordinating keyboard navigation and hover switching across menus.`,section:`Components`,package:`@subf/ui/menubar`,baseUi:`https://base-ui.com/react/components/menubar`};export{F as default,L as frontmatter,I as route};