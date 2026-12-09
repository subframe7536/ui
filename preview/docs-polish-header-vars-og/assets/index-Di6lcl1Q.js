import{a as e,o as t,s as n,t as r}from"./mdx-components-duuR6MlT.js";import{I as i,Mt as a,U as o,X as s,h as c,j as l,lt as u,rt as d,ut as f,z as p}from"./base-BMJkEQde.js";import{t as m}from"./Toggle-Bkjzu0-P.js";import{i as h,n as g,r as _,t as v}from"./ToggleGroup-Cuz3g-7G.js";import{t as y}from"./createTypes-CjbxK549.js";import{t as b}from"./Separator-D3Esgz8R.js";import{a as x,c as S,i as C,l as w,n as T,o as E,r as D,s as ee,t as te,u as ne}from"./SelectValue-Ceo3Fozk.js";import{t as re}from"./composite-B4jxuybj.js";import{n as ie}from"./direction-context-Dhc9WQyG.js";import{n as O,t as k}from"./events-CiJ5DbGu.js";import{a as A,t as j}from"./render-D7THVPnd.js";import{t as M}from"./button-behavior-DyeY-BSl.js";function N(e){let t=h(),n=()=>e.orientation??(t.orientation()===`vertical`?`horizontal`:`vertical`),r=f(e,`orientation`);return s(b,u({get orientation(){return n()}},r))}function P(e){return e.hasAttribute(`disabled`)||e.getAttribute(`aria-disabled`)===`true`}function F(e){if(!(e instanceof HTMLElement))return!1;if(e.tagName===`TEXTAREA`)return!0;if(e.tagName===`INPUT`)try{return e.selectionStart!==void 0&&e.selectionStart!==null}catch{return!1}return!1}function I(e){let t=ie(),n=()=>!!e.disabled,r=()=>e.loopFocus??!0,i=()=>e.orientation??`horizontal`,o=null,c=re({orientation:i,direction:t,loop:r,manageFocus:()=>!0}),l=e=>a(c.items).findIndex(t=>{let n=a(t.element);return n===e||!!n?.contains(e)}),d=e=>{let t=e.target;if(!o||!(t instanceof Node))return;let n=l(t);if(n!==-1&&c.setActiveIndex(n),F(t))try{t.setSelectionRange(0,t.value.length)}catch{}},p=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let n=e.target;if(F(n)&&!P(n)){if(e.key===`Home`||e.key===`End`)return;let r=n.selectionStart,o=n.selectionEnd,s=n.value;if(r==null||r!==o)return;let c=a(t)===`rtl`,l=a(i),u=c?`ArrowLeft`:`ArrowRight`,d=c?`ArrowRight`:`ArrowLeft`,f=l===`vertical`?`ArrowDown`:u,p=l===`vertical`?`ArrowUp`:d;if(e.key!==p&&r<s.length||e.key!==f&&r>0)return}if(n instanceof Node){let e=l(n);e!==-1&&e!==a(c.activeIndex)&&c.setActiveIndex(e)}c.handleKeyDown(e)},m={get disabled(){return n()},get orientation(){return i()}},h={disabled:n,orientation:i,registerItem:c.registerItem,getItemTabIndex:c.getItemTabIndex},_=f(e,`disabled`,`loopFocus`,`orientation`,`ref`,`onFocusIn`,`onKeyDown`);return s(g,{value:h,get children(){return s(j,u({defaultTag:`div`,state:m,role:`toolbar`,get"aria-orientation"(){return i()},get"data-orientation"(){return i()},get"data-disabled"(){return n()}},_,{ref:[e.ref,e=>{o=e}],get onFocusIn(){return k(e.onFocusIn,d)},get onKeyDown(){return k(e.onKeyDown,p)}}))}})}function L(e){let t=h(),n=()=>!!(t.disabled()||e.disabled),r=()=>t.orientation(),i={get disabled(){return n()},get orientation(){return r()}},a=f(e,`disabled`);return s(g,{get value(){return{...t,disabled:n}},get children(){return s(j,u({defaultTag:`div`,state:i,role:`group`,get"data-disabled"(){return n()},get"data-orientation"(){return r()}},a))}})}function R(e){let t=h(),n=()=>!!(t.disabled()||e.disabled),r=()=>e.focusableWhenDisabled??!0,i=()=>t.orientation(),o=()=>e.nativeButton??!0,[c,l]=d(null),{tabIndex:p}=_(c,()=>n()&&!r(),()=>e.tabindex),m=M({disabled:n,focusableWhenDisabled:r,nativeButton:o,tabIndex:p,type:()=>e.type===`button`||e.type===`submit`||e.type===`reset`?e.type:void 0}),g={get disabled(){return n()},get orientation(){return i()},get focusable(){return r()}},v=f(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`ref`,`onClick`,`onMouseDown`,`onPointerDown`,`onKeyDown`,`onKeyUp`);return s(j,u({defaultTag:`button`,state:g,get type(){return m.type()},get role(){return m.role()},get disabled(){return m.disabled()},get"aria-disabled"(){return m.ariaDisabled()},get"data-disabled"(){return m.dataDisabled()},get"data-orientation"(){return i()},get"data-focusable"(){return r()},get tabindex(){return m.tabIndex()}},v,{ref:[e.ref,e=>l(e)],onClick:t=>{a(n)?(t.preventDefault(),O(t).preventBaseUIHandler()):m.handleClick(t,t=>{e.onClick&&A(O(t),e.onClick)})},onMouseDown:t=>{a(n)?O(t).preventBaseUIHandler():e.onMouseDown&&A(O(t),e.onMouseDown)},onPointerDown:t=>{a(n)?(t.preventDefault(),O(t).preventBaseUIHandler()):e.onPointerDown&&A(O(t),e.onPointerDown)},onKeyDown:r=>{if(a(n)){m.handleKeyDown(r);let e=a(t.orientation);r.key===`Home`||r.key===`End`||(e===`horizontal`?r.key===`ArrowLeft`||r.key===`ArrowRight`:r.key===`ArrowUp`||r.key===`ArrowDown`)||O(r).preventBaseUIHandler()}else k(e.onKeyDown,m.handleKeyDown)(r)},onKeyUp:t=>{a(n)?O(t).preventBaseUIHandler():k(e.onKeyUp,m.handleKeyUp)(t)}}))}function z(e){let t=h(),n=()=>t.orientation(),[r,i]=d(null),{tabIndex:a}=_(r,()=>!1,()=>e.tabindex),o={get orientation(){return n()}},c=f(e,`ref`,`tabindex`);return s(j,u({defaultTag:`a`,state:o,get"data-orientation"(){return n()},get tabindex(){return a()}},c,{ref:[e.ref,e=>i(e)]}))}var B=p(`<svg><path d="M11 10H5l3 3.5zm0-4H5l3-3.5z">`),V=p(`<svg><path d="m2.5 8.5 4 4 7-9">`),H=[{value:`align-left`,ariaLabel:`Align left`,label:`Align Left`},{value:`align-right`,ariaLabel:`Align right`,label:`Align Right`}],U=[{ariaLabel:`Format as currency`,symbol:`$`},{ariaLabel:`Format as percent`,symbol:`%`}],W=[`Helvetica`,`Arial`],G=`flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white`;function K(){return s(I,{class:`flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950`,get children(){return[s(v,{class:`flex gap-px`,"aria-label":`Alignment`,get children(){return s(o,{each:H,children:e=>s(R,{render:t=>s(m,u(t,{get value(){return e.value}})),get"aria-label"(){return e.ariaLabel},class:[G,`px-3`],get children(){return e.label}})})}}),s(N,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),s(L,{class:`flex gap-px`,"aria-label":`Numerical format`,get children(){return s(o,{each:U,children:e=>s(R,{class:G,get"aria-label"(){return e.ariaLabel},get children(){return e.symbol}})})}}),s(N,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),s(D,{defaultValue:`Helvetica`,get children(){return[s(R,{render:e=>s(T,e),class:`flex h-8 min-w-32 cursor-default items-center justify-between gap-2 border-0 bg-transparent px-2 font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[pressed]:text-neutral-950 focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[pressed]:text-white dark:focus-visible:outline-white`,get children(){return[s(te,{}),s(ne,{get children(){return s(q,{})}})]}}),s(x,{get children(){return s(C,{class:`z-10 outline-none`,sideOffset:4,get children(){return s(E,{class:`group max-h-[var(--available-height)] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-y-auto border border-neutral-950 bg-white bg-clip-padding text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] data-[side=none]:translate-y-px data-[side=none]:scale-100 data-[side=none]:opacity-100 data-[side=none]:transition-none data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return s(o,{each:W,children:e=>s(w,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950`,get children(){return[s(S,{class:`col-start-1`,get children(){return s(J,{})}}),s(ee,{class:`col-start-2`,children:e})]}})})}})}})}})]}}),s(N,{class:`m-1 h-4 w-px bg-neutral-950 dark:bg-white`}),s(z,{class:`mr-[0.875rem] ml-auto flex-none self-center font-[inherit] text-sm text-neutral-500 no-underline hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:text-neutral-400 dark:hover:text-blue-500 dark:focus-visible:outline-white`,href:`#`,onClick:e=>e.preventDefault(),children:`Edited 51m ago`})]}})}function q(e){var t=c(B);return i(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),l(),t}function J(e){var t=c(V);return i(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),l(),t}var Y=y(`# Toolbar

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
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator, which is perpendicular to the toolbar. |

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
| render | \`ComponentRenderProp<HTMLProps, ToolbarRootState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the toolbar is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the toolbar. |

### Group

Groups several toolbar items or toggles.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | When \`true\` all toolbar items in the group are disabled. |
| class | \`ClassValue \\| ((state: ToolbarGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Group Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the group is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the toolbar. |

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
| render | \`ComponentRenderProp<HTMLProps, ToolbarButtonState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Button Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the button is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the toolbar. |
| data-focusable | - | Present when the button remains focusable when disabled. |

### Link

A link component.
Renders an \`<a>\` element.

**Link Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ToolbarLinkState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ToolbarLinkState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ToolbarLinkState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Link Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the toolbar. |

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
| render | \`ComponentRenderProp<HTMLProps, ToolbarInputState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the input is disabled. |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the toolbar. |
| data-focusable | - | Present when the input remains focusable when disabled. |
`,[`Separator`,`Root`,`Group`,`Button`,`Link`,`Input`]);function X(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(K,{}),title:`Toolbar.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'
import { Toolbar } from '@subf/ui/toolbar'
import { For } from 'solid-js'

const ALIGNMENTS = [
  { value: 'align-left', ariaLabel: 'Align left', label: 'Align Left' },
  { value: 'align-right', ariaLabel: 'Align right', label: 'Align Right' },
] as const

const NUMBER_FORMATS = [
  { ariaLabel: 'Format as currency', symbol: '$' },
  { ariaLabel: 'Format as percent', symbol: '%' },
] as const

const FONTS = ['Helvetica', 'Arial'] as const

const buttonClass =
  'flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white'

export function ToolbarBasicDemo() {
  return (
    <Toolbar.Root class="flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950">
      <ToggleGroup class="flex gap-px" aria-label="Alignment">
        <For each={ALIGNMENTS}>
          {(item) => (
            <Toolbar.Button
              render={(props) => <Toggle {...props} value={item.value} />}
              aria-label={item.ariaLabel}
              class={[buttonClass, 'px-3']}
            >
              {item.label}
            </Toolbar.Button>
          )}
        </For>
      </ToggleGroup>
      <Toolbar.Separator class="m-1 h-4 w-px bg-neutral-950 dark:bg-white" />
      <Toolbar.Group class="flex gap-px" aria-label="Numerical format">
        <For each={NUMBER_FORMATS}>
          {(item) => (
            <Toolbar.Button class={buttonClass} aria-label={item.ariaLabel}>
              {item.symbol}
            </Toolbar.Button>
          )}
        </For>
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
              <For each={FONTS}>
                {(font) => (
                  <Select.Item
                    value={font}
                    class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"
                  >
                    <Select.ItemIndicator class="col-start-1">
                      <CheckIcon />
                    </Select.ItemIndicator>
                    <Select.ItemText class="col-start-2">{font}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Select } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/select'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toggle } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { ToggleGroup } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toggle-group'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toolbar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toolbar'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> ALIGNMENTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'align-left'</span><span class="__shiki_1zt9fc">, ariaLabel: </span><span class="__shiki_141hbl">'Align left'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Align Left'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { value: </span><span class="__shiki_141hbl">'align-right'</span><span class="__shiki_1zt9fc">, ariaLabel: </span><span class="__shiki_141hbl">'Align right'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Align Right'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> NUMBER_FORMATS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { ariaLabel: </span><span class="__shiki_141hbl">'Format as currency'</span><span class="__shiki_1zt9fc">, symbol: </span><span class="__shiki_141hbl">'$'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { ariaLabel: </span><span class="__shiki_141hbl">'Format as percent'</span><span class="__shiki_1zt9fc">, symbol: </span><span class="__shiki_141hbl">'%'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> FONTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Helvetica'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Arial'</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> buttonClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 min-w-8 items-center justify-center gap-2 border-0 bg-transparent font-[inherit] text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:not-data-[pressed]:bg-neutral-200 data-[pressed]:bg-neutral-950 data-[pressed]:text-white data-[pressed]:hover:not-data-[disabled]:bg-neutral-950 data-[pressed]:hover:not-data-[disabled]:text-white focus-visible:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[pressed]:bg-neutral-700 dark:data-[pressed]:bg-white dark:data-[pressed]:text-neutral-950 dark:data-[pressed]:hover:not-data-[disabled]:bg-white dark:data-[pressed]:hover:not-data-[disabled]:text-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ToolbarBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-150 max-w-full items-center gap-px border border-neutral-950 bg-white p-px dark:border-white dark:bg-neutral-950"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-px"</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Alignment"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">ALIGNMENTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span></span>
<span class="line"><span class="__shiki_29s5v0">              render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Toggle</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.ariaLabel</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[buttonClass, </span><span class="__shiki_141hbl">'px-3'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">ToggleGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-1 h-4 w-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Group</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex gap-px"</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Numerical format"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">NUMBER_FORMATS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">buttonClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.ariaLabel</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item.symbol</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">FONTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">font</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Select.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">font</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-1.5 pr-4 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-neutral-950 data-[highlighted]:text-white pointer-coarse:py-2.5 dark:data-[highlighted]:bg-white dark:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Select.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">font</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Select.ItemText</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Select.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,t(a.p,{children:`To ensure that toolbars are accessible and helpful, follow these guidelines:`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Use inputs sparingly`}),`: Left and right arrow keys are used to both move the text insertion cursor in an input, and to navigate among controls in horizontal toolbars. When using an input in a horizontal toolbar, use only one and place it as the last element of the toolbar.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Toolbar } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/toolbar'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Toolbar } from '@subf/ui/toolbar'

export default () => (
  <Toolbar.Root>
    <Toolbar.Group>
      <Toolbar.Button />
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Link />
    <Toolbar.Input />
  </Toolbar.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`using-with-other-components`,children:`Using with other components`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`render`}),` prop to combine a toolbar part with a part from another component into a single element.
