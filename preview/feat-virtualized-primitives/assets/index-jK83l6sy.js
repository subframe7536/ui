import{a as e,o as t,s as n,t as r}from"./mdx-components-DqEE0gln.js";import{$ as i,D as a,I as o,M as s,N as c,Q as l,U as u,X as d,d as f,g as p,h as m,j as h,lt as g,m as _,q as v,rt as y,ut as b,w as x,z as S}from"./base-B64p495L.js";import{_ as C,f as w,m as T}from"./routing-DZSAuB4N.js";import{t as E}from"./createTypes-BZjX-te2.js";import{t as D}from"./create-context-provider-DpGELmUU.js";import{t as O}from"./controllable-value-Dl3i6cHN.js";import{t as k}from"./event-details-bAch4_7V.js";import{t as A}from"./reasons-9a1L_1WR.js";import{t as j}from"./render-BXvV9AM4.js";import{t as M}from"./button-behavior-DyeY-BSl.js";import{t as N}from"./events-BSruqs-s.js";var ee=Object.freeze({type:`ellipsis`,position:`start`}),te=Object.freeze({type:`ellipsis`,position:`end`});function P(e,t,n,r){return e===void 0||!Number.isFinite(e)?t:Math.min(Math.max(Math.trunc(e),n),r)}function ne(e,t){let n=P(e,0,0,2**53-1),r=P(t,10,1,2**53-1);return Math.max(1,Math.ceil(n/r))}function F(e,t){return Math.min(Math.max(e,1),Math.max(t,1))}function I(e,t){if(t<e)return[];let n=[];for(let r=e;r<=t;r+=1)n.push({type:`page`,page:r});return n}function re(e){let t=P(e.totalPages,1,1,2**53-1),n=F(P(e.page,1,1,2**53-1),t),r=P(e.siblingCount,1,0,100),i=P(e.boundaryCount,1,0,100);if(t<=i*2+r*2+3)return I(1,t);let a=I(1,i),o=I(t-i+1,t),s=Math.max(Math.min(n-r,t-i-r*2-1),i+2),c=Math.min(Math.max(n+r,i+r*2+2),t-i-1),l=[...a];return s>i+2?l.push(ee):i+1<t-i&&l.push({type:`page`,page:i+1}),l.push(...I(s,c)),c<t-i-1?l.push(te):t-i>i&&l.push({type:`page`,page:t-i}),l.push(...o),l}function ie(e,t){return e.length===t.length&&e.every((e,n)=>{let r=t[n];return!r||e.type!==r.type?!1:e.type===`page`&&r.type===`page`?e.page===r.page:e.type===`ellipsis`&&r.type===`ellipsis`&&e.position===r.position})}var[ae,L]=D(`PaginationRoot`);function R(e){let t=i(()=>P(e.total,0,0,2**53-1)),n=()=>!!e.disabled,r=()=>e.getHref,a=i(()=>P(e.siblingCount,1,0,100)),o=i(()=>P(e.boundaryCount,1,0,100)),[s,c]=O({value:()=>e.pageSize===void 0?void 0:P(e.pageSize,10,1,2**53-1),defaultValue:()=>P(e.defaultPageSize,10,1,2**53-1),onChange:(t,n)=>{e.onPageSizeChange?.(t,n)}}),u=i(()=>ne(t(),s())),[f,p]=O({value:()=>e.page===void 0?void 0:P(e.page,1,1,2**53-1),defaultValue:()=>P(e.defaultPage,1,1,2**53-1),onChange:(t,n)=>{e.onPageChange?.(t,n)}}),m=i(()=>F(f(),u())),h=i(()=>re({page:m(),totalPages:u(),siblingCount:a(),boundaryCount:o()}),{equals:ie}),_=(e,t,r,i)=>{if(n()&&t!==A.imperativeAction)return;let a=F(P(e,m(),1,2**53-1),u());if(a===m())return;let o=k(t,r,i);p(a,o)},v=(e,t,r,i)=>{if(n()&&t!==A.imperativeAction)return;let a=P(e,s(),1,2**53-1);if(a===s())return;let o=k(t,r,i);c(a,o)},y={goToPage(e){_(e,A.imperativeAction)},previous(){_(m()-1,A.imperativeAction)},next(){_(m()+1,A.imperativeAction)},setPageSize(e){v(e,A.imperativeAction)}};l(()=>e.actionsRef,e=>{typeof e==`function`&&e(y)});let x={page:m,total:t,pageSize:s,totalPages:u,disabled:n,getHref:r,items:h,selectPage:_,selectPageSize:v},S={get page(){return m()},get total(){return t()},get pageSize(){return s()},get totalPages(){return u()},get disabled(){return n()}},C=b(e,`total`,`page`,`defaultPage`,`onPageChange`,`pageSize`,`defaultPageSize`,`onPageSizeChange`,`getHref`,`siblingCount`,`boundaryCount`,`disabled`,`actionsRef`,`aria-label`);return d(ae,{value:x,get children(){return d(j,g({defaultTag:`nav`,state:S,get"aria-label"(){return e[`aria-label`]??`Pagination`},get"data-disabled"(){return n()?``:void 0}},C))}})}function z(e){let t=L();return d(j,g({defaultTag:`div`,state:{get page(){return t.page()},get total(){return t.total()},get pageSize(){return t.pageSize()},get totalPages(){return t.totalPages()},get disabled(){return t.disabled()}}},e))}function B(e){let t=L();return d(u,{get each(){return t.items()},children:(t,n)=>a(()=>e.children(t,n()))})}function oe(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function V(e){let t=L(),n=()=>t.page()===e.page,r=()=>!!e.disabled||t.disabled(),i=()=>!!t.getHref(),o=()=>{if(!r())return t.getHref()?.(e.page)},s=()=>!!e.focusableWhenDisabled,c=()=>e.nativeButton??!0,l=M({disabled:r,focusableWhenDisabled:s,nativeButton:()=>i()||c(),tabIndex:()=>e.tabindex,type:()=>e.type}),u=n=>{l.handleClick(n,n=>{i()&&oe(n)||t.selectPage(e.page,A.itemPress,n,n.currentTarget instanceof Element?n.currentTarget:void 0)})},f={get page(){return e.page},get current(){return n()},get disabled(){return r()}},p=b(e,`page`,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),m=()=>r()?s()?e.tabindex??0:void 0:e.tabindex;return d(j,g({get defaultTag(){return i()?`a`:`button`},state:f,get type(){return a(()=>!!i())()?void 0:l.type()},get role(){return a(()=>!!i())()?r()?`link`:void 0:l.role()},get disabled(){return a(()=>!!i())()?void 0:l.disabled()},get"aria-disabled"(){return a(()=>!!i())()?r()?`true`:void 0:l.ariaDisabled()},get"aria-current"(){return n()?`page`:void 0},get"data-current"(){return n()?``:void 0},get"data-disabled"(){return l.dataDisabled()},get tabindex(){return a(()=>!!i())()?m():l.tabIndex()}},()=>o()===void 0?{}:{href:o()},p,{onClick:t=>{r()?t.preventDefault():N(e.onClick,u)(t)},onKeyDown:t=>{r()?l.handleKeyDown(t):N(e.onKeyDown,l.handleKeyDown)(t)},onKeyUp:t=>{r()||N(e.onKeyUp,l.handleKeyUp)(t)}}))}var se={};function H(e){L();let t=b(e,`aria-hidden`);return d(j,g({defaultTag:`span`,state:se,get"aria-hidden"(){return e[`aria-hidden`]??`true`}},t))}function ce(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function U(e){let t=L(),n=()=>!!e.disabled||t.disabled()||t.page()<=1,r=()=>!!t.getHref(),i=()=>{if(!n())return t.getHref()?.(t.page()-1)},o=()=>!!e.focusableWhenDisabled,s=()=>e.nativeButton??!0,c=M({disabled:n,focusableWhenDisabled:o,nativeButton:()=>r()||s(),tabIndex:()=>e.tabindex,type:()=>e.type}),l=e=>{c.handleClick(e,e=>{r()&&ce(e)||t.selectPage(t.page()-1,A.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},u={get disabled(){return n()}},f=b(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?o()?e.tabindex??0:void 0:e.tabindex;return d(j,g({get defaultTag(){return r()?`a`:`button`},state:u,get type(){return a(()=>!!r())()?void 0:c.type()},get role(){return a(()=>!!r())()?n()?`link`:void 0:c.role()},get disabled(){return a(()=>!!r())()?void 0:c.disabled()},get"aria-disabled"(){return a(()=>!!r())()?n()?`true`:void 0:c.ariaDisabled()},get"data-disabled"(){return c.dataDisabled()},get tabindex(){return a(()=>!!r())()?p():c.tabIndex()}},()=>i()===void 0?{}:{href:i()},f,{onClick:t=>{n()?t.preventDefault():N(e.onClick,l)(t)},onKeyDown:t=>{n()?c.handleKeyDown(t):N(e.onKeyDown,c.handleKeyDown)(t)},onKeyUp:t=>{n()||N(e.onKeyUp,c.handleKeyUp)(t)}}))}function le(e){return e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0}function W(e){let t=L(),n=()=>!!e.disabled||t.disabled()||t.page()>=t.totalPages(),r=()=>!!t.getHref(),i=()=>{if(!n())return t.getHref()?.(t.page()+1)},o=()=>!!e.focusableWhenDisabled,s=()=>e.nativeButton??!0,c=M({disabled:n,focusableWhenDisabled:o,nativeButton:()=>r()||s(),tabIndex:()=>e.tabindex,type:()=>e.type}),l=e=>{c.handleClick(e,e=>{r()&&le(e)||t.selectPage(t.page()+1,A.triggerPress,e,e.currentTarget instanceof Element?e.currentTarget:void 0)})},u={get disabled(){return n()}},f=b(e,`nativeButton`,`disabled`,`focusableWhenDisabled`,`type`,`tabindex`,`onClick`,`onKeyDown`,`onKeyUp`),p=()=>n()?o()?e.tabindex??0:void 0:e.tabindex;return d(j,g({get defaultTag(){return r()?`a`:`button`},state:u,get type(){return a(()=>!!r())()?void 0:c.type()},get role(){return a(()=>!!r())()?n()?`link`:void 0:c.role()},get disabled(){return a(()=>!!r())()?void 0:c.disabled()},get"aria-disabled"(){return a(()=>!!r())()?n()?`true`:void 0:c.ariaDisabled()},get"data-disabled"(){return c.dataDisabled()},get tabindex(){return a(()=>!!r())()?p():c.tabIndex()}},()=>i()===void 0?{}:{href:i()},f,{onClick:t=>{n()?t.preventDefault():N(e.onClick,l)(t)},onKeyDown:t=>{n()?c.handleKeyDown(t):N(e.onKeyDown,c.handleKeyDown)(t)},onKeyUp:t=>{n()||N(e.onKeyUp,c.handleKeyUp)(t)}}))}var ue=S(`<span class="sr-only sm:not-sr-only">Prev`),de=S(`<span class="sr-only sm:not-sr-only">Next`),fe=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),pe=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),G=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function me(){return d(R,{total:100,defaultPage:1,get children(){return d(z,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[d(U,{class:G,get children(){return[d(he,{}),m(ue)]}}),d(B,{children:e=>d(v,{get when(){return e.type===`page`?e:void 0},get fallback(){return d(H,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>d(V,{get page(){return e().page},class:G,get children(){return e().page}})})}),d(W,{class:G,get children(){return[m(de),d(ge,{})]}})]}})}})}function he(){return m(fe)}function ge(){return m(pe)}var _e=S(`<span class="sr-only sm:not-sr-only">Prev`),ve=S(`<span class="sr-only sm:not-sr-only">Next`),ye=S(`<div class="flex flex-col items-center gap-3"><div class="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 sm:gap-3 sm:text-sm dark:text-neutral-400"><span>Page <strong class="text-neutral-950 dark:text-white"></strong> of <!$><!/> (120 items)</span><div class="flex items-center gap-1"></div></div><!$><!/>`),be=S(`<button type=button class="inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400"><!$><!/>/page`),xe=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Se=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),K=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`,Ce=[10,20,40];function we(){let[e,t]=y(3),[n,r]=y(10),a=i(()=>Math.max(1,Math.ceil(120/n())));var o=m(ye),l=o.firstChild,f=l.firstChild,g=f.firstChild.nextSibling,b=g.nextSibling.nextSibling,[S,C]=p(b.nextSibling),w=f.nextSibling,T=l.nextSibling,[E,D]=p(T.nextSibling);return x(g,s(()=>e())),x(f,s(()=>a()),S,C),x(w,d(u,{each:Ce,children:e=>(()=>{var i=m(be),a=i.firstChild,[o,s]=p(a.nextSibling);return i._$$click=()=>{r(e),t(t=>Math.min(t,Math.max(1,Math.ceil(120/e))))},x(i,e,o,s),_(()=>n()===e?``:void 0,e=>{c(i,`data-current`,e)}),h(),i})()})),x(o,d(R,{total:120,get page(){return e()},onPageChange:t,get pageSize(){return n()},onPageSizeChange:r,get children(){return d(z,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[d(U,{class:K,get children(){return[d(Te,{}),m(_e)]}}),d(B,{children:e=>d(v,{get when(){return e.type===`page`?e:void 0},get fallback(){return d(H,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>d(V,{get page(){return e().page},class:K,get children(){return e().page}})})}),d(W,{class:K,get children(){return[m(ve),d(Ee,{})]}})]}})}}),E,D),o}function Te(){return m(xe)}function Ee(){return m(Se)}f([`click`]);var De=S(`<span class="sr-only sm:not-sr-only">Prev`),Oe=S(`<span class="sr-only sm:not-sr-only">Next`),ke=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Ae=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),q=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function je(){return d(R,{total:80,defaultPage:3,disabled:!0,get children(){return d(z,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[d(U,{class:q,get children(){return[d(Me,{}),m(De)]}}),d(B,{children:e=>d(v,{get when(){return e.type===`page`?e:void 0},get fallback(){return d(H,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>d(V,{get page(){return e().page},class:q,get children(){return e().page}})})}),d(W,{class:q,get children(){return[m(Oe),d(Ne,{})]}})]}})}})}function Me(){return m(ke)}function Ne(){return m(Ae)}var Pe=S(`<span class="sr-only sm:not-sr-only">Prev`),Fe=S(`<span class="sr-only sm:not-sr-only">Next`),Ie=S(`<div class="flex flex-col items-center gap-3"><div class="text-xs text-neutral-600 sm:text-sm dark:text-neutral-400">URL: <code class="text-neutral-950 dark:text-white"></code></div><!$><!/>`),J=S(`<a>`),Le=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M10 3.5 5.5 8l4.5 4.5">`),Re=S(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=square stroke-linejoin=miter aria-hidden=true class="block shrink-0"><path d="M6 3.5 10.5 8 6 12.5">`),Y=`inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400`;function ze(){let e=w(),t=e?T():void 0,[n]=e?C():[void 0],r=i(()=>{if(!n)return;let e=Number(n.page);return Number.isInteger(e)&&e>=1?e:1}),a=e=>{let n=t?.pathname??`/components/pagination`,r=new URLSearchParams(t?.search??``);e<=1?r.delete(`page`):r.set(`page`,String(e));let i=r.toString();return i?`${n}?${i}`:n};var s=m(Ie),c=s.firstChild,l=c.firstChild.nextSibling,u=c.nextSibling,[f,g]=p(u.nextSibling);return x(l,()=>(t?.pathname??`/components/pagination`)+(t?.search??``)),x(s,d(R,{total:80,defaultPage:1,get page(){return r()},getHref:a,get children(){return d(z,{class:`flex flex-wrap items-center justify-center gap-1`,get children(){return[d(U,{class:Y,render:e=>(()=>{var t=m(J);return o(t,[e,{noscroll:!0}],!1),h(),t})(),get children(){return[d(Be,{}),m(Pe)]}}),d(B,{children:e=>d(v,{get when(){return e.type===`page`?e:void 0},get fallback(){return d(H,{class:`inline-flex h-7 w-6 shrink-0 items-center justify-center text-xs text-neutral-500 select-none sm:h-8 sm:w-8 sm:text-sm dark:text-neutral-400`,children:`…`})},children:e=>d(V,{get page(){return e().page},class:Y,render:e=>(()=>{var t=m(J);return o(t,[e,{noscroll:!0}],!1),h(),t})(),get children(){return e().page}})})}),d(W,{class:Y,render:e=>(()=>{var t=m(J);return o(t,[e,{noscroll:!0}],!1),h(),t})(),get children(){return[m(Fe),d(Ve,{})]}})]}})}}),f,g),s}function Be(){return m(Le)}function Ve(){return m(Re)}var X=E("# Pagination\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Root\n\nGroups all parts of the pagination component and manages page navigation state.\nRenders a `<nav>` element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| total* | `number` | - | The total number of items. Used together with `pageSize` to compute the total number of pages. |\n| page | `number` | - | The controlled 1-indexed page number. |\n| defaultPage | `number` | `1` | The uncontrolled initial 1-indexed page number. |\n| onPageChange | `((page: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page number changes. |\n| pageSize | `number` | - | The controlled number of items per page. |\n| defaultPageSize | `number` | `10` | The uncontrolled initial number of items per page. |\n| onPageSizeChange | `((pageSize: number, eventDetails: PaginationRootChangeEventDetails) => void)` | - | Event handler called when the page size changes. |\n| getHref | `((page: number) => string)` | - | Returns a URL for a given 1-indexed page number. When provided, `Pagination.Item`, `Pagination.Previous`, and `Pagination.Next` render as `<a>` elements with the resolved `href`. |\n| siblingCount | `number` | `1` | Number of always-visible sibling pages on each side of the current page. |\n| boundaryCount | `number` | `1` | Number of always-visible pages at the beginning and end of the pagination range. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| actionsRef | `((actions: PaginationRootActions) => void)` | - | A ref to imperative actions for navigating pages programmatically. |\n| class | `ClassValue \\| ((state: PaginationRootState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationRootState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationRootState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Root Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the pagination component is disabled. |\n\n### List\n\nContains the list of pagination controls and page items.\nRenders a `<div>` element.\n\n**List Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationListState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationListState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationListState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Items\n\nRenders the computed sequence of page items and ellipses for the pagination component.\nDoes not render a DOM element of its own.\n\n**Items Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children* | `(item: PaginationEntry, index: number) => JSX.Element` | - | A render function invoked for each computed pagination entry (page or ellipsis). |\n\n### Item\n\nA button or link that navigates to a specific page number.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| page* | `number` | - | The 1-indexed page number represented by this item. |\n| disabled | `boolean` | `false` | Whether this item should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the item remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Present when the pagination item represents the current active page. |\n| data-disabled | - | Present when the pagination item is disabled. |\n\n### Ellipsis\n\nIndicates truncated page numbers between visible page ranges.\nRenders a `<span>` element.\n\n**Ellipsis Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: PaginationEllipsisState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationEllipsisState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationEllipsisState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Previous\n\nA button or link that navigates to the previous page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Previous Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationPreviousState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationPreviousState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationPreviousState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Previous Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the previous page trigger is disabled or already on the first page. |\n\n### Next\n\nA button or link that navigates to the next page.\nRenders a `<button>` element, or an `<a>` element when `getHref` is provided on `Pagination.Root`.\n\n**Next Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element. Set to `false` when rendering a non-button element via `render`. |\n| disabled | `boolean` | `false` | Whether the button should ignore user interaction. |\n| focusableWhenDisabled | `boolean` | `false` | Whether the button remains focusable when disabled. |\n| class | `ClassValue \\| ((state: PaginationNextState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: PaginationNextState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, PaginationNextState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Next Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the next page trigger is disabled or already on the last page. |\n",[`Root`,`List`,`Items`,`Item`,`Ellipsis`,`Previous`,`Next`]);function Z(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Q(`Demo`,!0),o||Q(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(me,{}),title:`Pagination.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(s,{preview:t(we,{}),title:`PaginationControlled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,n(a.p,{children:[`Provide `,t(a.code,{children:`getHref`}),` on `,t(a.code,{children:`Pagination.Root`}),` to render `,t(a.code,{children:`Pagination.Item`}),`, `,t(a.code,{children:`Pagination.Previous`}),`, and `,t(a.code,{children:`Pagination.Next`}),` as plain `,t(a.code,{children:`<a>`}),` elements, which `,t(a.code,{children:`@solidjs/router`}),` 2 intercepts automatically via click delegation. Sync the active `,t(a.code,{children:`page`}),` with `,t(a.code,{children:`useSearchParams()`}),` and add the `,t(a.code,{children:`noscroll`}),` attribute via `,t(a.code,{children:`render={(props) => <a {...props} noscroll />}`}),` to preserve scroll position across page changes.`]}),`
`,t(s,{preview:t(ze,{}),title:`PaginationLinks.tsx`,code:`import { useInRouter, useLocation, useSearchParams } from '@solidjs/router'
import { Pagination } from '@subf/ui/pagination'
import { createMemo, Show } from 'solid-js'

const LINK_CLASS =
  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'

export function PaginationLinksDemo() {
  const inRouter = useInRouter()
  const location = inRouter ? useLocation() : undefined
  const [searchParams] = inRouter ? useSearchParams<{ page?: string }>() : [undefined]

  const page = createMemo(() => {
    if (!searchParams) {
      return undefined
    }
    const raw = Number(searchParams.page)
    return Number.isInteger(raw) && raw >= 1 ? raw : 1
  })

  const getHref = (targetPage: number) => {
    const pathname = location?.pathname ?? '/components/pagination'
    const params = new URLSearchParams(location?.search ?? '')
    if (targetPage <= 1) {
      params.delete('page')
    } else {
      params.set('page', String(targetPage))
    }
    const query = params.toString()
    return query ? \`\${pathname}?\${query}\` : pathname
  }

  return (
    <div class="flex flex-col items-center gap-3">
      <div class="text-xs text-neutral-600 sm:text-sm dark:text-neutral-400">
        URL:{' '}
        <code class="text-neutral-950 dark:text-white">
          {(location?.pathname ?? '/components/pagination') + (location?.search ?? '')}
        </code>
      </div>
      <Pagination.Root total={80} defaultPage={1} page={page()} getHref={getHref}>
        <Pagination.List class="flex flex-wrap items-center justify-center gap-1">
          <Pagination.Previous class={LINK_CLASS} render={(props) => <a {...props} noscroll />}>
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
                    render={(props) => <a {...props} noscroll />}
                  >
                    {entry().page}
                  </Pagination.Item>
                )}
              </Show>
            )}
          </Pagination.Items>
          <Pagination.Next class={LINK_CLASS} render={(props) => <a {...props} noscroll />}>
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
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { useInRouter, useLocation, useSearchParams } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/router'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Pagination } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createMemo, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> LINK_CLASS</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-none border border-neutral-950 bg-white px-1.5 text-xs leading-none font-normal text-neutral-950 no-underline select-none hover:not-data-[disabled]:not-data-[current]:bg-neutral-100 active:not-data-[disabled]:not-data-[current]:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 data-[current]:bg-neutral-950 data-[current]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 sm:h-8 sm:min-w-8 sm:px-2 sm:text-sm dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:not-data-[current]:bg-neutral-800 dark:active:not-data-[disabled]:not-data-[current]:bg-neutral-700 dark:focus-visible:outline-white dark:data-[current]:bg-white dark:data-[current]:text-neutral-950 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PaginationLinksDemo</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> inRouter</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> useInRouter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> location</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> inRouter </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> useLocation</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">searchParams</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> inRouter </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> useSearchParams</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">page</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc"> }>() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">undefined</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> page</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">searchParams) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> raw</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> Number</span><span class="__shiki_1zt9fc">(searchParams.page)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> Number.</span><span class="__shiki_27bdsv">isInteger</span><span class="__shiki_1zt9fc">(raw) </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> raw </span><span class="__shiki_1k5ro0">>=</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1zt9fc"> raw </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> getHref</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">targetPage</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> number</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> pathname</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> location?.pathname </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> '/components/pagination'</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> params</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> URLSearchParams</span><span class="__shiki_1zt9fc">(location?.search </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (targetPage </span><span class="__shiki_1k5ro0">&#x3C;=</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      params.</span><span class="__shiki_27bdsv">delete</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'page'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      params.</span><span class="__shiki_27bdsv">set</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'page'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">String</span><span class="__shiki_1zt9fc">(targetPage))</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> query</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> params.</span><span class="__shiki_27bdsv">toString</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> query </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">pathname</span><span class="__shiki_141hbl">}?\${</span><span class="__shiki_1zt9fc">query</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1zt9fc"> pathname</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col items-center gap-3"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs text-neutral-600 sm:text-sm dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        URL:</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">' '</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">code</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(location?.pathname </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> '/components/pagination'</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1zt9fc"> (location?.search </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">code</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Pagination.Root</span><span class="__shiki_29s5v0"> total</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">80</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultPage</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">page</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> getHref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getHref</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Pagination.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center justify-center gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Previous</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Pagination.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    page</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_27bdsv">entry</span><span class="__shiki_1zt9fc">().page</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Pagination.Items</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Pagination.Next</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">LINK_CLASS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> render</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">a</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> noscroll</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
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
`,t(a.h3,{id:`disabled`,children:`Disabled`}),`
`,n(a.p,{children:[`Set `,t(a.code,{children:`disabled`}),` on `,t(a.code,{children:`Pagination.Root`}),` to disable all page items and navigation controls.`]}),`
`,t(s,{preview:t(je,{}),title:`PaginationDisabled.tsx`,code:`import { Pagination } from '@subf/ui/pagination'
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
`,t(X.Next,{})]})}function He(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Z,e)})):Z(e)}function Q(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ue=e=>t(He,Object.assign({frontmatter:Ge,headings:$,routePath:`/components/pagination`,path:`components/pagination/index`},e)),We={info:{title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`},metadata:{title:`Pagination — @subf/ui`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,meta:[{property:`og:title`,content:`Pagination — @subf/ui`},{property:`og:description`,content:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`},{property:`og:url`,content:`https://ui.subf.dev/components/pagination`},{name:`twitter:title`,content:`Pagination — @subf/ui`},{name:`twitter:description`,content:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/pagination`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/pagination`},{rel:`alternate`,href:`/preview/feat-virtualized-primitives/components/pagination.md`}]}},Ge={title:`Pagination`,description:`A headless pagination primitive for navigating paged data sets with customizable range truncation.`,section:`Components`,package:`@subf/ui/pagination`},$=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Controlled page and page size`,slug:`controlled-page-and-page-size`},{depth:3,text:`Rendering as links`,slug:`rendering-as-links`},{depth:3,text:`Disabled`,slug:`disabled`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Items`,slug:`items`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`Ellipsis`,slug:`ellipsis`},{depth:3,text:`Previous`,slug:`previous`},{depth:3,text:`Next`,slug:`next`}];export{Ue as default,Ge as frontmatter,$ as headings,We as route};