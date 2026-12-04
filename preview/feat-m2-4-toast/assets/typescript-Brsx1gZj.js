import{W as e}from"./base-BhjohYmc.js";import{i as t,n,r,t as i}from"./mdx-C95IeZhK.js";function a(e){let a=Object.assign({code:`code`,h2:`h2`,p:`p`},t(),e.components),{CodeBlock:o}=a;return o||s(`CodeBlock`,!0),r(i,{children:[n(a.h2,{id:`merged-component-namespaces`,children:`Merged component namespaces`}),`
`,r(a.p,{children:[`Every component part exports a merged TypeScript namespace matching `,n(a.code,{children:`@base-ui/react`}),`, so you can reference `,n(a.code,{children:`Props`}),`, `,n(a.code,{children:`State`}),`, `,n(a.code,{children:`Actions`}),`, `,n(a.code,{children:`ChangeEventReason`}),`, and `,n(a.code,{children:`ChangeEventDetails`}),` directly from the component namespace:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MyDialogProps</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Dialog</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MyPopupState</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Dialog</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Popup</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">State</span></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MyChangeDetails</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Dialog</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> FontSelectProps</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Select</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_141hbl">'sans'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'serif'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'mono'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'
import type { Select } from '@subf/ui/select'

type MyDialogProps = Dialog.Root.Props
type MyPopupState = Dialog.Popup.State
type MyChangeDetails = Dialog.Root.ChangeEventDetails

type FontSelectProps = Select.Root.Props<'sans' | 'serif' | 'mono', false>`,lang:`tsx`,title:`ComponentTypes.tsx`}),`
`,n(a.h2,{id:`shared-public-types`,children:`Shared public types`}),`
`,r(a.p,{children:[`Import shared event, render, and styling types from `,n(a.code,{children:`@subf/ui/types`}),` (or root `,n(a.code,{children:`@subf/ui`}),`):`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  BaseUIChangeEventDetails,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  BaseUIComponentProps,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  BaseUIEvent,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ComponentRenderFn,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ComponentRenderProp,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/types'</span></span></code></pre>`,code:`import type {
  BaseUIChangeEventDetails,
  BaseUIComponentProps,
  BaseUIEvent,
  ComponentRenderFn,
  ComponentRenderProp,
} from '@subf/ui/types'`,lang:`typescript`,title:`SharedTypes.ts`}),`
`,n(a.h2,{id:`data-attribute-css-variable-constants`,children:`Data attribute & CSS variable constants`}),`
`,n(a.p,{children:`Every stateful part also exports typed string constant namespaces for programmatic queries or tests:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { DialogPopupCssVariables, DialogPopupDataAttributes } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { SelectPositionerCssVariables } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(DialogPopupDataAttributes.nestedDialogOpen) </span><span class="__shiki_1cd83c">// 'data-nested-dialog-open'</span></span>
<span class="line"><span class="__shiki_1zt9fc">console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(DialogPopupCssVariables.nestedDialogs) </span><span class="__shiki_1cd83c">// '--nested-dialogs'</span></span>
<span class="line"><span class="__shiki_1zt9fc">console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(SelectPositionerCssVariables.anchorWidth) </span><span class="__shiki_1cd83c">// '--anchor-width'</span></span></code></pre>`,code:`import { DialogPopupCssVariables, DialogPopupDataAttributes } from '@subf/ui/dialog'
import { SelectPositionerCssVariables } from '@subf/ui/select'

console.log(DialogPopupDataAttributes.nestedDialogOpen) // 'data-nested-dialog-open'
console.log(DialogPopupCssVariables.nestedDialogs) // '--nested-dialogs'
console.log(SelectPositionerCssVariables.anchorWidth) // '--anchor-width'`,lang:`typescript`,title:`Constants.ts`})]})}function o(e={}){let{wrapper:r}=Object.assign({},t(),e.components);return r?n(r,Object.assign({},e,{children:n(a,e)})):a(e)}function s(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var c=n=>{let r=t();return e(r.DocPage,{routePath:`/handbook/typescript`,title:`TypeScript`,description:`Strict TypeScript types, merged component namespaces, and shared Base UI types.`,section:`Handbook`,packagePath:``,baseUiHref:``,headings:[{depth:2,text:`Merged component namespaces`,slug:`merged-component-namespaces`},{depth:2,text:`Shared public types`,slug:`shared-public-types`},{depth:2,text:`Data attribute & CSS variable constants`,slug:`data-attribute-css-variable-constants`}],get children(){return e(o,n)}})},l={},u={title:`TypeScript`,description:`Strict TypeScript types, merged component namespaces, and shared Base UI types.`,section:`Handbook`};export{c as default,u as frontmatter,l as route};