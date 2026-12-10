import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";import{D as i,I as a,M as o,U as s,X as c,g as l,h as u,j as d,lt as f,rt as ee,ut as p,w as m,z as h}from"./base-B0YxeLTE.js";import{Ir as g,Lr as te,dr as _,er as v}from"./DocsLayout-Bu6D8_qZ.js";import{t as y}from"./createTypes-D8OVmqlY.js";import{d as b,f as ne,p as re,t as x,u as S}from"./MenuRoot-CauB0poS.js";import{t as C}from"./MenuTrigger-Bd_xWAoa.js";var w={};function T(e){let t=p(e,`aria-label`);return c(_,f({defaultTag:`nav`,state:w,get"aria-label"(){return e[`aria-label`]??`Breadcrumb`}},t))}var ie={};function E(e){return c(_,f({defaultTag:`ol`,state:ie},e))}var ae={};function D(e){return c(_,f({defaultTag:`li`,state:ae},e))}function O(e){let t=()=>!!e.current,n=()=>!!e.disabled,r={get current(){return t()},get disabled(){return n()}},a=p(e,`current`,`disabled`,`href`,`role`,`aria-current`,`aria-disabled`,`onClick`);return c(_,f({defaultTag:`a`,state:r,get href(){return i(()=>!!n())()?void 0:e.href},get role(){return e.role??(n()?`link`:void 0)},get"aria-current"(){return e[`aria-current`]??(t()?`page`:void 0)},get"aria-disabled"(){return e[`aria-disabled`]??(n()?`true`:void 0)},get"data-current"(){return t()?``:void 0},get"data-disabled"(){return n()?``:void 0}},a,{onClick:t=>{n()?t.preventDefault():v(e.onClick,()=>{})(t)}}))}var oe={};function k(e){let t=p(e,`role`,`aria-hidden`);return c(_,f({defaultTag:`li`,state:oe,get role(){return e.role??`presentation`},get"aria-hidden"(){return e[`aria-hidden`]??`true`}},t))}var A={};function j(e){let t=p(e,`aria-hidden`),n=()=>`aria-hidden`in e?e[`aria-hidden`]:`true`;return c(_,f({defaultTag:`span`,state:A,get"aria-hidden"(){return n()}},t))}var M=`text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600`;function N(){return c(T,{get children(){return c(E,{class:`m-0 flex list-none flex-wrap items-center gap-2 p-0`,get children(){return[c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#home`,class:M,onClick:e=>e.preventDefault(),children:`Home`})}}),c(k,{class:`text-sm text-neutral-400 select-none dark:text-neutral-600`,children:`/`}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#components`,class:M,onClick:e=>e.preventDefault(),children:`Components`})}}),c(k,{class:`text-sm text-neutral-400 select-none dark:text-neutral-600`,children:`/`}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{current:!0,class:M,children:`Breadcrumbs`})}})]}})}})}var P=h(`<div class="flex flex-col items-center gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Last selected: <code class="text-neutral-950 dark:text-white">`),F=h(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),I=h(`<svg width=14 height=14 viewBox="0 0 16 16"fill=currentColor aria-hidden=true><circle cx=3 cy=8 r=1.25></circle><circle cx=8 cy=8 r=1.25></circle><circle cx=13 cy=8 r=1.25>`),L=`text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white`,R=`flex cursor-default py-1.5 pr-6 pl-3 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,z=[`Documentation`,`Handbook`,`Primitives`];function B(){let[e,t]=ee(`Breadcrumbs`);var n=u(P),r=n.firstChild,[i,a]=l(r.nextSibling),d=i.nextSibling.firstChild.nextSibling;return m(n,c(T,{"aria-label":`Collapsed breadcrumb`,get children(){return c(E,{class:`m-0 flex list-none flex-wrap items-center gap-1.5 p-0`,get children(){return[c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#home`,class:L,onClick:e=>{e.preventDefault(),t(`Home`)},children:`Home`})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(V,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(x,{get children(){return[c(j,{"aria-hidden":void 0,render:e=>c(C,f(e,{"aria-label":`Show collapsed breadcrumbs`,class:`inline-flex h-6 w-6 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[popup-open]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white dark:data-[popup-open]:bg-neutral-800`,get children(){return c(H,{})}}))}),c(b,{get children(){return c(S,{class:`outline-hidden`,sideOffset:6,align:`start`,get children(){return c(ne,{class:`relative origin-(--transform-origin) border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return c(s,{each:z,children:e=>c(re,{class:R,onClick:()=>t(e),children:e})})}})}})}})]}})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(V,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#components`,class:L,onClick:e=>{e.preventDefault(),t(`Components`)},children:`Components`})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(V,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{current:!0,class:L,children:`Breadcrumbs`})}})]}})}}),i,a),m(d,o(()=>e())),n}function V(){return u(F)}function H(){return u(I)}var U=h(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),W=`text-sm text-neutral-600 no-underline transition-colors hover:not-data-[disabled]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:not-data-[disabled]:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600`;function G(){return c(T,{"aria-label":`Workspace path`,get children(){return c(E,{class:`m-0 flex list-none flex-wrap items-center gap-1.5 p-0`,get children(){return[c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#workspace`,class:W,onClick:e=>e.preventDefault(),children:`Workspace`})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(K,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#archived`,disabled:!0,class:W,children:`Archived`})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(K,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`#design`,class:W,onClick:e=>e.preventDefault(),children:`Design System`})}}),c(k,{class:`inline-flex items-center text-neutral-400 select-none dark:text-neutral-600`,get children(){return c(K,{})}}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{current:!0,class:W,children:`Tokens`})}})]}})}})}function K(){return u(U)}var se=h(`<div class="flex flex-col items-center gap-3"><!$><!/><div class="text-xs text-neutral-600 dark:text-neutral-400">Current route: <code class="text-neutral-950 dark:text-white">`),q=h(`<a>`),J=`text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white`;function ce(){let e=g()?te():void 0;var t=u(se),n=t.firstChild,[r,i]=l(n.nextSibling),s=r.nextSibling.firstChild.nextSibling;return m(t,c(T,{"aria-label":`Docs navigation`,get children(){return c(E,{class:`m-0 flex list-none flex-wrap items-center gap-2 p-0`,get children(){return[c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`/overview/quick-start`,class:J,render:e=>(()=>{var t=u(q);return a(t,[e,{noscroll:!0}],!1),d(),t})(),children:`Overview`})}}),c(k,{class:`text-sm text-neutral-400 select-none dark:text-neutral-600`,children:`/`}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`/components/pagination`,class:J,render:e=>(()=>{var t=u(q);return a(t,[e,{noscroll:!0}],!1),d(),t})(),children:`Components`})}}),c(k,{class:`text-sm text-neutral-400 select-none dark:text-neutral-600`,children:`/`}),c(D,{class:`inline-flex items-center`,get children(){return c(O,{href:`/components/breadcrumbs`,current:!0,class:J,render:e=>(()=>{var t=u(q);return a(t,[e,{noscroll:!0}],!1),d(),t})(),children:`Breadcrumbs`})}})]}})}}),r,i),m(s,o(()=>e?.pathname??`/components/breadcrumbs`)),t}var Y=y(`# Breadcrumbs

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the breadcrumbs navigation landmark.
Renders a \`<nav>\` element with \`aria-label="Breadcrumb"\` by default.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: BreadcrumbsRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### List

Contains the ordered list of breadcrumb items and separators.
Renders an \`<ol>\` element.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: BreadcrumbsListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsListState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Item

Represents a single entry in the breadcrumb trail.
Renders an \`<li>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: BreadcrumbsItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Link

A navigation link for a breadcrumb item.
Renders an \`<a>\` element by default and supports custom router links via \`render\`.

**Link Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| current | \`boolean\` | \`false\` | Whether this link represents the current page. Sets \`aria-current="page"\` and \`data-current\`. |
| disabled | \`boolean\` | \`false\` | Whether this link should ignore user interaction. Sets \`aria-disabled="true"\` and \`data-disabled\`, omits \`href\`, and prevents click navigation. |
| class | \`ClassValue \\| ((state: BreadcrumbsLinkState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsLinkState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsLinkState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Link Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-current | - | Present when the breadcrumb link represents the current page. |
| data-disabled | - | Present when the breadcrumb link is disabled. |

### Separator

Visually separates adjacent breadcrumb items while preserving valid \`<ol>\` list semantics.
Renders an \`<li role="presentation" aria-hidden="true">\` element with no hardcoded glyph.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: BreadcrumbsSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsSeparatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Ellipsis

Indicates collapsed breadcrumb items between visible trail segments.
Renders a \`<span aria-hidden="true">\` element by default and can be customized via \`render\`
(for example, as a \`Menu.Trigger\` or \`Popover.Trigger\`).

**Ellipsis Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: BreadcrumbsEllipsisState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: BreadcrumbsEllipsisState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, BreadcrumbsEllipsisState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |
`,[`Root`,`List`,`Item`,`Link`,`Separator`,`Ellipsis`]);function X(i){let a=Object.assign({blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[n(a.blockquote,{children:[`
`,n(a.p,{children:[t(a.strong,{children:`Note:`}),` Breadcrumbs is currently in preview. Its API may change before it becomes stable.`]}),`
`]}),`
`,t(s,{preview:t(N,{}),title:`Breadcrumbs.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Breadcrumbs } from '@subf/ui/breadcrumbs'

const LINK_CLASS =
  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600'

export function BreadcrumbsBasicDemo(): JSX.Element {
  return (
    <Breadcrumbs.Root>
      <Breadcrumbs.List class="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link href="#home" class={LINK_CLASS} onClick={(e) => e.preventDefault()}>
            Home
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Separator class="text-sm text-neutral-400 select-none dark:text-neutral-600">
          /
        </Breadcrumbs.Separator>
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link
            href="#components"
            class={LINK_CLASS}
            onClick={(e) => e.preventDefault()}
          >
            Components
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Separator class="text-sm text-neutral-400 select-none dark:text-neutral-600">
          /
        </Breadcrumbs.Separator>
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link current class={LINK_CLASS}>
            Breadcrumbs
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
      </Breadcrumbs.List>
    </Breadcrumbs.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Breadcrumbs } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/breadcrumbs'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BreadcrumbsBasicDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex list-none flex-wrap items-center gap-2 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#home"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Home</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          /</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">            href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#components"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Components</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          /</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> current</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Breadcrumbs</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Landmark label`}),`: `,t(a.code,{children:`Breadcrumbs.Root`}),` renders a `,t(a.code,{children:`<nav>`}),` with `,t(a.code,{children:`aria-label="Breadcrumb"`}),` by default. Provide a distinct `,t(a.code,{children:`aria-label`}),` if multiple breadcrumb trails appear on the same page.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Valid list semantics`}),`: `,t(a.code,{children:`Breadcrumbs.List`}),` renders an `,t(a.code,{children:`<ol>`}),`, `,t(a.code,{children:`Breadcrumbs.Item`}),` renders an `,t(a.code,{children:`<li>`}),`, and `,t(a.code,{children:`Breadcrumbs.Separator`}),` renders `,t(a.code,{children:`<li role="presentation" aria-hidden="true">`}),` so every direct child of `,t(a.code,{children:`<ol>`}),` remains valid HTML while screen readers ignore decorative separators.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Current and disabled links`}),`: Pass `,t(a.code,{children:`current`}),` on the active `,t(a.code,{children:`Breadcrumbs.Link`}),` to set `,t(a.code,{children:`aria-current="page"`}),` and `,t(a.code,{children:`data-current`}),`. Pass `,t(a.code,{children:`disabled`}),` to set `,t(a.code,{children:`aria-disabled="true"`}),` and `,t(a.code,{children:`data-disabled`}),`, omit `,t(a.code,{children:`href`}),`, and prevent click navigation.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Interactive collapsed ellipsis`}),`: `,t(a.code,{children:`Breadcrumbs.Ellipsis`}),` renders a `,t(a.code,{children:`<span aria-hidden="true">`}),` by default. When replacing it with an interactive trigger such as `,t(a.code,{children:`Menu.Trigger`}),` or `,t(a.code,{children:`Popover.Trigger`}),` via `,t(a.code,{children:`render`}),`, pass `,t(a.code,{children:`aria-hidden={undefined}`}),` and an accessible `,t(a.code,{children:`aria-label`}),` on the trigger.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Breadcrumbs.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Breadcrumbs } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/breadcrumbs'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/"</span><span class="__shiki_1zt9fc">>Home&#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">>/&#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Ellipsis</span><span class="__shiki_1zt9fc">>…&#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">>/&#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> current</span><span class="__shiki_1zt9fc">>Breadcrumbs&#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Breadcrumbs } from '@subf/ui/breadcrumbs'

export default () => (
  <Breadcrumbs.Root>
    <Breadcrumbs.List>
      <Breadcrumbs.Item>
        <Breadcrumbs.Link href="/">Home</Breadcrumbs.Link>
      </Breadcrumbs.Item>
      <Breadcrumbs.Separator>/</Breadcrumbs.Separator>
      <Breadcrumbs.Item>
        <Breadcrumbs.Ellipsis>…</Breadcrumbs.Ellipsis>
      </Breadcrumbs.Item>
      <Breadcrumbs.Separator>/</Breadcrumbs.Separator>
      <Breadcrumbs.Item>
        <Breadcrumbs.Link current>Breadcrumbs</Breadcrumbs.Link>
      </Breadcrumbs.Item>
    </Breadcrumbs.List>
  </Breadcrumbs.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`custom-separator-and-disabled-item`,children:`Custom separator and disabled item`}),`
`,n(a.p,{children:[t(a.code,{children:`Breadcrumbs.Separator`}),` ships with no hardcoded glyph, allowing any text or SVG icon to be placed inside it. Mark unavailable trail segments with `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`Breadcrumbs.Link`}),`.`]}),`
`,t(s,{preview:t(G,{}),title:`BreadcrumbsCustomSeparator.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Breadcrumbs } from '@subf/ui/breadcrumbs'

const LINK_CLASS =
  'text-sm text-neutral-600 no-underline transition-colors hover:not-data-[disabled]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:not-data-[disabled]:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600'

export function BreadcrumbsCustomSeparatorDemo(): JSX.Element {
  return (
    <Breadcrumbs.Root aria-label="Workspace path">
      <Breadcrumbs.List class="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link
            href="#workspace"
            class={LINK_CLASS}
            onClick={(e) => e.preventDefault()}
          >
            Workspace
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
          <ChevronRightIcon />
        </Breadcrumbs.Separator>
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link href="#archived" disabled class={LINK_CLASS}>
            Archived
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
          <ChevronRightIcon />
        </Breadcrumbs.Separator>
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link href="#design" class={LINK_CLASS} onClick={(e) => e.preventDefault()}>
            Design System
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
          <ChevronRightIcon />
        </Breadcrumbs.Separator>
        <Breadcrumbs.Item class="inline-flex items-center">
          <Breadcrumbs.Link current class={LINK_CLASS}>
            Tokens
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
      </Breadcrumbs.List>
    </Breadcrumbs.Root>
  )
}

function ChevronRightIcon(): JSX.Element {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Breadcrumbs } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/breadcrumbs'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'text-sm text-neutral-600 no-underline transition-colors hover:not-data-[disabled]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 data-[disabled]:cursor-not-allowed data-[disabled]:text-neutral-400 dark:text-neutral-400 dark:hover:not-data-[disabled]:text-white dark:focus-visible:outline-white dark:data-[current]:text-white dark:data-[disabled]:text-neutral-600'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BreadcrumbsCustomSeparatorDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Workspace path"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex list-none flex-wrap items-center gap-1.5 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">            href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#workspace"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Workspace</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#archived"</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Archived</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#design"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Design System</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> current</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Tokens</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`collapsed-ellipsis-with-menu`,children:`Collapsed ellipsis with Menu`}),`
`,n(a.p,{children:[`Compose `,t(a.code,{children:`Breadcrumbs.Ellipsis`}),` with `,t(a.code,{children:`Menu.Trigger`}),` via `,t(a.code,{children:`render`}),` (passing `,t(a.code,{children:`aria-hidden={undefined}`}),`) to reveal truncated intermediate breadcrumb levels in a dropdown menu.`]}),`
`,t(s,{preview:t(B,{}),title:`BreadcrumbsCollapsed.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Breadcrumbs } from '@subf/ui/breadcrumbs'
import { Menu } from '@subf/ui/menu'
import { createSignal, For } from 'solid-js'

const LINK_CLASS =
  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white'

const MENU_ITEM_CLASS =
  "flex cursor-default py-1.5 pr-6 pl-3 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"

const COLLAPSED_ITEMS = ['Documentation', 'Handbook', 'Primitives'] as const

export function BreadcrumbsCollapsedDemo(): JSX.Element {
  const [selected, setSelected] = createSignal<string>('Breadcrumbs')

  return (
    <div class="flex flex-col items-center gap-3">
      <Breadcrumbs.Root aria-label="Collapsed breadcrumb">
        <Breadcrumbs.List class="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link
              href="#home"
              class={LINK_CLASS}
              onClick={(e) => {
                e.preventDefault()
                setSelected('Home')
              }}
            >
              Home
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
            <ChevronRightIcon />
          </Breadcrumbs.Separator>
          <Breadcrumbs.Item class="inline-flex items-center">
            <Menu.Root>
              <Breadcrumbs.Ellipsis
                aria-hidden={undefined}
                render={(props) => (
                  <Menu.Trigger
                    {...props}
                    aria-label="Show collapsed breadcrumbs"
                    class="inline-flex h-6 w-6 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[popup-open]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white dark:data-[popup-open]:bg-neutral-800"
                  >
                    <EllipsisIcon />
                  </Menu.Trigger>
                )}
              />
              <Menu.Portal>
                <Menu.Positioner class="outline-hidden" sideOffset={6} align="start">
                  <Menu.Popup class="relative origin-(--transform-origin) border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
                    <For each={COLLAPSED_ITEMS}>
                      {(label) => (
                        <Menu.Item class={MENU_ITEM_CLASS} onClick={() => setSelected(label)}>
                          {label}
                        </Menu.Item>
                      )}
                    </For>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
            <ChevronRightIcon />
          </Breadcrumbs.Separator>
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link
              href="#components"
              class={LINK_CLASS}
              onClick={(e) => {
                e.preventDefault()
                setSelected('Components')
              }}
            >
              Components
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator class="inline-flex items-center text-neutral-400 select-none dark:text-neutral-600">
            <ChevronRightIcon />
          </Breadcrumbs.Separator>
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link current class={LINK_CLASS}>
              Breadcrumbs
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
      <div class="text-xs text-neutral-600 dark:text-neutral-400">
        Last selected: <code class="text-neutral-950 dark:text-white">{selected()}</code>
      </div>
    </div>
  )
}

function ChevronRightIcon(): JSX.Element {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
      class="block shrink-0"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  )
}

function EllipsisIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="8" r="1.25" />
      <circle cx="8" cy="8" r="1.25" />
      <circle cx="13" cy="8" r="1.25" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Breadcrumbs } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/breadcrumbs'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MENU_ITEM_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-1.5 pr-6 pl-3 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> COLLAPSED_ITEMS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Documentation'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Handbook'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Primitives'</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BreadcrumbsCollapsedDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selected</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelected</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_141hbl">'Breadcrumbs'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Collapsed breadcrumb"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex list-none flex-wrap items-center gap-1.5 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">              href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#home"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">                e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_27bdsv">                setSelected</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Home'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Home</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Ellipsis</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Show collapsed breadcrumbs"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-6 w-6 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[popup-open]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:focus-visible:outline-white dark:data-[popup-open]:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">EllipsisIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">6</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-(--transform-origin) border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">COLLAPSED_ITEMS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MENU_ITEM_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setSelected</span><span class="__shiki_1zt9fc">(label)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">              href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#components"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">                e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_27bdsv">                setSelected</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Components'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">              }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Components</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_29s5v0"> current</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Breadcrumbs</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Last selected: &#x3C;</span><span class="__shiki_2c0kud">code</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selected</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">code</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.5"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"miter"</span></span>
<span class="line"><span class="__shiki_29s5v0">      aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block shrink-0"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 3.5 10.5 8 6 12.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EllipsisIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"14"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"3"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.25"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.25"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"13"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1.25"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`router-integration`,children:`Router integration`}),`
`,n(a.p,{children:[t(a.code,{children:`Breadcrumbs.Link`}),` renders an `,t(a.code,{children:`<a>`}),` element by default, which `,t(a.code,{children:`@solidjs/router`}),` 2 intercepts automatically via click delegation. Use the `,t(a.code,{children:`render`}),` prop to forward router-specific attributes such as `,t(a.code,{children:`noscroll`}),` or a custom router link component.`]}),`
`,t(s,{preview:t(ce,{}),title:`BreadcrumbsRouter.tsx`,code:`import { useInRouter, useLocation } from '@solidjs/router'
import type { JSX } from '@solidjs/web'
import { Breadcrumbs } from '@subf/ui/breadcrumbs'

const LINK_CLASS =
  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white'

export function BreadcrumbsRouterDemo(): JSX.Element {
  const inRouter = useInRouter()
  const location = inRouter ? useLocation() : undefined

  return (
    <div class="flex flex-col items-center gap-3">
      <Breadcrumbs.Root aria-label="Docs navigation">
        <Breadcrumbs.List class="m-0 flex list-none flex-wrap items-center gap-2 p-0">
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link
              href="/overview/quick-start"
              class={LINK_CLASS}
              render={(props) => <a {...props} noscroll />}
            >
              Overview
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator class="text-sm text-neutral-400 select-none dark:text-neutral-600">
            /
          </Breadcrumbs.Separator>
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link
              href="/components/pagination"
              class={LINK_CLASS}
              render={(props) => <a {...props} noscroll />}
            >
              Components
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator class="text-sm text-neutral-400 select-none dark:text-neutral-600">
            /
          </Breadcrumbs.Separator>
          <Breadcrumbs.Item class="inline-flex items-center">
            <Breadcrumbs.Link
              href="/components/breadcrumbs"
              current
              class={LINK_CLASS}
              render={(props) => <a {...props} noscroll />}
            >
              Breadcrumbs
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
      <div class="text-xs text-neutral-600 dark:text-neutral-400">
        Current route:{' '}
        <code class="text-neutral-950 dark:text-white">
          {location?.pathname ?? '/components/breadcrumbs'}
        </code>
      </div>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { useInRouter, useLocation } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/router'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Breadcrumbs } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/breadcrumbs'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'text-sm text-neutral-600 no-underline transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 data-[current]:font-medium data-[current]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[current]:text-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BreadcrumbsRouterDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> inRouter</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> useInRouter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> location</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> inRouter </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> useLocation</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Docs navigation"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 flex list-none flex-wrap items-center gap-2 p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">              href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/overview/quick-start"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Overview</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            /</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">              href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/components/pagination"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Components</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm text-neutral-400 select-none dark:text-neutral-600"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            /</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Separator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex items-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">              href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/components/breadcrumbs"</span></span>
<span class="line"><span class="__shiki_29s5v0">              current</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              Breadcrumbs</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Breadcrumbs.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Current route:</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">code</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">location?.pathname </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> '/components/breadcrumbs'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">code</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Y.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t(Y.List,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(Y.Item,{}),`
`,t(a.h3,{id:`link`,children:`Link`}),`
`,t(Y.Link,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t(Y.Separator,{}),`
`,t(a.h3,{id:`ellipsis`,children:`Ellipsis`}),`
`,t(Y.Ellipsis,{})]})}function le(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ue=e=>t(le,Object.assign({frontmatter:Q,headings:$,routePath:`/components/breadcrumbs`,path:`components/breadcrumbs/index`},e)),de={info:{title:`Breadcrumbs`,description:`A headless breadcrumb navigation primitive for displaying hierarchical page trails with accessible semantics and customizable separators.`,section:`Components`},metadata:{title:`Breadcrumbs — @subf/ui`,description:`A headless breadcrumb navigation primitive for displaying hierarchical page trails with accessible semantics and customizable separators.`,meta:[{property:`og:title`,content:`Breadcrumbs — @subf/ui`},{property:`og:description`,content:`A headless breadcrumb navigation primitive for displaying hierarchical page trails with accessible semantics and customizable separators.`},{property:`og:url`,content:`https://ui.subf.dev/components/breadcrumbs`},{name:`twitter:title`,content:`Breadcrumbs — @subf/ui`},{name:`twitter:description`,content:`A headless breadcrumb navigation primitive for displaying hierarchical page trails with accessible semantics and customizable separators.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/breadcrumbs`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/breadcrumbs`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/components/breadcrumbs.md`}]}},Q={title:`Breadcrumbs`,description:`A headless breadcrumb navigation primitive for displaying hierarchical page trails with accessible semantics and customizable separators.`,section:`Components`,package:`@subf/ui/breadcrumbs`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Custom separator and disabled item`,slug:`custom-separator-and-disabled-item`},{depth:3,text:`Collapsed ellipsis with Menu`,slug:`collapsed-ellipsis-with-menu`},{depth:3,text:`Router integration`,slug:`router-integration`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Ellipsis`,slug:`ellipsis`}];export{ue as default,Q as frontmatter,$ as headings,de as route};