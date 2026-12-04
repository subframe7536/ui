import{D as e,Et as t,F as n,G as r,R as i,Z as a,at as o,h as s,it as c,j as l,p as u,q as d,rt as f}from"./base-BHr6HL0H.js";import{i as p,n as m,r as h,t as g}from"./mdx-DGXvCLax.js";import{r as _}from"./utils-Djdl5_kl.js";import{a as v,f as y,i as b,l as x,n as S,o as C,p as w,r as T,s as E,t as D}from"./MenuItem-1cDfg5LD.js";import{t as O}from"./event-details-bAch4_7V.js";import{t as k}from"./event-listener-DF01zb1S.js";import{t as A}from"./events-BaE3rkcC.js";import{t as j}from"./dom-C0Hnzuea.js";import{t as M}from"./reasons-9a1L_1WR.js";import{t as N}from"./Separator-C5zbrQ2p.js";function P(e,t,n=0){return{getBoundingClientRect(){return{x:e,y:t,top:t,left:e,right:e+n,bottom:t+n,width:n,height:n,toJSON(){return this}}}}}function F(e){let[t,n]=a(P(0,0)),i={anchor:t,setAnchor:n,actionsRef:{current:void 0},backdropRef:{current:void 0},positionerRef:{current:void 0},allowMouseUpTrigger:{current:!0},initialCursorPoint:{current:null},rootId:_(void 0,`context-menu-root`)};return r(y,{value:i,get children(){return r(C,{value:void 0,get children(){return r(v,e)}})}})}var I=i(`<div>`),L=500;function R(e,t){let n=O(e,t);return{...n,cancel:n.cancel,allowPropagation:n.allowPropagation,get isCanceled(){return n.isCanceled},get isPropagationAllowed(){return n.isPropagationAllowed},preventUnmountOnClose(){}}}function z(i){let p=w(),m=E(),[h,g]=a(),_=null,v,y,b=!1,S=null;function C(){v!==void 0&&(clearTimeout(v),v=void 0)}function T(){y!==void 0&&(clearTimeout(y),y=void 0)}o(()=>{C(),T(),S?.abort()});function D(e,t,n){let r=n.type.startsWith(`touch`)?10:0;p.initialCursorPoint.current={x:e,y:t},p.setAnchor({getBoundingClientRect(){return{x:e,y:t,top:t,left:e,right:e+r,bottom:t+r,width:r,height:r,toJSON(){return this}}}}),b=!1,p.actionsRef.current?.setOpen(!0,R(M.triggerPress,n)),T(),y=setTimeout(()=>{y=void 0,b=!0},L)}function O(e){if(t(m.disabled))return;p.allowMouseUpTrigger.current=!0,e.preventDefault(),e.stopPropagation(),D(e.clientX,e.clientY,e),S?.abort();let n=new AbortController;S=n,document.addEventListener(`mouseup`,e=>{if(p.allowMouseUpTrigger.current=!1,!b)return;T(),b=!1;let n=e.target;if(p.positionerRef.current&&n&&j(p.positionerRef.current,n))return;let r=t(p.rootId);r&&n&&x(n)===r||p.actionsRef.current?.setOpen(!1,R(M.cancelOpen,e))},{once:!0,signal:n.signal})}function N(){C(),_=null}function P(e){if(t(m.disabled)||(p.allowMouseUpTrigger.current=!1,e.touches.length!==1)){N();return}e.stopPropagation();let n=e.touches[0];n&&(_={x:n.clientX,y:n.clientY},C(),v=setTimeout(()=>{v=void 0,_&&D(_.x,_.y,e)},L))}function F(e){if(e.touches.length!==1)N();else if(v!==void 0&&_){let t=e.touches[0];if(!t)return;let n=Math.abs(t.clientX-_.x),r=Math.abs(t.clientY-_.y);(n>10||r>10)&&N()}}d(m.disabled,e=>{if(!e)return k(document,`contextmenu`,e=>{let n=e.target,r=t(h);(r&&n&&j(r,n)||p.backdropRef.current&&n&&j(p.backdropRef.current,n))&&e.preventDefault()})});let z=()=>({open:m.open()}),B=()=>{let e=typeof i.style==`function`?i.style(z()):i.style;return typeof e==`string`?`-webkit-touch-callout:none;${e}`:{"-webkit-touch-callout":`none`,...e}},V=c(i,`render`,`class`,`style`,`ref`,`onContextMenu`,`onTouchStart`,`onTouchMove`,`onTouchEnd`,`onTouchCancel`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,z()));if(typeof i.render==`string`){let t=u(()=>i.render);return r(t,e)}var a=s(I);return n(a,e,!1),l(),a},f({get"data-popup-open"(){return m.open()?``:void 0},get"data-pressed"(){return m.open()?``:void 0}},V,{ref:[i.ref,e=>g(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(z()):i.class},get style(){return B()},get onContextMenu(){return A(i.onContextMenu,O)},get onTouchStart(){return A(i.onTouchStart,P)},get onTouchMove(){return A(i.onTouchMove,F)},get onTouchEnd(){return A(i.onTouchEnd,N)},get onTouchCancel(){return A(i.onTouchCancel,N)}}))}function B(e){return r(T,e)}function V(){return r(F,{get children(){return[r(z,{class:`flex h-36 w-64 select-none items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-elevated)] text-sm text-[var(--fg-muted)]`,children:`Right click here`}),r(b,{get children(){return r(B,{class:`z-50 outline-none`,get children(){return r(S,{class:`min-w-44 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0`,get children(){return[r(D,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Add to Library`}),r(D,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Add to Playlist`}),r(N,{class:`my-1 h-px bg-[var(--border)]`}),r(D,{class:`flex cursor-default select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--bg-hover)]`,children:`Share`})]}})}})}})]}})}function H(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},p(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||W(`Demo`,!0),n||W(`CodeBlock`,!0),o||W(`PropsTable`,!0),i||W(`DataAttributesTable`,!0),r||W(`CssVarsTable`,!0),h(g,{children:[m(a,{preview:m(V,{}),title:`BasicContextMenu.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ContextMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/context-menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicContextMenuDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-36 w-64 select-none items-center justify-center rounded-xl border border-dashed"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Right click here</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"min-w-44 rounded-xl border bg-white p-1 shadow-md"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Library</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Add to Playlist</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"my-1 h-px bg-gray-200"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Share</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { ContextMenu } from '@subf/ui/context-menu'

export function BasicContextMenuDemo() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger class="flex h-36 w-64 select-none items-center justify-center rounded-xl border border-dashed">
        Right click here
      </ContextMenu.Trigger>

      <ContextMenu.Portal>
        <ContextMenu.Positioner class="z-50 outline-none">
          <ContextMenu.Popup class="min-w-44 rounded-xl border bg-white p-1 shadow-md">
            <ContextMenu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Add to Library
            </ContextMenu.Item>
            <ContextMenu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Add to Playlist
            </ContextMenu.Item>
            <ContextMenu.Separator class="my-1 h-px bg-gray-200" />
            <ContextMenu.Item class="rounded-lg px-2.5 py-1.5 text-sm data-[highlighted]:bg-gray-100">
              Share
            </ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  )
}`,lang:`tsx`,title:`BasicContextMenu.tsx`})}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ContextMenu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/context-menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.LinkItem</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.RadioItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ContextMenu.SubmenuTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">ContextMenu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { ContextMenu } from '@subf/ui/context-menu'

export default () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger />
    <ContextMenu.Portal>
      <ContextMenu.Backdrop />
      <ContextMenu.Positioner>
        <ContextMenu.Popup>
          <ContextMenu.Arrow />
          <ContextMenu.Item />
          <ContextMenu.LinkItem />
          <ContextMenu.Separator />
          <ContextMenu.Group>
            <ContextMenu.GroupLabel />
          </ContextMenu.Group>
          <ContextMenu.RadioGroup>
            <ContextMenu.RadioItem>
              <ContextMenu.RadioItemIndicator />
            </ContextMenu.RadioItem>
          </ContextMenu.RadioGroup>
          <ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItemIndicator />
          </ContextMenu.CheckboxItem>
          <ContextMenu.SubmenuRoot>
            <ContextMenu.SubmenuTrigger />
          </ContextMenu.SubmenuRoot>
        </ContextMenu.Popup>
      </ContextMenu.Positioner>
    </ContextMenu.Portal>
  </ContextMenu.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(t.p,{children:`Groups all parts of the context menu. Does not render its own HTML element.`}),`
`,m(o,{rows:[{name:`open`,type:`boolean`,description:`Whether the context menu is currently open (controlled).`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Whether the context menu is initially open (uncontrolled).`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: ContextMenuRootChangeEventDetails) => void`,description:`Event handler called when the context menu is opened or closed.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the context menu ignores right-click and long-press interactions.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Whether arrow-key navigation loops from the last item back to the first.`}]}),`
`,m(t.h3,{id:`trigger`,children:`Trigger`}),`
`,h(t.p,{children:[`An area that opens the menu on right click or touch long press (500ms). Renders a `,m(t.code,{children:`<div>`}),` element.`]}),`
`,m(i,{rows:[{name:`data-popup-open`,description:`Present when the corresponding context menu is open.`},{name:`data-pressed`,description:`Present when the corresponding context menu is open.`}]}),`
`,m(t.h3,{id:`positioner`,children:`Positioner`}),`
`,m(t.p,{children:`Positions the context menu popup against the pointer coordinates or a custom anchor.`}),`
`,m(r,{rows:[{name:`--anchor-width`,description:`Width of the anchor element.`},{name:`--anchor-height`,description:`Height of the anchor element.`},{name:`--available-width`,description:`Available width between anchor and viewport edge.`},{name:`--available-height`,description:`Available height between anchor and viewport edge.`},{name:`--transform-origin`,description:`Origin coordinates for scale/fade transitions.`},{name:`--positioner-width`,description:`Width of the positioner element.`},{name:`--positioner-height`,description:`Height of the positioner element.`}]})]})}function U(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(H,e)})):H(e)}function W(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var G=e=>{let t=p();return r(t.DocPage,{routePath:`/components/context-menu`,title:`Context Menu`,description:`A menu that appears at the pointer on right click or long press, supporting submenus, checkbox and radio items, and keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/context-menu`,baseUiHref:`https://base-ui.com/react/components/context-menu`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Positioner`,slug:`positioner`}],get children(){return r(U,e)}})},K={},q={title:`Context Menu`,description:`A menu that appears at the pointer on right click or long press, supporting submenus, checkbox and radio items, and keyboard navigation.`,section:`Components`,package:`@subf/ui/context-menu`,baseUi:`https://base-ui.com/react/components/context-menu`};export{G as default,q as frontmatter,K as route};