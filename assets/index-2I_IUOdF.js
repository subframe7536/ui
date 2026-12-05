import{$ as e,D as t,I as n,Ot as r,Y as i,at as a,c as o,g as s,h as c,j as l,ot as u,p as d,q as f,st as p,w as m,z as h}from"./base-CtiRzem-.js";import{i as g,n as _,r as v,t as y}from"./mdx-cVbaT4iO.js";import{t as b}from"./createTypes-BAt7aK4R.js";import{t as x}from"./create-context-provider-BfYNfVM-.js";import{t as S}from"./timeout-manager-9gUtSt1O.js";import{t as C}from"./events-BWBjnaDp.js";import{t as w}from"./transition-status-DPZFcWue.js";var[T,E,D]=x(`AvatarRoot`),O=h(`<span>`);function k(s){let{imageLoadingStatus:m}=E(),h=()=>s.delay??0,[g,_]=e(r(h)===0),v=S();i(h,e=>(e>0?v.start(e,()=>_(!0)):_(!0),()=>{v.clear()})),p(()=>v.clear());let y=()=>({imageLoadingStatus:m()}),b=()=>m()!==`loaded`&&(h()===0||g()),x=u(s,`render`,`delay`,`class`,`style`,`ref`),C=e=>{if(typeof s.render==`function`)return r(()=>s.render(e,y()));if(typeof s.render==`string`){let t=d(()=>s.render);return f(t,e)}var t=c(O);return n(t,e,!1),l(),t};return t(()=>t(()=>!!b())()?f(C,a(x,{ref(e){var t=s.ref;typeof t==`function`||Array.isArray(t)?o(t,e):s.ref=e},get class(){return t(()=>typeof s.class==`function`)()?s.class(y()):s.class},get style(){return t(()=>typeof s.style==`function`)()?s.style(y()):s.style}})):void 0)}var A=h(`<img>`);function j(o){let{setImageLoadingStatus:s}=E(),[m,h]=e(`idle`),[g,_]=e(),v=()=>!!o.keepMounted;i(()=>({enabled:!v(),src:typeof o.src==`string`?o.src:void 0,srcset:typeof o.srcset==`string`?o.srcset:void 0,sizes:typeof o.sizes==`string`?o.sizes:void 0,crossorigin:typeof o.crossorigin==`string`?o.crossorigin:void 0,referrerpolicy:typeof o.referrerpolicy==`string`?o.referrerpolicy:void 0}),({enabled:e,src:t,srcset:n,sizes:r,crossorigin:i,referrerpolicy:a})=>{if(!e)return;if(!t&&!n){h(`error`);return}if(typeof window>`u`||window.Image===void 0)return;let o=!0,s=new window.Image,c=e=>()=>{o&&h(e)};return h(`loading`),s.onload=c(`loaded`),s.onerror=c(`error`),a&&(s.referrerPolicy=a),s.crossOrigin=i===``?`anonymous`:i??null,r&&(s.sizes=r),n&&(s.srcset=n),t&&(s.src=t),s.complete&&h(s.naturalWidth>0?`loaded`:`error`),()=>{o=!1,s.onload=null,s.onerror=null}}),i(()=>({enabled:v(),image:g(),src:o.src,srcset:o.srcset,sizes:o.sizes,crossorigin:o.crossorigin,referrerpolicy:o.referrerpolicy,render:o.render}),({enabled:e,image:t})=>{e&&t&&(t.complete?h(t.naturalWidth>0?`loaded`:`error`):h(`loading`))}),i(m,e=>{e!==`idle`&&(o.onLoadingStatusChange?.(e),s(e))}),p(()=>{s(`idle`)});let y=w({open:()=>m()===`loaded`});i(g,e=>{if(e)return y.registerElement(e)});let b=()=>{let e=y.transitionStatus();return{imageLoadingStatus:m(),transitionStatus:v()&&e===`ending`?`idle`:e}},x=()=>v()||y.mounted(),S=u(o,`render`,`class`,`style`,`ref`,`onLoadingStatusChange`,`keepMounted`,`sizes`,`srcset`,`src`,`aria-hidden`,`onLoad`,`onError`),T=()=>{let e={};return o.sizes!==void 0&&(e.sizes=o.sizes),o.srcset!==void 0&&(e.srcset=o.srcset),o.src!==void 0&&(e.src=o.src),e},D=e=>{if(typeof o.render==`function`)return r(()=>o.render(e,b()));if(typeof o.render==`string`){let t=d(()=>o.render);return f(t,e)}var t=c(A);return n(t,e,!1),l(),t};return t(()=>t(()=>!!x())()?f(D,a(S,()=>T(),{ref:[o.ref,e=>_(e)],get class(){return t(()=>typeof o.class==`function`)()?o.class(b()):o.class},get style(){return t(()=>typeof o.style==`function`)()?o.style(b()):o.style},get"data-loading"(){return v()&&m()===`loading`?``:void 0},get"data-error"(){return v()&&m()===`error`?``:void 0},get"data-starting-style"(){return y.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return!v()&&y.transitionStatus()===`ending`?``:void 0},get"aria-hidden"(){return t(()=>o[`aria-hidden`]!==void 0)()?o[`aria-hidden`]:v()&&m()!==`loaded`?`true`:void 0},get onLoad(){return C(o.onLoad,()=>{v()&&h(`loaded`)})},get onError(){return C(o.onError,()=>{v()&&h(`error`)})}})):void 0)}var M=h(`<span>`);function N(i){let[s,p]=e(`idle`),m=()=>({imageLoadingStatus:s()}),h={imageLoadingStatus:s,setImageLoadingStatus:p},g=u(i,`render`,`class`,`style`,`ref`),_=e=>{if(typeof i.render==`function`)return r(()=>i.render(e,m()));if(typeof i.render==`string`){let t=d(()=>i.render);return f(t,e)}var t=c(M);return n(t,e,!1),l(),t};return f(T,{value:h,get children(){return f(_,a(g,{ref(e){var t=i.ref;typeof t==`function`||Array.isArray(t)?o(t,e):i.ref=e},get class(){return t(()=>typeof i.class==`function`)()?i.class(m()):i.class},get style(){return t(()=>typeof i.style==`function`)()?i.style(m()):i.style}}))}})}var P=h(`<div class="flex gap-4"><!$><!/><!$><!/>`);function F(){var e=c(P),t=e.firstChild,[n,r]=s(t.nextSibling),i=n.nextSibling,[a,o]=s(i.nextSibling);return m(e,f(N,{class:`inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white`,get children(){return[f(j,{src:`https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80`,width:`48`,height:`48`,class:`size-full object-cover`}),f(k,{delay:600,class:`flex size-full items-center justify-center text-sm`,children:`LT`})]}}),n,r),m(e,f(N,{class:`inline-flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-200 align-middle text-sm leading-none font-normal text-neutral-950 select-none dark:bg-neutral-800 dark:text-white`,children:`LT`}),a,o),e}var I=b(`# Avatar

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
`,[`Fallback`,`Image`,`Root`]);function L(e){let t=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},g(),e.components),{CodeBlock:n,Demo:r}=t;return r||z(`Demo`,!0),n||z(`CodeBlock`,!0),v(y,{children:[_(r,{preview:_(F,{}),title:`Avatar.tsx`,children:_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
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
`,_(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,_(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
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
`,_(t.h2,{id:`optimized-and-lazy-loaded-images`,children:`Optimized and lazy-loaded images`}),`
`,v(t.p,{children:[`By default, `,_(t.code,{children:`<Avatar.Image>`}),` preloads `,_(t.code,{children:`src`}),` and renders the image only once it has loaded. This doesn't compose with image optimizers or CDNs that transform the image URL, or with `,_(t.code,{children:`loading="lazy"`}),`.`]}),`
`,v(t.p,{children:[`Add the `,_(t.code,{children:`keepMounted`}),` prop to render the image element right away and let it load in place. Only the image that is actually displayed is requested:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Avatar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/avatar'</span></span>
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
`,_(t.h3,{id:`stacking`,children:`Stacking`}),`
`,v(t.p,{children:[`With `,_(t.code,{children:`keepMounted`}),`, the image and the fallback are both present until the image loads. The image is hidden from assistive technology until then, so the fallback provides the accessible name on its own.`]}),`
`,v(t.p,{children:[`Stack the two in the same box, and place `,_(t.code,{children:`<Avatar.Image>`}),` after `,_(t.code,{children:`<Avatar.Fallback>`}),`. Both are positioned, so whichever comes later in the DOM paints on top. The fallback then shows through until the image covers it.`]}),`
`,v(t.p,{children:[`A loading image paints nothing, so the fallback shows through on its own. An image that failed to load paints a broken-image icon on top of it. Hide the image in either state with the `,_(t.code,{children:`data-loading`}),` and `,_(t.code,{children:`data-error`}),` attributes:`]}),`
`,_(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Root</span><span class="__shiki_1zt9fc"> {</span></span>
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
`,v(t.p,{children:[`Avoid `,_(t.code,{children:`display: none`}),` here: an element without a box never intersects the viewport, so `,_(t.code,{children:`loading="lazy"`}),` would never fetch the image. `,_(t.code,{children:`visibility`}),` and `,_(t.code,{children:`opacity`}),` both keep lazy loading working.`]}),`
`,_(t.h3,{id:`server-rendering`,children:`Server rendering`}),`
`,v(t.p,{children:[`With `,_(t.code,{children:`keepMounted`}),`, the image is part of the server-rendered HTML and starts loading before hydration. So is the fallback, which stays visible until hydration resolves the loading status. A cached image is displayed immediately, without an enter animation.`]}),`
`,_(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,_(t.h3,{id:`root`,children:`Root`}),`
`,_(I.Root,{}),`
`,_(t.h3,{id:`image`,children:`Image`}),`
`,_(I.Image,{}),`
`,_(t.h3,{id:`fallback`,children:`Fallback`}),`
`,_(I.Fallback,{})]})}function R(e={}){let{wrapper:t}=Object.assign({},g(),e.components);return t?_(t,Object.assign({},e,{children:_(L,e)})):L(e)}function z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var B=e=>{let t=g();return f(t.DocPage,{routePath:`/components/avatar`,title:`Avatar`,description:`Displays a user's profile picture, initials, or fallback icon.`,section:`Components`,packagePath:`@subf/ui/avatar`,baseUiHref:`https://base-ui.com/react/components/avatar`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Optimized and lazy-loaded images`,slug:`optimized-and-lazy-loaded-images`},{depth:3,text:`Stacking`,slug:`stacking`},{depth:3,text:`Server rendering`,slug:`server-rendering`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Image`,slug:`image`},{depth:3,text:`Fallback`,slug:`fallback`}],get children(){return f(R,e)}})},V={},H={title:`Avatar`,description:`Displays a user's profile picture, initials, or fallback icon.`,section:`Components`,package:`@subf/ui/avatar`,baseUi:`https://base-ui.com/react/components/avatar`};export{B as default,H as frontmatter,V as route};