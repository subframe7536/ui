import{a as e,o as t,s as n,t as r}from"./mdx-components-D4Q05HDI.js";import{D as i,I as a,J as o,M as s,U as c,X as l,Z as u,et as d,g as f,h as p,j as m,ot as h,st as g,w as _,z as v}from"./base-CGD3KUV6.js";import{t as y}from"./createTypes-CLx87-6j.js";import{t as b}from"./create-context-provider-DKq22o6V.js";import{t as x}from"./controllable-value-CAC1gmdT.js";import{t as S}from"./event-details-bAch4_7V.js";import{t as C}from"./reasons-9a1L_1WR.js";import{t as w}from"./render-Bfxkpwqz.js";import{t as T}from"./button-behavior-DyeY-BSl.js";import{t as E}from"./events-3KD_ap6s.js";var D=Object.freeze({type:`ellipsis`,position:`start`}),O=Object.freeze({type:`ellipsis`,position:`end`});function k(e,t,n,r){return e===void 0||!Number.isFinite(e)?t:Math.min(Math.max(Math.trunc(e),n),r)}function ee(e,t){let n=k(e,0,0,2**53-1),r=k(t,10,1,2**53-1);return Math.max(1,Math.ceil(n/r))}function A(e,t){return Math.min(Math.max(e,1),Math.max(t,1))}function j(e,t){if(t<e)return[];let n=[];for(let r=e;r<=t;r+=1)n.push({type:`page`,page:r});return n}function te(e){let t=k(e.totalPages,1,1,2**53-1),n=A(k(e.page,1,1,2**53-1),t),r=k(e.siblingCount,1,0,100),i=k(e.boundaryCount,1,0,100),{fixedItems:a}=e;if(a===`no-ellipsis`){let e=r*2+1;if(t<=i*2+e)return j(1,t);let a=j(1,i),o=j(t-i+1,t),s=i+1,c=t-i-e+1,l=Math.min(Math.max(n-r,s),c),u=j(l,l+e-1);return[...a,...u,...o]}if(a===!0){if(t<=i*2+r*2+3)return j(1,t);let e=j(1,i),a=j(t-i+1,t),o=Math.max(Math.min(n-r,t-i-r*2-1),i+2),s=Math.min(Math.max(n+r,i+r*2+2),t-i-1),c=[...e];return o>i+2?c.push(D):i+1<t-i&&c.push({type:`page`,page:i+1}),c.push(...j(o,s)),s<t-i-1?c.push(O):t-i>i&&c.push({type:`page`,page:t-i}),c.push(...a),c}let o=Math.min(i,t),s=Math.max(t-i+1,o+1);if(s<=o+1)return j(1,t);let c=j(1,o),l=j(s,t),u=Math.max(n-r,o+1),d=Math.min(n+r,s-1),f=[...c];return u>o+2?f.push(D):u===o+2&&f.push({type:`page`,page:o+1}),f.push(...j(u,d)),d<s-2?f.push(O):d===s-2&&f.push({type:`page`,page:s-1}),f.push(...l),f}function ne(e,t){return e.length===t.length&&e.every((e,n)=>{let r=t[n];return!r||e.type!==r.type?!1:e.type===`page`&&r.type===`page`?e.page===r.page:e.type===`ellipsis`&&r.type===`ellipsis`&&e.position===r.position})}var[re,M]=b(`PaginationRoot`);function N(e){let t=u(()=>k(e.total,0,0,2**53-1)),n=()=>!!e.disabled,r=()=>e.getHref,i=u(()=>k(e.siblingCount,1,0,100)),a=u(()=>k(e.boundaryCount,1,0,100)),s=()=>e.fixedItems??!1,[c,d]=x({value:()=>e.pageSize===void 0?void 0:k(e.pageSize,10,1,2**53-1),defaultValue:()=>k(e.defaultPageSize,10,1,2**53-1),onChange:(t,n)=>{e.onPageSizeChange?.(t,n)}}),f=u(()=>ee(t(),c())),[p,m]=x({value:()=>e.page===void 0?void 0:k(e.page,1,1,2**53-1),defaultValue:()=>k(e.defaultPage,1,1,2**53-1),onChange:(t,n)=>{e.onPageChange?.(t,n)}}),_=u(()=>A(p(),f())),v=u(()=>te({page:_(),totalPages:f(),siblingCount:i(),boundaryCount:a(),fixedItems:s()}),{equals:ne}),y=(e,t,r,i)=>{if(n()&&t!==C.imperativeAction)return;let a=A(k(e,_(),1,2**53-1),f());if(a===_())return;let o=S(t,r,i);m(a,o)},b=(e,t,r,i)=>{if(n()&&t!==C.imperativeAction)return;let a=k(e,c(),1,2**53-1);if(a===c())return;let o=S(t,r,i);d(a,o)},T={goToPage(e){y(e,C.imperativeAction)},previous(){y(_()-1,C.imperativeAction)},next(){y(_()+1,C.imperativeAction)},setPageSize(e){b(e,C.imperativeAction)}};l(()=>e.actionsRef,e=>{typeof e==`function`&&e(T)});let E={page:_,total:t,pageSize:c,totalPages:f,disabled:n,getHref:r,items:v,selectPage:y,selectPageSize:b},D={get page(){return _()},get total(){return t()},get pageSize(){return c()},get totalPages(){return f()},get disabled(){return n()}},O=g(e,`total`,`page`,`defaultPage`,`onPageChange`,`pageSize`,`defaultPageSize`,`onPageSizeChange`,`getHref`,`siblingCount`,`boundaryCount`,`fixedItems`,`disabled`,`actionsRef`,`aria-label`);return o(re,{value:E,get children(){return o(w,h({defaultTag:`nav`,state:D,get"aria-label"(){return e[`aria-label`]??`Pagination`},get"data-disabled"(){return n()?``:void 0}},O))}})}function P(e){let t=M();return o(w,h({defaultTag:`ul`,state:{get page(){return t.page()},get total(){return t.total()},get pageSize(){return t.pageSize()},get totalPages(){return t.totalPages()},get disabled(){return t.disabled()}}},e))}function F(e){let t=M();return o(c,{get each(){return t.items()},children:(t,n)=>i(()=>e.children(t,n()))})}function ie(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function I(e){let t=M(),n=()=>t.page()===e.page,r=()=>!!e.disabled||t.disabled(),a=()=>!!t.getHref(),s=()=>{if(!r())return t.getHref()?.(e.page)},c=()=>!!e.focusableWhenDisabled,l=()=>e.nativeButton??!0,u=T({disabled:r,focusableWhenDisabled:c,nativeButton:()=>a()||l(),tabIndex:()=>e.tabindex,type:()=>e.type}),d=n=>{u.handleClick(n,n=>{a()&&ie(n)||t.selectPage(e.page,C.itemPress,n,n.currentTarget instanceof Element?n.currentTarget:void 0)})},f={get page(){return e.page},get current(){return n()},get disabled(){return r()}},p=g(e,`page`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),m=()=>r()?c()?e.tabindex??0:void 0:e.tabindex;return o(w,h({get defaultTag(){return a()?`a`:`button`},state:f,get type(){return i(()=>!!a())()?void 0:u.type()},get role(){return i(()=>!!a())()?r()?`link`:void 0:u.role()},get disabled(){return i(()=>!!a())()?void 0:u.disabled()},get"aria-disabled"(){return i(()=>!!a())()?r()?`true`:void 0:u.ariaDisabled()},get"aria-current"(){return n()?`page`:void 0},get"data-current"(){return n()?``:void 0},get"data-disabled"(){return u.dataDisabled()},get tabindex(){return i(()=>!!a())()?m():u.tabIndex()}},()=>s()===void 0?{}:{href:s()},p,{onClick:t=>{r()?t.preventDefault():E(e.onClick,d)(t)},onKeyDown:t=>{r()?u.handleKeyDown(t):E(e.onKeyDown,u.handleKeyDown)(t)},onKeyUp:t=>{r()||E(e.onKeyUp,u.handleKeyUp)(t)}}))}var ae={};function L(e){M();let t=g(e,`aria-hidden`);return o(w,h({defaultTag:`span`,state:ae,get"aria-hidden"(){return e[`aria-hidden`]??`true`}},t))}function oe(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function R(e){let t=M(),n=()=>!!e.disabled||t.disabled()||t.page()<=1,r=()=>!!t.getHref(),a=()=>{if(!n())return t.getHref()?.(t.page()-1)},s=()=>!!e.focusableWhenDisabled,c=()=>e.nativeButton??!0,l=T({disabled:n,focusableWhenDisabled:s,nativeButton:()=>r()||c(),tabIndex:()=>e.tabindex,type:()=>e.type}),u=e=>{l.handleClick(e,e=>{r()&&oe(e)||t.selectPage(t.page()-1,C.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},d={get disabled(){return n()}},f=g(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?s()?e.tabindex??0:void 0:e.tabindex;return o(w,h({get defaultTag(){return r()?`a`:`button`},state:d,get type(){return i(()=>!!r())()?void 0:l.type()},get role(){return i(()=>!!r())()?n()?`link`:void 0:l.role()},get disabled(){return i(()=>!!r())()?void 0:l.disabled()},get"aria-disabled"(){return i(()=>!!r())()?n()?`true`:void 0:l.ariaDisabled()},get"data-disabled"(){return l.dataDisabled()},get tabindex(){return i(()=>!!r())()?p():l.tabIndex()}},()=>a()===void 0?{}:{href:a()},f,{onClick:t=>{n()?t.preventDefault():E(e.onClick,u)(t)},onKeyDown:t=>{n()?l.handleKeyDown(t):E(e.onKeyDown,l.handleKeyDown)(t)},onKeyUp:t=>{n()||E(e.onKeyUp,l.handleKeyUp)(t)}}))}function se(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function z(e){let t=M(),n=()=>!!e.disabled||t.disabled()||t.page()>=t.totalPages(),r=()=>!!t.getHref(),a=()=>{if(!n())return t.getHref()?.(t.page()+1)},s=()=>!!e.focusableWhenDisabled,c=()=>e.nativeButton??!0,l=T({disabled:n,focusableWhenDisabled:s,nativeButton:()=>r()||c(),tabIndex:()=>e.tabindex,type:()=>e.type}),u=e=>{l.handleClick(e,e=>{r()&&se(e)||t.selectPage(t.page()+1,C.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},d={get disabled(){return n()}},f=g(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?s()?e.tabindex??0:void 0:e.tabindex;return o(w,h({get defaultTag(){return r()?`a`:`button`},state:d,get type(){return i(()=>!!r())()?void 0:l.type()},get role(){return i(()=>!!r())()?n()?`link`:void 0:l.role()},get disabled(){return i(()=>!!r())()?void 0:l.disabled()},get"aria-disabled"(){return i(()=>!!r())()?n()?`true`:void 0:l.ariaDisabled()},get"data-disabled"(){return l.dataDisabled()},get tabindex(){return i(()=>!!r())()?p():l.tabIndex()}},()=>a()===void 0?{}:{href:a()},f,{onClick:t=>{n()?t.preventDefault():E(e.onClick,u)(t)},onKeyDown:t=>{n()?l.handleKeyDown(t):E(e.onKeyDown,l.handleKeyDown)(t)},onKeyUp:t=>{n()||E(e.onKeyUp,l.handleKeyUp)(t)}}))}var B=v(`<li>`),V=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function ce(){return o(N,{count:10,defaultValue:1,get children(){return o(P,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(B);return _(e,o(R,{class:V,children:`Prev`})),e})(),o(F,{children:e=>(()=>{var t=p(B);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(I,{get value(){return e.value},class:V,get children(){return e.value}}):o(L,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(B);return _(e,o(z,{class:V,children:`Next`})),e})()]}})}})}var H=v(`<li>`),le=v(`<div class="flex flex-col items-center gap-3"><p class="m-0 text-sm text-neutral-600 dark:text-neutral-400">Current page: <strong class="text-neutral-900 dark:text-neutral-100"></strong> of 12</p><!$><!/>`),U=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function ue(){let[e,t]=d(3);var n=p(le),r=n.firstChild,a=r.firstChild.nextSibling,c=r.nextSibling,[l,u]=f(c.nextSibling);return _(a,s(()=>e())),_(n,o(N,{count:12,get value(){return e()},onValueChange:t,get children(){return o(P,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(H);return _(e,o(R,{class:U,children:`Prev`})),e})(),o(F,{children:e=>(()=>{var t=p(H);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(I,{get value(){return e.value},class:U,get children(){return e.value}}):o(L,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(H);return _(e,o(z,{class:U,children:`Next`})),e})()]}})}}),l,u),n}var W=v(`<li>`),G=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function de(){return o(N,{count:8,defaultValue:3,disabled:!0,get children(){return o(P,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(W);return _(e,o(R,{class:G,children:`Prev`})),e})(),o(F,{children:e=>(()=>{var t=p(W);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(I,{get value(){return e.value},class:G,get children(){return e.value}}):o(L,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(W);return _(e,o(z,{class:G,children:`Next`})),e})()]}})}})}var K=v(`<li>`),q=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function fe(){return o(N,{count:15,defaultValue:1,siblingCount:1,boundaryCount:1,fixedItems:!0,get children(){return o(P,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(K);return _(e,o(R,{class:q,children:`Prev`})),e})(),o(F,{children:e=>(()=>{var t=p(K);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(I,{get value(){return e.value},class:q,get children(){return e.value}}):o(L,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(K);return _(e,o(z,{class:q,children:`Next`})),e})()]}})}})}var J=v(`<li>`),pe=v(`<a>`),Y=`inline-flex h-8 min-w-8 items-center justify-center rounded border border-neutral-300 bg-white px-2 text-sm font-medium text-neutral-900 no-underline transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950 data-[current]:border-neutral-900 data-[current]:bg-neutral-900 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:outline-white dark:data-[current]:border-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950`;function me(){return o(N,{count:8,defaultValue:2,get children(){return o(P,{class:`flex items-center gap-1 list-none p-0 m-0`,get children(){return[(()=>{var e=p(J);return _(e,o(R,{class:Y,children:`Prev`})),e})(),o(F,{children:e=>(()=>{var t=p(J);return _(t,s((()=>{var t=i(()=>e.type===`page`);return()=>t()?o(I,{get value(){return e.value},nativeButton:!1,class:Y,onClick:e=>e.preventDefault(),render:t=>(()=>{var n=p(pe);return a(n,[t,{get href(){return`#page-${e.value}`}}],!1),m(),n})(),get children(){return e.value}}):o(L,{class:`inline-flex h-8 w-8 items-center justify-center text-sm text-neutral-500`,children:`…`})})())),t})()}),(()=>{var e=p(J);return _(e,o(z,{class:Y,children:`Next`})),e})()]}})}})}var X=y("# Pagination\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the pagination component and manages page navigation state.\nRenders a `<nav>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| total* | `number` | - | The total number of items. Used together with `pageSize` to compute the total number of pages. |\n| page | `number` | - | The controlled 1-indexed page number. |\n| defaultPage | `number` | `1` | The uncontrolled initial 1-indexed page number. |\n| onPageChange | `((page: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page number changes. |\n| pageSize | `number` | - | The controlled number of items per page. |\n| defaultPageSize | `number` | `10` | The uncontrolled initial number of items per page. |\n| onPageSizeChange | `((pageSize: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page size changes. |\n| getHref | `((page: number) => string)` | - | Returns a URL for a given 1-indexed page number. When provided, `Pagination.Item`, `Pagination.Previous`, and `Pagination.Next` render as `<a>` elements with the resolved `href`. |\n| siblingCount | `number` | `1` | Number of always-visible sibling pages on each side of the current page. |\n| boundaryCount | `number` | `1` | Number of always-visible pages at the beginning and end of the pagination range. |\n| fixedItems | `PaginationFixedItems` | `false` | Whether to keep the total number of rendered items constant to prevent layout shift. Passing `'no-ellipsis'` keeps a fixed item count without rendering ellipsis entries. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| actionsRef | `((actions: PaginationRootActions) => void)` | - | A ref to imperative actions for navigating pages programmatically. |\n| class | `ClassValue \\| ((state: PaginationRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the pagination component is disabled. |\n\n### List\n\nContains the list of pagination controls and page items.\nRenders a `<ul>` element.\n\n**List Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationListState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationListState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationListState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Items\n\nRenders the computed sequence of page items and ellipses for the pagination component.\nDoes not render a DOM element of its own.\n\n**Items Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `(item: PaginationEntry, index: number) => JSX.Element` | - | A render function invoked for each computed pagination entry (page or ellipsis). |\n\n### Item\n\nA button or link that navigates to a specific page number.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| page* | `number` | - | The 1-indexed page number represented by this item. |\n| disabled | `boolean` | `false` | Whether this item should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the item remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Present when the pagination item represents the current active page. |\n| data-disabled | - | Present when the pagination item is disabled. |\n\n### Ellipsis\n\nIndicates truncated page numbers between visible page ranges.\nRenders a `<span>` element.\n\n**Ellipsis Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationEllipsisState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationEllipsisState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationEllipsisState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Previous\n\nA button or link that navigates to the previous page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the previous page trigger is disabled or already on the first page. |\n\n### Next\n\nA button or link that navigates to the next page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the next page trigger is disabled or already on the last page. |\n",[`Root`,`List`,`Items`,`Item`,`Ellipsis`,`Previous`,`Next`]);function Z(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,p:`p`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Q(`Demo`,!0),o||Q(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(ce,{}),title:`Pagination.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(s,{preview:t(ue,{}),title:`PaginationControlled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(s,{preview:t(fe,{}),title:`PaginationFixedItems.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(s,{preview:t(me,{}),title:`PaginationLinks.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(s,{preview:t(de,{}),title:`PaginationDisabled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(X.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t(X.List,{}),`
`,t(a.h3,{id:`items`,children:`Items`}),`
`,t(X.Items,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(X.Item,{}),`
`,t(a.h3,{id:`ellipsis`,children:`Ellipsis`}),`
`,t(X.Ellipsis,{}),`
`,t(a.h3,{id:`previous`,children:`Previous`}),`
`,t(X.Previous,{}),`
`,t(a.h3,{id:`next`,children:`Next`}),`
`,t(X.Next,{})]})}function he(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Z,e)})):Z(e)}function Q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var ge=e=>t(he,Object.assign({frontmatter:$,headings:ve,routePath:`/components/pagination`,path:`components/pagination/index`},e)),_e={info:{title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`},metadata:{title:`Pagination — @subf/ui`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,links:[{rel:`alternate`,href:`/preview/feat-pagination/components/pagination.md`}]}},$={title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`,package:`@subf/ui/pagination`},ve=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Controlled value`,slug:`controlled-value`},{depth:3,text:`Fixed items`,slug:`fixed-items`},{depth:3,text:`Rendering as links`,slug:`rendering-as-links`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Items`,slug:`items`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Ellipsis`,slug:`ellipsis`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`}];export{ge as default,$ as frontmatter,ve as headings,_e as route};