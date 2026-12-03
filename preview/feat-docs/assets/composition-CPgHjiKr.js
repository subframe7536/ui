import{V as e}from"./base-QZKJVBHk.js";import{i as t,n,r,t as i}from"./mdx-CeOSAdAS.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`},t(),e.components),{Callout:o,CodeBlock:c}=a;return c||s(`CodeBlock`,!0),o||s(`Callout`,!0),r(i,{children:[r(a.h2,{id:`the-render-prop`,children:[`The `,n(a.code,{children:`render`}),` prop`]}),`
`,r(a.p,{children:[`Every rendered part accepts a `,n(a.code,{children:`render`}),` prop for polymorphism without an `,n(a.code,{children:`as`}),` prop.`]}),`
`,n(a.h3,{id:`html-tag-string`,children:`HTML tag string`}),`
`,n(a.p,{children:`Pass any intrinsic HTML tag name to swap the underlying element:`}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h3"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-lg font-semibold"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Settings</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Dialog.Title render="h3" class="text-lg font-semibold">
  Settings
</Dialog.Title>`,lang:`tsx`,title:`RenderTag.tsx`}),`
`,r(a.p,{children:[`For button parts (`,n(a.code,{children:`Dialog.Trigger`}),`, `,n(a.code,{children:`Dialog.Close`}),`, `,n(a.code,{children:`Select.Trigger`}),`), passing a non-`,n(a.code,{children:`'button'`}),` tag string automatically switches accessibility semantics to a non-native button (`,n(a.code,{children:`role="button"`}),`, `,n(a.code,{children:`tabindex`}),`, keyboard activation) unless `,n(a.code,{children:`nativeButton`}),` is explicitly overridden.`]}),`
`,n(a.h3,{id:`render-function`,children:`Render function`}),`
`,r(a.p,{children:[`Pass a render function `,n(a.code,{children:`(props, state) => JSX.Element`}),` to integrate custom components or router links. Remember to spread `,n(a.code,{children:`props`}),` onto your rendered element:`]}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">  render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">state</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#notifications"</span><span class="__shiki_29s5v0"> data-active</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">state.open </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Notifications</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">/></span></span></code></pre>`,code:`<Dialog.Trigger
  render={(props, state) => (
    <a {...props} href="#notifications" data-active={state.open ? '' : undefined}>
      Notifications
    </a>
  )}
/>`,lang:`tsx`,title:`RenderFunction.tsx`}),`
`,n(o,{type:`info`,title:`Why no element-style render={<a />}?`,children:r(a.p,{children:[`Unlike React, SolidJS JSX creates real DOM nodes eagerly when evaluated. Element-style `,n(a.code,{children:`render=   {<a />}`}),` is intentionally omitted in favor of `,n(a.code,{children:`render="a"`}),` and `,n(a.code,{children:`render=   {(props, state) => <a {...props} />}`}),`.`]})}),`
`,n(a.h2,{id:`event-interception`,children:`Event interception`}),`
`,r(a.p,{children:[`User event handlers always execute `,n(a.strong,{children:`before`}),` `,n(a.code,{children:`@subf/ui`}),`'s internal handlers. Call `,n(a.code,{children:`event.preventBaseUIHandler()`}),` to skip the built-in behavior without blocking browser defaults:`]}),`
`,n(c,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">  onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_27bdsv">isAuthenticated</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      event.</span><span class="__shiki_27bdsv">preventBaseUIHandler</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_27bdsv">      redirectToLogin</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Account settings</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Dialog.Trigger
  onClick={(event) => {
    if (!isAuthenticated()) {
      event.preventBaseUIHandler()
      redirectToLogin()
    }
  }}
>
  Account settings
</Dialog.Trigger>`,lang:`tsx`,title:`PreventHandler.tsx`})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/composition`,title:`Composition`,description:`Customize rendered elements with the render prop, ref composition, and cancelable event handlers.`,section:`Handbook`,packagePath:``,baseUiHref:``,headings:[{depth:2,text:`The render prop`,slug:`the-render-prop`},{depth:3,text:`HTML tag string`,slug:`html-tag-string`},{depth:3,text:`Render function`,slug:`render-function`},{depth:2,text:`Event interception`,slug:`event-interception`}],get children(){return e(o,n)}})},l={},u={title:`Composition`,description:`Customize rendered elements with the render prop, ref composition, and cancelable event handlers.`,section:`Handbook`};export{c as default,u as frontmatter,l as route};