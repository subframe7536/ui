import{D as e,Et as t,F as n,G as r,H as i,M as a,R as o,Z as s,g as c,h as l,it as u,j as d,p as f,q as p,rt as m,w as h}from"./base-BHr6HL0H.js";import{i as g,n as _,r as v,t as y}from"./mdx-BO9lBY3V.js";import{n as b,t as x}from"./Toggle-Dtd5UAh2.js";import{a as S,i as C,r as w}from"./composite-DFf8pD4O.js";import{t as T}from"./controllable-value-DAEF4QX-.js";import{n as E}from"./direction-context-DBse4RG-.js";import{t as D}from"./event-details-bAch4_7V.js";import{t as O}from"./events-BaE3rkcC.js";import{t as k}from"./reasons-9a1L_1WR.js";import{i as A,n as j}from"./ToolbarRootContext-BrJGpw9I.js";var M=o(`<div>`),N=[],P=`button, [role="button"]`;function F(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function I(e){return e.disabled===!0||e.getAttribute(`aria-disabled`)===`true`||e.hasAttribute(`data-disabled`)}function L(e){return Array.from(e.querySelectorAll(P))}function R(i){let a=E(),o=A(),c=j(!0),h=()=>!!(i.disabled||o?.disabled()||c?.disabled()),g=()=>!!i.multiple,_=()=>i.loopFocus??!0,v=()=>i.orientation??`horizontal`,[y,x]=s(null),P=null,[R,z]=T({value:()=>i.value,defaultValue:()=>i.defaultValue??N,onChange:(e,t)=>{i.onValueChange?.(e,t)},equals:F}),B=(e,n,r)=>{let i=t(R),a;if(t(g)){if(a=i.slice(),n)a.includes(e)||a.push(e);else{let t=a.indexOf(e);t!==-1&&a.splice(t,1)}}else a=n?[e]:[];let o=r??D(k.none);z(a,o)},V=(e,n)=>{let r=L(e);if(r.length===0)return;if(t(h)){for(let e of r)e instanceof HTMLButtonElement&&e.disabled||e.setAttribute(`tabindex`,`-1`);return}let i;i=n&&r.includes(n)&&!I(n)?n:P&&r.includes(P)&&!I(P)?P:r.find(e=>!I(e)),P=i??null;for(let e of r)I(e)?e instanceof HTMLButtonElement&&e.disabled||e.setAttribute(`tabindex`,`-1`):e.setAttribute(`tabindex`,e===i?`0`:`-1`)};p(()=>({root:y(),isDisabled:h()}),({root:e})=>{if(!e||(V(e),typeof MutationObserver>`u`))return;let t=new MutationObserver(()=>{V(e)});return t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`disabled`,`aria-disabled`,`data-disabled`]}),()=>{t.disconnect()}});let H=e=>{let n=t(y);if(!n||t(h))return;let r=e.target;if(!(r instanceof Node))return;let i=L(n).find(e=>e===r||e.contains(r));i&&!I(i)&&V(n,i)},U=e=>{if(e.altKey||e.ctrlKey||e.metaKey||t(h))return;let n=S(e.key,{orientation:t(v),direction:t(a)});if(!n)return;let r=t(y);if(!r)return;let i=L(r);if(i.length===0)return;let o=i.map(e=>({element:()=>e,disabled:()=>I(e)})),s=e.target instanceof Node?e.target:document.activeElement,c=s?i.findIndex(e=>e===s||e.contains(s)):-1,l;if(l=n.type===`first`?w(o,!1):n.type===`last`?w(o,!0):C(o,c,n.delta,t(_)),l===-1||l===c)return;let u=i[l];u&&(e.preventDefault(),V(r,u),u.focus())},W=()=>({get disabled(){return h()},get multiple(){return g()},get orientation(){return v()}}),G={value:R,setGroupValue:B,disabled:h,loopFocus:_,orientation:v},K=u(i,`value`,`defaultValue`,`onValueChange`,`disabled`,`loopFocus`,`orientation`,`multiple`,`render`,`class`,`style`,`ref`,`onKeyDown`,`onFocusIn`),q=e=>{if(typeof i.render==`function`)return t(()=>i.render(e,W()));if(typeof i.render==`string`){let t=f(()=>i.render);return r(t,e)}var a=l(M);return n(a,e,!1),d(),a};return r(b,{value:G,get children(){return r(q,m({role:`group`,get"data-disabled"(){return h()?``:void 0},get"data-multiple"(){return g()?``:void 0},get"data-orientation"(){return v()}},K,{ref:[i.ref,e=>x(e)],get class(){return e(()=>typeof i.class==`function`)()?i.class(W()):i.class},get style(){return e(()=>typeof i.style==`function`)()?i.style(W()):i.style},get onKeyDown(){return O(i.onKeyDown,U)},get onFocusIn(){return O(i.onFocusIn,H)}}))}})}function z(){return r(R,{"aria-label":`Text alignment`,defaultValue:[`left`],class:`inline-flex rounded-md border border-neutral-300 bg-neutral-50 p-0.5 dark:border-neutral-700 dark:bg-neutral-900`,get children(){return r(i,{each:[`left`,`center`,`right`],children:e=>r(x,{value:e,class:`rounded px-3 py-1.5 text-sm font-medium capitalize text-neutral-700 transition-colors data-[pressed]:bg-neutral-900 data-[pressed]:text-white dark:text-neutral-200 dark:data-[pressed]:bg-neutral-100 dark:data-[pressed]:text-neutral-900`,children:e})})}})}var B=o(`<div class="flex flex-col items-center gap-2"><!$><!/><span class="text-xs text-neutral-500">Active: <!$><!/>`);function V(){let[t,n]=s([`bold`]);var i=l(B),o=i.firstChild,[u,d]=c(o.nextSibling),f=u.nextSibling,p=f.firstChild.nextSibling,[m,g]=c(p.nextSibling);return h(i,r(R,{multiple:!0,get value(){return t()},onValueChange:e=>n(e),"aria-label":`Text formatting`,class:`inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900`,get children(){return[r(x,{value:`bold`,"aria-label":`Bold`,class:`flex size-8 items-center justify-center rounded-md text-sm font-bold text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white`,children:`B`}),r(x,{value:`italic`,"aria-label":`Italic`,class:`flex size-8 items-center justify-center rounded-md text-sm italic text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white`,children:`I`}),r(x,{value:`underline`,"aria-label":`Underline`,class:`flex size-8 items-center justify-center rounded-md text-sm underline text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white`,children:`U`})]}}),u,d),h(f,a((()=>{var n=e(()=>t().length>0);return()=>n()?t().join(`, `):`none`})()),m,g),i}function H(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},g(),e.components),{CodeBlock:n,DataAttributesTable:r,Demo:i,PropsTable:a}=t;return i||W(`Demo`,!0),n||W(`CodeBlock`,!0),a||W(`PropsTable`,!0),r||W(`DataAttributesTable`,!0),v(y,{children:[_(i,{preview:_(z,{}),title:`ToggleGroup.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toggle } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ToggleGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ToggleGroupBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Text alignment"</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'left'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"left"</span><span class="__shiki_1zt9fc">>Left&#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"center"</span><span class="__shiki_1zt9fc">>Center&#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span><span class="__shiki_1zt9fc">>Right&#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'

export function ToggleGroupBasicDemo() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={['left']}>
      <Toggle value="left">Left</Toggle>
      <Toggle value="center">Center</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  )
}`,lang:`tsx`,title:`ToggleGroup.tsx`})}),`
`,_(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,v(t.p,{children:[`Import `,_(t.code,{children:`ToggleGroup`}),` and wrap a set of `,_(t.code,{children:`Toggle`}),` buttons:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toggle } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ToggleGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle-group'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"left"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"center"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"right"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'

export default () => (
  <ToggleGroup>
    <Toggle value="left" />
    <Toggle value="center" />
    <Toggle value="right" />
  </ToggleGroup>
)`,lang:`tsx`,title:`Anatomy`}),`
`,_(t.h2,{id:`examples`,children:`Examples`}),`
`,_(t.h3,{id:`multiple`,children:`Multiple`}),`
`,v(t.p,{children:[`Add the `,_(t.code,{children:`multiple`}),` prop to allow pressing more than one toggle at a time.`]}),`
`,_(i,{preview:_(V,{}),title:`ToggleGroupMultiple.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toggle } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ToggleGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ToggleGroupMultipleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">formats</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setFormats</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>>([</span><span class="__shiki_141hbl">'bold'</span><span class="__shiki_1zt9fc">])</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToggleGroup</span></span>
<span class="line"><span class="__shiki_29s5v0">        multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">formats</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setFormats</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Text formatting"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"bold"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Bold"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-8 items-center justify-center rounded-md text-sm font-bold text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          B</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"italic"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Italic"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-8 items-center justify-center rounded-md text-sm italic text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          I</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toggle</span></span>
<span class="line"><span class="__shiki_29s5v0">          value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"underline"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Underline"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-8 items-center justify-center rounded-md text-sm underline text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          U</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Active: </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">formats</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_27bdsv"> formats</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">join</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">', '</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'
import { createSignal } from 'solid-js'

export function ToggleGroupMultipleDemo() {
  const [formats, setFormats] = createSignal<Array<string>>(['bold'])

  return (
    <div class="flex flex-col items-center gap-2">
      <ToggleGroup
        multiple
        value={formats()}
        onValueChange={(next) => setFormats(next)}
        aria-label="Text formatting"
        class="inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <Toggle
          value="bold"
          aria-label="Bold"
          class="flex size-8 items-center justify-center rounded-md text-sm font-bold text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"
        >
          B
        </Toggle>
        <Toggle
          value="italic"
          aria-label="Italic"
          class="flex size-8 items-center justify-center rounded-md text-sm italic text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"
        >
          I
        </Toggle>
        <Toggle
          value="underline"
          aria-label="Underline"
          class="flex size-8 items-center justify-center rounded-md text-sm underline text-neutral-700 data-[pressed]:bg-white data-[pressed]:text-neutral-950 data-[pressed]:shadow-sm dark:text-neutral-300 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white"
        >
          U
        </Toggle>
      </ToggleGroup>
      <span class="text-xs text-neutral-500">
        Active: {formats().length > 0 ? formats().join(', ') : 'none'}
      </span>
    </div>
  )
}`,lang:`tsx`,title:`ToggleGroupMultiple.tsx`})}),`
`,_(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,_(t.h3,{id:`toggle-group`,children:`ToggleGroup`}),`
`,v(t.p,{children:[`Provides shared selection state and roving keyboard focus to a series of toggle buttons. Renders a `,_(t.code,{children:`<div>`}),` element with `,_(t.code,{children:`role="group"`}),`.`]}),`
`,_(a,{rows:[{name:`value`,type:`readonly Value[]`,description:`Controlled array of values of all pressed toggle buttons.`},{name:`defaultValue`,type:`readonly Value[]`,description:`Initial uncontrolled array of pressed toggle values.`},{name:`onValueChange`,type:`(groupValue: Value[], eventDetails: ToggleGroup.ChangeEventDetails) => void`,description:`Callback fired when the pressed states of the toggle group change.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:"When `true`, multiple toggles can be pressed simultaneously. When `false`, only one can be pressed."},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Whether the toggle group and all child toggles ignore user interaction.`},{name:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Layout and arrow-key navigation axis.`},{name:`loopFocus`,type:`boolean`,defaultValue:`true`,description:`Loops keyboard focus back to the first item when reaching the end of the list.`},{name:`render`,type:`ComponentRenderProp<ToggleGroup.Props<Value>, ToggleGroup.State>`,description:"Replaces the default `<div>` element with a custom tag or render callback."},{name:`class`,type:`ClassValue | ((state: ToggleGroup.State) => ClassValue)`,description:"CSS class value or function receiving `{ disabled, multiple, orientation }`."},{name:`style`,type:`JSX.CSSProperties | string | ((state: ToggleGroup.State) => JSX.CSSProperties | string)`,description:`Inline style object, string, or function receiving component state.`}]}),`
`,_(r,{rows:[{name:`data-disabled`,description:`Present when the toggle group is disabled.`},{name:`data-multiple`,description:`Present when multiple buttons can be pressed at the same time.`},{name:`data-orientation`,description:"Indicates the orientation of the toggle group (`'horizontal' | 'vertical'`)."}]})]})}function U(e={}){let{wrapper:t}=Object.assign({},g(),e.components);return t?_(t,Object.assign({},e,{children:_(H,e)})):H(e)}function W(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var G=e=>{let t=g();return r(t.DocPage,{routePath:`/components/toggle-group`,title:`Toggle Group`,description:`Provides shared selection state and roving keyboard focus for a series of toggle buttons.`,section:`Components`,packagePath:`@subf/ui/toggle-group`,baseUiHref:`https://base-ui.com/react/components/toggle-group`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Multiple`,slug:`multiple`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`ToggleGroup`,slug:`toggle-group`}],get children(){return r(U,e)}})},K={},q={title:`Toggle Group`,description:`Provides shared selection state and roving keyboard focus for a series of toggle buttons.`,section:`Components`,package:`@subf/ui/toggle-group`,baseUi:`https://base-ui.com/react/components/toggle-group`};export{G as default,q as frontmatter,K as route};