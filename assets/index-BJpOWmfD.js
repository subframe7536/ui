import{$ as e,D as t,I as n,Ot as r,Y as i,at as a,h as o,j as s,ot as c,p as l,q as u,z as d}from"./base-CtiRzem-.js";import{i as f,n as p,r as m,t as h}from"./mdx-cVbaT4iO.js";import{t as g}from"./createTypes-BAt7aK4R.js";import{t as _}from"./create-context-provider-BfYNfVM-.js";import{n as v,t as y}from"./composite-DE2EDcWE.js";import{t as b}from"./controllable-value-Ce51zEPh.js";import{n as x}from"./direction-context-F__om4HR.js";import{a as S,i as C,n as w,o as T,r as E}from"./CollapsiblePanel-BEsLIWkA.js";import{r as D}from"./utils-DVz5acw5.js";import{n as O,t as k}from"./button-behavior-B7VzTS-w.js";import{t as A}from"./events-BWBjnaDp.js";var[j,M,N]=_(`AccordionRoot`),P=d(`<div>`),ee=Object.freeze([]);function te(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function F(e){let d=x(),f=!1;i(()=>!!e.hiddenUntilFound&&e.keepMounted===!1,e=>{e&&!f&&(f=!0,console.warn("Base UI: The `keepMounted={false}` prop on `Accordion.Root` is ignored when `hiddenUntilFound` is enabled, since panels must remain mounted while closed."))});let p=()=>!!e.disabled,m=()=>!!e.hiddenUntilFound,h=()=>!!e.keepMounted,g=()=>!!e.multiple,_=()=>e.loopFocus??!0,S=()=>e.orientation??`vertical`,[C,w]=b({value:()=>e.value,defaultValue:()=>e.defaultValue??ee,onChange:(t,n)=>{e.onValueChange?.(t,n)},equals:te}),T=v(),E=y({orientation:S,direction:d,loop:_}),D=e=>T.items().indexOf(e),O=e=>{let t=r(E.items).indexOf(e);t!==-1&&E.setActiveIndex(t)},k=e=>!r(p)&&E.handleKeyDown(e),A=(e,t,n)=>{let i=r(C),a;a=r(g)?t?i.includes(e)?i:[...i,e]:i.filter(t=>t!==e):t?[e]:[],w(a,n)},M=()=>({value:C(),disabled:p(),orientation:S()}),N={disabled:p,handleValueChange:A,hiddenUntilFound:m,keepMounted:h,orientation:S,state:M,value:C,registerItem:T.registerItem,getItemIndex:D,registerTrigger:E.registerItem,focusTriggerItem:O,handleTriggerKeyDown:k},F=c(e,`render`,`class`,`style`,`value`,`defaultValue`,`disabled`,`hiddenUntilFound`,`keepMounted`,`loopFocus`,`onValueChange`,`multiple`,`orientation`),I=t=>{if(typeof e.render==`function`)return r(()=>e.render(t,new Proxy({},{get:(e,t)=>M()[t]})));if(typeof e.render==`string`){let n=l(()=>e.render);return u(n,t)}var i=o(P);return n(i,t,!1),s(),i};return u(j,{value:N,get children(){return u(I,a({get"data-disabled"(){return p()?``:void 0},get"data-orientation"(){return S()}},F,{get class(){return t(()=>typeof e.class==`function`)()?e.class(M()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(M()):e.style}}))}})}var[I,L,ne]=_(`AccordionItem`),R=d(`<div>`);function z(d){let f=M(),p=D(void 0,`accordion-item`),m=()=>d.value===void 0?p():d.value,h=()=>!!(d.disabled||f.disabled()),g=()=>f.value().includes(m()),[_,v]=e(null),y={element:()=>_()??void 0,disabled:h};i(_,e=>{if(e)return f.registerItem(y)});let b=()=>f.getItemIndex(y),x=S({open:g,defaultOpen:()=>!1,disabled:h,onOpenChange:(e,t)=>{d.onOpenChange?.(e,t),t.isCanceled||f.handleValueChange(m(),e,t)}}),w=D(void 0,`accordion-trigger`),[T,E]=e(void 0),O=()=>{let e=T();return e===null?void 0:e??w()},k=e=>{E(t=>e(t))},A=()=>({...f.state(),hidden:!g()&&!x.mounted(),index:b(),disabled:h(),open:g()}),j={defaultTriggerId:w,open:g,state:A,setTriggerId:k,triggerId:O},N=c(d,`render`,`class`,`style`,`ref`,`disabled`,`value`,`onOpenChange`),P=e=>{if(typeof d.render==`function`)return r(()=>d.render(e,new Proxy({},{get:(e,t)=>A()[t]})));if(typeof d.render==`string`){let t=l(()=>d.render);return u(t,e)}var t=o(R);return n(t,e,!1),s(),t};return u(C,{value:x,get children(){return u(I,{value:j,get children(){return u(P,a({get"data-open"(){return g()?``:void 0},get"data-closed"(){return g()?void 0:``},get"data-disabled"(){return h()?``:void 0},get"data-orientation"(){return f.orientation()},get"data-index"(){return t(()=>b()>=0)()?String(b()):void 0},get"data-starting-style"(){return x.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return x.transitionStatus()===`ending`?``:void 0}},N,{ref:[d.ref,e=>v(e)],get class(){return t(()=>typeof d.class==`function`)()?d.class(A()):d.class},get style(){return t(()=>typeof d.style==`function`)()?d.style(A()):d.style}}))}})}})}var re=d(`<h3>`);function B(e){let i=L(),d=c(e,`render`,`class`,`style`);return u(t=>{if(typeof e.render==`function`)return r(()=>e.render(t,new Proxy({},{get:(e,t)=>i.state()[t]})));if(typeof e.render==`string`){let n=l(()=>e.render);return u(n,t)}var a=o(re);return n(a,t,!1),s(),a},a({get"data-open"(){return i.state().open?``:void 0},get"data-closed"(){return i.state().open?void 0:``},get"data-disabled"(){return i.state().disabled?``:void 0},get"data-orientation"(){return i.state().orientation},get"data-index"(){return t(()=>i.state().index>=0)()?String(i.state().index):void 0}},d,{get class(){return t(()=>typeof e.class==`function`)()?e.class(i.state()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(i.state()):e.style}}))}var ie=d(`<button>`);function V(d){let f=M(),p=L(),m=T(),h=()=>!!(d.disabled||m.disabled()),g=()=>O(d.nativeButton,d.render),[_,v]=e(null),y={element:()=>_()??void 0,disabled:h};i(_,e=>{if(e)return f.registerTrigger(y)});let b=()=>typeof d.id==`string`&&d.id?d.id:void 0,x=()=>b()??p.defaultTriggerId();i(b,e=>(p.setTriggerId(t=>e??(t===null?void 0:t)),()=>{p.setTriggerId(t=>t===e?null:t)}));let S=k({disabled:h,nativeButton:g,tabIndex:()=>typeof d.tabindex==`number`||typeof d.tabindex==`string`?d.tabindex:void 0,type:()=>d.type===`button`||d.type===`submit`||d.type===`reset`?d.type:void 0}),C=()=>({...p.state(),disabled:h()}),w=c(d,`render`,`class`,`style`,`ref`,`id`,`disabled`,`nativeButton`,`tabindex`,`type`,`onClick`,`onFocus`,`onKeyDown`,`onKeyUp`,`onMouseUp`);return u(e=>{if(typeof d.render==`function`)return r(()=>d.render(e,new Proxy({},{get:(e,t)=>C()[t]})));if(typeof d.render==`string`){let t=l(()=>d.render);return u(t,e)}var t=o(ie);return n(t,e,!1),s(),t},a({get id(){return x()},get type(){return S.type()},get disabled(){return S.disabled()},get role(){return S.role()},get tabindex(){return S.tabIndex()},get"aria-disabled"(){return S.ariaDisabled()},get"aria-controls"(){return t(()=>!!m.open())()?m.panelId():void 0},get"aria-expanded"(){return m.open()?`true`:`false`},get"data-panel-open"(){return m.open()?``:void 0},get"data-disabled"(){return S.dataDisabled()},get"data-orientation"(){return p.state().orientation},get"data-index"(){return t(()=>p.state().index>=0)()?String(p.state().index):void 0},get"data-starting-style"(){return m.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return m.transitionStatus()===`ending`?``:void 0}},w,{ref:[d.ref,e=>v(e)],get class(){return t(()=>typeof d.class==`function`)()?d.class(C()):d.class},get style(){return t(()=>typeof d.style==`function`)()?d.style(C()):d.style},get onMouseUp(){return t(()=>!!d.onMouseUp)()?A(d.onMouseUp,()=>{}):void 0},get onClick(){return A(d.onClick,e=>{S.handleClick(e,e=>m.handleTrigger(e))})},get onFocus(){return A(d.onFocus,()=>{f.focusTriggerItem(y)})},get onKeyDown(){return A(d.onKeyDown,e=>{f.handleTriggerKeyDown(e)||S.handleKeyDown(e)})},get onKeyUp(){return A(d.onKeyUp,S.handleKeyUp)}}))}var ae=`--accordion-panel-height`,oe=`--accordion-panel-width`,H=d(`<div>`);function U(e){let i=M(),d=L(),f=T(),p=()=>e.hiddenUntilFound??i.hiddenUntilFound(),m=w({context:f,id:()=>typeof e.id==`string`?e.id:void 0,hiddenUntilFound:p,keepMounted:()=>e.keepMounted??i.keepMounted()}),h=()=>({...d.state(),transitionStatus:f.transitionStatus()}),g=()=>E(ae,oe,m.dimensions(),e.style,h()),_=c(e,`render`,`class`,`style`,`ref`,`id`,`hiddenUntilFound`,`keepMounted`),v=t=>{if(typeof e.render==`function`)return r(()=>e.render(t,new Proxy({},{get:(e,t)=>h()[t]})));if(typeof e.render==`string`){let n=l(()=>e.render);return u(n,t)}var i=o(H);return n(i,t,!1),s(),i};return t(()=>t(()=>!!m.shouldRender())()?u(v,a({get id(){return m.panelId()},role:`region`,get"aria-labelledby"(){return d.triggerId()},get hidden(){return t(()=>!!m.isHidden())()?!p()||`until-found`:void 0},get"data-open"(){return f.open()?``:void 0},get"data-closed"(){return f.open()?void 0:``},get"data-disabled"(){return d.state().disabled?``:void 0},get"data-orientation"(){return d.state().orientation},get"data-index"(){return t(()=>d.state().index>=0)()?String(d.state().index):void 0},get"data-starting-style"(){return f.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return f.transitionStatus()===`ending`?``:void 0}},_,{ref:[e.ref,e=>m.setPanelEl(e)],get class(){return t(()=>typeof e.class==`function`)()?e.class(h()):e.class},get style(){return g()}})):void 0)}var W=d(`<div class="px-3 py-2">Base UI is a library of high-quality unstyled SolidJS components for design systems and web apps.`),G=d(`<div class="px-3 py-2">Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before, you’ll feel at home.`),K=d(`<div class="px-3 py-2">Of course! Base UI is free and open source.`),se=d(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function ce(){return u(F,{class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[u(z,{get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is Base UI?`,u(q,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(W)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How do I get started?`,u(q,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(G)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Can I use it for my project?`,u(q,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(K)}})]}})]}})}function q(e){var t=o(se);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),s(),t}var le=d(`<div class="px-3 py-2">Base UI is a library of high-quality unstyled SolidJS components for design systems and web apps.`),ue=d(`<div class="px-3 py-2">Head to the “Quick start” guide in the docs. If you’ve used unstyled libraries before, you’ll feel at home.`),de=d(`<div class="px-3 py-2">Of course! Base UI is free and open source.`),fe=d(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function pe(){return u(F,{multiple:!0,class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[u(z,{get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is Base UI?`,u(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(le)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How do I get started?`,u(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(ue)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Can I use it for my project?`,u(J,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(de)}})]}})]}})}function J(e){var t=o(fe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),s(),t}var me=d(`<div class="px-3 py-2">Standard shipping takes 3–5 business days. Express delivery arrives in 1–2 business days.`),he=d(`<div class="px-3 py-2">You can return any item within 30 days of delivery. Opened items may be subject to a 10% restocking fee.`),ge=d(`<div class="px-3 py-2">Yes, we ship to over 40 countries. International orders typically arrive within 7–14 business days.`),_e=d(`<div class="px-3 py-2">Once your order ships, you’ll receive a tracking link by email. Tracking updates can take up to 24 hours to appear.`),Y=d(`<svg><path d="M1.5 8h13M8 14.5v-13">`);function ve(){return u(F,{hiddenUntilFound:!0,class:`flex w-full max-w-80 flex-col border border-neutral-950 text-neutral-950 dark:border-white dark:text-white`,get children(){return[u(z,{get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How long does shipping take?`,u(X,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(me)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`What is your return policy?`,u(X,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(he)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`Do you ship internationally?`,u(X,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(ge)}})]}}),u(z,{class:`border-t border-neutral-950 dark:border-white`,get children(){return[u(B,{get children(){return u(V,{class:`group flex w-full items-center justify-between gap-4 bg-transparent px-3 py-2 text-left text-sm font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800`,get children(){return[`How can I track my order?`,u(X,{class:`shrink-0 transition-transform duration-100 ease-[ease-out] group-data-[panel-open]:rotate-45`})]}})}}),u(U,{class:`h-[var(--accordion-panel-height)] overflow-hidden text-sm transition-[height] duration-150 ease-[ease-out] data-[ending-style]:h-0 data-[starting-style]:h-0`,get children(){return o(_e)}})]}})]}})}function X(e){var t=o(Y);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`},e,{get style(){return typeof e.style==`object`?{display:`block`,...e.style}:{display:`block`}}}],!0),s(),t}var Z=g(`# Accordion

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
| render | \`ComponentRenderProp<HTMLProps, AccordionRoot.State<Value>>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, AccordionItemState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-disabled | - | Present when the accordion item is disabled. |
| data-open | - | Present when the accordion item is open. |
| data-closed | - | Present when the accordion item is closed. |
| data-orientation | - | Indicates the orientation of the accordion. |

### Header

A heading that labels the corresponding panel.
Renders an \`<h3>\` element.

**Header Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: AccordionHeaderState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AccordionHeaderState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AccordionHeaderState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, AccordionTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, AccordionPanelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Panel Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-index | number | Indicates the index of the accordion item. |
| data-open | - | Present when the accordion panel is open. |
| data-closed | - | Present when the accordion panel is closed. |
| data-orientation | - | Indicates the orientation of the accordion. |
| data-disabled | - | Present when the accordion item is disabled. |
| data-starting-style | - | Present when the panel begins animating in. |
| data-ending-style | - | Present when the panel is animating out. |

**Panel CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --accordion-panel-height | number | The accordion panel's height. |
| --accordion-panel-width | number | The accordion panel's width. |
`,[`Root`,`Item`,`Header`,`Trigger`,`Panel`]);function Q(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,kbd:`kbd`,p:`p`},f(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),m(h,{children:[p(r,{preview:p(ce,{}),title:`Accordion.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,p(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,p(t.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Accordion } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/accordion'</span></span>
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
`,p(t.h2,{id:`examples`,children:`Examples`}),`
`,p(t.h3,{id:`open-multiple-panels`,children:`Open multiple panels`}),`
`,m(t.p,{children:[`Set `,p(t.code,{children:`multiple`}),` on `,p(t.code,{children:`Accordion.Root`}),` to allow several panels to stay open at the same time.`]}),`
`,p(r,{preview:p(pe,{}),title:`AccordionMultiple.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,p(t.h3,{id:`hidden-until-found`,children:`Hidden until found`}),`
`,m(t.p,{children:[`The `,p(t.code,{children:`hiddenUntilFound`}),` prop hides closed panels with `,p(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden`,children:p(t.code,{children:`hidden="until-found"`})}),` so the browser can search their contents and reveal the matching panel automatically. It can be set on each `,p(t.code,{children:`Accordion.Panel`}),`, or once on `,p(t.code,{children:`Accordion.Root`}),` to apply to all panels.`]}),`
`,m(t.p,{children:[`To try it, press `,p(t.kbd,{children:`Ctrl`}),`+`,p(t.kbd,{children:`F`}),` (`,p(t.kbd,{children:`Cmd`}),`+`,p(t.kbd,{children:`F`}),` on macOS) and search for "restocking"—the browser opens the closed panel containing the match. When `,p(t.code,{children:`hiddenUntilFound`}),` is enabled, closed panels always remain mounted in the DOM, which also makes their contents indexable by search engines.`]}),`
`,m(t.p,{children:[`Older browsers that don't support `,p(t.code,{children:`hidden="until-found"`}),` keep panels hidden until their trigger opens them, and find-in-page skips over the contents.`]}),`
`,p(r,{preview:p(ve,{}),title:`AccordionHiddenUntilFound.tsx`,children:p(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
`,p(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,p(t.h3,{id:`root`,children:`Root`}),`
`,p(Z.Root,{}),`
`,p(t.h3,{id:`item`,children:`Item`}),`
`,p(Z.Item,{}),`
`,p(t.h3,{id:`header`,children:`Header`}),`
`,p(Z.Header,{}),`
`,p(t.h3,{id:`trigger`,children:`Trigger`}),`
`,p(Z.Trigger,{}),`
`,p(t.h3,{id:`panel`,children:`Panel`}),`
`,p(Z.Panel,{})]})}function ye(e={}){let{wrapper:t}=Object.assign({},f(),e.components);return t?p(t,Object.assign({},e,{children:p(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var be=e=>{let t=f();return u(t.DocPage,{routePath:`/components/accordion`,title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/accordion`,baseUiHref:`https://base-ui.com/react/components/accordion`,headings:[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Open multiple panels`,slug:`open-multiple-panels`},{depth:3,text:`Hidden until found`,slug:`hidden-until-found`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Header`,slug:`header`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Panel`,slug:`panel`}],get children(){return u(ye,e)}})},xe={},Se={title:`Accordion`,description:`A set of collapsible panels with headings and keyboard navigation.`,section:`Components`,package:`@subf/ui/accordion`,baseUi:`https://base-ui.com/react/components/accordion`};export{be as default,Se as frontmatter,xe as route};