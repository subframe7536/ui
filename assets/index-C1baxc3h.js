import{$ as e,D as t,M as n,Ot as r,X as i,Y as a,at as o,g as s,h as c,ot as l,q as u,w as d,z as f}from"./base-CtiRzem-.js";import{i as p,n as m,r as h,t as g}from"./mdx-cVbaT4iO.js";import{t as _}from"./createTypes-BAt7aK4R.js";import{a as v,b as y,c as b,d as x,f as S,i as C,l as w,n as ee,o as T,s as E,t as D,u as O,x as te}from"./ComboboxEmpty-BNKQsRYA.js";import{l as ne}from"./filter-DpI0QPNY.js";import{t as re}from"./reasons-9a1L_1WR.js";function k(n){let s=i(()=>n.mode??`list`),c=i(()=>(s()===`inline`||s()===`both`)&&!n.readOnly),d=i(()=>s()===`inline`||s()===`none`),f=()=>n.value!==void 0,[p,m]=e(r(()=>n.defaultValue??``)),[h,g]=e(``);a(()=>({val:n.value,controlled:f(),inline:c()}),({controlled:e,inline:t})=>{(e||!t)&&r(h)!==``&&g(``)});let _=i(()=>c()&&h()!==``?h():f()?n.value??``:p()),v=i(()=>y({locale:n.locale})),b=i(()=>String((f()?n.value:p())??``).trim()),x=i(()=>d()||n.filter===null?null:n.filter??v().contains);function S(e,t){g(``),f()||m(e),n.onValueChange?.(e,t)}function C(e,t){n.onItemHighlighted?.(e,t),t.reason!==re.pointer&&g(r(c)&&e!=null?ne(e,n.itemToStringValue):``)}let w=l(n,`openOnInputClick`,`value`,`defaultValue`,`onValueChange`,`mode`,`itemToStringValue`,`onItemHighlighted`,`filter`);return u(te,o(w,{get itemToStringLabel(){return n.itemToStringValue},get openOnInputClick(){return n.openOnInputClick??!1},selectionMode:`none`,fillInputOnItemPress:!0,get filter(){return x()},get filterQuery(){return t(()=>s()===`both`)()?b():void 0},get autoComplete(){return t(()=>!!n.readOnly)()?`none`:s()},get inputValue(){return _()},get defaultInputValue(){return n.defaultValue},onInputValueChange:S,onItemHighlighted:C}))}var ie=ee;function A(e){return ie(e)}var ae=f(`<label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">Search tags<!$><!/>`),j=f(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No tags found.`);function M(){return u(k,{items:N,get children(){return[(()=>{var e=c(ae),t=e.firstChild.nextSibling,[n,r]=s(t.nextSibling);return d(e,u(S,{placeholder:`e.g. feature`,class:`h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:opacity-100 placeholder:text-neutral-500 placeholder:[-webkit-text-fill-color:var(--color-neutral-500)] dark:placeholder:text-neutral-400 dark:placeholder:[-webkit-text-fill-color:var(--color-neutral-400)] focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),u(b,{get children(){return u(E,{class:`outline-hidden`,sideOffset:4,get children(){return u(T,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(D,{get children(){return c(j)}}),u(O,{class:`outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0`,children:e=>u(A,{class:`flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return e.value}})})]}})}})}})]}})}var N=[{id:`t1`,value:`feature`},{id:`t2`,value:`fix`},{id:`t3`,value:`bug`},{id:`t4`,value:`docs`},{id:`t5`,value:`internal`},{id:`t6`,value:`mobile`},{id:`c-accordion`,value:`component: accordion`},{id:`c-alert-dialog`,value:`component: alert dialog`},{id:`c-autocomplete`,value:`component: autocomplete`},{id:`c-avatar`,value:`component: avatar`},{id:`c-checkbox`,value:`component: checkbox`},{id:`c-checkbox-group`,value:`component: checkbox group`},{id:`c-collapsible`,value:`component: collapsible`},{id:`c-combobox`,value:`component: combobox`},{id:`c-context-menu`,value:`component: context menu`},{id:`c-dialog`,value:`component: dialog`},{id:`c-field`,value:`component: field`},{id:`c-fieldset`,value:`component: fieldset`},{id:`c-filterable-menu`,value:`component: filterable menu`},{id:`c-form`,value:`component: form`},{id:`c-input`,value:`component: input`},{id:`c-menu`,value:`component: menu`},{id:`c-menubar`,value:`component: menubar`},{id:`c-meter`,value:`component: meter`},{id:`c-navigation-menu`,value:`component: navigation menu`},{id:`c-number-field`,value:`component: number field`},{id:`c-popover`,value:`component: popover`},{id:`c-preview-card`,value:`component: preview card`},{id:`c-progress`,value:`component: progress`},{id:`c-radio`,value:`component: radio`},{id:`c-scroll-area`,value:`component: scroll area`},{id:`c-select`,value:`component: select`},{id:`c-separator`,value:`component: separator`},{id:`c-slider`,value:`component: slider`},{id:`c-switch`,value:`component: switch`},{id:`c-tabs`,value:`component: tabs`},{id:`c-toast`,value:`component: toast`},{id:`c-toggle`,value:`component: toggle`},{id:`c-toggle-group`,value:`component: toggle group`},{id:`c-toolbar`,value:`component: toolbar`},{id:`c-tooltip`,value:`component: tooltip`}],P=f(`<label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">Auto highlight on type<!$><!/>`),F=f(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No tags found.`);function I(){return u(k,{items:L,autoHighlight:!0,get children(){return[(()=>{var e=c(P),t=e.firstChild.nextSibling,[n,r]=s(t.nextSibling);return d(e,u(S,{placeholder:`e.g. feature`,class:`h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),u(b,{get children(){return u(E,{class:`outline-hidden`,sideOffset:4,get children(){return u(T,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(D,{get children(){return c(F)}}),u(O,{class:`outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0`,children:e=>u(A,{class:`flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return e.value}})})]}})}})}})]}})}var L=[{id:`t1`,value:`feature`},{id:`t2`,value:`fix`},{id:`t3`,value:`bug`},{id:`t4`,value:`docs`},{id:`t5`,value:`internal`},{id:`t6`,value:`mobile`},{id:`c-accordion`,value:`component: accordion`},{id:`c-alert-dialog`,value:`component: alert dialog`},{id:`c-autocomplete`,value:`component: autocomplete`},{id:`c-avatar`,value:`component: avatar`},{id:`c-checkbox`,value:`component: checkbox`},{id:`c-checkbox-group`,value:`component: checkbox group`},{id:`c-collapsible`,value:`component: collapsible`},{id:`c-combobox`,value:`component: combobox`},{id:`c-context-menu`,value:`component: context menu`},{id:`c-dialog`,value:`component: dialog`},{id:`c-field`,value:`component: field`},{id:`c-fieldset`,value:`component: fieldset`},{id:`c-filterable-menu`,value:`component: filterable menu`},{id:`c-form`,value:`component: form`},{id:`c-input`,value:`component: input`},{id:`c-menu`,value:`component: menu`},{id:`c-menubar`,value:`component: menubar`},{id:`c-meter`,value:`component: meter`},{id:`c-navigation-menu`,value:`component: navigation menu`},{id:`c-number-field`,value:`component: number field`},{id:`c-popover`,value:`component: popover`},{id:`c-preview-card`,value:`component: preview card`},{id:`c-progress`,value:`component: progress`},{id:`c-radio`,value:`component: radio`},{id:`c-scroll-area`,value:`component: scroll area`},{id:`c-select`,value:`component: select`},{id:`c-separator`,value:`component: separator`},{id:`c-slider`,value:`component: slider`},{id:`c-switch`,value:`component: switch`},{id:`c-tabs`,value:`component: tabs`},{id:`c-toast`,value:`component: toast`},{id:`c-toggle`,value:`component: toggle`},{id:`c-toggle-group`,value:`component: toggle group`},{id:`c-toolbar`,value:`component: toolbar`},{id:`c-tooltip`,value:`component: tooltip`}],R=f(`<label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">Search tags<!$><!/>`);function z(){return u(k,{items:B,mode:`both`,get children(){return[(()=>{var e=c(R),t=e.firstChild.nextSibling,[n,r]=s(t.nextSibling);return d(e,u(S,{placeholder:`e.g. feature`,class:`h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),u(b,{get children(){return u(E,{class:`outline-hidden data-[empty]:hidden`,sideOffset:4,get children(){return u(T,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return u(O,{class:`outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0`,children:e=>u(A,{class:`flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return e.value}})})}})}})}})]}})}var B=[{id:`t1`,value:`feature`},{id:`t2`,value:`fix`},{id:`t3`,value:`bug`},{id:`t4`,value:`docs`},{id:`t5`,value:`internal`},{id:`t6`,value:`mobile`},{id:`c-accordion`,value:`component: accordion`},{id:`c-alert-dialog`,value:`component: alert dialog`},{id:`c-autocomplete`,value:`component: autocomplete`},{id:`c-avatar`,value:`component: avatar`},{id:`c-checkbox`,value:`component: checkbox`},{id:`c-checkbox-group`,value:`component: checkbox group`},{id:`c-collapsible`,value:`component: collapsible`},{id:`c-combobox`,value:`component: combobox`},{id:`c-context-menu`,value:`component: context menu`},{id:`c-dialog`,value:`component: dialog`},{id:`c-field`,value:`component: field`},{id:`c-fieldset`,value:`component: fieldset`},{id:`c-filterable-menu`,value:`component: filterable menu`},{id:`c-form`,value:`component: form`},{id:`c-input`,value:`component: input`},{id:`c-menu`,value:`component: menu`},{id:`c-menubar`,value:`component: menubar`},{id:`c-meter`,value:`component: meter`},{id:`c-navigation-menu`,value:`component: navigation menu`},{id:`c-number-field`,value:`component: number field`},{id:`c-popover`,value:`component: popover`},{id:`c-preview-card`,value:`component: preview card`},{id:`c-progress`,value:`component: progress`},{id:`c-radio`,value:`component: radio`},{id:`c-scroll-area`,value:`component: scroll area`},{id:`c-select`,value:`component: select`},{id:`c-separator`,value:`component: separator`},{id:`c-slider`,value:`component: slider`},{id:`c-switch`,value:`component: switch`},{id:`c-tabs`,value:`component: tabs`},{id:`c-toast`,value:`component: toast`},{id:`c-toggle`,value:`component: toggle`},{id:`c-toggle-group`,value:`component: toggle group`},{id:`c-toolbar`,value:`component: toolbar`},{id:`c-tooltip`,value:`component: tooltip`}],V=f(`<label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">Select a tag<!$><!/>`),H=f(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No tags found.`);function U(){return u(k,{items:K,get children(){return[(()=>{var e=c(V),t=e.firstChild.nextSibling,[n,r]=s(t.nextSibling);return d(e,u(S,{placeholder:`e.g. feature`,class:`h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),u(b,{get children(){return u(E,{class:`outline-hidden`,sideOffset:4,get children(){return u(T,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(D,{get children(){return c(H)}}),u(O,{class:`outline-0 overflow-y-auto py-1 scroll-py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0`,children:e=>u(v,{get items(){return e.items},class:`block pb-2 last:pb-0`,get children(){return[u(C,{class:`p-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,get children(){return e.value}}),u(x,{children:e=>u(A,{class:`flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return e.label}})})]}})})]}})}})}})]}})}var W=[{id:`t1`,label:`feature`,group:`Type`},{id:`t2`,label:`fix`,group:`Type`},{id:`t3`,label:`bug`,group:`Type`},{id:`t4`,label:`docs`,group:`Type`},{id:`t5`,label:`internal`,group:`Type`},{id:`t6`,label:`mobile`,group:`Type`},{id:`c-accordion`,label:`component: accordion`,group:`Component`},{id:`c-alert-dialog`,label:`component: alert dialog`,group:`Component`},{id:`c-autocomplete`,label:`component: autocomplete`,group:`Component`},{id:`c-avatar`,label:`component: avatar`,group:`Component`},{id:`c-checkbox`,label:`component: checkbox`,group:`Component`},{id:`c-checkbox-group`,label:`component: checkbox group`,group:`Component`},{id:`c-collapsible`,label:`component: collapsible`,group:`Component`},{id:`c-combobox`,label:`component: combobox`,group:`Component`},{id:`c-context-menu`,label:`component: context menu`,group:`Component`},{id:`c-dialog`,label:`component: dialog`,group:`Component`},{id:`c-field`,label:`component: field`,group:`Component`},{id:`c-fieldset`,label:`component: fieldset`,group:`Component`},{id:`c-filterable-menu`,label:`component: filterable menu`,group:`Component`},{id:`c-form`,label:`component: form`,group:`Component`},{id:`c-input`,label:`component: input`,group:`Component`},{id:`c-menu`,label:`component: menu`,group:`Component`},{id:`c-menubar`,label:`component: menubar`,group:`Component`},{id:`c-meter`,label:`component: meter`,group:`Component`},{id:`c-navigation-menu`,label:`component: navigation menu`,group:`Component`},{id:`c-number-field`,label:`component: number field`,group:`Component`},{id:`c-popover`,label:`component: popover`,group:`Component`},{id:`c-preview-card`,label:`component: preview card`,group:`Component`},{id:`c-progress`,label:`component: progress`,group:`Component`},{id:`c-radio`,label:`component: radio`,group:`Component`},{id:`c-scroll-area`,label:`component: scroll area`,group:`Component`},{id:`c-select`,label:`component: select`,group:`Component`},{id:`c-separator`,label:`component: separator`,group:`Component`},{id:`c-slider`,label:`component: slider`,group:`Component`},{id:`c-switch`,label:`component: switch`,group:`Component`},{id:`c-tabs`,label:`component: tabs`,group:`Component`},{id:`c-toast`,label:`component: toast`,group:`Component`},{id:`c-toggle`,label:`component: toggle`,group:`Component`},{id:`c-toggle-group`,label:`component: toggle group`,group:`Component`},{id:`c-toolbar`,label:`component: toolbar`,group:`Component`},{id:`c-tooltip`,label:`component: tooltip`,group:`Component`}];function G(e){let t={};return e.forEach(e=>{(t[e.group]??=[]).push(e)}),[`Type`,`Component`].map(e=>({value:e,items:t[e]??[]}))}var K=G(W),q=f(`<label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">Limit results to 8<!$><!/>`),oe=f(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No results found for "<!$><!/>"`),se=f(`<div class="py-2 pr-4 pl-2 text-sm text-neutral-500 dark:text-neutral-400">`),J=8;function ce(){let[r,a]=e(``),{contains:o}=y({sensitivity:`base`}),l=i(()=>{let e=r().trim();return e?Y.filter(t=>o(t.value,e)).length:Y.length}),f=()=>Math.max(0,l()-J);return u(k,{items:Y,get value(){return r()},onValueChange:a,limit:J,get children(){return[(()=>{var e=c(q),t=e.firstChild.nextSibling,[n,r]=s(t.nextSibling);return d(e,u(S,{placeholder:`e.g. component`,class:`h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),u(b,{get children(){return u(E,{class:`outline-hidden`,sideOffset:4,get children(){return u(T,{class:`w-[var(--anchor-width)] max-h-[min(var(--available-height),22.5rem)] max-w-[var(--available-width)] overflow-y-auto scroll-pt-1 scroll-pb-1 overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(D,{get children(){var e=c(oe),t=e.firstChild.nextSibling,[i,a]=s(t.nextSibling);return d(e,n(()=>r()),i,a),e}}),u(O,{children:e=>u(A,{class:`flex cursor-default py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return e.value}})}),u(w,{get children(){return t(()=>t(()=>f()>0)()?(()=>{var e=c(se);return d(e,()=>`Hiding ${f()} results (type a more specific query to narrow results)`),e})():void 0)}})]}})}})}})]}})}var Y=[{id:`t1`,value:`feature`},{id:`t2`,value:`fix`},{id:`t3`,value:`bug`},{id:`t4`,value:`docs`},{id:`t5`,value:`internal`},{id:`t6`,value:`mobile`},{id:`t7`,value:`frontend`},{id:`t8`,value:`backend`},{id:`t9`,value:`performance`},{id:`t10`,value:`accessibility`},{id:`t11`,value:`design`},{id:`t12`,value:`research`},{id:`t13`,value:`testing`},{id:`t14`,value:`infrastructure`},{id:`t15`,value:`documentation`},{id:`c-accordion`,value:`component: accordion`},{id:`c-alert-dialog`,value:`component: alert dialog`},{id:`c-autocomplete`,value:`component: autocomplete`},{id:`c-avatar`,value:`component: avatar`},{id:`c-checkbox`,value:`component: checkbox`},{id:`c-checkbox-group`,value:`component: checkbox group`},{id:`c-collapsible`,value:`component: collapsible`},{id:`c-combobox`,value:`component: combobox`},{id:`c-context-menu`,value:`component: context menu`},{id:`c-dialog`,value:`component: dialog`},{id:`c-field`,value:`component: field`},{id:`c-fieldset`,value:`component: fieldset`},{id:`c-filterable-menu`,value:`component: filterable menu`},{id:`c-form`,value:`component: form`},{id:`c-input`,value:`component: input`},{id:`c-menu`,value:`component: menu`},{id:`c-menubar`,value:`component: menubar`},{id:`c-meter`,value:`component: meter`},{id:`c-navigation-menu`,value:`component: navigation menu`},{id:`c-number-field`,value:`component: number field`},{id:`c-popover`,value:`component: popover`},{id:`c-preview-card`,value:`component: preview card`},{id:`c-progress`,value:`component: progress`},{id:`c-radio`,value:`component: radio`},{id:`c-scroll-area`,value:`component: scroll area`},{id:`c-select`,value:`component: select`},{id:`c-separator`,value:`component: separator`},{id:`c-slider`,value:`component: slider`},{id:`c-switch`,value:`component: switch`},{id:`c-tabs`,value:`component: tabs`},{id:`c-toast`,value:`component: toast`},{id:`c-toggle`,value:`component: toggle`},{id:`c-toggle-group`,value:`component: toggle group`},{id:`c-toolbar`,value:`component: toolbar`},{id:`c-tooltip`,value:`component: tooltip`}],X=_(`# Autocomplete

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the autocomplete.
Doesn't render its own HTML element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| form | \`string\` | - | Identifies the form that owns the internal input. |
| items | \`ReadonlyArray<ItemValue> \\| ReadonlyArray<Group<ItemValue>>\` | - | The items to be displayed in the list. Can be either a flat array of items or an array of groups with items. |
| filteredItems | \`ReadonlyArray<ItemValue> \\| ReadonlyArray<Group<ItemValue>>\` | - | Filtered items to display in the list. |
| filter | \`AriaCombobox.Props<ItemValue, 'none'>['filter']\` | - | Filter function used to match items against the input query. |
| mode | \`'list' \\| 'both' \\| 'inline' \\| 'none'\` | \`'list'\` | Controls how the autocomplete behaves with respect to list filtering and inline autocompletion. |
| inline | \`boolean\` | \`false\` | Whether the list is rendered inline without using the component's own popup. |
| autoHighlight | \`boolean \\| 'always'\` | \`false\` | Whether the first matching item is highlighted automatically. |
| keepHighlight | \`boolean\` | \`false\` | Whether the highlighted item should be preserved when the pointer leaves the list. |
| highlightItemOnHover | \`boolean\` | \`true\` | Whether moving the pointer over items should highlight them. |
| defaultValue | \`string\` | - | The uncontrolled input value of the autocomplete when it's initially rendered. |
| value | \`string\` | - | The input value of the autocomplete. Use when controlled. |
| onValueChange | \`((value: string, eventDetails: AutocompleteRootChangeEventDetails) => void)\` | - | Event handler called when the input value of the autocomplete changes. |
| submitOnItemClick | \`boolean\` | \`false\` | Whether clicking an item should submit the autocomplete's owning form. |
| itemToStringValue | \`((itemValue: ItemValue) => string)\` | - | Converts an object item value to a string representation for display and form submission. |
| actionsRef | \`{ current: AutocompleteRootActions \\| null } \\| ((actions: AutocompleteRootActions) => void)\` | - | A ref to imperative actions (\`unmount\`, \`close\`). |
| onOpenChange | \`((open: boolean, eventDetails: AutocompleteRootOpenChangeEventDetails) => void)\` | - | Event handler called when the popup is opened or closed. |
| onItemHighlighted | \`(( highlightedValue: ItemValue, eventDetails: AutocompleteRootHighlightEventDetails, ) => void)\` | - | Callback fired when an item is highlighted or unhighlighted. |
| openOnInputClick | \`boolean\` | \`false\` | Whether the popup opens when clicking the input. |

### Value

The current value of the autocomplete.
Doesn't render its own HTML element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element \\| ((value: string) => JSX.Element)\` | - | - |

### Trigger

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: AutocompleteTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AutocompleteTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AutocompleteTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the trigger is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-required | - | Present when the component is required. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the trigger is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |

### Input

A text input to search for items in the list.
Renders an \`<input>\` element.

**Input Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: ComboboxInputState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxInputState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxInputState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-required | - | Present when the component is required. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the input is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |

### InputGroup

**InputGroup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: AutocompleteInputGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AutocompleteInputGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AutocompleteInputGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**InputGroup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input group is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the component is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |

### Icon

An icon that indicates that the trigger button opens a popup.
Renders a \`<span>\` element.

**Icon Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxIconState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxIconState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxIconState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Clear

Clears the value when clicked.
Renders a \`<button>\` element.

**Clear Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| keepMounted | \`boolean\` | \`false\` | Whether the clear button should remain mounted in the DOM when not visible. |
| class | \`ClassValue \\| ((state: ComboboxClearState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxClearState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxClearState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Clear Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-disabled | - | Present when the button is disabled. |
| data-visible | - | Present when the clear button is visible. |
| data-starting-style | - | Present when the button begins animating in. |
| data-ending-style | - | Present when the button is animating out. |

### List

A list container for the items.
Renders a \`<div>\` element.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element \\| ((item: any, index: number) => JSX.Element)\` | - | - |
| class | \`ClassValue \\| ((state: ComboboxListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxListState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Status

Displays a status message whose content changes are announced politely to screen readers.
Useful for conveying the status of an asynchronously loaded list.
Renders a \`<div>\` element.

**Status Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxStatusState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxStatusState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxStatusState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element\` | - | - |
| container | \`HTMLElement \\| null\` | - | A parent element to render the portal element into. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |

### Backdrop

An overlay displayed beneath the popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxBackdropState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Backdrop Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |

### Positioner

Positions the popup against the input or anchor element.
Renders a \`<div>\` element.

**Positioner Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| side | \`Side\` | \`'bottom'\` | Which side of the anchor element to align the popup against. |
| align | \`Align\` | \`'start'\` | How to align the popup relative to the specified side. |
| sideOffset | \`number\` | \`0\` | Distance between the anchor and the popup in pixels. |
| alignOffset | \`number\` | \`0\` | Additional offset along the alignment axis in pixels. |
| collisionPadding | \`number\` | \`5\` | Additional space to maintain from the edge of the collision boundary. |
| anchor | \`ReferenceElement \\| null \\| { current: ReferenceElement \\| null } \\| (() => ReferenceElement \\| null)\` | - | An element to position the popup against. |
| positionMethod | \`'absolute' \\| 'fixed'\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| sticky | \`boolean\` | - | Whether the popup remains mounted in the DOM when closed. |
| arrowPadding | \`number\` | \`5\` | Minimum padding between the arrow and the edges of the popup. |
| collisionBoundary | \`CollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the popup is confined to. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the popup tracking any layout shift of its positioning anchor. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| class | \`ClassValue \\| ((state: ComboboxPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxPositionerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-empty | - | Present when the items list is empty. |
| data-instant | 'click' | 'dismiss' | Present if animations should be instant. |

**Positioner CSS Variables:**

| Variable | Type | Description |
| :------- | :--- | :---------- |
| --available-width | number | The available width between the trigger and the edge of the viewport. |
| --available-height | number | The available height between the trigger and the edge of the viewport. |
| --anchor-width | number | The anchor's width. |
| --anchor-height | number | The anchor's height. |
| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |

### Popup

A container for the list.
Renders a \`<div>\` element.

**Popup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| initialFocus | \`boolean \\| { current: HTMLElement \\| null } \\| ((interactionType: string) => HTMLElement \\| null \\| boolean \\| void)\` | - | Determines the element to focus when the popup is opened. |
| finalFocus | \`boolean \\| { current: HTMLElement \\| null } \\| ((interactionType: string) => HTMLElement \\| null \\| boolean \\| void)\` | - | Determines the element to focus when the popup is closed. |
| class | \`ClassValue \\| ((state: ComboboxPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxPopupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-empty | - | Present when the items list is empty. |
| data-instant | 'click' | 'dismiss' | Present if animations should be instant. |

### Arrow

Displays an element positioned against the combobox anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxArrowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' | 'center' | 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the arrow is uncentered. |

### Group

Groups related combobox items with the corresponding label.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| items | \`ReadonlyArray<any>\` | - | The items belonging to this group (when rendering grouped collections). |
| class | \`ClassValue \\| ((state: ComboboxGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Group Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input group is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' | 'bottom' | 'left' | 'right' | 'inline-end' | 'inline-start' | null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the component is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |

### GroupLabel

An accessible label that is automatically associated with its parent group.
Renders a \`<div>\` element.

**GroupLabel Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxGroupLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxGroupLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxGroupLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Item

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| index | \`number\` | - | The index of the item in the list. Improves performance when specified. |
| value | \`any\` | \`null\` | A unique value that identifies this item. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: AutocompleteItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AutocompleteItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AutocompleteItemState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Row

Displays a single row of items in a grid list.
Enable \`grid\` on the root component to turn the listbox into a grid.
Renders a \`<div>\` element.

**Row Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxRowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxRowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxRowState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Collection

Renders filtered list items.
Doesn't render its own HTML element.

If rendering a flat list, pass a function child to the \`List\` component instead, which implicitly wraps it.

**Collection Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children* | \`(item: any, index: number) => JSX.Element\` | - | - |

### Empty

Renders its children only when the list is empty.
Requires the \`items\` prop on the root component.
Announces changes politely to screen readers.
Renders a \`<div>\` element.

**Empty Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxEmptyState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxEmptyState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxEmptyState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Separator

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`Orientation\` | \`'horizontal'\` | The orientation of the separator. |
| class | \`ClassValue \\| ((state: AutocompleteSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: AutocompleteSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, AutocompleteSeparatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator. |

### useFilter

Matches items against a query using \`Intl.Collator\` for robust string matching.

### useFilteredItems

Returns the internally filtered items.
Treat the result as read-only: it is internal state and may be a shared frozen array.
`,[`Root`,`Value`,`Trigger`,`Input`,`InputGroup`,`Icon`,`Clear`,`List`,`Status`,`Portal`,`Backdrop`,`Positioner`,`Popup`,`Arrow`,`Group`,`GroupLabel`,`Item`,`Row`,`Collection`,`Empty`,`Separator`,`useFilter`,`useFilteredItems`]);function Z(e){let t=Object.assign({a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},p(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),h(g,{children:[m(r,{preview:m(M,{}),title:`BasicAutocomplete.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicAutocompleteDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tags</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Search tags</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. feature"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:opacity-100 placeholder:text-neutral-500 placeholder:[-webkit-text-fill-color:var(--color-neutral-500)] dark:placeholder:text-neutral-400 dark:placeholder:[-webkit-text-fill-color:var(--color-neutral-400)] focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No tags found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tag</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tag</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">tag.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> tags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t1'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'feature'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t2'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'fix'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t3'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'bug'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t4'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t5'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'internal'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t6'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mobile'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-accordion'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: accordion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-alert-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: alert dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-autocomplete'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: autocomplete'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-avatar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: avatar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-collapsible'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: collapsible'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-combobox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: combobox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-context-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: context menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-fieldset'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: fieldset'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-filterable-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: filterable menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-form'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: form'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-input'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: input'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menubar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menubar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-meter'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: meter'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-navigation-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: navigation menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-number-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: number field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-popover'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: popover'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-preview-card'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: preview card'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-progress'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: progress'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-radio'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: radio'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-scroll-area'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: scroll area'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-select'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: select'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-separator'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: separator'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-slider'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: slider'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-switch'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: switch'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tabs'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tabs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toast'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toast'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toolbar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toolbar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tooltip'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tooltip'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

export function BasicAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={tags}>
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Search tags
        <Autocomplete.Input
          placeholder="e.g. feature"
          class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:opacity-100 placeholder:text-neutral-500 placeholder:[-webkit-text-fill-color:var(--color-neutral-500)] dark:placeholder:text-neutral-400 dark:placeholder:[-webkit-text-fill-color:var(--color-neutral-400)] focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
        />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No tags found.
              </div>
            </Autocomplete.Empty>
            <Autocomplete.List class="outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0">
              {(tag: Tag) => (
                <Autocomplete.Item
                  class="flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                  value={tag}
                >
                  {tag.value}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

interface Tag {
  id: string
  value: string
}

const tags: Array<Tag> = [
  { id: 't1', value: 'feature' },
  { id: 't2', value: 'fix' },
  { id: 't3', value: 'bug' },
  { id: 't4', value: 'docs' },
  { id: 't5', value: 'internal' },
  { id: 't6', value: 'mobile' },
  { id: 'c-accordion', value: 'component: accordion' },
  { id: 'c-alert-dialog', value: 'component: alert dialog' },
  { id: 'c-autocomplete', value: 'component: autocomplete' },
  { id: 'c-avatar', value: 'component: avatar' },
  { id: 'c-checkbox', value: 'component: checkbox' },
  { id: 'c-checkbox-group', value: 'component: checkbox group' },
  { id: 'c-collapsible', value: 'component: collapsible' },
  { id: 'c-combobox', value: 'component: combobox' },
  { id: 'c-context-menu', value: 'component: context menu' },
  { id: 'c-dialog', value: 'component: dialog' },
  { id: 'c-field', value: 'component: field' },
  { id: 'c-fieldset', value: 'component: fieldset' },
  { id: 'c-filterable-menu', value: 'component: filterable menu' },
  { id: 'c-form', value: 'component: form' },
  { id: 'c-input', value: 'component: input' },
  { id: 'c-menu', value: 'component: menu' },
  { id: 'c-menubar', value: 'component: menubar' },
  { id: 'c-meter', value: 'component: meter' },
  { id: 'c-navigation-menu', value: 'component: navigation menu' },
  { id: 'c-number-field', value: 'component: number field' },
  { id: 'c-popover', value: 'component: popover' },
  { id: 'c-preview-card', value: 'component: preview card' },
  { id: 'c-progress', value: 'component: progress' },
  { id: 'c-radio', value: 'component: radio' },
  { id: 'c-scroll-area', value: 'component: scroll area' },
  { id: 'c-select', value: 'component: select' },
  { id: 'c-separator', value: 'component: separator' },
  { id: 'c-slider', value: 'component: slider' },
  { id: 'c-switch', value: 'component: switch' },
  { id: 'c-tabs', value: 'component: tabs' },
  { id: 'c-toast', value: 'component: toast' },
  { id: 'c-toggle', value: 'component: toggle' },
  { id: 'c-toggle-group', value: 'component: toggle group' },
  { id: 'c-toolbar', value: 'component: toolbar' },
  { id: 'c-tooltip', value: 'component: tooltip' },
]`,lang:`tsx`,title:`BasicAutocomplete.tsx`})}),`
`,m(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,h(t.ul,{children:[`
`,h(t.li,{children:[m(t.strong,{children:`Avoid when selection state is needed`}),`: Use `,m(t.a,{href:`/components/combobox`,children:`Combobox`}),` instead of Autocomplete if the selection should be remembered and the input value cannot be custom. Unlike Combobox, Autocomplete's input can contain free-form text, as its suggestions only `,m(t.em,{children:`optionally`}),` autocomplete the text.`]}),`
`,h(t.li,{children:[m(t.strong,{children:`Form controls must have an accessible name`}),`: It can be created using a `,m(t.code,{children:`<label>`}),` element or the `,m(t.code,{children:`Field`}),` component. See the `,m(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,h(t.li,{children:[m(t.strong,{children:`Closing animations`}),`: The popup stays rendered until its closing animation finishes. See `,m(t.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.`]}),`
`]}),`
`,m(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,h(t.p,{children:[`Import the `,m(t.code,{children:`Autocomplete`}),` namespace and compose the parts:`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Clear</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Status</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Autocomplete } from '@subf/ui/autocomplete'

export default () => (
  <Autocomplete.Root>
    <Autocomplete.Value />
    <Autocomplete.InputGroup>
      <Autocomplete.Input />
      <Autocomplete.Clear />
      <Autocomplete.Trigger>
        <Autocomplete.Icon />
      </Autocomplete.Trigger>
    </Autocomplete.InputGroup>
    <Autocomplete.Portal>
      <Autocomplete.Backdrop />
      <Autocomplete.Positioner>
        <Autocomplete.Popup>
          <Autocomplete.Arrow />
          <Autocomplete.Status />
          <Autocomplete.Empty />
          <Autocomplete.List>
            <Autocomplete.Group>
              <Autocomplete.GroupLabel />
              <Autocomplete.Collection>
                {(item) => <Autocomplete.Item value={item} />}
              </Autocomplete.Collection>
            </Autocomplete.Group>
            <Autocomplete.Row>
              <Autocomplete.Item />
            </Autocomplete.Row>
            <Autocomplete.Separator />
          </Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  </Autocomplete.Root>
)`,lang:`tsx`,title:`Anatomy`}),`
`,m(t.h2,{id:`item-values`,children:`Item values`}),`
`,h(t.p,{children:[`Each `,m(t.code,{children:`<Autocomplete.Item>`}),` takes a `,m(t.code,{children:`value`}),` prop identifying it. Pass the item being rendered, so that props like `,m(t.code,{children:`itemToStringValue`}),` receive it.`]}),`
`,m(t.h2,{id:`examples`,children:`Examples`}),`
`,m(t.h3,{id:`async-search`,children:`Async search`}),`
`,m(t.p,{children:`Load items asynchronously while typing and render custom status content.`}),`
`,m(t.h3,{id:`inline-autocomplete`,children:`Inline autocomplete`}),`
`,h(t.p,{children:[`Autofill the input with the highlighted item while navigating with arrow keys using the `,m(t.code,{children:`mode`}),` prop. Accepts `,m(t.code,{children:`aria-autocomplete`}),` values `,m(t.code,{children:`list`}),`, `,m(t.code,{children:`both`}),`, `,m(t.code,{children:`inline`}),`, or `,m(t.code,{children:`none`}),`.`]}),`
`,m(r,{preview:m(z,{}),title:`InlineAutocomplete.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> InlineAutocompleteDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tags</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> mode</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"both"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Search tags</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. feature"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden data-[empty]:hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tag</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tag</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">tag.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> tags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t1'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'feature'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t2'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'fix'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t3'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'bug'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t4'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t5'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'internal'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t6'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mobile'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-accordion'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: accordion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-alert-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: alert dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-autocomplete'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: autocomplete'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-avatar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: avatar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-collapsible'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: collapsible'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-combobox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: combobox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-context-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: context menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-fieldset'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: fieldset'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-filterable-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: filterable menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-form'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: form'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-input'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: input'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menubar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menubar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-meter'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: meter'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-navigation-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: navigation menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-number-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: number field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-popover'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: popover'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-preview-card'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: preview card'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-progress'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: progress'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-radio'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: radio'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-scroll-area'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: scroll area'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-select'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: select'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-separator'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: separator'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-slider'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: slider'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-switch'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: switch'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tabs'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tabs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toast'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toast'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toolbar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toolbar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tooltip'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tooltip'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

export function InlineAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={tags} mode="both">
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Search tags
        <Autocomplete.Input
          placeholder="e.g. feature"
          class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
        />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden data-[empty]:hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.List class="outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0">
              {(tag: Tag) => (
                <Autocomplete.Item
                  class="flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                  value={tag}
                >
                  {tag.value}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

interface Tag {
  id: string
  value: string
}

const tags: Array<Tag> = [
  { id: 't1', value: 'feature' },
  { id: 't2', value: 'fix' },
  { id: 't3', value: 'bug' },
  { id: 't4', value: 'docs' },
  { id: 't5', value: 'internal' },
  { id: 't6', value: 'mobile' },
  { id: 'c-accordion', value: 'component: accordion' },
  { id: 'c-alert-dialog', value: 'component: alert dialog' },
  { id: 'c-autocomplete', value: 'component: autocomplete' },
  { id: 'c-avatar', value: 'component: avatar' },
  { id: 'c-checkbox', value: 'component: checkbox' },
  { id: 'c-checkbox-group', value: 'component: checkbox group' },
  { id: 'c-collapsible', value: 'component: collapsible' },
  { id: 'c-combobox', value: 'component: combobox' },
  { id: 'c-context-menu', value: 'component: context menu' },
  { id: 'c-dialog', value: 'component: dialog' },
  { id: 'c-field', value: 'component: field' },
  { id: 'c-fieldset', value: 'component: fieldset' },
  { id: 'c-filterable-menu', value: 'component: filterable menu' },
  { id: 'c-form', value: 'component: form' },
  { id: 'c-input', value: 'component: input' },
  { id: 'c-menu', value: 'component: menu' },
  { id: 'c-menubar', value: 'component: menubar' },
  { id: 'c-meter', value: 'component: meter' },
  { id: 'c-navigation-menu', value: 'component: navigation menu' },
  { id: 'c-number-field', value: 'component: number field' },
  { id: 'c-popover', value: 'component: popover' },
  { id: 'c-preview-card', value: 'component: preview card' },
  { id: 'c-progress', value: 'component: progress' },
  { id: 'c-radio', value: 'component: radio' },
  { id: 'c-scroll-area', value: 'component: scroll area' },
  { id: 'c-select', value: 'component: select' },
  { id: 'c-separator', value: 'component: separator' },
  { id: 'c-slider', value: 'component: slider' },
  { id: 'c-switch', value: 'component: switch' },
  { id: 'c-tabs', value: 'component: tabs' },
  { id: 'c-toast', value: 'component: toast' },
  { id: 'c-toggle', value: 'component: toggle' },
  { id: 'c-toggle-group', value: 'component: toggle group' },
  { id: 'c-toolbar', value: 'component: toolbar' },
  { id: 'c-tooltip', value: 'component: tooltip' },
]`,lang:`tsx`,title:`InlineAutocomplete.tsx`})}),`
`,m(t.h3,{id:`grouped`,children:`Grouped`}),`
`,h(t.p,{children:[`Organize related options with `,m(t.code,{children:`<Autocomplete.Group>`}),` and `,m(t.code,{children:`<Autocomplete.GroupLabel>`}),` to add section headings inside the popup.`]}),`
`,h(t.p,{children:[`Groups are represented by an array of objects with an `,m(t.code,{children:`items`}),` property, which itself is an array of individual items for each group. An extra property, such as `,m(t.code,{children:`value`}),`, can be provided for the heading text when rendering the group label.`]}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1cd83c">  // @highlight</span></span>
<span class="line"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[]</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc">[] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1cd83c">    // @highlight</span></span>
<span class="line"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1cd83c">    // @highlight</span></span>
<span class="line"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Carrot'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Lettuce'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Spinach'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`interface ProduceGroupItem {
  value: string
  // @highlight
  items: string[]
}

const groups: ProduceGroupItem[] = [
  {
    value: 'Fruits',
    // @highlight
    items: ['Apple', 'Banana', 'Orange'],
  },
  {
    value: 'Vegetables',
    // @highlight
    items: ['Carrot', 'Lettuce', 'Spinach'],
  },
]`,lang:`tsx`,title:`Example`}),`
`,m(r,{preview:m(U,{}),title:`GroupedAutocomplete.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedAutocompleteDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupedTags</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Select a tag</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. feature"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No tags found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-0 overflow-y-auto py-1 scroll-py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> TagGroup</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group.items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block pb-2 last:pb-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">group.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tag</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tag</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">tag.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  group</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'Type'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'Component'</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> TagGroup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> tagsData</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t1'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'feature'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t2'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'fix'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t3'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'bug'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t4'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t5'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'internal'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t6'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'mobile'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-accordion'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: accordion'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-alert-dialog'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: alert dialog'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-autocomplete'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: autocomplete'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-avatar'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: avatar'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: checkbox'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox-group'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: checkbox group'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-collapsible'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: collapsible'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-combobox'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: combobox'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-context-menu'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: context menu'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-dialog'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: dialog'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-field'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: field'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-fieldset'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: fieldset'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-filterable-menu'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: filterable menu'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-form'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: form'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-input'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: input'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menu'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: menu'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menubar'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: menubar'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-meter'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: meter'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-navigation-menu'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: navigation menu'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-number-field'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: number field'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-popover'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: popover'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-preview-card'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: preview card'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-progress'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: progress'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-radio'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: radio'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-scroll-area'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: scroll area'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-select'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: select'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-separator'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: separator'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-slider'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: slider'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-switch'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: switch'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tabs'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: tabs'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toast'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: toast'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: toggle'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle-group'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: toggle group'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toolbar'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: toolbar'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tooltip'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'component: tooltip'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> groupTags</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">>)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TagGroup</span><span class="__shiki_1zt9fc">> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { [</span><span class="__shiki_2c9pt5">key</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"><span class="__shiki_1zt9fc">  tags.</span><span class="__shiki_27bdsv">forEach</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">t</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ;(groups[t.group] </span><span class="__shiki_1k5ro0">??=</span><span class="__shiki_1zt9fc"> []).</span><span class="__shiki_27bdsv">push</span><span class="__shiki_1zt9fc">(t)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> order</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Type'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Component'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> order.</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({ value, items: groups[value] </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1zt9fc"> [] }))</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groupedTags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">TagGroup</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> groupTags</span><span class="__shiki_1zt9fc">(tagsData)</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

export function GroupedAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={groupedTags}>
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Select a tag
        <Autocomplete.Input
          placeholder="e.g. feature"
          class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
        />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No tags found.
              </div>
            </Autocomplete.Empty>
            <Autocomplete.List class="outline-0 overflow-y-auto py-1 scroll-py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0">
              {(group: TagGroup) => (
                <Autocomplete.Group items={group.items} class="block pb-2 last:pb-0">
                  <Autocomplete.GroupLabel class="p-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400">
                    {group.value}
                  </Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(tag: Tag) => (
                      <Autocomplete.Item
                        class="flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                        value={tag}
                      >
                        {tag.label}
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

interface Tag {
  id: string
  label: string
  group: 'Type' | 'Component'
}

interface TagGroup {
  value: string
  items: Array<Tag>
}

const tagsData: Array<Tag> = [
  { id: 't1', label: 'feature', group: 'Type' },
  { id: 't2', label: 'fix', group: 'Type' },
  { id: 't3', label: 'bug', group: 'Type' },
  { id: 't4', label: 'docs', group: 'Type' },
  { id: 't5', label: 'internal', group: 'Type' },
  { id: 't6', label: 'mobile', group: 'Type' },
  { id: 'c-accordion', label: 'component: accordion', group: 'Component' },
  { id: 'c-alert-dialog', label: 'component: alert dialog', group: 'Component' },
  { id: 'c-autocomplete', label: 'component: autocomplete', group: 'Component' },
  { id: 'c-avatar', label: 'component: avatar', group: 'Component' },
  { id: 'c-checkbox', label: 'component: checkbox', group: 'Component' },
  { id: 'c-checkbox-group', label: 'component: checkbox group', group: 'Component' },
  { id: 'c-collapsible', label: 'component: collapsible', group: 'Component' },
  { id: 'c-combobox', label: 'component: combobox', group: 'Component' },
  { id: 'c-context-menu', label: 'component: context menu', group: 'Component' },
  { id: 'c-dialog', label: 'component: dialog', group: 'Component' },
  { id: 'c-field', label: 'component: field', group: 'Component' },
  { id: 'c-fieldset', label: 'component: fieldset', group: 'Component' },
  { id: 'c-filterable-menu', label: 'component: filterable menu', group: 'Component' },
  { id: 'c-form', label: 'component: form', group: 'Component' },
  { id: 'c-input', label: 'component: input', group: 'Component' },
  { id: 'c-menu', label: 'component: menu', group: 'Component' },
  { id: 'c-menubar', label: 'component: menubar', group: 'Component' },
  { id: 'c-meter', label: 'component: meter', group: 'Component' },
  { id: 'c-navigation-menu', label: 'component: navigation menu', group: 'Component' },
  { id: 'c-number-field', label: 'component: number field', group: 'Component' },
  { id: 'c-popover', label: 'component: popover', group: 'Component' },
  { id: 'c-preview-card', label: 'component: preview card', group: 'Component' },
  { id: 'c-progress', label: 'component: progress', group: 'Component' },
  { id: 'c-radio', label: 'component: radio', group: 'Component' },
  { id: 'c-scroll-area', label: 'component: scroll area', group: 'Component' },
  { id: 'c-select', label: 'component: select', group: 'Component' },
  { id: 'c-separator', label: 'component: separator', group: 'Component' },
  { id: 'c-slider', label: 'component: slider', group: 'Component' },
  { id: 'c-switch', label: 'component: switch', group: 'Component' },
  { id: 'c-tabs', label: 'component: tabs', group: 'Component' },
  { id: 'c-toast', label: 'component: toast', group: 'Component' },
  { id: 'c-toggle', label: 'component: toggle', group: 'Component' },
  { id: 'c-toggle-group', label: 'component: toggle group', group: 'Component' },
  { id: 'c-toolbar', label: 'component: toolbar', group: 'Component' },
  { id: 'c-tooltip', label: 'component: tooltip', group: 'Component' },
]

function groupTags(tags: Array<Tag>): Array<TagGroup> {
  const groups: { [key: string]: Array<Tag> } = {}
  tags.forEach((t) => {
    ;(groups[t.group] ??= []).push(t)
  })
  const order = ['Type', 'Component']
  return order.map((value) => ({ value, items: groups[value] ?? [] }))
}

const groupedTags: Array<TagGroup> = groupTags(tagsData)`,lang:`tsx`,title:`GroupedAutocomplete.tsx`})}),`
`,m(t.h3,{id:`fuzzy-matching`,children:`Fuzzy matching`}),`
`,m(t.p,{children:`Use fuzzy matching to find relevant results even when the query doesn't exactly match the item text.`}),`
`,m(t.h3,{id:`limit-results`,children:`Limit results`}),`
`,h(t.p,{children:[`Limit the number of visible items using the `,m(t.code,{children:`limit`}),` prop and guide users to refine their query using `,m(t.code,{children:`<Autocomplete.Status>`}),`.`]}),`
`,m(r,{preview:m(ce,{}),title:`LimitAutocomplete.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createMemo, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> limit</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 8</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> LimitAutocompleteDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">contains</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Autocomplete.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">({ sensitivity: </span><span class="__shiki_141hbl">'base'</span><span class="__shiki_1zt9fc"> })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> totalMatches</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> trimmed</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> value</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">trimmed) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> tags.</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> tags.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">t</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> contains</span><span class="__shiki_1zt9fc">(t.value, trimmed)).</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> moreCount</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">max</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">totalMatches</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1zt9fc"> limit)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tags</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> limit</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">limit</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Limit results to 8</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. component"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-h-[min(var(--available-height),22.5rem)] max-w-[var(--available-width)] overflow-y-auto scroll-pt-1 scroll-pb-1 overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No results found for "</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">"</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tag</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tag</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">tag.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">moreCount</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-4 pl-2 text-sm text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_141hbl">\`Hiding \${</span><span class="__shiki_27bdsv">moreCount</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">} results (type a more specific query to narrow results)\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1cd83c">// Larger dataset to make the limit visible.</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> tags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t1'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'feature'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t2'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'fix'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t3'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'bug'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t4'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t5'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'internal'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t6'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mobile'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t7'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'frontend'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t8'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'backend'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t9'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'performance'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t10'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'accessibility'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t11'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'design'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t12'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'research'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t13'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'testing'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t14'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'infrastructure'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t15'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'documentation'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-accordion'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: accordion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-alert-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: alert dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-autocomplete'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: autocomplete'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-avatar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: avatar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-collapsible'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: collapsible'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-combobox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: combobox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-context-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: context menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-fieldset'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: fieldset'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-filterable-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: filterable menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-form'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: form'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-input'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: input'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menubar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menubar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-meter'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: meter'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-navigation-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: navigation menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-number-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: number field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-popover'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: popover'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-preview-card'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: preview card'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-progress'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: progress'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-radio'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: radio'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-scroll-area'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: scroll area'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-select'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: select'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-separator'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: separator'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-slider'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: slider'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-switch'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: switch'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tabs'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tabs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toast'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toast'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toolbar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toolbar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tooltip'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tooltip'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'
import { Show, createMemo, createSignal } from 'solid-js'

const limit = 8

export function LimitAutocompleteDemo(): JSX.Element {
  const [value, setValue] = createSignal('')

  const { contains } = Autocomplete.useFilter({ sensitivity: 'base' })

  const totalMatches = createMemo(() => {
    const trimmed = value().trim()
    if (!trimmed) {
      return tags.length
    }
    return tags.filter((t) => contains(t.value, trimmed)).length
  })

  const moreCount = () => Math.max(0, totalMatches() - limit)

  return (
    <Autocomplete.Root items={tags} value={value()} onValueChange={setValue} limit={limit}>
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Limit results to 8
        <Autocomplete.Input
          placeholder="e.g. component"
          class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
        />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-h-[min(var(--available-height),22.5rem)] max-w-[var(--available-width)] overflow-y-auto scroll-pt-1 scroll-pb-1 overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.Empty>
              <div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No results found for "{value()}"
              </div>
            </Autocomplete.Empty>

            <Autocomplete.List>
              {(tag: Tag) => (
                <Autocomplete.Item
                  class="flex cursor-default py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                  value={tag}
                >
                  {tag.value}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>

            <Autocomplete.Status>
              <Show when={moreCount() > 0}>
                <div class="py-2 pr-4 pl-2 text-sm text-neutral-500 dark:text-neutral-400">
                  {\`Hiding \${moreCount()} results (type a more specific query to narrow results)\`}
                </div>
              </Show>
            </Autocomplete.Status>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

interface Tag {
  id: string
  value: string
}

// Larger dataset to make the limit visible.
const tags: Array<Tag> = [
  { id: 't1', value: 'feature' },
  { id: 't2', value: 'fix' },
  { id: 't3', value: 'bug' },
  { id: 't4', value: 'docs' },
  { id: 't5', value: 'internal' },
  { id: 't6', value: 'mobile' },
  { id: 't7', value: 'frontend' },
  { id: 't8', value: 'backend' },
  { id: 't9', value: 'performance' },
  { id: 't10', value: 'accessibility' },
  { id: 't11', value: 'design' },
  { id: 't12', value: 'research' },
  { id: 't13', value: 'testing' },
  { id: 't14', value: 'infrastructure' },
  { id: 't15', value: 'documentation' },
  { id: 'c-accordion', value: 'component: accordion' },
  { id: 'c-alert-dialog', value: 'component: alert dialog' },
  { id: 'c-autocomplete', value: 'component: autocomplete' },
  { id: 'c-avatar', value: 'component: avatar' },
  { id: 'c-checkbox', value: 'component: checkbox' },
  { id: 'c-checkbox-group', value: 'component: checkbox group' },
  { id: 'c-collapsible', value: 'component: collapsible' },
  { id: 'c-combobox', value: 'component: combobox' },
  { id: 'c-context-menu', value: 'component: context menu' },
  { id: 'c-dialog', value: 'component: dialog' },
  { id: 'c-field', value: 'component: field' },
  { id: 'c-fieldset', value: 'component: fieldset' },
  { id: 'c-filterable-menu', value: 'component: filterable menu' },
  { id: 'c-form', value: 'component: form' },
  { id: 'c-input', value: 'component: input' },
  { id: 'c-menu', value: 'component: menu' },
  { id: 'c-menubar', value: 'component: menubar' },
  { id: 'c-meter', value: 'component: meter' },
  { id: 'c-navigation-menu', value: 'component: navigation menu' },
  { id: 'c-number-field', value: 'component: number field' },
  { id: 'c-popover', value: 'component: popover' },
  { id: 'c-preview-card', value: 'component: preview card' },
  { id: 'c-progress', value: 'component: progress' },
  { id: 'c-radio', value: 'component: radio' },
  { id: 'c-scroll-area', value: 'component: scroll area' },
  { id: 'c-select', value: 'component: select' },
  { id: 'c-separator', value: 'component: separator' },
  { id: 'c-slider', value: 'component: slider' },
  { id: 'c-switch', value: 'component: switch' },
  { id: 'c-tabs', value: 'component: tabs' },
  { id: 'c-toast', value: 'component: toast' },
  { id: 'c-toggle', value: 'component: toggle' },
  { id: 'c-toggle-group', value: 'component: toggle group' },
  { id: 'c-toolbar', value: 'component: toolbar' },
  { id: 'c-tooltip', value: 'component: tooltip' },
]`,lang:`tsx`,title:`LimitAutocomplete.tsx`})}),`
`,m(t.h3,{id:`auto-highlight`,children:`Auto highlight`}),`
`,h(t.p,{children:[`The first matching item can be automatically highlighted as the user types by specifying the `,m(t.code,{children:`autoHighlight`}),` prop on `,m(t.code,{children:`<Autocomplete.Root>`}),`. Set the prop's value to `,m(t.code,{children:`"always"`}),` if the highlight should always be present, such as when the list is rendered inline within a dialog.`]}),`
`,h(t.p,{children:[`The prop can be combined with the `,m(t.code,{children:`keepHighlight`}),` and `,m(t.code,{children:`highlightItemOnHover`}),` props to configure how the highlight behaves during mouse interactions.`]}),`
`,m(r,{preview:m(I,{}),title:`AutoHighlightAutocomplete.tsx`,children:m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Autocomplete } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/autocomplete'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AutoHighlightAutocompleteDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tags</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> autoHighlight</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Auto highlight on type</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. feature"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No tags found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">tag</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">tag</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">tag.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Tag</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> tags</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Tag</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t1'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'feature'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t2'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'fix'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t3'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'bug'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t4'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'docs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t5'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'internal'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'t6'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mobile'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-accordion'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: accordion'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-alert-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: alert dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-autocomplete'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: autocomplete'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-avatar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: avatar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-checkbox-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: checkbox group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-collapsible'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: collapsible'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-combobox'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: combobox'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-context-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: context menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-dialog'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: dialog'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-fieldset'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: fieldset'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-filterable-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: filterable menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-form'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: form'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-input'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: input'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-menubar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: menubar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-meter'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: meter'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-navigation-menu'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: navigation menu'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-number-field'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: number field'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-popover'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: popover'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-preview-card'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: preview card'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-progress'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: progress'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-radio'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: radio'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-scroll-area'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: scroll area'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-select'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: select'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-separator'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: separator'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-slider'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: slider'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-switch'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: switch'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tabs'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tabs'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toast'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toast'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toggle-group'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toggle group'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-toolbar'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: toolbar'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'c-tooltip'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'component: tooltip'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
import { Autocomplete } from '@subf/ui/autocomplete'

export function AutoHighlightAutocompleteDemo(): JSX.Element {
  return (
    <Autocomplete.Root items={tags} autoHighlight>
      <label class="flex flex-col gap-1 text-sm font-bold text-neutral-950 dark:text-white">
        Auto highlight on type
        <Autocomplete.Input
          placeholder="e.g. feature"
          class="h-8 w-[16rem] border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"
        />
      </label>

      <Autocomplete.Portal>
        <Autocomplete.Positioner class="outline-hidden" sideOffset={4}>
          <Autocomplete.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Autocomplete.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No tags found.
              </div>
            </Autocomplete.Empty>
            <Autocomplete.List class="outline-0 overflow-y-auto scroll-py-[0.25rem] py-1 overscroll-contain max-h-[min(22.5rem,var(--available-height))] data-[empty]:p-0">
              {(tag: Tag) => (
                <Autocomplete.Item
                  class="flex cursor-default items-center gap-2 py-2 pr-2 pl-2 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-0 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                  value={tag}
                >
                  {tag.value}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  )
}

interface Tag {
  id: string
  value: string
}

const tags: Array<Tag> = [
  { id: 't1', value: 'feature' },
  { id: 't2', value: 'fix' },
  { id: 't3', value: 'bug' },
  { id: 't4', value: 'docs' },
  { id: 't5', value: 'internal' },
  { id: 't6', value: 'mobile' },
  { id: 'c-accordion', value: 'component: accordion' },
  { id: 'c-alert-dialog', value: 'component: alert dialog' },
  { id: 'c-autocomplete', value: 'component: autocomplete' },
  { id: 'c-avatar', value: 'component: avatar' },
  { id: 'c-checkbox', value: 'component: checkbox' },
  { id: 'c-checkbox-group', value: 'component: checkbox group' },
  { id: 'c-collapsible', value: 'component: collapsible' },
  { id: 'c-combobox', value: 'component: combobox' },
  { id: 'c-context-menu', value: 'component: context menu' },
  { id: 'c-dialog', value: 'component: dialog' },
  { id: 'c-field', value: 'component: field' },
  { id: 'c-fieldset', value: 'component: fieldset' },
  { id: 'c-filterable-menu', value: 'component: filterable menu' },
  { id: 'c-form', value: 'component: form' },
  { id: 'c-input', value: 'component: input' },
  { id: 'c-menu', value: 'component: menu' },
  { id: 'c-menubar', value: 'component: menubar' },
  { id: 'c-meter', value: 'component: meter' },
  { id: 'c-navigation-menu', value: 'component: navigation menu' },
  { id: 'c-number-field', value: 'component: number field' },
  { id: 'c-popover', value: 'component: popover' },
  { id: 'c-preview-card', value: 'component: preview card' },
  { id: 'c-progress', value: 'component: progress' },
  { id: 'c-radio', value: 'component: radio' },
  { id: 'c-scroll-area', value: 'component: scroll area' },
  { id: 'c-select', value: 'component: select' },
  { id: 'c-separator', value: 'component: separator' },
  { id: 'c-slider', value: 'component: slider' },
  { id: 'c-switch', value: 'component: switch' },
  { id: 'c-tabs', value: 'component: tabs' },
  { id: 'c-toast', value: 'component: toast' },
  { id: 'c-toggle', value: 'component: toggle' },
  { id: 'c-toggle-group', value: 'component: toggle group' },
  { id: 'c-toolbar', value: 'component: toolbar' },
  { id: 'c-tooltip', value: 'component: tooltip' },
]`,lang:`tsx`,title:`AutoHighlightAutocomplete.tsx`})}),`
`,m(t.h3,{id:`virtualized`,children:`Virtualized`}),`
`,h(t.p,{children:[`Efficiently handle large datasets using a virtualization library like `,m(t.code,{children:`@tanstack/solid-virtual`}),`.`]}),`
`,m(t.h4,{id:`memoizing-items`,children:`Memoizing items`}),`
`,m(t.p,{children:`In SolidJS, fine-grained reactivity ensures unchanged item components skip re-rendering as you type, making a dedicated item component a simpler alternative to virtualization for datasets up to roughly 1,000 items. However, with a large enough number of items, the mount cost dominates, and virtualization becomes necessary to keep the open interaction fast on low-end devices.`}),`
`,m(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Suggestion</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  description</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> SuggestionItem</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Suggestion</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.item.description</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Autocomplete.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">;</span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1zt9fc">Autocomplete.List</span><span class="__shiki_1k5ro0">></span><span class="__shiki_1zt9fc">{(item: Suggestion) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">SuggestionItem</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> />}</span><span class="__shiki_1k5ro0">&#x3C;/</span><span class="__shiki_1zt9fc">Autocomplete.List</span><span class="__shiki_1k5ro0">></span></span></code></pre>`,code:`interface Suggestion {
  id: string
  label: string
  description: string
}

function SuggestionItem(props: { item: Suggestion }) {
  return (
    <Autocomplete.Item value={props.item}>
      <span>{props.item.label}</span>
      <span>{props.item.description}</span>
    </Autocomplete.Item>
  )
}

;<Autocomplete.List>{(item: Suggestion) => <SuggestionItem item={item} />}</Autocomplete.List>`,lang:`tsx`,title:`Memoizing list items`}),`
`,m(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,m(t.h3,{id:`root`,children:`Root`}),`
`,m(X.Root,{}),`
`,m(t.h3,{id:`value`,children:`Value`}),`
`,m(X.Value,{}),`
`,m(t.h3,{id:`input`,children:`Input`}),`
`,m(X.Input,{}),`
`,m(t.h3,{id:`input-group`,children:`InputGroup`}),`
`,m(X.InputGroup,{}),`
`,m(t.h3,{id:`trigger`,children:`Trigger`}),`
`,m(X.Trigger,{}),`
`,m(t.h3,{id:`icon`,children:`Icon`}),`
`,m(X.Icon,{}),`
`,m(t.h3,{id:`clear`,children:`Clear`}),`
`,m(X.Clear,{}),`
`,m(t.h3,{id:`list`,children:`List`}),`
`,m(X.List,{}),`
`,m(t.h3,{id:`portal`,children:`Portal`}),`
`,m(X.Portal,{}),`
`,m(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,m(X.Backdrop,{}),`
`,m(t.h3,{id:`positioner`,children:`Positioner`}),`
`,m(X.Positioner,{}),`
`,m(t.h3,{id:`popup`,children:`Popup`}),`
`,m(X.Popup,{}),`
`,m(t.h3,{id:`arrow`,children:`Arrow`}),`
`,m(X.Arrow,{}),`
`,m(t.h3,{id:`status`,children:`Status`}),`
`,m(X.Status,{}),`
`,m(t.h3,{id:`empty`,children:`Empty`}),`
`,m(X.Empty,{}),`
`,m(t.h3,{id:`collection`,children:`Collection`}),`
`,m(X.Collection,{}),`
`,m(t.h3,{id:`row`,children:`Row`}),`
`,m(X.Row,{}),`
`,m(t.h3,{id:`item`,children:`Item`}),`
`,m(X.Item,{}),`
`,m(t.h3,{id:`group`,children:`Group`}),`
`,m(X.Group,{}),`
`,m(t.h3,{id:`group-label`,children:`GroupLabel`}),`
`,m(X.GroupLabel,{}),`
`,m(t.h3,{id:`separator`,children:`Separator`}),`
`,m(X.Separator,{}),`
`,m(t.h2,{id:`use-filter`,children:`useFilter`}),`
`,m(X.useFilter,{}),`
`,m(t.h2,{id:`use-filtered-items`,children:`useFilteredItems`}),`
`,m(X.useFilteredItems,{})]})}function Q(e={}){let{wrapper:t}=Object.assign({},p(),e.components);return t?m(t,Object.assign({},e,{children:m(Z,e)})):Z(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var le=e=>{let t=p();return u(t.DocPage,{routePath:`/components/autocomplete`,title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/autocomplete`,baseUiHref:`https://base-ui.com/react/components/autocomplete`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Item values`,slug:`item-values`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Async search`,slug:`async-search`},{depth:3,text:`Inline autocomplete`,slug:`inline-autocomplete`},{depth:3,text:`Grouped`,slug:`grouped`},{depth:3,text:`Fuzzy matching`,slug:`fuzzy-matching`},{depth:3,text:`Limit results`,slug:`limit-results`},{depth:3,text:`Auto highlight`,slug:`auto-highlight`},{depth:3,text:`Virtualized`,slug:`virtualized`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`InputGroup`,slug:`input-group`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Status`,slug:`status`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`Collection`,slug:`collection`},{depth:3,text:`Row`,slug:`row`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`GroupLabel`,slug:`group-label`},{depth:3,text:`Separator`,slug:`separator`},{depth:2,text:`useFilter`,slug:`use-filter`},{depth:2,text:`useFilteredItems`,slug:`use-filtered-items`}],get children(){return u(Q,e)}})},ue={},de={title:`Autocomplete`,description:`An input that suggests options as you type with list filtering, inline completion, and full keyboard navigation.`,section:`Components`,package:`@subf/ui/autocomplete`,baseUi:`https://base-ui.com/react/components/autocomplete`};export{le as default,de as frontmatter,ue as route};