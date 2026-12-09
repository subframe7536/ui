import{a as e,o as t,s as n,t as r}from"./mdx-components-D4Q05HDI.js";import{D as i,J as a,K as o,M as s,N as c,U as l,X as u,Z as d,d as f,et as p,g as m,h,j as g,m as _,ot as v,st as y,w as b,z as x}from"./base-CGD3KUV6.js";import{t as S}from"./createTypes-CLx87-6j.js";import{t as C}from"./create-context-provider-DKq22o6V.js";import{t as w}from"./controllable-value-CAC1gmdT.js";import{t as T}from"./event-details-bAch4_7V.js";import{t as E}from"./reasons-9a1L_1WR.js";import{t as D}from"./render-Bfxkpwqz.js";import{t as O}from"./button-behavior-DyeY-BSl.js";import{t as k}from"./events-3KD_ap6s.js";var ee=Object.freeze({type:`ellipsis`,position:`start`}),te=Object.freeze({type:`ellipsis`,position:`end`});function A(e,t,n,r){return e===void 0||!Number.isFinite(e)?t:Math.min(Math.max(Math.trunc(e),n),r)}function ne(e,t){let n=A(e,0,0,2**53-1),r=A(t,10,1,2**53-1);return Math.max(1,Math.ceil(n/r))}function j(e,t){return Math.min(Math.max(e,1),Math.max(t,1))}function M(e,t){if(t<e)return[];let n=[];for(let r=e;r<=t;r+=1)n.push({type:`page`,page:r});return n}function re(e){let t=A(e.totalPages,1,1,2**53-1),n=j(A(e.page,1,1,2**53-1),t),r=A(e.siblingCount,1,0,100),i=A(e.boundaryCount,1,0,100);if(t<=i*2+r*2+3)return M(1,t);let a=M(1,i),o=M(t-i+1,t),s=Math.max(Math.min(n-r,t-i-r*2-1),i+2),c=Math.min(Math.max(n+r,i+r*2+2),t-i-1),l=[...a];return s>i+2?l.push(ee):i+1<t-i&&l.push({type:`page`,page:i+1}),l.push(...M(s,c)),c<t-i-1?l.push(te):t-i>i&&l.push({type:`page`,page:t-i}),l.push(...o),l}function ie(e,t){return e.length===t.length&&e.every((e,n)=>{let r=t[n];return!r||e.type!==r.type?!1:e.type===`page`&&r.type===`page`?e.page===r.page:e.type===`ellipsis`&&r.type===`ellipsis`&&e.position===r.position})}var[ae,N]=C(`PaginationRoot`);function P(e){let t=d(()=>A(e.total,0,0,2**53-1)),n=()=>!!e.disabled,r=()=>e.getHref,i=d(()=>A(e.siblingCount,1,0,100)),o=d(()=>A(e.boundaryCount,1,0,100)),[s,c]=w({value:()=>e.pageSize===void 0?void 0:A(e.pageSize,10,1,2**53-1),defaultValue:()=>A(e.defaultPageSize,10,1,2**53-1),onChange:(t,n)=>{e.onPageSizeChange?.(t,n)}}),l=d(()=>ne(t(),s())),[f,p]=w({value:()=>e.page===void 0?void 0:A(e.page,1,1,2**53-1),defaultValue:()=>A(e.defaultPage,1,1,2**53-1),onChange:(t,n)=>{e.onPageChange?.(t,n)}}),m=d(()=>j(f(),l())),h=d(()=>re({page:m(),totalPages:l(),siblingCount:i(),boundaryCount:o()}),{equals:ie}),g=(e,t,r,i)=>{if(n()&&t!==E.imperativeAction)return;let a=j(A(e,m(),1,2**53-1),l());if(a===m())return;let o=T(t,r,i);p(a,o)},_=(e,t,r,i)=>{if(n()&&t!==E.imperativeAction)return;let a=A(e,s(),1,2**53-1);if(a===s())return;let o=T(t,r,i);c(a,o)},b={goToPage(e){g(e,E.imperativeAction)},previous(){g(m()-1,E.imperativeAction)},next(){g(m()+1,E.imperativeAction)},setPageSize(e){_(e,E.imperativeAction)}};u(()=>e.actionsRef,e=>{typeof e==`function`&&e(b)});let x={page:m,total:t,pageSize:s,totalPages:l,disabled:n,getHref:r,items:h,selectPage:g,selectPageSize:_},S={get page(){return m()},get total(){return t()},get pageSize(){return s()},get totalPages(){return l()},get disabled(){return n()}},C=y(e,`total`,`page`,`defaultPage`,`onPageChange`,`pageSize`,`defaultPageSize`,`onPageSizeChange`,`getHref`,`siblingCount`,`boundaryCount`,`disabled`,`actionsRef`,`aria-label`);return a(ae,{value:x,get children(){return a(D,v({defaultTag:`nav`,state:S,get"aria-label"(){return e[`aria-label`]??`Pagination`},get"data-disabled"(){return n()?``:void 0}},C))}})}function F(e){let t=N();return a(D,v({defaultTag:`div`,state:{get page(){return t.page()},get total(){return t.total()},get pageSize(){return t.pageSize()},get totalPages(){return t.totalPages()},get disabled(){return t.disabled()}}},e))}function I(e){let t=N();return a(l,{get each(){return t.items()},children:(t,n)=>i(()=>e.children(t,n()))})}function oe(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function L(e){let t=N(),n=()=>t.page()===e.page,r=()=>!!e.disabled||t.disabled(),o=()=>!!t.getHref(),s=()=>{if(!r())return t.getHref()?.(e.page)},c=()=>!!e.focusableWhenDisabled,l=()=>e.nativeButton??!0,u=O({disabled:r,focusableWhenDisabled:c,nativeButton:()=>o()||l(),tabIndex:()=>e.tabindex,type:()=>e.type}),d=n=>{u.handleClick(n,n=>{o()&&oe(n)||t.selectPage(e.page,E.itemPress,n,n.currentTarget instanceof Element?n.currentTarget:void 0)})},f={get page(){return e.page},get current(){return n()},get disabled(){return r()}},p=y(e,`page`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),m=()=>r()?c()?e.tabindex??0:void 0:e.tabindex;return a(D,v({get defaultTag(){return o()?`a`:`button`},state:f,get type(){return i(()=>!!o())()?void 0:u.type()},get role(){return i(()=>!!o())()?r()?`link`:void 0:u.role()},get disabled(){return i(()=>!!o())()?void 0:u.disabled()},get"aria-disabled"(){return i(()=>!!o())()?r()?`true`:void 0:u.ariaDisabled()},get"aria-current"(){return n()?`page`:void 0},get"data-current"(){return n()?``:void 0},get"data-disabled"(){return u.dataDisabled()},get tabindex(){return i(()=>!!o())()?m():u.tabIndex()}},()=>s()===void 0?{}:{href:s()},p,{onClick:t=>{r()?t.preventDefault():k(e.onClick,d)(t)},onKeyDown:t=>{r()?u.handleKeyDown(t):k(e.onKeyDown,u.handleKeyDown)(t)},onKeyUp:t=>{r()||k(e.onKeyUp,u.handleKeyUp)(t)}}))}var se={};function R(e){N();let t=y(e,`aria-hidden`);return a(D,v({defaultTag:`span`,state:se,get"aria-hidden"(){return e[`aria-hidden`]??`true`}},t))}function ce(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function z(e){let t=N(),n=()=>!!e.disabled||t.disabled()||t.page()<=1,r=()=>!!t.getHref(),o=()=>{if(!n())return t.getHref()?.(t.page()-1)},s=()=>!!e.focusableWhenDisabled,c=()=>e.nativeButton??!0,l=O({disabled:n,focusableWhenDisabled:s,nativeButton:()=>r()||c(),tabIndex:()=>e.tabindex,type:()=>e.type}),u=e=>{l.handleClick(e,e=>{r()&&ce(e)||t.selectPage(t.page()-1,E.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},d={get disabled(){return n()}},f=y(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?s()?e.tabindex??0:void 0:e.tabindex;return a(D,v({get defaultTag(){return r()?`a`:`button`},state:d,get type(){return i(()=>!!r())()?void 0:l.type()},get role(){return i(()=>!!r())()?n()?`link`:void 0:l.role()},get disabled(){return i(()=>!!r())()?void 0:l.disabled()},get"aria-disabled"(){return i(()=>!!r())()?n()?`true`:void 0:l.ariaDisabled()},get"data-disabled"(){return l.dataDisabled()},get tabindex(){return i(()=>!!r())()?p():l.tabIndex()}},()=>o()===void 0?{}:{href:o()},f,{onClick:t=>{n()?t.preventDefault():k(e.onClick,u)(t)},onKeyDown:t=>{n()?l.handleKeyDown(t):k(e.onKeyDown,l.handleKeyDown)(t)},onKeyUp:t=>{n()||k(e.onKeyUp,l.handleKeyUp)(t)}}))}function le(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function B(e){let t=N(),n=()=>!!e.disabled||t.disabled()||t.page()>=t.totalPages(),r=()=>!!t.getHref(),o=()=>{if(!n())return t.getHref()?.(t.page()+1)},s=()=>!!e.focusableWhenDisabled,c=()=>e.nativeButton??!0,l=O({disabled:n,focusableWhenDisabled:s,nativeButton:()=>r()||c(),tabIndex:()=>e.tabindex,type:()=>e.type}),u=e=>{l.handleClick(e,e=>{r()&&le(e)||t.selectPage(t.page()+1,E.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},d={get disabled(){return n()}},f=y(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?s()?e.tabindex??0:void 0:e.tabindex;return a(D,v({get defaultTag(){return r()?`a`:`button`},state:d,get type(){return i(()=>!!r())()?void 0:l.type()},get role(){return i(()=>!!r())()?n()?`link`:void 0:l.role()},get disabled(){return i(()=>!!r())()?void 0:l.disabled()},get"aria-disabled"(){return i(()=>!!r())()?n()?`true`:void 0:l.ariaDisabled()},get"data-disabled"(){return l.dataDisabled()},get tabindex(){return i(()=>!!r())()?p():l.tabIndex()}},()=>o()===void 0?{}:{href:o()},f,{onClick:t=>{n()?t.preventDefault():k(e.onClick,u)(t)},onKeyDown:t=>{n()?l.handleKeyDown(t):k(e.onKeyDown,l.handleKeyDown)(t)},onKeyUp:t=>{n()||k(e.onKeyUp,l.handleKeyUp)(t)}}))}var ue=x(`<span class="sr-only sm:not-sr-only">Prev`),V=x(`<span class="sr-only sm:not-sr-only">Next`),H=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),U=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),W=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function de(){return a(P,{total:100,defaultPage:1,get children(){return a(F,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[a(z,{class:W,get children(){return[a(fe,{}),h(ue)]}}),a(I,{children:e=>a(o,{get when(){return e.type===`page`?e:void 0},get fallback(){return a(R,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>a(L,{get page(){return e().page},class:W,get children(){return e().page}})})}),a(B,{class:W,get children(){return[h(V),a(pe,{})]}})]}})}})}function fe(){return h(H)}function pe(){return h(U)}var me=x(`<span class="sr-only sm:not-sr-only">Prev`),he=x(`<span class="sr-only sm:not-sr-only">Next`),ge=x(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 sm:gap-3 sm:text-sm dark:text-neutral-400"><span>Page <strong class="text-neutral-950 dark:text-white"></strong> of <!$><!/> (120 items)</span><div class="flex items-center gap-1"></div></div><!$><!/>`),_e=x(`<button type=button class="inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"><!$><!/>/page`),ve=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),ye=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),G=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,be=[10,20,40];function xe(){let[e,t]=p(3),[n,r]=p(10),i=d(()=>Math.max(1,Math.ceil(120/n())));var u=h(ge),f=u.firstChild,v=f.firstChild,y=v.firstChild.nextSibling,x=y.nextSibling.nextSibling,[S,C]=m(x.nextSibling),w=v.nextSibling,T=f.nextSibling,[E,D]=m(T.nextSibling);return b(y,s(()=>e())),b(v,s(()=>i()),S,C),b(w,a(l,{each:be,children:e=>(()=>{var i=h(_e),a=i.firstChild,[o,s]=m(a.nextSibling);return i._$$click=()=>{r(e),t(t=>Math.min(t,Math.max(1,Math.ceil(120/e))))},b(i,e,o,s),_(()=>n()===e?``:void 0,e=>{c(i,`data-current`,e)}),g(),i})()})),b(u,a(P,{total:120,get page(){return e()},onPageChange:t,get pageSize(){return n()},onPageSizeChange:r,get children(){return a(F,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[a(z,{class:G,get children(){return[a(Se,{}),h(me)]}}),a(I,{children:e=>a(o,{get when(){return e.type===`page`?e:void 0},get fallback(){return a(R,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>a(L,{get page(){return e().page},class:G,get children(){return e().page}})})}),a(B,{class:G,get children(){return[h(he),a(Ce,{})]}})]}})}}),E,D),u}function Se(){return h(ve)}function Ce(){return h(ye)}f([`click`]);var we=x(`<span class="sr-only sm:not-sr-only">Prev`),Te=x(`<span class="sr-only sm:not-sr-only">Next`),Ee=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),De=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),K=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function Oe(){return a(P,{total:80,defaultPage:3,disabled:!0,get children(){return a(F,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[a(z,{class:K,get children(){return[a(ke,{}),h(we)]}}),a(I,{children:e=>a(o,{get when(){return e.type===`page`?e:void 0},get fallback(){return a(R,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>a(L,{get page(){return e().page},class:K,get children(){return e().page}})})}),a(B,{class:K,get children(){return[h(Te),a(Ae,{})]}})]}})}})}function ke(){return h(Ee)}function Ae(){return h(De)}var je=x(`<span class="sr-only sm:not-sr-only">Prev`),Me=x(`<span class="sr-only sm:not-sr-only">Next`),Ne=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Pe=x(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),q=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function Fe(){return a(P,{total:80,defaultPage:2,getHref:e=>`#page-${e}`,get children(){return a(F,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[a(z,{class:q,onClick:e=>e.preventDefault(),get children(){return[a(Ie,{}),h(je)]}}),a(I,{children:e=>a(o,{get when(){return e.type===`page`?e:void 0},get fallback(){return a(R,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>a(L,{get page(){return e().page},class:q,onClick:e=>e.preventDefault(),get children(){return e().page}})})}),a(B,{class:q,onClick:e=>e.preventDefault(),get children(){return[h(Me),a(Le,{})]}})]}})}})}function Ie(){return h(Ne)}function Le(){return h(Pe)}var J=S("# Pagination\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the pagination component and manages page navigation state.\nRenders a `<nav>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| total* | `number` | - | The total number of items. Used together with `pageSize` to compute the total number of pages. |\n| page | `number` | - | The controlled 1-indexed page number. |\n| defaultPage | `number` | `1` | The uncontrolled initial 1-indexed page number. |\n| onPageChange | `((page: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page number changes. |\n| pageSize | `number` | - | The controlled number of items per page. |\n| defaultPageSize | `number` | `10` | The uncontrolled initial number of items per page. |\n| onPageSizeChange | `((pageSize: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page size changes. |\n| getHref | `((page: number) => string)` | - | Returns a URL for a given 1-indexed page number. When provided, `Pagination.Item`, `Pagination.Previous`, and `Pagination.Next` render as `<a>` elements with the resolved `href`. |\n| siblingCount | `number` | `1` | Number of always-visible sibling pages on each side of the current page. |\n| boundaryCount | `number` | `1` | Number of always-visible pages at the beginning and end of the pagination range. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| actionsRef | `((actions: PaginationRootActions) => void)` | - | A ref to imperative actions for navigating pages programmatically. |\n| class | `ClassValue \\| ((state: PaginationRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the pagination component is disabled. |\n\n### List\n\nContains the list of pagination controls and page items.\nRenders a `<div>` element.\n\n**List Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationListState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationListState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationListState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Items\n\nRenders the computed sequence of page items and ellipses for the pagination component.\nDoes not render a DOM element of its own.\n\n**Items Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `(item: PaginationEntry, index: number) => JSX.Element` | - | A render function invoked for each computed pagination entry (page or ellipsis). |\n\n### Item\n\nA button or link that navigates to a specific page number.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| page* | `number` | - | The 1-indexed page number represented by this item. |\n| disabled | `boolean` | `false` | Whether this item should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the item remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Present when the pagination item represents the current active page. |\n| data-disabled | - | Present when the pagination item is disabled. |\n\n### Ellipsis\n\nIndicates truncated page numbers between visible page ranges.\nRenders a `<span>` element.\n\n**Ellipsis Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationEllipsisState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationEllipsisState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationEllipsisState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Previous\n\nA button or link that navigates to the previous page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the previous page trigger is disabled or already on the first page. |\n\n### Next\n\nA button or link that navigates to the next page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the next page trigger is disabled or already on the last page. |\n",[`Root`,`List`,`Items`,`Item`,`Ellipsis`,`Previous`,`Next`]);function Y(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Z(`Demo`,!0),o||Z(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(de,{}),title:`Pagination.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

export function PaginationBasicDemo() {
  return (
    <Pagination.Root total={100} defaultPage={1}>
      <Pagination.List class="flex flex-wrap items-center justify-center gap-1">
        <Pagination.Previous class={BUTTON_CLASS}>
          <ChevronLeftIcon />
          <span class="sr-only sm:not-sr-only">Prev</span>
        </Pagination.Previous>
        <Pagination.Items>
          {(item) => (
            <Show
              when={item.type === 'page' ? item : undefined}
              fallback={
                <Pagination.Ellipsis class="inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400">
                  …
                </Pagination.Ellipsis>
              }
            >
              {(entry) => (
                <Pagination.Item page={entry().page} class={BUTTON_CLASS}>
                  {entry().page}
                </Pagination.Item>
              )}
            </Show>
          )}
        </Pagination.Items>
        <Pagination.Next class={BUTTON_CLASS}>
          <span class="sr-only sm:not-sr-only">Next</span>
          <ChevronRightIcon />
        </Pagination.Next>
      </Pagination.List>
    </Pagination.Root>
  )
}

function ChevronLeftIcon() {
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
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationBasicDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultPage</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">              when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              }</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">entry</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
`,t(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.strong,{children:`Landmark label`}),`: `,t(a.code,{children:`Pagination.Root`}),` renders a `,t(a.code,{children:`<nav>`}),` with `,t(a.code,{children:`aria-label="Pagination"`}),` by default. When placing multiple pagination controls on the same page, provide a distinct `,t(a.code,{children:`aria-label`}),` on each `,t(a.code,{children:`Pagination.Root`}),` so assistive technologies can differentiate them.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Use `,t(a.code,{children:`getHref`}),` for URL-backed navigation`]}),`: Provide `,t(a.code,{children:`getHref`}),` on `,t(a.code,{children:`Pagination.Root`}),` when pages map to shareable URLs or routes. `,t(a.code,{children:`Pagination.Item`}),`, `,t(a.code,{children:`Pagination.Previous`}),`, and `,t(a.code,{children:`Pagination.Next`}),` automatically render as `,t(a.code,{children:`<a>`}),` elements, omit `,t(a.code,{children:`href`}),` with `,t(a.code,{children:`aria-disabled="true"`}),` when disabled, and let modified clicks (Ctrl/Cmd/Shift/Alt) open in a new tab.`]}),`
`,n(a.li,{children:[n(a.strong,{children:[`Reset or clamp `,t(a.code,{children:`page`}),` when filters or `,t(a.code,{children:`pageSize`}),` change`]}),`: `,t(a.code,{children:`Pagination.Root`}),` automatically clamps `,t(a.code,{children:`page`}),` to `,t(a.code,{children:`[1, totalPages]`}),` when `,t(a.code,{children:`total`}),` or `,t(a.code,{children:`pageSize`}),` shrinks, but in controlled mode you should also reset `,t(a.code,{children:`page`}),` to `,t(a.code,{children:`1`}),` (or clamp it) when filters or `,t(a.code,{children:`pageSize`}),` change so the displayed records stay in sync.`]}),`
`,n(a.li,{children:[t(a.strong,{children:`Optional list semantics`}),`: `,t(a.code,{children:`Pagination.List`}),` renders a `,t(a.code,{children:`<div>`}),` by default so pagination controls can be placed directly inside it without extra `,t(a.code,{children:`<li>`}),` wrappers. If you prefer `,t(a.code,{children:`<ul>`}),` list semantics, pass `,t(a.code,{children:`render={(props) => <ul {...props} />}`}),` and wrap each entry in an `,t(a.code,{children:`<li>`}),`.`]}),`
`]}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,n(a.p,{children:[`Import the component parts and compose them inside `,t(a.code,{children:`Pagination.Root`}),`:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">100</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultPage</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">>Previous&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">            when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">>…&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">entry</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

export default () => (
  <Pagination.Root total={100} defaultPage={1}>
    <Pagination.List>
      <Pagination.Previous>Previous</Pagination.Previous>
      <Pagination.Items>
        {(item) => (
          <Show
            when={item.type === 'page' ? item : undefined}
            fallback={<Pagination.Ellipsis>…</Pagination.Ellipsis>}
          >
            {(entry) => <Pagination.Item page={entry().page}>{entry().page}</Pagination.Item>}
          </Show>
        )}
      </Pagination.Items>
      <Pagination.Next>Next</Pagination.Next>
    </Pagination.List>
  </Pagination.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`controlled-page-and-page-size`,children:`Controlled page and page size`}),`
`,n(a.p,{children:[`Control the active page and items per page externally with `,t(a.code,{children:`createSignal`}),`, passing reactive values via `,t(a.code,{children:`page={page()}`}),`, `,t(a.code,{children:`onPageChange`}),`, `,t(a.code,{children:`pageSize={pageSize()}`}),`, and `,t(a.code,{children:`onPageSizeChange`}),`.`]}),`
`,t(s,{preview:t(xe,{}),title:`PaginationControlled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { createMemo, createSignal, For, Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

const PAGE_SIZES = [10, 20, 40] as const

export function PaginationControlledDemo() {
  const total = 120
  const [page, setPage] = createSignal(3)
  const [pageSize, setPageSize] = createSignal(10)
  const totalPages = createMemo(() => Math.max(1, Math.ceil(total / pageSize())))

  return (
    <div class="flex flex-col items-center gap-3">
      <div class="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 sm:gap-3 sm:text-sm dark:text-neutral-400">
        <span>
          Page <strong class="text-neutral-950 dark:text-white">{page()}</strong> of {totalPages()}{' '}
          ({total} items)
        </span>
        <div class="flex items-center gap-1">
          <For each={PAGE_SIZES}>
            {(size) => (
              <button
                type="button"
                class={BUTTON_CLASS}
                data-current={pageSize() === size ? '' : undefined}
                onClick={() => {
                  setPageSize(size)
                  setPage((current) => Math.min(current, Math.max(1, Math.ceil(total / size))))
                }}
              >
                {size}/page
              </button>
            )}
          </For>
        </div>
      </div>
      <Pagination.Root
        total={total}
        page={page()}
        onPageChange={setPage}
        pageSize={pageSize()}
        onPageSizeChange={setPageSize}
      >
        <Pagination.List class="flex flex-wrap items-center justify-center gap-1">
          <Pagination.Previous class={BUTTON_CLASS}>
            <ChevronLeftIcon />
            <span class="sr-only sm:not-sr-only">Prev</span>
          </Pagination.Previous>
          <Pagination.Items>
            {(item) => (
              <Show
                when={item.type === 'page' ? item : undefined}
                fallback={
                  <Pagination.Ellipsis class="inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400">
                    …
                  </Pagination.Ellipsis>
                }
              >
                {(entry) => (
                  <Pagination.Item page={entry().page} class={BUTTON_CLASS}>
                    {entry().page}
                  </Pagination.Item>
                )}
              </Show>
            )}
          </Pagination.Items>
          <Pagination.Next class={BUTTON_CLASS}>
            <span class="sr-only sm:not-sr-only">Next</span>
            <ChevronRightIcon />
          </Pagination.Next>
        </Pagination.List>
      </Pagination.Root>
    </div>
  )
}

function ChevronLeftIcon() {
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
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createMemo, createSignal, For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PAGE_SIZES</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">40</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationControlledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> total</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 120</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">page</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setPage</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">pageSize</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setPageSize</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">10</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> totalPages</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">max</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, Math.</span><span class="__shiki_27bdsv">ceil</span><span class="__shiki_1zt9fc">(total </span><span class="__shiki_1k5ro0">/</span><span class="__shiki_27bdsv"> pageSize</span><span class="__shiki_1zt9fc">())))</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 sm:gap-3 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Page &#x3C;</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">page</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">strong</span><span class="__shiki_1zt9fc">> of </span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">totalPages</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          (</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">total</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> items)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PAGE_SIZES</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">size</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">                type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                data-current</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">pageSize</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> size </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setPageSize</span><span class="__shiki_1zt9fc">(size)</span></span>
<span class="line"><span class="__shiki_27bdsv">                  setPage</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">current</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Math.</span><span class="__shiki_27bdsv">min</span><span class="__shiki_1zt9fc">(current, Math.</span><span class="__shiki_27bdsv">max</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1zt9fc">, Math.</span><span class="__shiki_27bdsv">ceil</span><span class="__shiki_1zt9fc">(total </span><span class="__shiki_1k5ro0">/</span><span class="__shiki_1zt9fc"> size))))</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">size</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">/page</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">total</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">page</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onPageChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setPage</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        pageSize</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">pageSize</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onPageSizeChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setPageSize</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">                when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                }</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">entry</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
`,t(a.h3,{id:`rendering-as-links`,children:`Rendering as links`}),`
`,n(a.p,{children:[`Provide `,t(a.code,{children:`getHref`}),` on `,t(a.code,{children:`Pagination.Root`}),` to render `,t(a.code,{children:`Pagination.Item`}),`, `,t(a.code,{children:`Pagination.Previous`}),`, and `,t(a.code,{children:`Pagination.Next`}),` as `,t(a.code,{children:`<a>`}),` elements with resolved URLs.`]}),`
`,t(s,{preview:t(Fe,{}),title:`PaginationLinks.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const LINK_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

export function PaginationLinksDemo() {
  return (
    <Pagination.Root total={80} defaultPage={2} getHref={(page) => \`#page-\${page}\`}>
      <Pagination.List class="flex flex-wrap items-center justify-center gap-1">
        <Pagination.Previous class={LINK_CLASS} onClick={(event) => event.preventDefault()}>
          <ChevronLeftIcon />
          <span class="sr-only sm:not-sr-only">Prev</span>
        </Pagination.Previous>
        <Pagination.Items>
          {(item) => (
            <Show
              when={item.type === 'page' ? item : undefined}
              fallback={
                <Pagination.Ellipsis class="inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400">
                  …
                </Pagination.Ellipsis>
              }
            >
              {(entry) => (
                <Pagination.Item
                  page={entry().page}
                  class={LINK_CLASS}
                  onClick={(event) => event.preventDefault()}
                >
                  {entry().page}
                </Pagination.Item>
              )}
            </Show>
          )}
        </Pagination.Items>
        <Pagination.Next class={LINK_CLASS} onClick={(event) => event.preventDefault()}>
          <span class="sr-only sm:not-sr-only">Next</span>
          <ChevronRightIcon />
        </Pagination.Next>
      </Pagination.List>
    </Pagination.Root>
  )
}

function ChevronLeftIcon() {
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
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationLinksDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">80</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultPage</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">2</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> getHref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">page</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_141hbl"> \`#page-\${</span><span class="__shiki_1zt9fc">page</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">              when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              }</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">entry</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> event.</span><span class="__shiki_27bdsv">preventDefault</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
`,t(a.h3,{id:`disabled`,children:`Disabled`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`Pagination.Root`}),` to disable all page items and navigation controls.`]}),`
`,t(s,{preview:t(Oe,{}),title:`PaginationDisabled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
import { Show } from 'solid-js'

const BUTTON_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

export function PaginationDisabledDemo() {
  return (
    <Pagination.Root total={80} defaultPage={3} disabled>
      <Pagination.List class="flex flex-wrap items-center justify-center gap-1">
        <Pagination.Previous class={BUTTON_CLASS}>
          <ChevronLeftIcon />
          <span class="sr-only sm:not-sr-only">Prev</span>
        </Pagination.Previous>
        <Pagination.Items>
          {(item) => (
            <Show
              when={item.type === 'page' ? item : undefined}
              fallback={
                <Pagination.Ellipsis class="inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400">
                  …
                </Pagination.Ellipsis>
              }
            >
              {(entry) => (
                <Pagination.Item page={entry().page} class={BUTTON_CLASS}>
                  {entry().page}
                </Pagination.Item>
              )}
            </Show>
          )}
        </Pagination.Items>
        <Pagination.Next class={BUTTON_CLASS}>
          <span class="sr-only sm:not-sr-only">Next</span>
          <ChevronRightIcon />
        </Pagination.Next>
      </Pagination.List>
    </Pagination.Root>
  )
}

function ChevronLeftIcon() {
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
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

function ChevronRightIcon() {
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> BUTTON_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationDisabledDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">80</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultPage</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">3</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> disabled</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronLeftIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Prev&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Show</span></span>
<span class="line"><span class="__shiki_29s5v0">              when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.type </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'page'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              fallback</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  …</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Ellipsis</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              }</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">entry</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_29s5v0"> page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">BUTTON_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"sr-only sm:not-sr-only"</span><span class="__shiki_1zt9fc">>Next&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">ChevronRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronLeftIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M10 3.5 5.5 8l4.5 4.5"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ChevronRightIcon</span><span class="__shiki_1zt9fc">() {</span></span>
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
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t(J.Root,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t(J.List,{}),`
`,t(a.h3,{id:`items`,children:`Items`}),`
`,t(J.Items,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t(J.Item,{}),`
`,t(a.h3,{id:`ellipsis`,children:`Ellipsis`}),`
`,t(J.Ellipsis,{}),`
`,t(a.h3,{id:`previous`,children:`Previous`}),`
`,t(J.Previous,{}),`
`,t(a.h3,{id:`next`,children:`Next`}),`
`,t(J.Next,{})]})}function X(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Y,e)})):Y(e)}function Z(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Re=e=>t(X,Object.assign({frontmatter:Q,headings:$,routePath:`/components/pagination`,path:`components/pagination/index`},e)),ze={info:{title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`},metadata:{title:`Pagination — @subf/ui`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,links:[{rel:`alternate`,href:`/preview/feat-pagination/components/pagination.md`}]}},Q={title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`,package:`@subf/ui/pagination`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Controlled page and page size`,slug:`controlled-page-and-page-size`},{depth:3,text:`Rendering as links`,slug:`rendering-as-links`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Items`,slug:`items`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Ellipsis`,slug:`ellipsis`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`}];export{Re as default,Q as frontmatter,$ as headings,ze as route};