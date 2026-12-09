import{a as e,o as t,s as n,t as r}from"./mdx-components-D4Q05HDI.js";import{D as i,I as a,J as o,M as s,U as c,X as l,Z as u,et as d,g as f,h as p,j as m,ot as h,st as g,w as _,z as v}from"./base-CGD3KUV6.js";import{t as y}from"./createTypes-CLx87-6j.js";import{t as ee}from"./create-context-provider-DKq22o6V.js";import{t as te}from"./controllable-value-CAC1gmdT.js";import{t as b}from"./event-details-bAch4_7V.js";import{t as x}from"./reasons-9a1L_1WR.js";import{t as S}from"./render-Bfxkpwqz.js";import{t as C}from"./button-behavior-DyeY-BSl.js";import{t as w}from"./events-3KD_ap6s.js";var T=Object.freeze({type:`ellipsis`,position:`start`}),E=Object.freeze({type:`ellipsis`,position:`end`});function D(e,t,n,r){return e===void 0||!Number.isFinite(e)?t:Math.min(Math.max(Math.trunc(e),n),r)}function O(e,t){return Math.min(Math.max(e,1),Math.max(t,1))}function k(e,t){if(t<e)return[];let n=[];for(let r=e;r<=t;r+=1)n.push({type:`page`,value:r});return n}function ne(e){let t=D(e.count,1,1,2**53-1),n=O(D(e.value,1,1,2**53-1),t),r=D(e.siblingCount,1,0,100),i=D(e.boundaryCount,1,0,100),{fixedItems:a}=e;if(a===`no-ellipsis`){let e=r*2+1;if(t<=i*2+e)return k(1,t);let a=k(1,i),o=k(t-i+1,t),s=i+1,c=t-i-e+1,l=Math.min(Math.max(n-r,s),c),u=k(l,l+e-1);return[...a,...u,...o]}if(a===!0){if(t<=i*2+r*2+3)return k(1,t);let e=k(1,i),a=k(t-i+1,t),o=Math.max(Math.min(n-r,t-i-r*2-1),i+2),s=Math.min(Math.max(n+r,i+r*2+2),t-i-1),c=[...e];return o>i+2?c.push(T):i+1<t-i&&c.push({type:`page`,value:i+1}),c.push(...k(o,s)),s<t-i-1?c.push(E):t-i>i&&c.push({type:`page`,value:t-i}),c.push(...a),c}let o=Math.min(i,t),s=Math.max(t-i+1,o+1);if(s<=o+1)return k(1,t);let c=k(1,o),l=k(s,t),u=Math.max(n-r,o+1),d=Math.min(n+r,s-1),f=[...c];return u>o+2?f.push(T):u===o+2&&f.push({type:`page`,value:o+1}),f.push(...k(u,d)),d<s-2?f.push(E):d===s-2&&f.push({type:`page`,value:s-1}),f.push(...l),f}function re(e,t){return e.length===t.length&&e.every((e,n)=>{let r=t[n];return!r||e.type!==r.type?!1:e.type===`page`&&r.type===`page`?e.value===r.value:e.type===`ellipsis`&&r.type===`ellipsis`&&e.position===r.position})}var[A,j]=ee(`PaginationRoot`);function M(e){let t=u(()=>D(e.count,1,1,2**53-1)),n=()=>!!e.disabled,r=u(()=>D(e.siblingCount,1,0,100)),i=u(()=>D(e.boundaryCount,1,0,100)),a=()=>e.fixedItems??!1,[s,c]=te({value:()=>e.value===void 0?void 0:D(e.value,1,1,2**53-1),defaultValue:()=>D(e.defaultValue,1,1,2**53-1),onChange:(t,n)=>{e.onValueChange?.(t,n)}}),d=u(()=>O(s(),t())),f=u(()=>ne({value:d(),count:t(),siblingCount:r(),boundaryCount:i(),fixedItems:a()}),{equals:re}),p=(e,r,i,a)=>{if(n()&&r!==x.imperativeAction)return;let o=O(D(e,d(),1,2**53-1),t());if(o===d())return;let s=b(r,i,a);c(o,s)},m={goToPage(e){p(e,x.imperativeAction)},previous(){p(d()-1,x.imperativeAction)},next(){p(d()+1,x.imperativeAction)}};l(()=>e.actionsRef,e=>{typeof e==`function`&&e(m)});let _={value:d,count:t,disabled:n,items:f,selectPage:p},v={get value(){return d()},get count(){return t()},get disabled(){return n()}},y=g(e,`count`,`value`,`defaultValue`,`onValueChange`,`siblingCount`,`boundaryCount`,`fixedItems`,`disabled`,`actionsRef`,`aria-label`);return o(A,{value:_,get children(){return o(S,h({defaultTag:`nav`,state:v,get"aria-label"(){return e[`aria-label`]??`Pagination`},get"data-disabled"(){return n()?``:void 0}},y))}})}function N(e){let t=j();return o(S,h({defaultTag:`ul`,state:{get value(){return t.value()},get count(){return t.count()},get disabled(){return t.disabled()}}},e))}function P(e){let t=j();return o(c,{get each(){return t.items()},children:(t,n)=>i(()=>e.children(t,n()))})}function F(e){let t=j(),n=()=>t.value()===e.value,r=()=>!!e.disabled||t.disabled(),i=C({disabled:r,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),a=n=>{i.handleClick(n,n=>{t.selectPage(e.value,x.itemPress,n,n.currentTarget instanceof Element?n.currentTarget:void 0)})},s={get value(){return e.value},get current(){return n()},get disabled(){return r()}},c=g(e,`value`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return o(S,h({defaultTag:`button`,state:s,get type(){return i.type()},get role(){return i.role()},get disabled(){return i.disabled()},get"aria-disabled"(){return i.ariaDisabled()},get"aria-current"(){return n()?`page`:void 0},get"data-current"(){return n()?``:void 0},get"data-disabled"(){return i.dataDisabled()},get tabindex(){return i.tabIndex()}},c,{onClick:t=>{r()?t.preventDefault():w(e.onClick,a)(t)},onKeyDown:t=>{r()?i.handleKeyDown(t):w(e.onKeyDown,i.handleKeyDown)(t)},onKeyUp:t=>{r()||w(e.onKeyUp,i.handleKeyUp)(t)}}))}var ie={};function I(e){j();let t=g(e,`aria-hidden`);return o(S,h({defaultTag:`span`,state:ie,get"aria-hidden"(){return e[`aria-hidden`]??`true`}},t))}function L(e){let t=j(),n=()=>!!e.disabled||t.disabled()||t.value()<=1,r=C({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.selectPage(t.value()-1,x.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()}},s=g(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return o(S,h({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():w(e.onClick,i)(t)},onKeyDown:t=>{n()?r.handleKeyDown(t):w(e.onKeyDown,r.handleKeyDown)(t)},onKeyUp:t=>{n()||w(e.onKeyUp,r.handleKeyUp)(t)}}))}function R(e){let t=j(),n=()=>!!e.disabled||t.disabled()||t.value()>=t.count(),r=C({disabled:n,focusableWhenDisabled:()=>!!e.focusableWhenDisabled,nativeButton:()=>e.nativeButton??!0,tabIndex:()=>e.tabindex,type:()=>e.type}),i=e=>{r.handleClick(e,e=>{t.selectPage(t.value()+1,x.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},a={get disabled(){return n()}},s=g(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`);return o(S,h({defaultTag:`button`,state:a,get type(){return r.type()},get role(){return r.role()},get disabled(){return r.disabled()},get"aria-disabled"(){return r.ariaDisabled()},get"data-disabled"(){return r.dataDisabled()},get tabindex(){return r.tabIndex()}},s,{onClick:t=>{n()?t.preventDefault():w(e.onClick,i)(t)},onKeyDown:t=>{n()?r.handleKeyDown(t):w(e.onKeyDown,r.handleKeyDown)(t)},onKeyUp:t=>{n()||w(e.onKeyUp,r.handleKeyUp)(t)}}))}var z=v(`<li>`),B=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function ae(){return o(M,{count:10,defaultValue:1,get children(){return o(N,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(z);return _(e,o(L,{class:B,children:`Prev`})),e})(),o(P,{children:e=>(()=>{var t=p(z);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(F,{get value(){return e.value},class:B,get children(){return e.value}}):o(I,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(z);return _(e,o(R,{class:B,children:`Next`})),e})()]}})}})}var V=v(`<li>`),oe=v(`<div class="flex flex-col items-center gap-3"><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Current page: <strong class="text-neutral-900 dark:text-neutral-100"></strong> of 12</p><!$><!/>`),H=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function se(){let[e,t]=d(3);var n=p(oe),r=n.firstChild,a=r.firstChild.nextSibling,c=r.nextSibling,[l,u]=f(c.nextSibling);return _(a,s(()=>e())),_(n,o(M,{count:12,get value(){return e()},onValueChange:t,get children(){return o(N,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(V);return _(e,o(L,{class:H,children:`Prev`})),e})(),o(P,{children:e=>(()=>{var t=p(V);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(F,{get value(){return e.value},class:H,get children(){return e.value}}):o(I,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(V);return _(e,o(R,{class:H,children:`Next`})),e})()]}})}}),l,u),n}var U=v(`<li>`),W=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function ce(){return o(M,{count:8,defaultValue:3,disabled:!0,get children(){return o(N,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(U);return _(e,o(L,{class:W,children:`Prev`})),e})(),o(P,{children:e=>(()=>{var t=p(U);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(F,{get value(){return e.value},class:W,get children(){return e.value}}):o(I,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(U);return _(e,o(R,{class:W,children:`Next`})),e})()]}})}})}var G=v(`<li>`),K=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function le(){return o(M,{count:15,defaultValue:1,siblingCount:1,boundaryCount:1,fixedItems:!0,get children(){return o(N,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(G);return _(e,o(L,{class:K,children:`Prev`})),e})(),o(P,{children:e=>(()=>{var t=p(G);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(F,{get value(){return e.value},class:K,get children(){return e.value}}):o(I,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(G);return _(e,o(R,{class:K,children:`Next`})),e})()]}})}})}var q=v(`<li>`),ue=v(`<a>`),J=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function de(){return o(M,{count:8,defaultValue:2,get children(){return o(N,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(q);return _(e,o(L,{class:J,children:`Prev`})),e})(),o(P,{children:e=>(()=>{var t=p(q);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(F,{get value(){return e.value},nativeButton:!1,class:J,onClick:e=>e.preventDefault(),render:t=>(()=>{var n=p(ue);return a(n,[t,{get href(){return`#page-${e.value}`}}],!1),m(),n})(),get children(){return e.value}}):o(I,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(q);return _(e,o(R,{class:J,children:`Next`})),e})()]}})}})}var Y=y("# Pagination\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the pagination component and manages page navigation state.\nRenders a `<nav>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| count* | `number` | - | The total number of pages. Non-integer or values less than `1` are normalized to at least `1`. |\n| value | `number` | - | The controlled 1-indexed page number. |\n| defaultValue | `number` | `1` | The uncontrolled initial 1-indexed page number. |\n| onValueChange | `((value: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page number changes. |\n| siblingCount | `number` | `1` | Number of always-visible sibling pages on each side of the current page. |\n| boundaryCount | `number` | `1` | Number of always-visible pages at the beginning and end of the pagination range. |\n| fixedItems | `PaginationFixedItems` | `false` | Whether to keep the total number of rendered items constant to prevent layout shift. Passing `'no-ellipsis'` keeps a fixed item count without rendering ellipsis entries. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| actionsRef | `((actions: PaginationRootActions) => void)` | - | A ref to imperative actions for navigating pages programmatically. |\n| class | `ClassValue \\| ((state: PaginationRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the pagination component is disabled. |\n\n### List\n\nContains the list of pagination controls and page items.\nRenders a `<ul>` element.\n\n**List Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationListState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationListState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationListState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Items\n\nRenders the computed sequence of page items and ellipses for the pagination component.\nDoes not render a DOM element of its own.\n\n**Items Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `(item: PaginationEntry, index: number) => JSX.Element` | - | A render function invoked for each computed pagination entry (page or ellipsis). |\n\n### Item\n\nA button that navigates to a specific page number.\nRenders a `<button>` element.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| value* | `number` | - | The 1-indexed page number represented by this item. |\n| disabled | `boolean` | `false` | Whether this item should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the item remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Present when the pagination item represents the current active page. |\n| data-disabled | - | Present when the pagination item is disabled. |\n\n### Ellipsis\n\nIndicates truncated page numbers between visible page ranges.\nRenders a `<span>` element.\n\n**Ellipsis Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationEllipsisState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationEllipsisState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationEllipsisState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Previous\n\nA button that navigates to the previous page.\nRenders a `<button>` element.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the previous page trigger is disabled or already on the first page. |\n\n### Next\n\nA button that navigates to the next page.\nRenders a `<button>` element.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the next page trigger is disabled or already on the last page. |\n",[`Root`,`List`,`Items`,`Item`,`Ellipsis`,`Previous`,`Next`]);function X(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(ae,{}),title:`Pagination.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationBasicDemo() {
  return (
    <Pagination.Root count={10} defaultValue={1}>
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={BUTTON_CLASS}>Prev</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page'}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                    …
                  </Pagination.Ellipsis>
                }
              >
                <Pagination.Item value={item.value} class={BUTTON_CLASS}>
                  {item.value}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={BUTTON_CLASS}>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1 list-none p-0 m-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                }</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Pagination.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            ) </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">>…&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Pagination } from '@subf/ui/pagination'

export default () => (
  <Pagination.Root count={10} defaultValue={1}>
    <Pagination.List>
      <li>
        <Pagination.Previous>Previous</Pagination.Previous>
      </li>
      <Pagination.Items>
        {(item) => (
          <li>
            {item.type === 'page' ? (
              <Pagination.Item value={item.value}>{item.value}</Pagination.Item>
            ) : (
              <Pagination.Ellipsis>…</Pagination.Ellipsis>
            )}
          </li>
        )}
      </Pagination.Items>
      <li>
        <Pagination.Next>Next</Pagination.Next>
      </li>
    </Pagination.List>
  </Pagination.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`controlled-value`,children:`Controlled value`}),`
`,n(a.p,{children:[`Control the active page externally with `,t(a.code,{children:`value`}),` and `,t(a.code,{children:`onValueChange`}),`.`]}),`
`,t(s,{preview:t(se,{}),title:`PaginationControlled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { createSignal, Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationControlledDemo() {
  const [page, setPage] = createSignal(3)

  return (
    <div class="flex flex-col items-center gap-3">
      <p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">
        Current page: <strong class="text-neutral-900 dark:text-neutral-100">{page()}</strong> of 12
      </p>
      <Pagination.Root count={12} value={page()} onValueChange={setPage}>
        <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
          <li>
            <Pagination.Previous class={BUTTON_CLASS}>Prev</Pagination.Previous>
          </li>
          <Pagination.Items>
            {(item) => (
              <li>
                <Show
                  when={item.type === 'page'}
                  fallback={
                    <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                      …
                    </Pagination.Ellipsis>
                  }
                >
                  <Pagination.Item value={item.value} class={BUTTON_CLASS}>
                    {item.value}
                  </Pagination.Item>
                </Show>
              </li>
            )}
          </Pagination.Items>
          <li>
            <Pagination.Next class={BUTTON_CLASS}>Next</Pagination.Next>
          </li>
        </Pagination.List>
      </Pagination.Root>
    </div>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">page</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setPage</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">p</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-0 text-sm text-neutral-600 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Current page: &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-900 dark:text-neutral-100"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">page</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> of 12</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">p</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">12</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">page</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setPage</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1 list-none p-0 m-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                  when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`fixed-items`,children:`Fixed items`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`fixedItems`}),` on `,t(a.code,{children:`Pagination.Root`}),` to keep the total number of rendered entries constant across pages and avoid layout shift. Use `,t(a.code,{children:`siblingCount`}),` and `,t(a.code,{children:`boundaryCount`}),` to tune visible ranges.`]}),`
`,t(s,{preview:t(le,{}),title:`PaginationFixedItems.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationFixedItemsDemo() {
  return (
    <Pagination.Root count={15} defaultValue={1} siblingCount={1} boundaryCount={1} fixedItems>
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={BUTTON_CLASS}>Prev</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page'}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                    …
                  </Pagination.Ellipsis>
                }
              >
                <Pagination.Item value={item.value} class={BUTTON_CLASS}>
                  {item.value}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={BUTTON_CLASS}>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationFixedItemsDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">15</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> siblingCount</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> boundaryCount</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> fixedItems</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1 list-none p-0 m-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                }</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`rendering-as-links`,children:`Rendering as links`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`render`}),` prop with `,t(a.code,{children:`nativeButton={false}`}),` on `,t(a.code,{children:`Pagination.Item`}),` to render anchor elements or router links.`]}),`
`,t(s,{preview:t(de,{}),title:`PaginationLinks.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const LINK_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationLinksDemo() {
  return (
    <Pagination.Root count={8} defaultValue={2}>
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={LINK_CLASS}>Prev</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page'}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                    …
                  </Pagination.Ellipsis>
                }
              >
                <Pagination.Item
                  value={item.value}
                  nativeButton={false}
                  class={LINK_CLASS}
                  onClick={(event) => event.preventDefault()}
                  render={(props) => <a {...props} href={\`#page-\${item.value}\`} />}
                >
                  {item.value}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={LINK_CLASS}>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationLinksDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1 list-none p-0 m-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                }</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  nativeButton</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`#page-\${</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`disabled`,children:`Disabled`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`Pagination.Root`}),` to disable all page items and navigation controls.`]}),`
`,t(s,{preview:t(ce,{}),title:`PaginationDisabled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'

export function PaginationDisabledDemo() {
  return (
    <Pagination.Root count={8} defaultValue={3} disabled>
      <Pagination.List class="flex items-center gap-1 list-none p-0 m-0">
        <li>
          <Pagination.Previous class={BUTTON_CLASS}>Prev</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page'}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500">
                    …
                  </Pagination.Ellipsis>
                }
              >
                <Pagination.Item value={item.value} class={BUTTON_CLASS}>
                  {item.value}
                </Pagination.Item>
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next class={BUTTON_CLASS}>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationDisabledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> count</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1 list-none p-0 m-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                }</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">item.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">li</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(Y.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t(Y.List,{}),`
`,t(a.h3,{id:`items`,children:`Items`}),`
`,t(Y.Items,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(Y.Item,{}),`
`,t(a.h3,{id:`ellipsis`,children:`Ellipsis`}),`
`,t(Y.Ellipsis,{}),`
`,t(a.h3,{id:`previous`,children:`Previous`}),`
`,t(Y.Previous,{}),`
`,t(a.h3,{id:`next`,children:`Next`}),`
`,t(Y.Next,{})]})}function fe(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(X,e)})):X(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var pe=e=>t(fe,Object.assign({frontmatter:Q,headings:$,routePath:`/components/pagination`,path:`components/pagination/index`},e)),me={info:{title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`},metadata:{title:`Pagination — @subf/ui`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,links:[{rel:`alternate`,href:`/preview/feat-pagination/components/pagination.md`}]}},Q={title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`,package:`@subf/ui/pagination`},$=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Controlled value`,slug:`controlled-value`},{depth:3,text:`Fixed items`,slug:`fixed-items`},{depth:3,text:`Rendering as links`,slug:`rendering-as-links`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Items`,slug:`items`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Ellipsis`,slug:`ellipsis`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`}];export{pe as default,Q as frontmatter,$ as headings,me as route};