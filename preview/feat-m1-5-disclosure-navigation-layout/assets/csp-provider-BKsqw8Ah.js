import{W as e}from"./base-Cdq3L5Oc.js";import{i as t,n,r,t as i}from"./mdx-aZq-jmTg.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},t(),e.components),{CodeBlock:o,PropsTable:c}=a;return o||s(`CodeBlock`,!0),c||s(`PropsTable`,!0),r(i,{children:[r(a.p,{children:[n(a.code,{children:`CSPProvider`}),` configures Content Security Policy behavior for `,n(a.code,{children:`@subf/ui`}),` components that render inline `,n(a.code,{children:`<style>`}),` or `,n(a.code,{children:`<script>`}),` elements (such as `,n(a.code,{children:`ScrollArea`}),`, `,n(a.code,{children:`Slider`}),`, and `,n(a.code,{children:`PasswordField`}),`).`]}),`
`,n(a.h2,{id:`usage`,children:`Usage`}),`
`,r(a.p,{children:[`Supply a server-generated `,n(a.code,{children:`nonce`}),` to attach it to inline `,n(a.code,{children:`<style>`}),` tags, or set `,n(a.code,{children:`disableStyleElements`}),` to suppress inline style injection entirely:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CSPProvider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/csp-provider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> App</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">nonce</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">CSPProvider</span><span class="__shiki_29s5v0"> nonce</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.nonce</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1cd83c">/* Components automatically attach nonce to any inline style elements */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">CSPProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { CSPProvider } from '@subf/ui/csp-provider'

export function App(props: { nonce: string }) {
  return (
    <CSPProvider nonce={props.nonce}>
      {/* Components automatically attach nonce to any inline style elements */}
    </CSPProvider>
  )
}`,lang:`tsx`,title:`CSPProvider.tsx`}),`
`,r(a.p,{children:[`To forbid all inline `,n(a.code,{children:`<style>`}),` elements under a strict CSP without `,n(a.code,{children:`'unsafe-inline'`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { CSPProvider } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/csp-provider'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> StrictCSPApp</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">CSPProvider</span><span class="__shiki_29s5v0"> disableStyleElements</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* Inline &#x3C;style> elements are omitted */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">CSPProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { CSPProvider } from '@subf/ui/csp-provider'

export function StrictCSPApp() {
  return <CSPProvider disableStyleElements>{/* Inline <style> elements are omitted */}</CSPProvider>
}`,lang:`tsx`,title:`DisableStyleElements.tsx`}),`
`,n(a.h2,{id:`api-reference`,children:`API Reference`}),`
`,n(a.h3,{id:`csp-provider`,children:`CSPProvider`}),`
`,n(c,{rows:[{name:`nonce`,type:`string`,description:`The nonce value to apply to inline <style> and <script> tags.`},{name:`disableStyleElements`,type:`boolean`,defaultValue:`false`,description:`Whether inline <style> elements created by components should not be rendered.`},{name:`children`,type:`JSX.Element`,description:`Subtree that receives the CSP configuration context.`}]})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/utils/csp-provider`,title:`CSPProvider`,description:`Provides Content Security Policy (CSP) nonce and inline style element configuration for components that inject styles.`,section:`Utils`,packagePath:`@subf/ui/csp-provider`,baseUiHref:`https://base-ui.com/react/utils/csp-provider`,headings:[{depth:2,text:`Usage`,slug:`usage`},{depth:2,text:`API Reference`,slug:`api-reference`},{depth:3,text:`CSPProvider`,slug:`csp-provider`}],get children(){return e(o,n)}})},l={},u={title:`CSPProvider`,description:`Provides Content Security Policy (CSP) nonce and inline style element configuration for components that inject styles.`,section:`Utils`,package:`@subf/ui/csp-provider`,baseUi:`https://base-ui.com/react/utils/csp-provider`};export{c as default,u as frontmatter,l as route};