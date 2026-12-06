import{$ as e,D as t,Ot as n,Y as r,at as i,c as a,g as o,h as s,ot as c,q as l,st as u,w as d,z as f}from"./base-DkqqqTY3.js";import{i as p,n as m,r as h,t as g}from"./mdx-CNRsa41O.js";import{t as _}from"./createTypes-CDp_WRWC.js";import{t as v}from"./create-context-provider-dViKbuMc.js";import{t as y}from"./render-C4vmXNBA.js";import{t as b}from"./timeout-manager--tQO-Oak.js";import{t as x}from"./events-DBoLG75p.js";import{t as S}from"./transition-status-WneMpzbx.js";var[C,w,T]=v(`AvatarRoot`);function E(o){let{imageLoadingStatus:s}=w(),d=()=>o.delay??0,[f,p]=e(n(d)===0),m=b();r(d,e=>(e>0?m.start(e,()=>p(!0)):p(!0),()=>{m.clear()})),u(()=>m.clear());let h={get imageLoadingStatus(){return s()}},g=()=>s()!==`loaded`&&(d()===0||f()),_=c(o,`render`,`delay`,`class`,`style`,`ref`);return t(()=>t(()=>!!g())()?l(y,i({defaultTag:`span`,get render(){return o.render},state:h},_,{ref(e){var t=o.ref;typeof t==`function`||Array.isArray(t)?a(t,e):o.ref=e},get class(){return t(()=>typeof o.class==`function`)()?o.class(h):o.class},get style(){return t(()=>typeof o.style==`function`)()?o.style(h):o.style}})):void 0)}function D(n){let{setImageLoadingStatus:a}=w(),[o,s]=e(`idle`),[d,f]=e(),p=()=>!!n.keepMounted;r(()=>({enabled:!p(),src:typeof n.src==`string`?n.src:void 0,srcset:typeof n.srcset==`string`?n.srcset:void 0,sizes:typeof n.sizes==`string`?n.sizes:void 0,crossorigin:typeof n.crossorigin==`string`?n.crossorigin:void 0,referrerpolicy:typeof n.referrerpolicy==`string`?n.referrerpolicy:void 0}),({enabled:e,src:t,srcset:n,sizes:r,crossorigin:i,referrerpolicy:a})=>{if(!e)return;if(!t&&!n){s(`error`);return}if(typeof window>`u`||window.Image===void 0)return;let o=!0,c=new window.Image,l=e=>()=>{o&&s(e)};return s(`loading`),c.onload=l(`loaded`),c.onerror=l(`error`),a&&(c.referrerPolicy=a),c.crossOrigin=i===``?`anonymous`:i??null,r&&(c.sizes=r),n&&(c.srcset=n),t&&(c.src=t),c.complete&&s(c.naturalWidth>0?`loaded`:`error`),()=>{o=!1,c.onload=null,c.onerror=null}}),r(()=>({enabled:p(),image:d(),src:n.src,srcset:n.srcset,sizes:n.sizes,crossorigin:n.crossorigin,referrerpolicy:n.referrerpolicy,render:n.render}),({enabled:e,image:t})=>{e&&t&&(t.complete?s(t.naturalWidth>0?`loaded`:`error`):s(`loading`))}),r(o,e=>{e!==`idle`&&(n.onLoadingStatusChange?.(e),a(e))}),u(()=>{a(`idle`)});let m=S({open:()=>o()===`loaded`});r(d,e=>{if(e)return m.registerElement(e)});let h={get imageLoadingStatus(){return o()},get transitionStatus(){let e=m.transitionStatus();return p()&&e===`ending`?`idle`:e}},g=()=>p()||m.mounted(),_=c(n,`render`,`class`,`style`,`ref`,`onLoadingStatusChange`,`keepMounted`,`sizes`,`srcset`,`src`,`aria-hidden`,`onLoad`,`onError`),v=()=>{let e={};return n.sizes!==void 0&&(e.sizes=n.sizes),n.srcset!==void 0&&(e.srcset=n.srcset),n.src!==void 0&&(e.src=n.src),e};return t(()=>t(()=>!!g())()?l(y,i({defaultTag:`img`,get render(){return n.render},state:h},_,()=>v(),{ref:[n.ref,e=>f(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(h):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(h):n.style},get"data-loading"(){return p()&&o()===`loading`?``:void 0},get"data-error"(){return p()&&o()===`error`?``:void 0},get"data-starting-style"(){return m.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return!p()&&m.transitionStatus()===`ending`?``:void 0},get"aria-hidden"(){return t(()=>n[`aria-hidden`]!==void 0)()?n[`aria-hidden`]:p()&&o()!==`loaded`?`true`:void 0},get onLoad(){return x(n.onLoad,()=>{p()&&s(`loaded`)})},get onError(){return x(n.onError,()=>{p()&&s(`error`)})}})):void 0)}function O(n){let[r,o]=e(`idle`),s={get imageLoadingStatus(){return r()}},u={imageLoadingStatus:r,setImageLoadingStatus:o},d=c(n,`render`,`class`,`style`,`ref`);return l(C,{value:u,get children(){return l(y,i({defaultTag:`span`,get render(){return n.render},state:s},d,{ref(e){var t=n.ref;typeof t==`function`||Array.isArray(t)?a(t,e):n.ref=e},get class(){return t(()=>typeof n.class==`function`)()?n.class(s):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(s):n.style}}))}})}var k=f(`<div class="flex gap-4"><!$><!/><!$><!/>`);function A(){var e=s(k),t=e.firstChild,[n,r]=o(t.nextSibling),i=n.nextSibling,[a,c]=o(i.nextSibling);return d(e,l(O,{class:`inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white`,get children(){return[l(D,{src:`https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80`,width:`48`,height:`48`,class:`size-full object-cover`}),l(E,{delay:600,class:`flex size-full items-center justify-center text-sm`,children:`LT`})]}}),n,r),d(e,l(O,{class:`inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white`,children:`LT`}),a,c),e}var j=_(`# Avatar

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Fallback

Rendered when the image fails to load or when no image is provided.
Renders a \`<span>\` element.

**Fallback Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| delay | \`number\` | \`0\` | How long to wait before showing the fallback. Specified in milliseconds. |
| class | \`ClassValue \\| ((state: AvatarFallbackState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AvatarFallbackState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AvatarFallbackState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Image

The image to be displayed in the avatar.
Renders an \`<img>\` element.

**Image Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| onLoadingStatusChange | \`((status: ImageLoadingStatus) => void)\` | - | Callback fired when the loading status changes. |
| keepMounted | \`boolean\` | \`false\` | Whether the image element stays mounted and loads in place instead of being preloaded. Supports \`loading="lazy"\` and optimized image components. |
| class | \`ClassValue \\| ((state: AvatarImageState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AvatarImageState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AvatarImageState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Image Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-loading | - | Present while the image is loading. |
| data-error | - | Present when the image failed to load. |
| data-starting-style | - | Present when the image begins animating in. |
| data-ending-style | - | Present when the image is animating out. |

### Root

Displays a user's profile picture, initials, or fallback icon.
Renders a \`<span>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: AvatarRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AvatarRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AvatarRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |
`,[`Fallback`,`Image`,`Root`]);function M(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},p(),e.components),{CodeBlock:n,Demo:r}=t;return r||P(`Demo`,!0),n||P(`CodeBlock`,!0),h(g,{children:[m(r,{preview:m(A,{}),title:`Avatar.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AvatarBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-4"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Avatar.Image</span></span>
<span class="line"><span class="__shiki_29s5v0">          src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&#x26;h=128&#x26;dpr=2&#x26;q=80"</span></span>
<span class="line"><span class="__shiki_29s5v0">          width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"48"</span></span>
<span class="line"><span class="__shiki_29s5v0">          height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"48"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"size-full object-cover"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Avatar.Fallback</span><span class="__shiki_29s5v0"> delay</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">600</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-full items-center justify-center text-sm"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          LT</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Avatar.Fallback</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        LT</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Avatar } from '@subf/ui/avatar'

export function AvatarBasicDemo() {
  return (
    <div class="flex gap-4">
      <Avatar.Root class="inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white">
        <Avatar.Image
          src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
          width="48"
          height="48"
          class="size-full object-cover"
        />
        <Avatar.Fallback delay={600} class="flex size-full items-center justify-center text-sm">
          LT
        </Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root class="inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white">
        LT
      </Avatar.Root>
    </div>
  )
}`,lang:`tsx`,title:`Avatar.tsx`})}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,m(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Avatar.Image</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Avatar.Fallback</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Avatar } from '@subf/ui/avatar'

export default () => (
  <Avatar.Root>
    <Avatar.Image />
    <Avatar.Fallback />
  </Avatar.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`optimized-and-lazy-loaded-images`,children:`Optimized and lazy-loaded images`}),`
`,h(t.p,{children:[`By default, `,m(t.code,{children:`<Avatar.Image>`}),` preloads `,m(t.code,{children:`src`}),` and renders the image only once it has loaded. This doesn't compose with image optimizers or CDNs that transform the image URL, or with `,m(t.code,{children:`loading="lazy"`}),`.`]}),`
`,h(t.p,{children:[`Add the `,m(t.code,{children:`keepMounted`}),` prop to render the image element right away and let it load in place. Only the image that is actually displayed is requested:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> LazyAvatar</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Avatar.Fallback</span><span class="__shiki_1zt9fc">>LT&#x3C;/</span><span class="__shiki_xbrvme">Avatar.Fallback</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Avatar.Image</span></span>
<span class="line"><span class="__shiki_29s5v0">        keepMounted</span></span>
<span class="line"><span class="__shiki_29s5v0">        render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">img</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> src</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/avatar.png"</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">32</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">32</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> loading</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"lazy"</span><span class="__shiki_29s5v0"> alt</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Avatar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Avatar } from '@subf/ui/avatar'

export function LazyAvatar() {
  return (
    <Avatar.Root>
      <Avatar.Fallback>LT</Avatar.Fallback>
      <Avatar.Image
        keepMounted
        render={(props) => (
          <img {...props} src="/avatar.png" width={32} height={32} loading="lazy" alt="" />
        )}
      />
    </Avatar.Root>
  )
}`,lang:`tsx`,title:`Using a custom or lazy-loaded image`}),`
`,m(t.h3,{id:`stacking`,children:`Stacking`}),`
`,h(t.p,{children:[`With `,m(t.code,{children:`keepMounted`}),`, the image and the fallback are both present until the image loads. The image is hidden from assistive technology until then, so the fallback provides the accessible name on its own.`]}),`
`,h(t.p,{children:[`Stack the two in the same box, and place `,m(t.code,{children:`<Avatar.Image>`}),` after `,m(t.code,{children:`<Avatar.Fallback>`}),`. Both are positioned, so whichever comes later in the DOM paints on top. The fallback then shows through until the image covers it.`]}),`
`,h(t.p,{children:[`A loading image paints nothing, so the fallback shows through on its own. An image that failed to load paints a broken-image icon on top of it. Hide the image in either state with the `,m(t.code,{children:`data-loading`}),` and `,m(t.code,{children:`data-error`}),` attributes:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Root</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  position</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">relative</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Image</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_29s5v0">.Fallback</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  position</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">absolute</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1xjoh3">  inset</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Image</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-loading</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_29s5v0">.Image</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">data-error</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  visibility</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">hidden</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`.Root {
  position: relative;
}

.Image,
.Fallback {
  position: absolute;
  inset: 0;
}

.Image[data-loading],
.Image[data-error] {
  visibility: hidden;
}`,lang:`css`,title:`Stacked image and fallback`}),`
`,h(t.p,{children:[`Avoid `,m(t.code,{children:`display: none`}),` here: an element without a box never intersects the viewport, so `,m(t.code,{children:`loading="lazy"`}),` would never fetch the image. `,m(t.code,{children:`visibility`}),` and `,m(t.code,{children:`opacity`}),` both keep lazy loading working.`]}),`
`,m(t.h3,{id:`server-rendering`,children:`Server rendering`}),`
`,h(t.p,{children:[`With `,m(t.code,{children:`keepMounted`}),`, the image is part of the server-rendered HTML and starts loading before hydration. So is the fallback, which stays visible until hydration resolves the loading status. A cached image is displayed immediately, without an enter animation.`]}),`
`,m(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(j.Root,{}),`
`,m(t.h3,{id:`image`,children:`Image`}),`
`,m(j.Image,{}),`
`,m(t.h3,{id:`fallback`,children:`Fallback`}),`
`,m(j.Fallback,{})]})}function N(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(M,e)})):M(e)}function P(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var F=e=>{let t=p();return l(t.DocPage,{routePath:`/components/avatar`,title:`Avatar`,description:`Displays a user's profile picture, initials, or fallback icon.`,section:`Components`,packagePath:`@subf/ui/avatar`,baseUiHref:`https://base-ui.com/react/components/avatar`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Optimized and lazy-loaded images`,slug:`optimized-and-lazy-loaded-images`},{depth:3,text:`Stacking`,slug:`stacking`},{depth:3,text:`Server rendering`,slug:`server-rendering`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Image`,slug:`image`},{depth:3,text:`Fallback`,slug:`fallback`}],get children(){return l(N,e)}})},I={},L={title:`Avatar`,description:`Displays a user's profile picture, initials, or fallback icon.`,section:`Components`,package:`@subf/ui/avatar`,baseUi:`https://base-ui.com/react/components/avatar`};export{F as default,L as frontmatter,I as route};