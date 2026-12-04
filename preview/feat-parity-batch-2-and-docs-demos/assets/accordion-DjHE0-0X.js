import{D as e,Et as t,F as n,G as r,H as i,M as a,R as o,Z as s,h as c,it as l,j as u,p as d,q as f,rt as p,w as m}from"./base-BR8VIg1r.js";import{i as h,n as g,r as _,t as v}from"./mdx-CJGk-9D5.js";import{t as y}from"./create-context-provider-BznrOIJe.js";import{n as b,t as x}from"./composite-KwtK8AcB.js";import{t as S}from"./controllable-value-B-taN2F9.js";import{n as C}from"./direction-context-Dpf02AeE.js";import{a as w,i as T,n as E,o as D,r as O}from"./CollapsiblePanel-ibPOrIX_.js";import{r as k}from"./utils-D01x0eNl.js";import{n as A,t as j}from"./button-behavior-B7VzTS-w.js";import{t as M}from"./events-P4Pi-JVt.js";var[N,P,F]=y(`AccordionRoot`),ee=o(`<div>`),I=Object.freeze([]);function L(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function R(i){let a=C(),o=!1;f(()=>!!i.hiddenUntilFound&&i.keepMounted===!1,e=>{e&&!o&&(o=!0,console.warn("Base UI: The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed."))});let s=()=>!!i.disabled,m=()=>!!i.hiddenUntilFound,h=()=>!!i.keepMounted,g=()=>!!i.multiple,_=()=>i.loopFocus??!0,v=()=>i.orientation??`vertical`,[y,w]=S({value:()=>i.value,defaultValue:()=>i.defaultValue??I,onChange:(e,t)=>{i.onValueChange?.(e,t)},equals:L}),T=b(),E=x({orientation:v,direction:a,loop:_}),D=e=>T.items().indexOf(e),O=e=>{let n=t(E.items).indexOf(e);n!==-1&&E.setActiveIndex(n)},k=e=>!t(s)&&E.handleKeyDown(e),A=(e,n,r)=>{let i=t(y),a;a=t(g)?n?i.includes(e)?i:[...i,e]:i.filter(t=>t!==e):n?[e]:[],w(a,r)},j=()=>({value:y(),disabled:s(),orientation:v()}),M={disabled:s,handleValueChange:A,hiddenUntilFound:m,keepMounted:h,orientation:v,state:j,value:y,registerItem:T.registerItem,getItemIndex:D,registerTrigger:E.registerItem,focusTriggerItem:O,handleTriggerKeyDown:k},P=l(i,`render`,`class`,`style`,`value`,`defaultValue`,`disabled`,`hiddenUntilFound`,`keepMounted`,`loopFocus`,`onValueChange`,`multiple`,`orientation`),F=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,new Proxy({},{get:(e,t)=>j()[t]})));if(typeof i.render==`string`){let t=d(()=>i.render);return r(t,e)}var a=c(ee);return n(a,e,!1),u(),a};return r(N,{value:M,get children(){return r(F,p({get"data-disabled"(){return s()?``:void 0},get"data-orientation"(){return v()}},P,{get class(){return e(()=>typeof i.class==`function`)()?i.class(j()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(j()):i.style}}))}})}var[z,B,te]=y(`AccordionItem`),V=o(`<div>`);function H(i){let a=P(),o=k(void 0,`accordion-item`),m=()=>i.value===void 0?o():i.value,h=()=>!!(i.disabled||a.disabled()),g=()=>a.value().includes(m()),[_,v]=s(null),y={element:()=>_()??void 0,disabled:h};f(_,e=>{if(e)return a.registerItem(y)});let b=()=>a.getItemIndex(y),x=w({open:g,defaultOpen:()=>!1,disabled:h,onOpenChange:(e,t)=>{i.onOpenChange?.(e,t),t.isCanceled||a.handleValueChange(m(),e,t)}}),S=k(void 0,`accordion-trigger`),[C,E]=s(void 0),D=()=>{let e=C();return e===null?void 0:e??S()},O=e=>{E(t=>e(t))},A=()=>({...a.state(),hidden:!g()&&!x.mounted(),index:b(),disabled:h(),open:g()}),j={defaultTriggerId:S,open:g,state:A,setTriggerId:O,triggerId:D},M=l(i,`render`,`class`,`style`,`ref`,`disabled`,`value`,`onOpenChange`),N=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,new Proxy({},{get:(e,t)=>A()[t]})));if(typeof i.render==`string`){let t=d(()=>i.render);return r(t,e)}var a=c(V);return n(a,e,!1),u(),a};return r(T,{value:x,get children(){return r(z,{value:j,get children(){return r(N,p({get"data-open"(){return g()?``:void 0},get"data-closed"(){return g()?void 0:``},get"data-disabled"(){return h()?``:void 0},get"data-orientation"(){return a.orientation()},get"data-index"(){return e(()=>b()>=0)()?String(b()):void 0},get"data-starting-style"(){return x.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return x.transitionStatus()===`ending`?``:void 0}},M,{ref:[i.ref,e=>v(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(A()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(A()):i.style}}))}})}})}var U=o(`<h3>`);function W(i){let a=B(),o=l(i,`render`,`class`,`style`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,new Proxy({},{get:(e,t)=>a.state()[t]})));if(typeof i.render==`string`){let t=d(()=>i.render);return r(t,e)}var o=c(U);return n(o,e,!1),u(),o},p({get"data-open"(){return a.state().open?``:void 0},get"data-closed"(){return a.state().open?void 0:``},get"data-disabled"(){return a.state().disabled?``:void 0},get"data-orientation"(){return a.state().orientation},get"data-index"(){return e(()=>a.state().index>=0)()?String(a.state().index):void 0}},o,{get class(){return e(()=>typeof i.class==`function`)()?i.class(a.state()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(a.state()):i.style}}))}var G=o(`<button>`);function K(i){let a=P(),o=B(),m=D(),h=()=>!!(i.disabled||m.disabled()),g=()=>A(i.nativeButton,i.render),[_,v]=s(null),y={element:()=>_()??void 0,disabled:h};f(_,e=>{if(e)return a.registerTrigger(y)});let b=()=>typeof i.id==`string`&&i.id?i.id:void 0,x=()=>b()??o.defaultTriggerId();f(b,e=>(o.setTriggerId(t=>e??(t===null?void 0:t)),()=>{o.setTriggerId(t=>t===e?null:t)}));let S=j({disabled:h,nativeButton:g,tabIndex:()=>typeof i.tabindex==`number`||typeof i.tabindex==`string`?i.tabindex:void 0,type:()=>i.type===`button`||i.type===`submit`||i.type===`reset`?i.type:void 0}),C=()=>({...o.state(),disabled:h()}),w=l(i,`render`,`class`,`style`,`ref`,`id`,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onFocus`,`onKeyDown`,`onKeyUp`,`onMouseUp`);return r(e=>{if(typeof i.render==`function`)return t(()=>i.render(e,new Proxy({},{get:(e,t)=>C()[t]})));if(typeof i.render==`string`){let t=d(()=>i.render);return r(t,e)}var a=c(G);return n(a,e,!1),u(),a},p({get id(){return x()},get type(){return S.type()},get disabled(){return S.disabled()},get role(){return S.role()},get tabindex(){return S.tabIndex()},get"aria-disabled"(){return S.ariaDisabled()},get"aria-controls"(){return e(()=>!!m.open())()?m.panelId():void 0},get"aria-expanded"(){return m.open()?`true`:`false`},get"data-panel-open"(){return m.open()?``:void 0},get"data-disabled"(){return S.dataDisabled()},get"data-orientation"(){return o.state().orientation},get"data-index"(){return e(()=>o.state().index>=0)()?String(o.state().index):void 0},get"data-starting-style"(){return m.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return m.transitionStatus()===`ending`?``:void 0}},w,{ref:[i.ref,e=>v(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(C()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(C()):i.style},get onMouseUp(){return e(()=>!!i.onMouseUp)()?M(i.onMouseUp,()=>{}):void 0},get onClick(){return M(i.onClick,e=>{S.handleClick(e,e=>m.handleTrigger(e))})},get onFocus(){return M(i.onFocus,()=>{a.focusTriggerItem(y)})},get onKeyDown(){return M(i.onKeyDown,e=>{a.handleTriggerKeyDown(e)||S.handleKeyDown(e)})},get onKeyUp(){return M(i.onKeyUp,S.handleKeyUp)}}))}var q=`--accordion-panel-height`,J=`--accordion-panel-width`,Y=o(`<div>`);function X(i){let a=P(),o=B(),s=D(),f=()=>i.hiddenUntilFound??a.hiddenUntilFound(),m=E({context:s,id:()=>typeof i.id==`string`?i.id:void 0,hiddenUntilFound:f,keepMounted:()=>i.keepMounted??a.keepMounted()}),h=()=>({...o.state(),transitionStatus:s.transitionStatus()}),g=()=>O(q,J,m.dimensions(),i.style,h()),_=l(i,`render`,`class`,`style`,`ref`,`id`,`hiddenUntilFound`,`keepMounted`),v=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,new Proxy({},{get:(e,t)=>h()[t]})));if(typeof i.render==`string`){let t=d(()=>i.render);return r(t,e)}var a=c(Y);return n(a,e,!1),u(),a};return e(()=>e(()=>!!m.shouldRender())()?r(v,p({get id(){return m.panelId()},role:`region`,get"aria-labelledby"(){return o.triggerId()},get hidden(){return e(()=>!!m.isHidden())()?!f()||`until-found`:void 0},get"data-open"(){return s.open()?``:void 0},get"data-closed"(){return s.open()?void 0:``},get"data-disabled"(){return o.state().disabled?``:void 0},get"data-orientation"(){return o.state().orientation},get"data-index"(){return e(()=>o.state().index>=0)()?String(o.state().index):void 0},get"data-starting-style"(){return s.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return s.transitionStatus()===`ending`?``:void 0}},_,{ref:[i.ref,e=>m.setPanelEl(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(h()):i.class},get style(){return g()}})):void 0)}var Z=[{value:`what`,title:`What is @subf/ui?`,content:`An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.`},{value:`styling`,title:`How do I style components?`,content:`Use Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.`},{value:`a11y`,title:`Is keyboard navigation built in?`,content:`Yes. Arrow keys, Home/End, and ARIA attributes are managed automatically.`}];function ne(){return r(R,{defaultValue:[`what`],class:`w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950`,get children(){return r(i,{each:Z,children:e=>r(H,{get value(){return e.value},get children(){return[r(W,{get children(){return r(K,{class:`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900`,get children(){return e.title}})}}),r(X,{class:`px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300`,get children(){return e.content}})]}})})}})}var re=o(`<span>`),ie=o(`<span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&amp;]:rotate-180">`),ae=[{value:`what`,title:`What is @subf/ui?`,content:`An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.`},{value:`styling`,title:`How do I style components?`,content:`Use UnoCSS, Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.`},{value:`a11y`,title:`Can multiple panels stay open?`,content:`Yes. Pass the multiple prop to Accordion.Root to open several panels at once.`}];function oe(){return r(R,{multiple:!0,defaultValue:[`what`,`styling`],class:`w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950`,get children(){return r(i,{each:ae,children:e=>r(H,{get value(){return e.value},get children(){return[r(W,{get children(){return r(K,{class:`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900`,get children(){return[(()=>{var t=c(re);return m(t,a(()=>e.title)),t})(),c(ie)]}})}}),r(X,{class:`px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300`,get children(){return e.content}})]}})})}})}var se=o(`<span>`),ce=o(`<span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&amp;]:rotate-180">`),le=[{value:`shipping`,title:`How long does shipping take?`,content:`Standard orders arrive within 3 to 5 business days with live tracking updates.`},{value:`returns`,title:`What is the return policy?`,content:`Items can be returned within 30 days of delivery with no restocking fee on unopened packages.`},{value:`support`,title:`How can I contact support?`,content:`Reach out anytime through the help center or email support@example.com.`}];function ue(){return r(R,{hiddenUntilFound:!0,class:`w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950`,get children(){return r(i,{each:le,children:e=>r(H,{get value(){return e.value},get children(){return[r(W,{get children(){return r(K,{class:`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900`,get children(){return[(()=>{var t=c(se);return m(t,a(()=>e.title)),t})(),c(ce)]}})}}),r(X,{class:`px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300`,get children(){return e.content}})]}})})}})}function Q(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,kbd:`kbd`,p:`p`},h(),e.components),{CodeBlock:n,CssVarsTable:r,DataAttributesTable:i,Demo:a,PropsTable:o}=t;return a||$(`Demo`,!0),n||$(`CodeBlock`,!0),o||$(`PropsTable`,!0),i||$(`DataAttributesTable`,!0),r||$(`CssVarsTable`,!0),_(v,{children:[g(a,{preview:g(ne,{}),title:`Accordion.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'what'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"what"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">>What is @subf/ui?&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">>An unstyled SolidJS 2.0 UI primitive library.&#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Accordion } from '@subf/ui/accordion'

export function AccordionBasicDemo() {
  return (
    <Accordion.Root defaultValue={['what']}>
      <Accordion.Item value="what">
        <Accordion.Header>
          <Accordion.Trigger>What is @subf/ui?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>An unstyled SolidJS 2.0 UI primitive library.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}`,lang:`tsx`,title:`Accordion.tsx`})}),`
`,g(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,g(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Accordion } from '@subf/ui/accordion'

export default () => (
  <Accordion.Root>
    <Accordion.Item>
      <Accordion.Header>
        <Accordion.Trigger />
      </Accordion.Header>
      <Accordion.Panel />
    </Accordion.Item>
  </Accordion.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,g(t.h2,{id:`examples`,children:`Examples`}),`
`,g(t.h3,{id:`open-multiple-panels`,children:`Open multiple panels`}),`
`,_(t.p,{children:[`Set `,g(t.code,{children:`multiple`}),` on `,g(t.code,{children:`Accordion.Root`}),` to allow several panels to stay open at the same time.`]}),`
`,g(a,{preview:g(oe,{}),title:`AccordionMultiple.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'what'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'What is @subf/ui?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content:</span></span>
<span class="line"><span class="__shiki_141hbl">      'An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'styling'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'How do I style components?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Use UnoCSS, Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'a11y'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Can multiple panels stay open?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Yes. Pass the multiple prop to Accordion.Root to open several panels at once.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionMultipleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">      defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'what'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'styling'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&#x26;]:rotate-180"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item.content</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const ITEMS = [
  {
    value: 'what',
    title: 'What is @subf/ui?',
    content:
      'An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.',
  },
  {
    value: 'styling',
    title: 'How do I style components?',
    content:
      'Use UnoCSS, Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.',
  },
  {
    value: 'a11y',
    title: 'Can multiple panels stay open?',
    content: 'Yes. Pass the multiple prop to Accordion.Root to open several panels at once.',
  },
]

export function AccordionMultipleDemo() {
  return (
    <Accordion.Root
      multiple
      defaultValue={['what', 'styling']}
      class="w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <For each={ITEMS}>
        {(item) => (
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger class="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
                <span>{item.title}</span>
                <span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel class="px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300">
              {item.content}
            </Accordion.Panel>
          </Accordion.Item>
        )}
      </For>
    </Accordion.Root>
  )
}`,lang:`tsx`,title:`AccordionMultiple.tsx`})}),`
`,g(t.h3,{id:`hidden-until-found`,children:`Hidden until found`}),`
`,_(t.p,{children:[`The `,g(t.code,{children:`hiddenUntilFound`}),` prop hides closed panels with `,g(t.code,{children:`hidden="until-found"`}),` so the browser's built-in find-in-page (`,g(t.kbd,{children:`Ctrl`}),`+`,g(t.kbd,{children:`F`}),` / `,g(t.kbd,{children:`Cmd`}),`+`,g(t.kbd,{children:`F`}),`) can search their contents and automatically open the matching panel. Try searching for "restocking" on this page.`]}),`
`,g(a,{preview:g(ue,{}),title:`AccordionHiddenUntilFound.tsx`,children:g(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'shipping'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'How long does shipping take?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Standard orders arrive within 3 to 5 business days with live tracking updates.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'returns'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'What is the return policy?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content:</span></span>
<span class="line"><span class="__shiki_141hbl">      'Items can be returned within 30 days of delivery with no restocking fee on unopened packages.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'support'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'How can I contact support?'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    content: </span><span class="__shiki_141hbl">'Reach out anytime through the help center or email support@example.com.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionHiddenUntilFoundDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      hiddenUntilFound</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&#x26;]:rotate-180"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item.content</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const ITEMS = [
  {
    value: 'shipping',
    title: 'How long does shipping take?',
    content: 'Standard orders arrive within 3 to 5 business days with live tracking updates.',
  },
  {
    value: 'returns',
    title: 'What is the return policy?',
    content:
      'Items can be returned within 30 days of delivery with no restocking fee on unopened packages.',
  },
  {
    value: 'support',
    title: 'How can I contact support?',
    content: 'Reach out anytime through the help center or email support@example.com.',
  },
]

export function AccordionHiddenUntilFoundDemo() {
  return (
    <Accordion.Root
      hiddenUntilFound
      class="w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <For each={ITEMS}>
        {(item) => (
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger class="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
                <span>{item.title}</span>
                <span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel class="px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300">
              {item.content}
            </Accordion.Panel>
          </Accordion.Item>
        )}
      </For>
    </Accordion.Root>
  )
}`,lang:`tsx`,title:`AccordionHiddenUntilFound.tsx`})}),`
`,g(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,g(t.h3,{id:`root`,children:`Root`}),`
`,_(t.p,{children:[`Groups all parts of the accordion. Renders a `,g(t.code,{children:`<div>`}),` element.`]}),`
`,g(o,{rows:[{name:`value`,type:`AccordionValue<Value>`,description:`Controlled array of open item values.`},{name:`defaultValue`,type:`AccordionValue<Value>`,description:`Initial uncontrolled array of open item values.`},{name:`onValueChange`,type:`(value: AccordionValue<Value>, eventDetails: AccordionRootChangeEventDetails) => void`,description:`Event handler called when an accordion item is expanded or collapsed.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Whether multiple accordion items can be open at the same time.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the accordion should ignore user interaction.`},{name:`orientation`,type:`'vertical' | 'horizontal'`,defaultValue:`'vertical'`,description:`Visual and arrow-key navigation orientation of the accordion.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Loops keyboard focus back to the first item when reaching the end of the list.`},{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Keeps accordion panels mounted in the DOM while closed (ignored when hiddenUntilFound is used).`},{name:`hiddenUntilFound`,type:`boolean`,defaultValue:`false`,description:`Uses hidden="until-found" so browser find-in-page can reveal closed panels. Overrides keepMounted.`},{name:`render`,type:`ComponentRenderProp<AccordionRoot.Props<Value>, AccordionRoot.State<Value>>`,description:"Replaces the default `<div>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: AccordionRoot.State<Value>) => ClassValue)`,description:"CSS class value or function receiving `{ value, disabled, orientation }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: AccordionRoot.State<Value>) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,g(i,{rows:[{name:`data-disabled`,description:`Present when the accordion is disabled.`},{name:`data-orientation`,description:"Indicates the orientation of the accordion (`'vertical' | 'horizontal'`)."}]}),`
`,g(t.h3,{id:`item`,children:`Item`}),`
`,_(t.p,{children:[`Groups an accordion header with its corresponding panel. Renders a `,g(t.code,{children:`<div>`}),` element.`]}),`
`,g(o,{rows:[{name:`value`,type:`any`,description:`Unique value identifying this accordion item. Automatically generated if omitted.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the accordion item should ignore user interaction.`},{name:`onOpenChange`,type:`(open: boolean, eventDetails: AccordionItem.ChangeEventDetails) => void`,description:`Event handler called when this item panel is opened or closed.`},{name:`render`,type:`ComponentRenderProp<AccordionItem.Props, AccordionItem.State>`,description:"Replaces the default `<div>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: AccordionItem.State) => ClassValue)`,description:"CSS class value or function receiving `{ value, disabled, orientation, hidden, index, open }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: AccordionItem.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,g(i,{rows:[{name:`data-open`,description:`Present when the accordion item is open.`},{name:`data-closed`,description:`Present when the accordion item is closed.`},{name:`data-disabled`,description:`Present when the accordion item is disabled.`},{name:`data-orientation`,description:"Indicates the orientation of the accordion (`'vertical' | 'horizontal'`)."},{name:`data-index`,description:`Indicates the zero-based index of the accordion item.`},{name:`data-starting-style`,description:`Present when the item begins animating in.`},{name:`data-ending-style`,description:`Present when the item is animating out.`}]}),`
`,g(t.h3,{id:`header`,children:`Header`}),`
`,_(t.p,{children:[`A heading that labels the corresponding panel. Renders an `,g(t.code,{children:`<h3>`}),` element.`]}),`
`,g(o,{rows:[{name:`render`,type:`ComponentRenderProp<AccordionHeader.Props, AccordionHeader.State>`,description:"Replaces the default `<h3>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: AccordionHeader.State) => ClassValue)`,description:"CSS class value or function receiving `{ value, disabled, orientation, hidden, index, open }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: AccordionHeader.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,g(i,{rows:[{name:`data-open`,description:`Present when the accordion item is open.`},{name:`data-closed`,description:`Present when the accordion item is closed.`},{name:`data-disabled`,description:`Present when the accordion item is disabled.`},{name:`data-orientation`,description:"Indicates the orientation of the accordion (`'vertical' | 'horizontal'`)."},{name:`data-index`,description:`Indicates the zero-based index of the accordion item.`}]}),`
`,g(t.h3,{id:`trigger`,children:`Trigger`}),`
`,_(t.p,{children:[`A button that opens and closes the corresponding panel. Renders a `,g(t.code,{children:`<button>`}),` element.`]}),`
`,g(o,{rows:[{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the trigger should ignore user interaction.`},{name:`nativeButton`,type:`boolean`,defaultValue:`true`,description:"Whether the rendered element is a native `<button>`. Automatically false for non-button tag strings."},{name:`render`,type:`ComponentRenderProp<AccordionTrigger.Props, AccordionTrigger.State>`,description:"Replaces the default `<button>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: AccordionTrigger.State) => ClassValue)`,description:"CSS class value or function receiving `{ value, disabled, orientation, hidden, index, open }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: AccordionTrigger.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,g(i,{rows:[{name:`data-panel-open`,description:`Present when the accordion panel is open.`},{name:`data-disabled`,description:`Present when the trigger or its accordion item is disabled.`},{name:`data-orientation`,description:"Indicates the orientation of the accordion (`'vertical' | 'horizontal'`)."},{name:`data-index`,description:`Indicates the zero-based index of the accordion item.`},{name:`data-starting-style`,description:`Present when the panel begins animating in.`},{name:`data-ending-style`,description:`Present when the panel is animating out.`}]}),`
`,g(t.h3,{id:`panel`,children:`Panel`}),`
`,_(t.p,{children:[`A collapsible panel with the accordion item contents. Renders a `,g(t.code,{children:`<div>`}),` element with `,g(t.code,{children:`role="region"`}),`.`]}),`
`,g(o,{rows:[{name:`keepMounted`,type:`boolean`,defaultValue:`false`,description:`Keeps the panel mounted in the DOM while closed. Overrides Accordion.Root keepMounted.`},{name:`hiddenUntilFound`,type:`boolean`,defaultValue:`false`,description:`Uses hidden="until-found" so browser find-in-page can reveal closed contents. Overrides Accordion.Root hiddenUntilFound.`},{name:`render`,type:`ComponentRenderProp<AccordionPanel.Props, AccordionPanel.State>`,description:"Replaces the default `<div>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: AccordionPanel.State) => ClassValue)`,description:"CSS class value or function receiving `{ value, disabled, orientation, hidden, index, open, transitionStatus }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: AccordionPanel.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,g(i,{rows:[{name:`data-open`,description:`Present when the accordion panel is open.`},{name:`data-closed`,description:`Present when the accordion panel is closed.`},{name:`data-disabled`,description:`Present when the accordion item is disabled.`},{name:`data-orientation`,description:"Indicates the orientation of the accordion (`'vertical' | 'horizontal'`)."},{name:`data-index`,description:`Indicates the zero-based index of the accordion item.`},{name:`data-starting-style`,description:`Present when the panel begins animating in.`},{name:`data-ending-style`,description:`Present when the panel is animating out.`}]}),`
`,g(r,{rows:[{name:`--accordion-panel-height`,description:`Measured height of the accordion panel.`},{name:`--accordion-panel-width`,description:`Measured width of the accordion panel.`}]})]})}function de(e={}){let{wrapper:t}=Object.assign({},h(),e.components);return t?g(t,Object.assign({},e,{children:g(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var fe=e=>{let t=h();return r(t.DocPage,{routePath:`/components/accordion`,title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/accordion`,baseUiHref:`https://base-ui.com/react/components/accordion`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Open multiple panels`,slug:`open-multiple-panels`},{depth:3,text:`Hidden until found`,slug:`hidden-until-found`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Panel`,slug:`panel`}],get children(){return r(de,e)}})},pe={},me={title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`,package:`@subf/ui/accordion`,baseUi:`https://base-ui.com/react/components/accordion`};export{fe as default,me as frontmatter,pe as route};