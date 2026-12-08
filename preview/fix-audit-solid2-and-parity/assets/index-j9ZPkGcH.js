import{a as e,o as t,s as n,t as r}from"./mdx-components-ClGViynA.js";import{$ as i,D as a,I as o,Ot as s,Y as c,at as l,h as u,j as d,ot as f,q as p,z as m}from"./base-nJuVuDxP.js";import{t as h}from"./createTypes-BAuOvWEY.js";import{t as g}from"./create-context-provider-BPRiEHBK.js";import{n as _,t as v}from"./composite-gv3bBE68.js";import{t as y}from"./controllable-value-B-L18Cry.js";import{n as b}from"./direction-context-tVzLz6rf.js";import{t as x}from"./item-equality-CWgFIxNL.js";import{o as S,s as C,t as w}from"./render-BASLLlha.js";import{a as T,c as E,n as D,o as O,r as k}from"./CollapsiblePanel-sktj9ORe.js";import{t as ee}from"./button-behavior-DyeY-BSl.js";import{t as A}from"./events-B_ZPhR1x.js";var[te,j]=g(`AccordionRoot`),M=Object.freeze([]);function N(e){let t=b();c(()=>!!e.hiddenUntilFound&&e.keepMounted===!1,e=>{});let n=()=>!!e.disabled,r=()=>!!e.hiddenUntilFound,i=()=>!!e.keepMounted,a=()=>!!e.multiple,o=()=>e.loopFocus??!0,u=()=>e.orientation??`vertical`,[d,m]=y({value:()=>e.value,defaultValue:()=>e.defaultValue??M,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:x}),h=_(),g=v({orientation:u,direction:t,loop:o}),S=e=>h.items().indexOf(e),C=e=>{let t=s(g.items).indexOf(e);t!==-1&&g.setActiveIndex(t)},T=e=>!s(n)&&g.handleKeyDown(e),E=(e,t,n)=>{let r=s(d),i;i=s(a)?t?r.includes(e)?r:[...r,e]:r.filter(t=>t!==e):t?[e]:[],m(i,n)},D={get value(){return d()},get disabled(){return n()},get orientation(){return u()}},O={disabled:n,handleValueChange:E,hiddenUntilFound:r,keepMounted:i,orientation:u,state:D,value:d,registerItem:h.registerItem,getItemIndex:S,registerTrigger:g.registerItem,focusTriggerItem:C,handleTriggerKeyDown:T},k=f(e,`value`,`defaultValue`,`disabled`,`hiddenUntilFound`,`keepMounted`,`loopFocus`,`onValueChange`,`multiple`,`orientation`);return p(te,{value:O,get children(){return p(w,l({defaultTag:`div`,state:D,get"data-disabled"(){return n()},get"data-orientation"(){return u()}},k))}})}var[ne,P]=g(`AccordionItem`);function F(e){let t=j(),n=S(void 0,`accordion-item`),r=()=>e.value===void 0?n():e.value,o=()=>!!(e.disabled||t.disabled()),s=()=>t.value().includes(r()),[u,d]=i(null),m={element:()=>u()??void 0,disabled:o};c(u,e=>{if(e)return t.registerItem(m)});let h=()=>t.getItemIndex(m),g=T({open:s,defaultOpen:()=>!1,disabled:o,onOpenChange:(n,i)=>{e.onOpenChange?.(n,i),i.isCanceled||t.handleValueChange(r(),n,i)}}),{defaultId:_,id:v,setId:y}=O(`accordion-trigger`),b=C(t.state,{get hidden(){return!s()&&!g.mounted()},get index(){return h()},get disabled(){return o()},get open(){return s()}}),x={collapsible:g,defaultTriggerId:_,state:b,setTriggerId:y,triggerId:v},E=f(e,`ref`,`disabled`,`value`,`onOpenChange`);return p(ne,{value:x,get children(){return p(w,l({defaultTag:`div`,state:b,get"data-open"(){return s()},get"data-closed"(){return!s()},get"data-disabled"(){return o()},get"data-orientation"(){return t.orientation()},get"data-index"(){return a(()=>h()>=0)()?String(h()):void 0},get"data-starting-style"(){return g.transitionStatus()===`starting`},get"data-ending-style"(){return g.transitionStatus()===`ending`}},E,{ref:[e.ref,e=>d(e)]}))}})}function I(e){let t=P();return p(w,l({defaultTag:`h3`,get state(){return t.state},get"data-open"(){return t.state.open},get"data-closed"(){return!t.state.open},get"data-disabled"(){return t.state.disabled},get"data-orientation"(){return t.state.orientation},get"data-index"(){return a(()=>t.state.index>=0)()?String(t.state.index):void 0}},e))}function L(e){let t=j(),n=P(),{collapsible:r}=n,o=()=>!!(e.disabled||r.disabled()),s=()=>e.nativeButton??!0,[u,d]=i(null),m={element:()=>u()??void 0,disabled:o};c(u,e=>{if(e)return t.registerTrigger(m)});let h=E(()=>e.id,n.defaultTriggerId,n.setTriggerId),g=ee({disabled:o,nativeButton:s,tabIndex:()=>e.tabindex,type:()=>e.type}),_=C(n.state,{get disabled(){return o()}}),v=f(e,`ref`,`id`,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onFocus`,`onKeyDown`,`onKeyUp`,`onMouseUp`);return p(w,l({defaultTag:`button`,state:_,get id(){return h()},get type(){return g.type()},get disabled(){return g.disabled()},get role(){return g.role()},get tabindex(){return g.tabIndex()},get"aria-disabled"(){return g.ariaDisabled()},get"aria-controls"(){return a(()=>!!r.open())()?r.panelId():void 0},get"aria-expanded"(){return r.open()?`true`:`false`},get"data-panel-open"(){return r.open()},get"data-disabled"(){return g.dataDisabled()},get"data-orientation"(){return n.state.orientation},get"data-index"(){return a(()=>n.state.index>=0)()?String(n.state.index):void 0},get"data-starting-style"(){return r.transitionStatus()===`starting`},get"data-ending-style"(){return r.transitionStatus()===`ending`}},v,{ref:[e.ref,e=>d(e)],get onMouseUp(){return a(()=>!!e.onMouseUp)()?A(e.onMouseUp,()=>{}):void 0},get onClick(){return A(e.onClick,e=>{g.handleClick(e,e=>r.handleTrigger(e))})},get onFocus(){return A(e.onFocus,()=>{t.focusTriggerItem(m)})},get onKeyDown(){return A(e.onKeyDown,e=>{t.handleTriggerKeyDown(e)||g.handleKeyDown(e)})},get onKeyUp(){return A(e.onKeyUp,g.handleKeyUp)}}))}var re=`--accordion-panel-height`,ie=`--accordion-panel-width`;function R(e){let t=j(),n=P(),{collapsible:r}=n,i=()=>e.hiddenUntilFound??t.hiddenUntilFound(),o=D({context:r,id:()=>e.id,hiddenUntilFound:i,keepMounted:()=>e.keepMounted??t.keepMounted()}),s=C(n.state,{get transitionStatus(){return r.transitionStatus()}}),c=f(e,`ref`,`id`,`hiddenUntilFound`,`keepMounted`);return a(()=>a(()=>!!o.shouldRender())()?p(w,l({defaultTag:`div`,state:s,get id(){return o.panelId()},role:`region`,get"aria-labelledby"(){return n.triggerId()},get hidden(){return a(()=>!!o.isHidden())()?!i()||`until-found`:void 0},get"data-open"(){return r.open()},get"data-closed"(){return!r.open()},get"data-disabled"(){return n.state.disabled},get"data-orientation"(){return n.state.orientation},get"data-index"(){return a(()=>n.state.index>=0)()?String(n.state.index):void 0},get"data-starting-style"(){return r.transitionStatus()===`starting`||o.persistStartingStyle()},get"data-ending-style"(){return r.transitionStatus()===`ending`}},c,{ref:[e.ref,e=>o.setPanelEl(e)],get baseStyle(){return k(re,ie,o.dimensions())}})):void 0)}var ae=m(`<div class="px-3 py-2">Base UI is a library of high-quality unstyled SolidJS components for design systems and web apps.`),oe=m(`<div class="px-3 py-2">Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before, you’ll feel at home.`),se=m(`<div class="px-3 py-2">Of course! Base UI is free and open source.`),z=m(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function B(){return p(N,{class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[p(F,{get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is Base UI?`,p(V,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(ae)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How do I get started?`,p(V,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(oe)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Can I use it for my project?`,p(V,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(se)}})]}})]}})}function V(e){var t=u(z);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),d(),t}var H=m(`<div class="px-3 py-2">Base UI is a library of high-quality unstyled SolidJS components for design systems and web apps.`),U=m(`<div class="px-3 py-2">Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before, you’ll feel at home.`),W=m(`<div class="px-3 py-2">Of course! Base UI is free and open source.`),G=m(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function ce(){return p(N,{multiple:!0,class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[p(F,{get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is Base UI?`,p(K,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(H)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How do I get started?`,p(K,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(U)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Can I use it for my project?`,p(K,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(W)}})]}})]}})}function K(e){var t=u(G);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),d(),t}var le=m(`<div class="px-3 py-2">Standard shipping takes 3–5 business days. Express delivery arrives in 1–2 business days.`),ue=m(`<div class="px-3 py-2">You can return any item within 30 days of delivery. Opened items may be subject to a 10% restocking fee.`),de=m(`<div class="px-3 py-2">Yes, we ship to over 40 countries. International orders typically arrive within 7–14 business days.`),fe=m(`<div class="px-3 py-2">Once your order ships, you’ll receive a tracking link by email. Tracking updates can take up to 24 hours to appear.`),q=m(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function pe(){return p(N,{hiddenUntilFound:!0,class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[p(F,{get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How long does shipping take?`,p(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(le)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is your return policy?`,p(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(ue)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Do you ship internationally?`,p(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(de)}})]}}),p(F,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[p(I,{get children(){return p(L,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How can I track my order?`,p(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),p(R,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return u(fe)}})]}})]}})}function J(e){var t=u(q);return o(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),d(),t}var Y=h(`# Accordion

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the accordion.
Renders a \`<div>\` element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| value | \`AccordionValue<Value>\` | - | The controlled value of the item(s) that should be expanded. To render an uncontrolled accordion, use the \`defaultValue\` prop instead. |
| defaultValue | \`AccordionValue<Value>\` | - | The uncontrolled value of the item(s) that should be initially expanded. To render a controlled accordion, use the \`value\` prop instead. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| hiddenUntilFound | \`boolean\` | \`false\` | Allows the browser's built-in page search to find and expand the panel contents. Overrides the \`keepMounted\` prop and uses \`hidden="until-found"\` to hide the element without removing it from the DOM. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the element in the DOM while the panel is closed. This prop is ignored when \`hiddenUntilFound\` is used. |
| loopFocus | \`boolean\` | \`true\` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |
| onValueChange | \`((value: AccordionValue<Value>, eventDetails: AccordionRootChangeEventDetails) => void)\` | - | Event handler called when an accordion item is expanded or collapsed. Provides the new value as an argument. |
| multiple | \`boolean\` | \`false\` | Whether multiple items can be open at the same time. |
| orientation | \`Orientation\` | \`'vertical'\` | The visual and keyboard navigation orientation of the accordion. |
| class | \`ClassValue \\| ((state: AccordionRoot.State<Value>) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionRoot.State<Value>) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionRoot.State<Value>>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Root Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-disabled | - | Present when the accordion is disabled. |
| data-orientation | - | Indicates the orientation of the accordion. |

### Item

Groups an accordion header with the corresponding panel.
Renders a \`<div>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the accordion item should ignore user interaction. |
| value | \`any\` | - | A unique value that identifies this accordion item. If no value is provided, a unique ID will be generated automatically. Use when controlling the accordion programmatically, or to set an initial open state. |
| onOpenChange | \`((open: boolean, eventDetails: AccordionItem.ChangeEventDetails) => void)\` | - | Event handler called when the panel is opened or closed. |
| class | \`ClassValue \\| ((state: AccordionItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-disabled | - | Present when the accordion item is disabled. |
| data-open | - | Present when the accordion item is open. |

### Header

A heading that labels the corresponding panel.
Renders an \`<h3>\` element.

**Header Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: AccordionHeaderState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionHeaderState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionHeaderState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Header Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-disabled | - | Present when the accordion item is disabled. |
| data-open | - | Present when the accordion item is open. |

### Trigger

A button that opens and closes the corresponding panel.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| class | \`ClassValue \\| ((state: AccordionTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionTriggerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-panel-open | - | Present when the accordion panel is open. |
| data-disabled | - | Present when the trigger or its accordion item is disabled. |

### Panel

A collapsible panel with the accordion item contents.
Renders a \`<div>\` element.

**Panel Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: AccordionPanelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionPanelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionPanelState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Panel Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-open | - | Present when the accordion panel is open. |
| data-orientation | - | Indicates the orientation of the accordion. |
| data-disabled | - | Present when the accordion item is disabled. |
| data-starting-style | - | Present when the panel begins animating in. |
| data-ending-style | - | Present when the panel is animating out. |

**Panel CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --accordion-panel-height | number | The accordion panel's height. |
| --accordion-panel-width | number | The accordion panel's width. |
`,[`Root`,`Item`,`Header`,`Trigger`,`Panel`]);function X(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,kbd:`kbd`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(B,{}),title:`Accordion.tsx`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            What is Base UI?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Base UI is a library of high-quality unstyled SolidJS components for design systems and</span></span>
<span class="line"><span class="__shiki_1zt9fc">            web apps.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            How do I get started?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before,</span></span>
<span class="line"><span class="__shiki_1zt9fc">            you’ll feel at home.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Can I use it for my project?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">>Of course! Base UI is free and open source.&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PlusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 8h13M8 14.5v-13"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Accordion } from '@subf/ui/accordion'

export function AccordionBasicDemo() {
  return (
    <Accordion.Root class="flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white">
      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            What is Base UI?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Base UI is a library of high-quality unstyled SolidJS components for design systems and
            web apps.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            How do I get started?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before,
            you’ll feel at home.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            Can I use it for my project?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">Of course! Base UI is free and open source.</div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}

function PlusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path d="M1.5 8h13M8 14.5v-13" />
    </svg>
  )
}`,lang:`tsx`,title:`Accordion.tsx`})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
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
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`open-multiple-panels`,children:`Open multiple panels`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`multiple`}),` on `,t(a.code,{children:`Accordion.Root`}),` to allow several panels to stay open at the same time.`]}),`
`,t(s,{preview:t(ce,{}),title:`AccordionMultiple.tsx`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionMultipleDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            What is Base UI?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Base UI is a library of high-quality unstyled SolidJS components for design systems and</span></span>
<span class="line"><span class="__shiki_1zt9fc">            web apps.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            How do I get started?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before,</span></span>
<span class="line"><span class="__shiki_1zt9fc">            you’ll feel at home.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Can I use it for my project?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">>Of course! Base UI is free and open source.&#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PlusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 8h13M8 14.5v-13"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Accordion } from '@subf/ui/accordion'

export function AccordionMultipleDemo() {
  return (
    <Accordion.Root
      multiple
      class="flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white"
    >
      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            What is Base UI?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Base UI is a library of high-quality unstyled SolidJS components for design systems and
            web apps.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            How do I get started?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before,
            you’ll feel at home.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            Can I use it for my project?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">Of course! Base UI is free and open source.</div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}

function PlusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path d="M1.5 8h13M8 14.5v-13" />
    </svg>
  )
}`,lang:`tsx`,title:`AccordionMultiple.tsx`})}),`
`,t(a.h3,{id:`hidden-until-found`,children:`Hidden until found`}),`
`,n(a.p,{children:[`The `,t(a.code,{children:`hiddenUntilFound`}),` prop hides closed panels with `,t(a.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden`,children:t(a.code,{children:`hidden="until-found"`})}),` so the browser can search their contents and reveal the matching panel automatically. It can be set on each `,t(a.code,{children:`Accordion.Panel`}),`, or once on `,t(a.code,{children:`Accordion.Root`}),` to apply to all panels.`]}),`
`,n(a.p,{children:[`To try it, press `,t(a.kbd,{children:`Ctrl`}),`+`,t(a.kbd,{children:`F`}),` (`,t(a.kbd,{children:`Cmd`}),`+`,t(a.kbd,{children:`F`}),` on macOS) and search for "restocking"—the browser opens the closed panel containing the match. When `,t(a.code,{children:`hiddenUntilFound`}),` is enabled, closed panels always remain mounted in the DOM, which also makes their contents indexable by search engines.`]}),`
`,n(a.p,{children:[`Older browsers that don't support `,t(a.code,{children:`hidden="until-found"`}),` keep panels hidden until their trigger opens them, and find-in-page skips over the contents.`]}),`
`,t(s,{preview:t(pe,{}),title:`AccordionHiddenUntilFound.tsx`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AccordionHiddenUntilFoundDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Accordion.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      hiddenUntilFound</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            How long does shipping take?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Standard shipping takes 3–5 business days. Express delivery arrives in 1–2 business</span></span>
<span class="line"><span class="__shiki_1zt9fc">            days.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            What is your return policy?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            You can return any item within 30 days of delivery. Opened items may be subject to a 10%</span></span>
<span class="line"><span class="__shiki_1zt9fc">            restocking fee.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Do you ship internationally?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Yes, we ship to over 40 countries. International orders typically arrive within 7–14</span></span>
<span class="line"><span class="__shiki_1zt9fc">            business days.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"border-t border-neutral-950 dark:border-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            How can I track my order?</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">PlusIcon</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Header</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-3 py-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            Once your order ships, you’ll receive a tracking link by email. Tracking updates can</span></span>
<span class="line"><span class="__shiki_1zt9fc">            take up to 24 hours to appear.</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Panel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Accordion.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> PlusIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">        typeof</span><span class="__shiki_1zt9fc"> props.style </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'object'</span></span>
<span class="line"><span class="__shiki_1k5ro0">          ?</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props.style }</span></span>
<span class="line"><span class="__shiki_1k5ro0">          :</span><span class="__shiki_1zt9fc"> { display: </span><span class="__shiki_141hbl">'block'</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1lq1vq">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M1.5 8h13M8 14.5v-13"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Accordion } from '@subf/ui/accordion'

export function AccordionHiddenUntilFoundDemo() {
  return (
    <Accordion.Root
      hiddenUntilFound
      class="flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white"
    >
      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            How long does shipping take?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Standard shipping takes 3–5 business days. Express delivery arrives in 1–2 business
            days.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            What is your return policy?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            You can return any item within 30 days of delivery. Opened items may be subject to a 10%
            restocking fee.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            Do you ship internationally?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Yes, we ship to over 40 countries. International orders typically arrive within 7–14
            business days.
          </div>
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item class="border-t border-neutral-950 dark:border-white">
        <Accordion.Header>
          <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800">
            How can I track my order?
            <PlusIcon class="shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div class="px-3 py-2">
            Once your order ships, you’ll receive a tracking link by email. Tracking updates can
            take up to 24 hours to appear.
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  )
}

function PlusIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      {...props}
      style={
        typeof props.style === 'object'
          ? { display: 'block', ...props.style }
          : { display: 'block' }
      }
    >
      <path d="M1.5 8h13M8 14.5v-13" />
    </svg>
  )
}`,lang:`tsx`,title:`AccordionHiddenUntilFound.tsx`})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Y.Root,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(Y.Item,{}),`
`,t(a.h3,{id:`header`,children:`Header`}),`
`,t(Y.Header,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t(Y.Trigger,{}),`
`,t(a.h3,{id:`panel`,children:`Panel`}),`
`,t(Y.Panel,{})]})}function me(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var he=e=>t(me,Object.assign({frontmatter:Q,headings:$,routePath:`/components/accordion`,path:`components/accordion/index`},e)),ge={info:{title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`},metadata:{title:`Accordion — @subf/ui`,description:`A set of collapsible panels with headings and keyboard navigation.`}},Q={title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`,package:`@subf/ui/accordion`,baseUi:`https://base-ui.com/react/components/accordion`},$=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Open multiple panels`,slug:`open-multiple-panels`},{depth:3,text:`Hidden until found`,slug:`hidden-until-found`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Panel`,slug:`panel`}];export{he as default,Q as frontmatter,$ as headings,ge as route};