The element joins the toolbar's keyboard navigation and keeps the behavior of the other part.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Toolbar.Button</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* Compose the rest of the menu */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Toolbar.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Toolbar.Root>
  <Menu.Root>
    <Toolbar.Button render={(props) => <Menu.Trigger {...props} />} />
    <Menu.Portal>{/* Compose the rest of the menu */}</Menu.Portal>
  </Menu.Root>
</Toolbar.Root>`,title:`Using a menu in a toolbar`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Popups with a trigger`}),`, such as Alert Dialog, Dialog, Drawer, Menu, Popover, and Select: pass the trigger to the `,t(a.code,{children:`render`}),` prop of `,t(a.code,{children:`<Toolbar.Button>`}),`, as shown above. Set `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`<Toolbar.Button>`}),` rather than on the trigger, so the button stays in the toolbar's keyboard navigation.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Tooltip`}),`: pass `,t(a.code,{children:`<Toolbar.Button>`}),` to the `,t(a.code,{children:`render`}),` prop of `,t(a.code,{children:`<Tooltip.Trigger>`}),` instead.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Number Field`}),`: pass `,t(a.code,{children:`<NumberField.Input>`}),` to the `,t(a.code,{children:`render`}),` prop of `,t(a.code,{children:`<Toolbar.Input>`}),`, and keep it inside `,t(a.code,{children:`<NumberField.Root>`}),` and `,t(a.code,{children:`<NumberField.Group>`}),` with the increment and decrement buttons.`]}),`
`]}),`
`,n(a.p,{children:[`See `,t(a.a,{href:`/handbook/composition#how-props-are-merged`,children:`how props are merged`}),` for how the two parts combine.`]}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Y.Root,{}),`
`,t(a.h3,{id:`button`,children:`Button`}),`
`,t(Y.Button,{}),`
`,t(a.h3,{id:`link`,children:`Link`}),`
`,t(Y.Link,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t(Y.Input,{}),`
`,t(a.h3,{id:`group`,children:`Group`}),`
`,t(Y.Group,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t(Y.Separator,{})]})}function ae(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var oe=e=>t(ae,Object.assign({frontmatter:Q,headings:$,routePath:`/components/toolbar`,path:`components/toolbar/index`},e)),se={info:{title:`Toolbar`,description:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`,section:`Components`},metadata:{title:`Toolbar — @subf/ui`,description:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`,meta:[{property:`og:title`,content:`Toolbar — @subf/ui`},{property:`og:description`,content:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`},{property:`og:url`,content:`https://ui.subf.dev/components/toolbar`},{name:`twitter:title`,content:`Toolbar — @subf/ui`},{name:`twitter:description`,content:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/toolbar`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/toolbar`},{rel:`alternate`,href:`/preview/docs-polish-header-vars-og/components/toolbar.md`}]}},Q={title:`Toolbar`,description:`A container for grouping a set of buttons, links, separators, and inputs with roving keyboard focus.`,section:`Components`,package:`@subf/ui/toolbar`,baseUi:`https://base-ui.com/react/components/toolbar`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Using with other components`,slug:`using-with-other-components`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Button`,slug:`button`},{depth:3,text:`Link`,slug:`link`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`Separator`,slug:`separator`}];export{oe as default,Q as frontmatter,$ as headings,se as route};