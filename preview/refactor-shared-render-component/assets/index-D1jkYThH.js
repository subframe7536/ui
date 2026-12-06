import{$ as e,D as t,I as n,Ot as r,Y as i,at as a,h as o,j as s,ot as c,q as l,z as u}from"./base-DkqqqTY3.js";import{i as d,n as f,r as p,t as m}from"./mdx-CNRsa41O.js";import{t as h}from"./Toggle-Czwl3vuT.js";import{a as g,i as _,n as v,r as y,t as b}from"./ToggleGroup-vLMTYfU3.js";import{t as x}from"./createTypes-CDp_WRWC.js";import{a as ee,c as S,i as C,l as w,n as te,o as T,r as E,s as D,t as O,u as k}from"./SelectValue-jF27Whqq.js";import{t as A}from"./Separator-YoL3yR1Z.js";import{t as j}from"./composite-Cw846sAX.js";import{n as M}from"./direction-context-CkKck2RT.js";import{n as N,t as P}from"./events-zyv6480F.js";import{r as F,t as I}from"./render-DPVQpHnd.js";import{n as L,t as R}from"./button-behavior-B7VzTS-w.js";function z(e){let t=y(),n=()=>e.orientation??(t.orientation()===`vertical`?`horizontal`:`vertical`),r=c(e,`orientation`);return l(A,a({get orientation(){return n()}},r))}function B(e){return e.hasAttribute(`disabled`)||e.getAttribute(`aria-disabled`)===`true`}function V(e){if(!(e instanceof HTMLElement))return!1;if(e.tagName===`TEXTAREA`)return!0;if(e.tagName===`INPUT`)try{return e.selectionStart!==void 0&&e.selectionStart!==null}catch{return!1}return!1}function H(n){let i=M(),o=()=>!!n.disabled,s=()=>n.loopFocus??!0,u=()=>n.orientation??`horizontal`,[d,f]=e(null),p=j({orientation:u,direction:i,loop:s,manageFocus:()=>!0}),m=e=>{let t=r(p.items).indexOf(e);t>=0&&p.setActiveIndex(t)},h=e=>{let t=r(d),n=e.target;if(!t||!(n instanceof Node))return;let i=r(p.items).findIndex(e=>{let t=r(e.element);return t===n||!!t?.contains(n)});if(i!==-1&&p.setActiveIndex(i),V(n))try{n.setSelectionRange(0,n.value.length)}catch{}},g=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=e.target;if(V(t)&&!B(t)){if(e.key===`Home`||e.key===`End`)return;let n=t.selectionStart,a=t.selectionEnd,o=t.value;if(n==null||n!==a)return;let s=r(i)===`rtl`,c=r(u),l=s?`ArrowLeft`:`ArrowRight`,d=s?`ArrowRight`:`ArrowLeft`,f=c===`vertical`?`ArrowDown`:l,p=c===`vertical`?`ArrowUp`:d;if(e.key!==p&&n<o.length||e.key!==f&&n>0)return}if(t instanceof Node){let e=r(p.items).findIndex(e=>{let n=r(e.element);return n===t||!!n?.contains(t)});e!==-1&&e!==r(p.activeIndex)&&p.setActiveIndex(e)}p.handleKeyDown(e)},_=()=>({get disabled(){return o()},get orientation(){return u()}}),y={disabled:o,orientation:u,registerItem:p.registerItem,getItemTabIndex:p.getItemTabIndex,setActiveItem:m},b=c(n,`disabled`,`loopFocus`,`orientation`,`render`,`class`,`style`,`ref`,`onFocusIn`,`onKeyDown`);return l(v,{value:y,get children(){return l(I,a({defaultTag:`div`,get render(){return n.render},state:_,role:`toolbar`,get"aria-orientation"(){return u()},get"data-orientation"(){return u()},get"data-disabled"(){return o()?``:void 0}},b,{ref:[n.ref,e=>f(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(_()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(_()):n.style},get onFocusIn(){return P(n.onFocusIn,h)},get onKeyDown(){return P(n.onKeyDown,g)}}))}})}function U(e){let n=y(),r=()=>!!(n.disabled()||e.disabled),i=()=>n.orientation(),o={disabled:r},s=()=>({get disabled(){return r()},get orientation(){return i()}}),u=c(e,`disabled`,`render`,`class`,`style`);return l(_,{value:o,get children(){return l(I,a({defaultTag:`div`,get render(){return e.render},state:s,role:`group`,get"data-disabled"(){return r()?``:void 0},get"data-orientation"(){return i()}},u,{get class(){return t(()=>typeof e.class==`function`)()?e.class(s()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(s()):e.style}}))}})}function W(n){let o=y(),s=g(),u=()=>!!(o.disabled()||s?.disabled()||n.disabled),d=()=>n.focusableWhenDisabled??!0,f=()=>o.orientation(),p=()=>L(n.nativeButton,n.render),[m,h]=e(null),_={element:()=>m()??void 0,disabled:()=>u()&&!d()};i(m,e=>{if(e)return o.registerItem(_)});let v=R({disabled:u,focusableWhenDisabled:d,nativeButton:p,tabIndex:()=>typeof n.tabindex==`number`||typeof n.tabindex==`string`?n.tabindex:o.getItemTabIndex(_),type:()=>n.type===`button`||n.type===`submit`||n.type===`reset`?n.type:void 0}),b=()=>({get disabled(){return u()},get orientation(){return f()},get focusable(){return d()}}),x=c(n,`render`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`class`,`style`,`ref`,`onClick`,`onMouseDown`,`onPointerDown`,`onKeyDown`,`onKeyUp`);return l(I,a({defaultTag:`button`,get render(){return n.render},state:b,get type(){return v.type()},get role(){return v.role()},get disabled(){return v.disabled()},get"aria-disabled"(){return v.ariaDisabled()},get"data-disabled"(){return v.dataDisabled()},get"data-orientation"(){return f()},get"data-focusable"(){return d()?``:void 0},get tabindex(){return v.tabIndex()}},x,{ref:[n.ref,e=>h(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(b()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(b()):n.style},onClick:e=>{r(u)?(e.preventDefault(),N(e).preventBaseUIHandler()):v.handleClick(e,e=>{n.onClick&&F(N(e),n.onClick)})},onMouseDown:e=>{r(u)?N(e).preventBaseUIHandler():n.onMouseDown&&F(N(e),n.onMouseDown)},onPointerDown:e=>{r(u)?(e.preventDefault(),N(e).preventBaseUIHandler()):n.onPointerDown&&F(N(e),n.onPointerDown)},onKeyDown:e=>{r(u)?(v.handleKeyDown(e),N(e).preventBaseUIHandler()):P(n.onKeyDown,v.handleKeyDown)(e)},onKeyUp:e=>{r(u)?N(e).preventBaseUIHandler():P(n.onKeyUp,v.handleKeyUp)(e)}}))}function G(n){let r=y(),o=()=>r.orientation(),[s,u]=e(null),d={element:()=>s()??void 0,disabled:()=>!1};i(s,e=>{if(e)return r.registerItem(d)});let f=()=>({get orientation(){return o()}}),p=()=>typeof n.tabindex==`number`||typeof n.tabindex==`string`?n.tabindex:r.getItemTabIndex(d),m=c(n,`render`,`class`,`style`,`ref`,`tabindex`);return l(I,a({defaultTag:`a`,get render(){return n.render},state:f,get"data-orientation"(){return o()},get tabindex(){return p()}},m,{ref:[n.ref,e=>u(e)],get class(){return t(()=>typeof n.class==`function`)()?n.class(f()):n.class},get style(){return t(()=>typeof n.style==`function`)()?n.style(f()):n.style}}))}var K=u(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),q=u(`<svg><path d="m2.5 8.5 4 4 7-9">`);function J(){return l(H,{class:`flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950`,get children(){return[l(b,{class:`flex gap-px`,"aria-label":`Alignment`,get children(){return[l(W,{render:e=>l(h,a(e,{value:`align-left`})),"aria-label":`Align left`,class:`flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white`,children:`Align Left`}),l(W,{render:e=>l(h,a(e,{value:`align-right`})),"aria-label":`Align right`,class:`flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white`,children:`Align Right`})]}}),l(z,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),l(U,{class:`flex gap-px`,"aria-label":`Numerical format`,get children(){return[l(W,{class:`flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white`,"aria-label":`Format as currency`,children:`$`}),l(W,{class:`flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white`,"aria-label":`Format as percent`,children:`%`})]}}),l(z,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),l(E,{defaultValue:`Helvetica`,get children(){return[l(W,{render:e=>l(te,e),class:`flex h-8 min-w-32 cursor-default items-center justify-between gap-2 border-0 bg-transparent px-2 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[pressed]:text-neutral-950 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white dark:focus-visible:outline-white`,get children(){return[l(O,{}),l(k,{get children(){return l(Y,{})}})]}}),l(ee,{get children(){return l(C,{class:`z-10 outline-none`,sideOffset:4,get children(){return l(T,{class:`group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-y-auto border border-neutral-950 bg-white bg-clip-padding text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:translate-y-px data-[side=none]:scale-100 data-[side=none]:opacity-100 data-[side=none]:transition-none data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[l(w,{value:`Helvetica`,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[l(S,{class:`col-start-1`,get children(){return l(X,{})}}),l(D,{class:`col-start-2`,children:`Helvetica`})]}}),l(w,{value:`Arial`,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[l(S,{class:`col-start-1`,get children(){return l(X,{})}}),l(D,{class:`col-start-2`,children:`Arial`})]}})]}})}})}})]}}),l(z,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),l(G,{class:`mr-[0.875rem] ml-auto flex-none self-center font-[inherit] text-sm text-neutral-500 no-underline hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-neutral-400 dark:hover:text-blue-500 dark:focus-visible:outline-white`,href:`#`,onClick:e=>e.preventDefault(),children:`Edited 51m ago`})]}})}function Y(e){var t=o(K);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),s(),t}function X(e){var t=o(q);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),s(),t}var Z=x(`# Toolbar

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Separator

A separator element accessible to screen readers.
Renders a \`<div>\` element.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`Orientation\` | - | The orientation of the separator. Defaults to the opposite of the toolbar's orientation, so a horizontal toolbar renders vertical separators. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator, which is perpendicular to the toolbar. |

### Root

A container for grouping a set of controls, such as buttons, toggle groups, or menus.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the toolbar is disabled. |
| orientation | \`ToolbarRoot.Orientation\` | \`'horizontal'\` | The orientation of the toolbar. |
| loopFocus | \`boolean\` | \`true\` | If \`true\`, using keyboard navigation will wrap focus to the other end of the toolbar once the end is reached. |
| class | \`ClassValue \\| ((state: ToolbarRootState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarRootState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarRootState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the toolbar is disabled. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the toolbar. |

### Group

Groups several toolbar items or toggles.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | When \`true\` all toolbar items in the group are disabled. |
| class | \`ClassValue \\| ((state: ToolbarGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Group Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the group is disabled. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the toolbar. |

### Button

A button that can be used as-is or as a trigger for other components.
Renders a \`<button>\` element.

**Button Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | When \`true\` the item is disabled. |
| focusableWhenDisabled | \`boolean\` | \`true\` | When \`true\` the item remains focusable when disabled. |
| class | \`ClassValue \\| ((state: ToolbarButtonState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarButtonState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarButtonState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Button Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the button is disabled. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the toolbar. |
| data-focusable | - | Present when the button remains focusable when disabled. |

### Link

A link component.
Renders an \`<a>\` element.

**Link Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToolbarLinkState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarLinkState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarLinkState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Link Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the toolbar. |

### Input

A native input element that integrates with Toolbar keyboard navigation.
Renders an \`<input>\` element.

**Input Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | When \`true\` the item is disabled. |
| focusableWhenDisabled | \`boolean\` | \`true\` | When \`true\` the item remains focusable when disabled. |
| defaultValue | \`ElementPropsOf<'input'>['value']\` | - | The default value of the input. Use when uncontrolled. |
| class | \`ClassValue \\| ((state: ToolbarInputState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarInputState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarInputState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the input is disabled. |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the toolbar. |
| data-focusable | - | Present when the input remains focusable when disabled. |
`,[`Separator`,`Root`,`Group`,`Button`,`Link`,`Input`]);function Q(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},d(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),p(m,{children:[f(r,{preview:f(J,{}),title:`Toolbar.tsx`,children:f(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toggle } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ToggleGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toolbar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toolbar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ToolbarBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-px"</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Alignment"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">          render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"align-left"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Align left"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Align Left</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">          render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"align-right"</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Align right"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Align Right</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-1 h-4 w-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-px"</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Numerical format"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Format as currency"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          $</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Format as percent"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          %</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-1 h-4 w-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Helvetica"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">          render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Select.Trigger</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 min-w-32 cursor-default items-center justify-between gap-2 border-0 bg-transparent px-2 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[pressed]:text-neutral-950 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">CaretUpDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Icon</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-10 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-y-auto border border-neutral-950 bg-white bg-clip-padding text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:translate-y-px data-[side=none]:scale-100 data-[side=none]:opacity-100 data-[side=none]:transition-none data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Helvetica"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Helvetica&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Arial"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Arial&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Select.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Select.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Select.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Select.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-1 h-4 w-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Link</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mr-[0.875rem] ml-auto flex-none self-center font-[inherit] text-sm text-neutral-500 no-underline hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-neutral-400 dark:hover:text-blue-500 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">        href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"#"</span></span>
<span class="line"><span class="__shiki_29s5v0">        onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">e</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> e.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Edited 51m ago</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Link</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretUpDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M11 10H5l3 3.5zm0-4H5l3-3.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'
import { Toolbar } from '@subf/ui/toolbar'

export function ToolbarBasicDemo() {
  return (
    <Toolbar.Root class="flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950">
      <ToggleGroup class="flex gap-px" aria-label="Alignment">
        <Toolbar.Button
          render={(props) => <Toggle {...props} value="align-left" />}
          aria-label="Align left"
          class="flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"
        >
          Align Left
        </Toolbar.Button>
        <Toolbar.Button
          render={(props) => <Toggle {...props} value="align-right" />}
          aria-label="Align right"
          class="flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent px-3 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"
        >
          Align Right
        </Toolbar.Button>
      </ToggleGroup>
      <Toolbar.Separator class="m-1 h-4 w-px bg-neutral-950 dark:bg-white" />
      <Toolbar.Group class="flex gap-px" aria-label="Numerical format">
        <Toolbar.Button
          class="flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"
          aria-label="Format as currency"
        >
          $
        </Toolbar.Button>
        <Toolbar.Button
          class="flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white"
          aria-label="Format as percent"
        >
          %
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator class="m-1 h-4 w-px bg-neutral-950 dark:bg-white" />
      <Select.Root defaultValue="Helvetica">
        <Toolbar.Button
          render={(props) => <Select.Trigger {...props} />}
          class="flex h-8 min-w-32 cursor-default items-center justify-between gap-2 border-0 bg-transparent px-2 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[pressed]:text-neutral-950 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white dark:focus-visible:outline-white"
        >
          <Select.Value />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Toolbar.Button>
        <Select.Portal>
          <Select.Positioner class="z-10 outline-none" sideOffset={4}>
            <Select.Popup class="group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-y-auto border border-neutral-950 bg-white bg-clip-padding text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:translate-y-px data-[side=none]:scale-100 data-[side=none]:opacity-100 data-[side=none]:transition-none data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
              <Select.Item
                value="Helvetica"
                class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
              >
                <Select.ItemIndicator class="col-start-1">
                  <CheckIcon />
                </Select.ItemIndicator>
                <Select.ItemText class="col-start-2">Helvetica</Select.ItemText>
              </Select.Item>
              <Select.Item
                value="Arial"
                class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
              >
                <Select.ItemIndicator class="col-start-1">
                  <CheckIcon />
                </Select.ItemIndicator>
                <Select.ItemText class="col-start-2">Arial</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <Toolbar.Separator class="m-1 h-4 w-px bg-neutral-950 dark:bg-white" />
      <Toolbar.Link
        class="mr-[0.875rem] ml-auto flex-none self-center font-[inherit] text-sm text-neutral-500 no-underline hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-neutral-400 dark:hover:text-blue-500 dark:focus-visible:outline-white"
        href="#"
        onClick={(e) => e.preventDefault()}
      >
        Edited 51m ago
      </Toolbar.Link>
    </Toolbar.Root>
  )
}

function CaretUpDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  )
}

function CheckIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      class="block"
      {...props}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}`,lang:`tsx`,title:`Toolbar.tsx`})}),`
`,f(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,f(t.p,{children:`To ensure that toolbars are accessible and helpful, follow these guidelines:`}),`
`,p(t.ul,{children:[`
`,p(t.li,{children:[f(t.strong,{children:`Use inputs sparingly`}),`: Left and right arrow keys are used to both move the text insertion cursor in an input, and to navigate among controls in horizontal toolbars. When using an input in a horizontal toolbar, use only one and place it as the last element of the toolbar.`]}),`
`]}),`
`,f(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,f(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,f(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toolbar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toolbar'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Link</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Toolbar } from '@subf/ui/toolbar'

export default () => (
  <Toolbar.Root>
    <Toolbar.Group>
      <Toolbar.Button />
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Link />
    <Toolbar.Input />
  </Toolbar.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,f(t.h2,{id:`examples`,children:`Examples`}),`
`,f(t.h3,{id:`using-with-other-components`,children:`Using with other components`}),`
`,p(t.p,{children:[`Use the `,f(t.code,{children:`render`}),` prop to combine a toolbar part with a part from another component into a single element.
The element joins the toolbar's keyboard navigation and keeps the behavior of the other part.`]}),`
`,f(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* Compose the rest of the menu */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Toolbar.Root>
  <Menu.Root>
    <Toolbar.Button render={(props) => <Menu.Trigger {...props} />} />
    <Menu.Portal>{/* Compose the rest of the menu */}</Menu.Portal>
  </Menu.Root>
</Toolbar.Root>`,lang:`tsx`,title:`Using a menu in a toolbar`}),`
`,p(t.ul,{children:[`
`,p(t.li,{children:[f(t.strong,{children:`Popups with a trigger`}),`, such as Alert Dialog, Dialog, Drawer, Menu, Popover, and Select: pass the trigger to the `,f(t.code,{children:`render`}),` prop of `,f(t.code,{children:`<Toolbar.Button>`}),`, as shown above. Set `,f(t.code,{children:`disabled`}),` on `,f(t.code,{children:`<Toolbar.Button>`}),` rather than on the trigger, so the button stays in the toolbar's keyboard navigation.`]}),`
`,p(t.li,{children:[f(t.strong,{children:`Tooltip`}),`: pass `,f(t.code,{children:`<Toolbar.Button>`}),` to the `,f(t.code,{children:`render`}),` prop of `,f(t.code,{children:`<Tooltip.Trigger>`}),` instead.`]}),`
`,p(t.li,{children:[f(t.strong,{children:`Number Field`}),`: pass `,f(t.code,{children:`<NumberField.Input>`}),` to the `,f(t.code,{children:`render`}),` prop of `,f(t.code,{children:`<Toolbar.Input>`}),`, and keep it inside `,f(t.code,{children:`<NumberField.Root>`}),` and `,f(t.code,{children:`<NumberField.Group>`}),` with the increment and decrement buttons.`]}),`
`]}),`
`,p(t.p,{children:[`See `,f(t.a,{href:`/handbook/composition#how-props-are-merged`,children:`how props are merged`}),` for how the two parts combine.`]}),`
`,f(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,f(t.h3,{id:`root`,children:`Root`}),`
`,f(Z.Root,{}),`
`,f(t.h3,{id:`button`,children:`Button`}),`
`,f(Z.Button,{}),`
`,f(t.h3,{id:`link`,children:`Link`}),`
`,f(Z.Link,{}),`
`,f(t.h3,{id:`input`,children:`Input`}),`
`,f(Z.Input,{}),`
`,f(t.h3,{id:`group`,children:`Group`}),`
`,f(Z.Group,{}),`
`,f(t.h3,{id:`separator`,children:`Separator`}),`
`,f(Z.Separator,{})]})}function ne(e={}){let{wrapper:t}=Object.assign({},d(),e.components);return t?f(t,Object.assign({},e,{children:f(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var re=e=>{let t=d();return l(t.DocPage,{routePath:`/components/toolbar`,title:`Toolbar`,description:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`,section:`Components`,packagePath:`@subf/ui/toolbar`,baseUiHref:`https://base-ui.com/react/components/toolbar`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Using with other components`,slug:`using-with-other-components`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Button`,slug:`button`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Separator`,slug:`separator`}],get children(){return l(ne,e)}})},ie={},ae={title:`Toolbar`,description:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`,section:`Components`,package:`@subf/ui/toolbar`,baseUi:`https://base-ui.com/react/components/toolbar`};export{re as default,ae as frontmatter,ie as route};