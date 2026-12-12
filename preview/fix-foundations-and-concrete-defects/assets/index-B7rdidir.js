import{c as e,o as t,s as n,t as r}from"./mdx-components-CgOx10e2.js";import{$ as i,D as a,F as o,I as s,M as c,N as l,Nt as u,Q as d,U as f,X as p,Zt as m,at as h,c as g,dt as _,g as v,h as y,it as b,j as x,k as ee,lt as S,m as C,pt as w,q as te,rt as T,ut as E,w as D,z as O}from"./base-C12oLAEZ.js";import{a as k,i as A,n as j,o as M,s as ne,t as re}from"./useFilteredItems-Zj_6oASq.js";import{i as ie,n as ae,r as oe,t as se}from"./esm-0WUJvpSt.js";import{t as ce}from"./createTypes-oco_3Pbn.js";import{Ct as N,Fr as le,Ft as ue,G as P,Gn as de,Gt as fe,J as pe,Kn as me,Mr as F,Pt as he,Sr as I,Ut as L,X as ge,Xt as _e,Y as ve,Zt as ye,_n as R,_t as be,at as z,bt as xe,ct as Se,dr as B,er as Ce,ft as we,gr as V,ht as H,it as Te,kr as U,mr as W,mt as G,nt as K,pt as Ee,q,st as De,ut as Oe,vt as ke,wt as Ae,yt as je}from"./DocsLayout-CG0DWDi2.js";function J(e){let t=N(),n=_e(),r=()=>t.inputInsidePopup()?e.id??t.id():e.id;ye({id:r,enabled:t.inputInsidePopup});let o=L(),[s,c]=T(),[l,d]=T(!1),f=i(()=>t.disabled()||!!e.disabled),m=i(()=>H(t)),h=i(()=>G()),g=i(()=>!t.hasSelectedValue()),_=fe(f,s),v=F(t.setTriggerElement,t.triggerElement),y=V({nativeButton:()=>e.nativeButton??e.render===void 0,disabled:()=>f(),focusableWhenDisabled:()=>!1,tabIndex:()=>(typeof e.tabindex==`boolean`?void 0:e.tabindex)??(t.inputElement()&&!t.inputInsidePopup()?-1:0),type:()=>e.type===`submit`||e.type===`reset`||e.type===`button`?e.type:void 0}),b=U(o.state,{get open(){return t.open()},get disabled(){return f()},get popupSide(){return m()},get listEmpty(){return h()},get readOnly(){return t.readOnly()},get placeholder(){return g()}}),x=E(e,`id`,`nativeButton`,`disabled`,`ref`,`onClick`,`onMouseDown`,`onMouseUp`,`onKeyDown`,`onKeyUp`,`onFocus`,`onBlur`);return p(I,S({defaultTag:`button`,state:b,get id(){return r()},get type(){return y.type()},get disabled(){return y.disabled()},get"aria-disabled"(){return y.ariaDisabled()},get role(){return y.role()},get tabindex(){return y.tabIndex()},get"aria-haspopup"(){return a(()=>!!t.inputInsidePopup())()?`dialog`:t.grid()?`grid`:`listbox`},get"aria-expanded"(){return t.open()?`true`:`false`},get"aria-controls"(){return a(()=>!!t.open())()?a(()=>!!t.inputInsidePopup())()?t.popupId():t.listId():void 0},get"aria-labelledby"(){return n.labelId()??t.labelId()},get"aria-readonly"(){return t.readOnly()?`true`:void 0},get"data-popup-open"(){return t.open()},get"data-pressed"(){return l()},get"data-disabled"(){return f()},get"data-readonly"(){return t.readOnly()},get"data-popup-side"(){return m()??void 0},get"data-required"(){return t.required()},get"data-valid"(){return o.state.valid===!0},get"data-invalid"(){return o.state.valid===!1},get"data-touched"(){return o.state.touched},get"data-dirty"(){return o.state.dirty},get"data-filled"(){return o.state.filled},get"data-focused"(){return o.state.focused},get"data-list-empty"(){return h()},get"data-placeholder"(){return a(()=>t.selectionMode()!==`none`)()&&g()}},x,{ref:[e.ref,v,e=>c(e)],get onMouseDown(){return B(e.onMouseDown,e=>{d(!0),u(t.inputInsidePopup)||e.preventDefault()})},get onMouseUp(){return B(e.onMouseUp,()=>{d(!1)})},get onClick(){return B(e.onClick,e=>{y.handleClick(e,e=>{if(u(f)||u(t.readOnly))return;let n=!u(t.open);t.setOpen(n,W(`trigger-press`,e,e.currentTarget)),n&&!u(t.inputInsidePopup)&&u(t.inputElement)?.focus()})})},get onKeyDown(){return B(e.onKeyDown,e=>{y.handleKeyDown(e),u(f)||u(t.readOnly)||(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),t.setOpen(!0,W(`list-navigation`,e,e.currentTarget)))})},get onKeyUp(){return B(e.onKeyUp,e=>{y.handleKeyUp(e)})},get onFocus(){return B(e.onFocus,()=>{_(!0)})},get onBlur(){return B(e.onBlur,e=>{d(!1);let n=e.relatedTarget,r=u(t.positionerElement);r&&Ce(n)&&me(r,n)||(o.setTouched(!0),_(!1),u(o.validationMode)===`onBlur`&&o.validation.commit(u(t.selectionMode)===`none`?u(t.inputValue):u(t.selectedValue)))})}}))}function Me(e){return e?!!e.closest(`button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])`):!1}function Ne(e,t,n,r){if(e.baseUIHandlerPrevented)return;let i=e.currentTarget,a=e.target instanceof Element?e.target:null;a&&i&&!i.contains(a)||(a===i||!r?.(a)&&!Me(a))&&(e.preventDefault(),n||(u(t.inputElement)?.focus(),u(t.openOnInputClick)&&t.setOpen(!0,W(`input-press`,e))))}function Y(e){let t=N(),n=L(),[r,o]=T(!1),s=i(()=>H(t)),c=i(()=>G()),l=i(()=>!t.hasSelectedValue()),d=F(t.setInputGroupElement,t.inputGroupElement),f=U(n.state,{get open(){return t.open()},get disabled(){return t.disabled()},get readOnly(){return t.readOnly()},get popupSide(){return s()},get listEmpty(){return c()},get placeholder(){return l()}}),m=E(e,`ref`,`onMouseDown`,`onMouseUp`);return p(I,S({defaultTag:`div`,state:f,get"data-popup-open"(){return t.open()},get"data-pressed"(){return r()},get"data-disabled"(){return t.disabled()},get"data-readonly"(){return t.readOnly()},get"data-popup-side"(){return s()??void 0},get"data-valid"(){return n.state.valid===!0},get"data-invalid"(){return n.state.valid===!1},get"data-touched"(){return n.state.touched},get"data-dirty"(){return n.state.dirty},get"data-filled"(){return n.state.filled},get"data-focused"(){return t.inputFocused()||n.state.focused},get"data-list-empty"(){return c()},get"data-placeholder"(){return a(()=>t.selectionMode()!==`none`)()&&l()}},m,{ref:[e.ref,d],get onMouseDown(){return B(e.onMouseDown,e=>{o(!0),Ne(e,t,u(t.disabled))})},get onMouseUp(){return B(e.onMouseUp,()=>{o(!1)})}}))}function X(e){let t=N(),n=i(()=>t.disabled()||!!e.disabled),r=i(()=>t.selectionMode()===`none`?t.inputValue()!==``:t.hasSelectedValue()||t.inputValue()!==``),o=R({open:r}),s=o.createElementRef(),c=F(t.setClearElement,t.clearElement),l=V({nativeButton:()=>e.nativeButton??e.render===void 0,disabled:()=>n()||t.readOnly(),focusableWhenDisabled:()=>!1,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type===`submit`||e.type===`reset`||e.type===`button`?e.type:void 0}),u={get open(){return t.open()},get disabled(){return n()},get visible(){return r()},get transitionStatus(){return o.transitionStatus()}},d=E(e,`nativeButton`,`disabled`,`keepMounted`,`ref`,`onClick`,`onMouseDown`,`onKeyDown`,`onKeyUp`);return a(()=>a(()=>!!(e.keepMounted||o.mounted()))()?p(I,S({defaultTag:`button`,state:u,get type(){return l.type()},get disabled(){return l.disabled()},get"aria-disabled"(){return l.ariaDisabled()},get role(){return l.role()},get tabindex(){return l.tabIndex()},get"aria-hidden"(){return r()?void 0:`true`},get"data-popup-open"(){return t.open()},get"data-disabled"(){return n()},get"data-visible"(){return r()},get"data-starting-style"(){return o.transitionStatus()===`starting`},get"data-ending-style"(){return o.transitionStatus()===`ending`}},d,{ref:[e.ref,s,c],get onMouseDown(){return B(e.onMouseDown,e=>{e.preventDefault()})},get onClick(){return B(e.onClick,e=>{l.handleClick(e,e=>{t.handleClear(e)})})},get onKeyDown(){return B(e.onKeyDown,e=>{l.handleKeyDown(e)})},get onKeyUp(){return B(e.onKeyUp,e=>{l.handleKeyUp(e)})}})):void 0)}function Z(e){let t=E(e,`multiple`,`defaultValue`,`value`,`onValueChange`,`autoComplete`);return p(be,S(t,{get selectionMode(){return e.multiple?`multiple`:`single`},get selectedValue(){return e.value},get defaultSelectedValue(){return e.defaultValue},get onSelectedValueChange(){return e.onValueChange},get formAutoComplete(){return e.autoComplete}}))}function Pe(e){let t=N();return a(()=>{let n=e.children,r=t.selectedValue();return typeof n==`function`?n(r):n??(!t.hasSelectedValue()&&e.placeholder!==void 0&&e.placeholder!==null&&!t.hasNullItemLabel()?e.placeholder:t.multiple()&&Array.isArray(r)?je(r,t.storeItems(),t.itemToStringLabel(),t.isItemEqualToValue()):xe(r,t.storeItems(),t.itemToStringLabel(),t.isItemEqualToValue()))})}function Q(e){let t=pe(),n=R({open:t.selected}),r=n.createElementRef(),i={get selected(){return t.selected()},get transitionStatus(){return n.transitionStatus()}},o=E(e,`keepMounted`,`ref`);return a(()=>a(()=>!!(e.keepMounted||n.mounted()))()?p(I,S({defaultTag:`span`,state:i,"aria-hidden":`true`,get"data-selected"(){return t.selected()},get"data-starting-style"(){return n.transitionStatus()===`starting`},get"data-ending-style"(){return n.transitionStatus()===`ending`}},o,{ref:[e.ref,r]})):void 0)}function Fe(e){let t=N(),n=[],r=()=>{n.sort(de)},i=e=>(n.includes(e)||(n.push(e),r()),()=>{n=n.filter(t=>t!==e)}),a=e=>n.indexOf(e),o=F(t.setChipsElement,t.chipsElement),s=E(e,`ref`,`onMouseDown`);return p(De,{value:{getChips:()=>n,registerChip:i,getChipIndex:a},get children(){return p(I,S({defaultTag:`div`,get role(){return t.hasSelectionChips()?`toolbar`:void 0}},s,{ref:[e.ref,o],get onMouseDown(){return B(e.onMouseDown,e=>{Ne(e,t,u(t.disabled))})}}))}})}var[Ie,Le]=le(`ComboboxChip`);function Re(e){let t=N(),n=Se(),r=Oe(),[i,a]=T();d(i,e=>{if(e&&n)return n.registerChip(e)});let o=()=>{let e=i();return e&&n?n.getChipIndex(e):-1};function s(e){let i=o(),a=i,[s,c]=we(r()),l=n?.getChips()??[];if(e.key===s)e.preventDefault(),a=i>0?i-1:void 0;else if(e.key===c)e.preventDefault(),a=i<l.length-1?i+1:void 0;else if(e.key===`Backspace`||e.key===`Delete`){let n=Array.isArray(u(t.selectedValue))?u(t.selectedValue):[];a=Ee(i,n.length),e.preventDefault(),e.stopPropagation(),t.setActiveIndex(null,`keyboard`,e),t.setSelectedValue(n.filter((e,t)=>t!==i),W(`none`,e))}else e.key===`Enter`||e.key===` `?(e.preventDefault(),e.stopPropagation(),a=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),e.stopPropagation(),t.setOpen(!0,W(`list-navigation`,e)),a=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(a=void 0);return a}let c={get disabled(){return t.disabled()}},l=E(e,`ref`,`onKeyDown`,`onMouseDown`);return p(Ie,{value:{index:o},get children(){return p(I,S({defaultTag:`div`,state:c,get tabindex(){return e.tabindex??-1},get"aria-disabled"(){return t.disabled()?`true`:void 0},get"aria-readonly"(){return t.readOnly()?`true`:void 0}},l,{ref:[e.ref,e=>a(e)],get onMouseDown(){return B(e.onMouseDown,()=>{})},get onKeyDown(){return B(e.onKeyDown,e=>{if(e.target!==e.currentTarget||u(t.disabled)||u(t.readOnly))return;let r=s(e);r===void 0?u(t.inputElement)?.focus():queueMicrotask(()=>{let e=n?.getChips()[r];e?e.focus():u(t.inputElement)?.focus()})})}}))}})}function ze(e){let t=N(),n=Le(),r=i(()=>t.disabled()||!!e.disabled),a=V({nativeButton:()=>e.nativeButton??e.render===void 0,disabled:()=>r()||t.readOnly(),focusableWhenDisabled:()=>!0,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type===`submit`||e.type===`reset`||e.type===`button`?e.type:void 0});function o(e){let r=W(`chip-remove-press`,e),i=n.index(),a=Array.isArray(u(t.selectedValue))?u(t.selectedValue):[],o=a[i],s=u(t.activeIndex);if(s!=null){let n=u(t.items).map(e=>e.value),r=he(n,o,u(t.isItemEqualToValue));r!==-1&&s===r&&t.setActiveIndex(null,e instanceof KeyboardEvent?`keyboard`:`pointer`,e)}return t.setSelectedValue(a.filter((e,t)=>t!==i),r),u(t.inputElement)?.focus(),r}let s={get disabled(){return r()}},c=E(e,`nativeButton`,`disabled`,`tabindex`,`onMouseDown`,`onClick`,`onKeyDown`,`onKeyUp`);return p(I,S({defaultTag:`button`,state:s,get type(){return a.type()},get disabled(){return a.disabled()},get"aria-disabled"(){return a.ariaDisabled()},get role(){return a.role()},get tabindex(){return a.tabIndex()}},c,{get onMouseDown(){return B(e.onMouseDown,e=>{e.preventDefault()})},get onClick(){return B(e.onClick,e=>{a.handleClick(e,e=>{o(e).isPropagationAllowed||e.stopPropagation()})})},get onKeyDown(){return B(e.onKeyDown,e=>{a.handleKeyDown(e),u(r)||u(t.readOnly)||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),o(e).isPropagationAllowed||e.stopPropagation())})},get onKeyUp(){return B(e.onKeyUp,e=>{a.handleKeyUp(e)})}}))}function Be(e,t){let{getValue:n,getLabel:r}=t,i=null;function a(){if(i===null){let t=new Map,r=e?ke(e):[];for(let e of r){if(e==null)continue;let r=n(e);t.has(r)||t.set(r,e)}i=t}return i}function o(e){return e==null?e:n(e)}return{data:e,value:o,hasValue(e,t){return Ae(a(),e,t)!==void 0},itemLabel:r,label(e,t,n){let i=Ae(a(),e,t);return i===void 0?ue(e,n):r(i)}}}var Ve=O(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),He=O(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-basic-fruit>Choose a fruit</label><!$><!/>`),Ue=O(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No fruits found.`),We=O(`<span class=col-start-2>`),Ge=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),Ke=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),qe=O(`<svg><path d="M12 6H4l4 4.5z">`);function Je(){return p(Z,{items:Qe,get children(){return[(()=>{var e=y(He),t=e.firstChild.nextSibling,[n,r]=v(t.nextSibling);return D(e,p(Y,{class:`relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[p(z,{placeholder:`e.g. Apple`,id:`combobox-basic-fruit`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=y(Ve),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return D(e,p(X,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return p(Xe,{})}}),n,r),D(e,p(J,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return p(Ze,{})}}),a,o),e})()]}}),n,r),e})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(P,{get children(){return y(Ue)}}),p(K,{class:`max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0`,children:e=>p(q,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,get children(){return[p(Q,{class:`col-start-1`,get children(){return p(Ye,{})}}),(()=>{var t=y(We);return D(t,c(()=>e.label)),t})()]}})})]}})}})}})]}})}function Ye(e){var t=y(Ge);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function Xe(e){var t=y(Ke);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}function Ze(e){var t=y(qe);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),x(),t}var Qe=[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Orange`,value:`orange`},{label:`Pineapple`,value:`pineapple`},{label:`Grape`,value:`grape`},{label:`Mango`,value:`mango`},{label:`Strawberry`,value:`strawberry`},{label:`Blueberry`,value:`blueberry`},{label:`Raspberry`,value:`raspberry`},{label:`Blackberry`,value:`blackberry`},{label:`Cherry`,value:`cherry`},{label:`Peach`,value:`peach`},{label:`Pear`,value:`pear`},{label:`Plum`,value:`plum`},{label:`Kiwi`,value:`kiwi`},{label:`Watermelon`,value:`watermelon`},{label:`Cantaloupe`,value:`cantaloupe`},{label:`Honeydew`,value:`honeydew`},{label:`Papaya`,value:`papaya`},{label:`Guava`,value:`guava`},{label:`Lychee`,value:`lychee`},{label:`Pomegranate`,value:`pomegranate`},{label:`Apricot`,value:`apricot`},{label:`Grapefruit`,value:`grapefruit`},{label:`Passionfruit`,value:`passionfruit`}],$e=O(`<div class="max-w-md flex flex-col gap-1"><label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"for=combobox-multiple-langs>Programming languages</label><!$><!/>`),et=O(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No languages found.`),tt=O(`<span class=col-start-2>`),nt=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),rt=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`);function it(){return p(Z,{items:st,multiple:!0,get children(){return[(()=>{var e=y($e),t=e.firstChild.nextSibling,[n,r]=v(t.nextSibling);return D(e,p(Y,{class:`flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]`,get children(){return p(Pe,{children:e=>p(Fe,{class:`flex w-full flex-wrap items-center gap-1`,get"aria-label"(){return e.length>0?`Selected languages`:void 0},get children(){return[p(f,{each:e,children:e=>p(Re,{class:`group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950`,get"aria-label"(){return e.value},"aria-description":`Press Backspace or Delete to remove`,get children(){return[a(()=>e.value),p(ze,{class:`flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200`,get"aria-label"(){return`Remove ${e.value}`},get children(){return p(ot,{})}})]}})}),p(z,{id:`combobox-multiple-langs`,get placeholder(){return e.length>0?``:`e.g. TypeScript`},get"aria-description"(){return a(()=>e.length>0)()?`${e.length} selected. From the start of the input, press Left Arrow to focus the selected items`:void 0},class:`h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`})]}})})}}),n,r),e})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-h-[min(var(--available-height),24.5rem)] max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(P,{get children(){return y(et)}}),p(K,{children:e=>p(q,{class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[selected]:relative data-[selected]:z-0 data-[selected]:text-neutral-950 data-[selected]:before:content-[''] data-[selected]:before:absolute data-[selected]:before:inset-0 data-[selected]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-white [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-950 dark:data-[selected]:text-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:before:bg-white`,value:e,get children(){return[p(Q,{class:`col-start-1`,get children(){return p(at,{})}}),(()=>{var t=y(tt);return D(t,c(()=>e.value)),t})()]}})})]}})}})}})]}})}function at(e){var t=y(nt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function ot(e){var t=y(rt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}var st=[{id:`js`,value:`JavaScript`},{id:`ts`,value:`TypeScript`},{id:`py`,value:`Python`},{id:`java`,value:`Java`},{id:`cpp`,value:`C++`},{id:`cs`,value:`C#`},{id:`php`,value:`PHP`},{id:`ruby`,value:`Ruby`},{id:`go`,value:`Go`},{id:`rust`,value:`Rust`},{id:`swift`,value:`Swift`}],ct=O(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),lt=O(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-grouped-produce>Select produce</label><!$><!/>`),ut=O(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No produce found.`),dt=O(`<span class=col-start-2>`),ft=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),pt=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),mt=O(`<svg><path d="M12 6H4l4 4.5z">`);function ht(){return p(Z,{items:xt,get children(){return[(()=>{var e=y(lt),t=e.firstChild.nextSibling,[n,r]=v(t.nextSibling);return D(e,p(Y,{class:`relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[p(z,{placeholder:`e.g. Mango`,id:`combobox-grouped-produce`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=y(ct),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return D(e,p(X,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return p(_t,{})}}),n,r),D(e,p(J,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return p(vt,{})}}),a,o),e})()]}}),n,r),e})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(P,{get children(){return y(ut)}}),p(K,{class:`max-h-[min(22.5rem,var(--available-height))] overflow-auto overscroll-contain py-1 scroll-py-1 outline-0`,children:e=>p(ge,{get items(){return e.items},class:`block pb-2 last:pb-0`,get children(){return[p(ve,{class:`py-2 pr-2 pl-8 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,get children(){return e.value}}),p(Te,{children:e=>p(q,{class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return[p(Q,{class:`col-start-1 flex items-center justify-center`,get children(){return p(gt,{})}}),(()=>{var t=y(dt);return D(t,c(()=>e.label)),t})()]}})})]}})})]}})}})}})]}})}function gt(e){var t=y(ft);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function _t(e){var t=y(pt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}function vt(e){var t=y(mt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),x(),t}var yt=[{id:`fruit-apple`,label:`Apple`,group:`Fruits`},{id:`fruit-banana`,label:`Banana`,group:`Fruits`},{id:`fruit-mango`,label:`Mango`,group:`Fruits`},{id:`fruit-kiwi`,label:`Kiwi`,group:`Fruits`},{id:`fruit-grape`,label:`Grape`,group:`Fruits`},{id:`fruit-orange`,label:`Orange`,group:`Fruits`},{id:`fruit-strawberry`,label:`Strawberry`,group:`Fruits`},{id:`fruit-watermelon`,label:`Watermelon`,group:`Fruits`},{id:`veg-broccoli`,label:`Broccoli`,group:`Vegetables`},{id:`veg-carrot`,label:`Carrot`,group:`Vegetables`},{id:`veg-cauliflower`,label:`Cauliflower`,group:`Vegetables`},{id:`veg-cucumber`,label:`Cucumber`,group:`Vegetables`},{id:`veg-kale`,label:`Kale`,group:`Vegetables`},{id:`veg-pepper`,label:`Bell pepper`,group:`Vegetables`},{id:`veg-spinach`,label:`Spinach`,group:`Vegetables`},{id:`veg-zucchini`,label:`Zucchini`,group:`Vegetables`}];function bt(e){let t={};return e.forEach(e=>{(t[e.group]??=[]).push(e)}),[`Fruits`,`Vegetables`].map(e=>({value:e,items:t[e]??[]}))}var xt=bt(yt),St=O(`<span aria-hidden=true class="inline-block size-3 animate-spin rounded-full border border-current border-r-transparent">`),Ct=O(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),wt=O(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-async-single>Assign reviewer</label><!$><!/>`),Tt=O(`<div class="max-h-[min(var(--available-height),22.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1"><!$><!/><!$><!/><!$><!/>`),Et=O(`<div class="flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">`),Dt=O(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">`),Ot=O(`<span class="col-start-2 flex flex-col gap-1"><span class="text-sm leading-5 font-bold"></span><span class=text-xs></span><span class="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400"><span>@<!$><!/></span><span>`),kt=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),At=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),jt=O(`<svg><path d="M12 6H4l4 4.5z">`);function Mt(){let[e,t]=T([]),[n,r]=T(null),[o,s]=T(``),[l,u]=T(null),[d,f]=T(!1),{contains:m}=j(),h=null,g=()=>o().trim(),_=i(()=>{let t=n(),r=e();return!t||r.some(e=>e.id===t.id)?r:[...r,t]}),b=i(()=>{if(d())return[y(St),`Searching…`];let t=l();if(t)return t;let r=g();return r===``?n()?null:`Start typing to search people…`:e().length===0?`No matches for "${r}".`:null}),x=i(()=>g()===``||d()||e().length>0||l()?null:`Try a different search term.`);return p(Z,{get items(){return _()},itemToStringLabel:e=>e.name,isItemEqualToValue:(e,t)=>e.id===t.id,filter:null,onOpenChangeComplete:e=>{let r=n();!e&&r&&t([r])},onValueChange:e=>{r(e??null),s(``),u(null)},onInputValueChange:(e,{reason:n})=>{if(s(e),e===``){h?.abort(),f(!1),t([]),u(null);return}if(n===`item-press`)return;let r=new AbortController;h?.abort(),h=r,f(!0),u(null),It(e,m).then(e=>{r.signal.aborted||(t(e.users),u(e.error),f(!1))})},get children(){return[(()=>{var e=y(wt),t=e.firstChild.nextSibling,[n,r]=v(t.nextSibling);return D(e,p(Y,{class:`relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white md:w-80 [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[p(z,{id:`combobox-async-single`,placeholder:`e.g. Michael`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=y(Ct),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return D(e,p(X,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return p(Pt,{})}}),n,r),D(e,p(J,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return p(Ft,{})}}),a,o),e})()]}}),n,r),e})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get"aria-busy"(){return d()?`true`:void 0},get children(){var e=y(Tt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[o,s]=v(i.nextSibling),l=o.nextSibling,[u,d]=v(l.nextSibling);return D(e,p(ne,{get children(){return a(()=>a(()=>!!b())()?(()=>{var e=y(Et);return D(e,c(()=>b())),e})():void 0)}}),n,r),D(e,p(P,{get children(){return a(()=>a(()=>!!x())()?(()=>{var e=y(Dt);return D(e,c(()=>x())),e})():void 0)}}),o,s),D(e,p(K,{children:e=>p(q,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800`,get children(){return[p(Q,{class:`col-start-1 mt-1`,get children(){return p(Nt,{})}}),(()=>{var t=y(Ot),n=t.firstChild,r=n.nextSibling,i=r.nextSibling.firstChild,a=i.firstChild.nextSibling,[o,s]=v(a.nextSibling),l=i.nextSibling;return D(n,c(()=>e.name)),D(r,c(()=>e.email)),D(i,c(()=>e.username),o,s),D(l,c(()=>e.title)),t})()]}})}),u,d),e}})}})}})]}})}function Nt(e){var t=y(kt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function Pt(e){var t=y(At);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}function Ft(e){var t=y(jt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),x(),t}async function It(e,t){return await new Promise(e=>{setTimeout(e,Math.random()*500+100)}),Math.random()<.01||e===`will_error`?{users:[],error:`Failed to fetch people. Please try again.`}:{users:Lt.filter(n=>t(n.name,e)||t(n.username,e)||t(n.email,e)||t(n.title,e)),error:null}}var Lt=[{id:`leslie-alexander`,name:`Leslie Alexander`,username:`leslie`,email:`leslie.alexander@example.com`,title:`Product Manager`},{id:`kathryn-murphy`,name:`Kathryn Murphy`,username:`kathryn`,email:`kathryn.murphy@example.com`,title:`Marketing Lead`},{id:`courtney-henry`,name:`Courtney Henry`,username:`courtney`,email:`courtney.henry@example.com`,title:`Design Systems`},{id:`michael-foster`,name:`Michael Foster`,username:`michael`,email:`michael.foster@example.com`,title:`Engineering Manager`},{id:`lindsay-walton`,name:`Lindsay Walton`,username:`lindsay`,email:`lindsay.walton@example.com`,title:`Product Designer`},{id:`tom-cook`,name:`Tom Cook`,username:`tom`,email:`tom.cook@example.com`,title:`Frontend Engineer`},{id:`whitney-francis`,name:`Whitney Francis`,username:`whitney`,email:`whitney.francis@example.com`,title:`Customer Success`},{id:`jacob-jones`,name:`Jacob Jones`,username:`jacob`,email:`jacob.jones@example.com`,title:`Security Engineer`},{id:`arlene-mccoy`,name:`Arlene McCoy`,username:`arlene`,email:`arlene.mccoy@example.com`,title:`Data Analyst`},{id:`marvin-mckinney`,name:`Marvin McKinney`,username:`marvin`,email:`marvin.mckinney@example.com`,title:`QA Specialist`},{id:`eleanor-pena`,name:`Eleanor Pena`,username:`eleanor`,email:`eleanor.pena@example.com`,title:`Operations`},{id:`jerome-bell`,name:`Jerome Bell`,username:`jerome`,email:`jerome.bell@example.com`,title:`DevOps Engineer`}],Rt=O(`<span aria-hidden=true class="inline-block size-3 animate-spin rounded-full border border-current border-r-transparent">`),zt=O(`<div class="max-w-md flex flex-col gap-1"><label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">Assign reviewers</label><!$><!/>`),Bt=O(`<div class="max-h-[min(var(--available-height),24.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1"><!$><!/><!$><!/><!$><!/>`),Vt=O(`<div class="flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">`),Ht=O(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">`),Ut=O(`<span class="col-start-2 flex flex-col gap-1"><span class="text-sm leading-5 font-bold"></span><span class=text-xs></span><span class="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400"><span>@<!$><!/></span><span>`),Wt=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),Gt=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`);function Kt(){let e=h(),[t,n]=T([]),[r,o]=T([]),[s,u]=T(``),[d,m]=T(null),[g,_]=T(!1),[b,x]=T(!1),{contains:ee}=j(),S=null,C=[],w=()=>s().trim(),te=i(()=>{let e=r(),n=t();if(e.length===0)return n;let i=[...n];return e.forEach(e=>{n.some(t=>t.id===e.id)||i.push(e)}),i}),E=i(()=>{if(b())return[y(Rt),`Searching…`];let e=d();if(e)return e;let n=w();return n===``&&!g()?r().length>0?null:`Start typing to search people…`:t().length===0&&!g()?`No matches for "${n}".`:null}),O=i(()=>w()===``||b()||t().length>0||d()?null:`Try a different search term.`);return p(Z,{get items(){return te()},itemToStringLabel:e=>e.name,isItemEqualToValue:(e,t)=>e.id===t.id,multiple:!0,filter:null,onOpenChangeComplete:e=>{e||(n(C),_(!1))},onValueChange:e=>{C=e,o(e),u(``),m(null),e.length===0?(n([]),_(!1)):_(!0)},onInputValueChange:(e,{reason:t})=>{u(e);let r=new AbortController;S?.abort(),S=r,e===``?(x(!1),n(C),m(null),_(!1)):t!==`item-press`&&(x(!0),m(null),Yt(e,ee).then(e=>{r.signal.aborted||(n(e.users),m(e.error),x(!1))}))},get children(){return[(()=>{var t=y(zt),n=t.firstChild,r=n.nextSibling,[i,o]=v(r.nextSibling);return l(n,`for`,e),D(t,p(Y,{class:`flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]`,get children(){return p(Pe,{children:t=>p(Fe,{class:`flex w-full flex-wrap items-center gap-1`,get"aria-label"(){return t.length>0?`Selected reviewers`:void 0},get children(){return[p(f,{each:t,children:e=>p(Re,{class:`group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950`,get"aria-label"(){return e.name},"aria-description":`Press Backspace or Delete to remove`,get children(){return[a(()=>e.name),p(ze,{class:`flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200`,get"aria-label"(){return`Remove ${e.name}`},get children(){return p(Jt,{})}})]}})}),p(z,{id:e,get placeholder(){return t.length>0?``:`e.g. Michael`},get"aria-description"(){return a(()=>t.length>0)()?`${t.length} selected. From the start of the input, press Left Arrow to focus the selected items`:void 0},class:`h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`})]}})})}}),i,o),t})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get"aria-busy"(){return b()?`true`:void 0},get children(){var e=y(Bt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[o,s]=v(i.nextSibling),l=o.nextSibling,[u,d]=v(l.nextSibling);return D(e,p(ne,{get children(){return a(()=>a(()=>!!E())()?(()=>{var e=y(Vt);return D(e,c(()=>E())),e})():void 0)}}),n,r),D(e,p(P,{get children(){return a(()=>a(()=>!!O())()?(()=>{var e=y(Ht);return D(e,c(()=>O())),e})():void 0)}}),o,s),D(e,p(K,{children:e=>p(q,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800`,get children(){return[p(Q,{class:`col-start-1 mt-1`,get children(){return p(qt,{})}}),(()=>{var t=y(Ut),n=t.firstChild,r=n.nextSibling,i=r.nextSibling.firstChild,a=i.firstChild.nextSibling,[o,s]=v(a.nextSibling),l=i.nextSibling;return D(n,c(()=>e.name)),D(r,c(()=>e.email)),D(i,c(()=>e.username),o,s),D(l,c(()=>e.title)),t})()]}})}),u,d),e}})}})}})]}})}function qt(e){var t=y(Wt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function Jt(e){var t=y(Gt);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}async function Yt(e,t){return await new Promise(e=>{setTimeout(e,Math.random()*500+100)}),Math.random()<.01||e===`will_error`?{users:[],error:`Failed to fetch people. Please try again.`}:{users:Xt.filter(n=>t(n.name,e)||t(n.username,e)||t(n.email,e)||t(n.title,e)),error:null}}var Xt=[{id:`leslie-alexander`,name:`Leslie Alexander`,username:`leslie`,email:`leslie.alexander@example.com`,title:`Product Manager`},{id:`kathryn-murphy`,name:`Kathryn Murphy`,username:`kathryn`,email:`kathryn.murphy@example.com`,title:`Marketing Lead`},{id:`courtney-henry`,name:`Courtney Henry`,username:`courtney`,email:`courtney.henry@example.com`,title:`Design Systems`},{id:`michael-foster`,name:`Michael Foster`,username:`michael`,email:`michael.foster@example.com`,title:`Engineering Manager`},{id:`lindsay-walton`,name:`Lindsay Walton`,username:`lindsay`,email:`lindsay.walton@example.com`,title:`Product Designer`},{id:`tom-cook`,name:`Tom Cook`,username:`tom`,email:`tom.cook@example.com`,title:`Frontend Engineer`},{id:`whitney-francis`,name:`Whitney Francis`,username:`whitney`,email:`whitney.francis@example.com`,title:`Customer Success`},{id:`jacob-jones`,name:`Jacob Jones`,username:`jacob`,email:`jacob.jones@example.com`,title:`Security Engineer`},{id:`arlene-mccoy`,name:`Arlene McCoy`,username:`arlene`,email:`arlene.mccoy@example.com`,title:`Data Analyst`},{id:`marvin-mckinney`,name:`Marvin McKinney`,username:`marvin`,email:`marvin.mckinney@example.com`,title:`QA Specialist`},{id:`eleanor-pena`,name:`Eleanor Pena`,username:`eleanor`,email:`eleanor.pena@example.com`,title:`Operations`},{id:`jerome-bell`,name:`Jerome Bell`,username:`jerome`,email:`jerome.bell@example.com`,title:`DevOps Engineer`}],Zt=O(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),Qt=O(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label>Choose a fruit</label><!$><!/>`),$t=O(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No fruits found.`),en=O(`<span class=col-start-2>`),tn=O(`<svg><path d="m2.5 8.5 4 4 7-9">`),nn=O(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),rn=O(`<svg><path d="M12 6H4l4 4.5z">`);function an(){let e=h();return p(Z,{items:ln,defaultValue:`banana`,get children(){return[(()=>{var t=y(Qt),n=t.firstChild,r=n.nextSibling,[i,a]=v(r.nextSibling);return l(n,`for`,e),D(t,p(Y,{class:`relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[p(z,{placeholder:`e.g. Apple`,id:e,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=y(Zt),t=e.firstChild,[n,r]=v(t.nextSibling),i=n.nextSibling,[a,o]=v(i.nextSibling);return D(e,p(X,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return p(sn,{})}}),n,r),D(e,p(J,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return p(cn,{})}}),a,o),e})()]}}),i,a),t})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(P,{get children(){return y($t)}}),p(K,{class:`max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0`,children:e=>p(q,{get value(){return e.id},class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,get children(){return[p(Q,{class:`col-start-1`,get children(){return p(on,{})}}),(()=>{var t=y(en);return D(t,c(()=>e.name)),t})()]}})})]}})}})}})]}})}function on(e){var t=y(tn);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function sn(e){var t=y(nn);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),x(),t}function cn(e){var t=y(rn);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),x(),t}var ln=Be([{id:`apple`,name:`Apple`},{id:`banana`,name:`Banana`},{id:`orange`,name:`Orange`},{id:`pineapple`,name:`Pineapple`},{id:`grape`,name:`Grape`},{id:`mango`,name:`Mango`},{id:`strawberry`,name:`Strawberry`},{id:`blueberry`,name:`Blueberry`},{id:`raspberry`,name:`Raspberry`},{id:`blackberry`,name:`Blackberry`},{id:`cherry`,name:`Cherry`},{id:`peach`,name:`Peach`},{id:`pear`,name:`Pear`},{id:`plum`,name:`Plum`},{id:`kiwi`,name:`Kiwi`},{id:`watermelon`,name:`Watermelon`}],{getValue:e=>e.id,getLabel:e=>e.name}),un=O(`<label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">Search 10,000 items<!$><!/>`),dn=O(`<div class="py-3 px-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No items found.`),fn=O(`<div role=presentation class="h-[min(22.5rem,var(--total-size))] max-h-(--available-height) overflow-auto overscroll-contain scroll-py-1"><div role=presentation class="relative w-full">`),pn=O(`<span class=col-start-2>`),mn=O(`<svg><path d="m2.5 8.5 4 4 7-9">`);function hn(){let[e,t]=T(!1),n=null;return p(Z,{virtualized:!0,items:bn,get open(){return e()},onOpenChange:t,itemToStringLabel:yn,onItemHighlighted:(e,{reason:t,index:r})=>{if(!e||!n)return;let i=r===0,a=r===n.count()-1;(t===`none`||t===`keyboard`&&(i||a))&&queueMicrotask(()=>{n?.scrollToIndex(r,{align:a?`start`:`end`})})},get children(){return[(()=>{var e=y(un),t=e.firstChild.nextSibling,[n,r]=v(t.nextSibling);return D(e,p(z,{class:`h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white`}),n,r),e})(),p(M,{get children(){return p(k,{class:`z-50 outline-none`,sideOffset:4,get children(){return p(A,{class:`w-(--anchor-width) max-w-(--available-width) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[p(P,{get children(){return y(dn)}}),p(K,{class:`p-0`,get children(){return p(gn,{get open(){return e()},onVirtualizer:e=>{n=e}})}})]}})}})}})]}})}function gn(e){let t=i(()=>re()),[n,r]=T(null),s=_n({count:()=>e.open?t().length:0,getScrollElement:n,estimateSize:()=>32,overscan:20,paddingStart:4,paddingEnd:4,scrollPaddingEnd:4,scrollPaddingStart:4});return d(()=>e.onVirtualizer,e=>(e(s),()=>{e(null)})),a(()=>a(()=>t().length>0)()?(()=>{var e=y(fn),n=e.firstChild;return ee(()=>e=>r(e),e),D(n,p(f,{get each(){return s.virtualItems},children:e=>{let n=()=>t()[e.index];return p(te,{get when(){return n()},children:n=>p(q,{get index(){return e.index},get"data-index"(){return e.index},ref(e){var t=s.measureElement;typeof t==`function`||Array.isArray(t)?g(t,e):s.measureElement=e},get value(){return n()},class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,get"aria-setsize"(){return t().length},get"aria-posinset"(){return e.index+1},get style(){return{position:`absolute`,top:`0px`,left:`0px`,width:`100%`,height:`${e.size}px`,transform:`translateY(${e.start}px)`}},get children(){return[p(Q,{class:`col-start-1`,get children(){return p(vn,{})}}),(()=>{var e=y(pn);return D(e,c(()=>n().name)),e})()]}})})}})),C(()=>({e:`${s.totalSize()}px`,t:`${s.totalSize()}px`}),({e:t,t:r},i)=>{t!==i?.e&&o(e,`--total-size`,t),r!==i?.t&&o(n,`height`,r)}),e})():void 0)}function _n(e){let[t,n]=T(!1),[r,i]=b([]),[a,o]=T(0),s=!1,c=e=>{i(_(e.getVirtualItems(),`index`)),o(e.getTotalSize())},l=new se({count:0,getScrollElement:()=>null,estimateSize:e.estimateSize,observeElementRect:ie,observeElementOffset:oe,scrollToFn:ae});return d(()=>({count:e.count(),scrollElement:t()?e.getScrollElement():null}),({count:t,scrollElement:n})=>{s=!0,l.setOptions({...e,count:t,getScrollElement:()=>n,observeElementRect:ie,observeElementOffset:oe,scrollToFn:ae,onChange:e=>{s||c(e)}}),n&&l._willUpdate(),s=!1,c(l)}),w(()=>{let e=l._didMount(),t=!0;return queueMicrotask(()=>{t&&m(()=>n(!0))}),()=>{t=!1,e()}}),{virtualItems:r,totalSize:a,count:e.count,measureElement:e=>l.measureElement(e),scrollToIndex:l.scrollToIndex.bind(l)}}function vn(e){var t=y(mn);return s(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),x(),t}function yn(e){return e?e.name:``}var bn=Array.from({length:1e4},(e,t)=>{let n=String(t+1);return{id:n,name:`Item ${n.padStart(4,`0`)}`}}),$=ce(`# Combobox

[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'

## API Reference

### Root

Groups all parts of the combobox.
Doesn't render its own HTML element.

**Root Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| multiple | \`Multiple\` | \`false\` | Whether multiple items can be selected. |
| autoComplete | \`string\` | - | Provides a hint to the browser for autofill. |
| autoHighlight | \`boolean \\| 'input-change' \\| 'always'\` | \`false\` | Whether the first matching item is highlighted automatically while filtering. |
| highlightItemOnHover | \`boolean\` | \`true\` | Whether moving the pointer over items should highlight them. Disabling this prop allows CSS \`:hover\` to be differentiated from the \`:focus\` (\`data-highlighted\`) state. |
| itemToStringLabel | \`((itemValue: Value) => string)\` | - | When the item values are objects (\`<Combobox.Item value={object}>\`), this function converts the object value to a string representation for display in the input. |
| itemToStringValue | \`((itemValue: Value) => string)\` | - | When the item values are objects (\`<Combobox.Item value={object}>\`), this function converts the object value to a string representation for form submission. |
| isItemEqualToValue | \`((itemValue: Value, value: Value) => boolean)\` | - | Custom comparison logic used to determine if a combobox item value matches the current selected value. Defaults to \`Object.is\` comparison. |
| defaultValue | \`ComboboxInputValue<Value, Multiple> \\| null\` | - | The uncontrolled selected value of the combobox when it's initially rendered. To render a controlled combobox, use the \`value\` prop instead. |
| actionsRef | \`((actions: ComboboxRoot.Actions) => void)\` | - | A ref to imperative actions (\`unmount\`, \`close\`). |
| onOpenChange | \`((open: boolean, eventDetails: ComboboxRoot.OpenChangeEventDetails) => void)\` | - | Event handler called when the popup is opened or closed. |
| onInputValueChange | \`((inputValue: string, eventDetails: ComboboxRoot.ChangeEventDetails) => void)\` | - | Event handler called when the input value changes. |
| onItemHighlighted | \`(( highlightedValue: Value, eventDetails: ComboboxRoot.HighlightEventDetails, ) => void)\` | - | Callback fired when an item is highlighted or unhighlighted. |
| value | \`ComboboxInputValue<Value, Multiple> \\| null\` | - | The selected value of the combobox. Use when controlled. |
| onValueChange | \`(( value: ComboboxOutputValue<Value, Multiple> \\| (Multiple extends true ? never : null), eventDetails: ComboboxRoot.ChangeEventDetails, ) => void)\` | - | Event handler called when the selected value of the combobox changes. |

### Label

An accessible label that is automatically associated with the combobox input or trigger.
Renders a \`<label>\` element.

**Label Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxLabelState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Value

The current value of the combobox.
Doesn't render its own HTML element.

**Value Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element \\| ((selectedValue: any) => JSX.Element)\` | - | Accepts a function that returns a JSX element to format the selected value. Treat the value as read-only: in \`multiple\` mode it may be a shared frozen array when nothing is selected. |
| placeholder | \`JSX.Element\` | - | The placeholder value to display when no value is selected. This is overridden by \`children\` if specified, or by a null item's label in \`items\`. |

### Input

A text input to search for items in the list.
Renders an \`<input>\` element.

**Input Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: ComboboxInputState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxInputState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxInputState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Input Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' \\| null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-required | - | Present when the component is required. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the input is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |

### InputGroup

A wrapper for the input and its associated controls.
Renders a \`<div>\` element.

**InputGroup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxInputGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxInputGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxInputGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**InputGroup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input group is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' \\| null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the component is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |
| data-placeholder | - | Present when the combobox doesn't have a value. |

### Trigger

A button that opens the popup.
Renders a \`<button>\` element.

**Trigger Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: ComboboxTriggerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxTriggerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxTriggerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Trigger Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the trigger is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' \\| null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-required | - | Present when the component is required. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the trigger is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |
| data-placeholder | - | Present when the combobox doesn't have a value. |

### List

A list container for the items.
Renders a \`<div>\` element.

**List Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| children | \`JSX.Element \\| ((item: any, index: number) => JSX.Element)\` | - | - |
| class | \`ClassValue \\| ((state: ComboboxListState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxListState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxListState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Status

Displays a status message whose content changes are announced politely to screen readers.
Useful for conveying the status of an asynchronously loaded list.
Renders a \`<div>\` element.

**Status Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxStatusState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxStatusState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxStatusState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Portal

A portal element that moves the popup to a different part of the DOM.
By default, the portal element is appended to \`<body>\`.
Renders a \`<div>\` element.

**Portal Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| container | \`Element \\| ShadowRoot \\| null\` | - | A parent element to render the portal element into. |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the portal mounted in the DOM while the popup is hidden. |
| class | \`ClassValue \\| ((state: ComboboxPortalState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxPortalState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxPortalState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Backdrop

An overlay displayed beneath the popup.
Renders a \`<div>\` element.

**Backdrop Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxBackdropState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxBackdropState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxBackdropState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| anchor | \`ReferenceElement \\| null \\| (() => ReferenceElement \\| null)\` | - | An element to position the popup against. |
| positionMethod | \`'absolute' \\| 'fixed'\` | \`'absolute'\` | Determines which CSS \`position\` property to use. |
| sticky | \`boolean\` | - | Whether the popup remains mounted in the DOM when closed. |
| arrowPadding | \`number\` | \`5\` | Minimum padding between the arrow and the edges of the popup. |
| collisionBoundary | \`CollisionBoundary\` | \`'clipping-ancestors'\` | An element or a rectangle that delimits the area that the popup is confined to. |
| disableAnchorTracking | \`boolean\` | \`false\` | Whether to disable the popup tracking any layout shift of its positioning anchor. |
| collisionAvoidance | \`CollisionAvoidance\` | - | Determines how to handle collisions when positioning the popup. |
| class | \`ClassValue \\| ((state: ComboboxPositionerState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxPositionerState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxPositionerState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Positioner Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |
| data-empty | - | Present when the items list is empty. |
| data-instant | 'click' \\| 'dismiss' | Present if animations should be instant. |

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
| initialFocus | \`boolean \\| HTMLElement \\| (() => HTMLElement \\| null) \\| ((interactionType: string) => HTMLElement \\| null \\| boolean \\| void)\` | - | Determines the element to focus when the popup is opened. |
| finalFocus | \`boolean \\| HTMLElement \\| (() => HTMLElement \\| null) \\| ((interactionType: string) => HTMLElement \\| null \\| boolean \\| void)\` | - | Determines the element to focus when the popup is closed. |
| class | \`ClassValue \\| ((state: ComboboxPopupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxPopupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxPopupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Popup Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-starting-style | - | Present when the popup begins animating in. |
| data-ending-style | - | Present when the popup is animating out. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |
| data-anchor-hidden | - | Present when the anchor is hidden. |
| data-empty | - | Present when the items list is empty. |
| data-instant | 'click' \\| 'dismiss' | Present if animations should be instant. |

### Arrow

Displays an element positioned against the combobox anchor.
Renders a \`<div>\` element.

**Arrow Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxArrowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxArrowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxArrowState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Arrow Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-open | - | Present when the popup is open. |
| data-closed | - | Present when the popup is closed. |
| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the trigger. |
| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |
| data-uncentered | - | Present when the arrow is uncentered. |

### Icon

An icon that indicates that the trigger button opens a popup.
Renders a \`<span>\` element.

**Icon Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxIconState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxIconState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxIconState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Group

Groups related combobox items with the corresponding label.
Renders a \`<div>\` element.

**Group Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| items | \`ReadonlyArray<any>\` | - | The items belonging to this group (when rendering grouped collections). |
| class | \`ClassValue \\| ((state: ComboboxGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxGroupState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Group Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-pressed | - | Present when the input group is pressed. |
| data-disabled | - | Present when the component is disabled. |
| data-readonly | - | Present when the component is readonly. |
| data-popup-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' \\| null | Indicates which side the corresponding popup is positioned relative to its anchor. |
| data-valid | - | Present when the component is in a valid state (when wrapped in Field.Root). |
| data-invalid | - | Present when the component is in an invalid state (when wrapped in Field.Root). |
| data-touched | - | Present when the component has been touched (when wrapped in Field.Root). |
| data-dirty | - | Present when the component's value has changed (when wrapped in Field.Root). |
| data-filled | - | Present when the component has a value (when wrapped in Field.Root). |
| data-focused | - | Present when the component is focused (when wrapped in Field.Root). |
| data-list-empty | - | Present when the corresponding items list is empty. |
| data-placeholder | - | Present when the combobox doesn't have a value. |

### GroupLabel

An accessible label that is automatically associated with its parent group.
Renders a \`<div>\` element.

**GroupLabel Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxGroupLabelState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxGroupLabelState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxGroupLabelState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Item

An individual item in the list.
Renders a \`<div>\` element.

**Item Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| value | \`any\` | \`null\` | A unique value that identifies this item. |
| index | \`number\` | - | The index of the item in the list. Improves performance when specified. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: ComboboxItemState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxItemState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxItemState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Item Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-selected | - | Present when the item is selected. |
| data-highlighted | - | Present when the item is highlighted. |
| data-disabled | - | Present when the item is disabled. |

### ItemIndicator

Indicates whether the item is selected.
Renders a \`<span>\` element.

**ItemIndicator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| keepMounted | \`boolean\` | \`false\` | Whether to keep the HTML element in the DOM when the item is not selected. |
| class | \`ClassValue \\| ((state: ComboboxItemIndicatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxItemIndicatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxItemIndicatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**ItemIndicator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-starting-style | - | Present when the indicator begins animating in. |
| data-ending-style | - | Present when the indicator is animating out. |

### Chips

A container for the chips in a multiselectable input.
Renders a \`<div>\` element.

**Chips Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxChipsState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxChipsState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipsState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Chip

An individual chip that represents a value in a multiselectable input.
Renders a \`<div>\` element.

**Chip Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxChipState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxChipState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### ChipRemove

A button to remove a chip.
Renders a \`<button>\` element.

**ChipRemove Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| nativeButton | \`boolean\` | \`true\` | Whether the component renders a native \`<button>\` element. Set to \`false\` when rendering a non-button element via \`render\`. |
| disabled | \`boolean\` | \`false\` | Whether the component should ignore user interaction. |
| class | \`ClassValue \\| ((state: ComboboxChipRemoveState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxChipRemoveState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipRemoveState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Row

Displays a single row of items in a grid list.
Enable \`grid\` on the root component to turn the listbox into a grid.
Renders a \`<div>\` element.

**Row Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxRowState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxRowState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxRowState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxEmptyState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxClearState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Clear Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-popup-open | - | Present when the corresponding popup is open. |
| data-disabled | - | Present when the button is disabled. |
| data-visible | - | Present when the clear button is visible. |
| data-starting-style | - | Present when the button begins animating in. |
| data-ending-style | - | Present when the button is animating out. |

### Separator

A visual separator between items or groups.
Renders a \`<div>\` element.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`Orientation\` | \`'horizontal'\` | The orientation of the separator. |
| class | \`ClassValue \\| ((state: ComboboxSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxSeparatorState>\` | - | Allows you to replace the component's HTML element or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator. |

### useFilter

Matches items against a query using \`Intl.Collator\` for robust string matching.

**useFilter Parameters:**

| Parameter | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| options | \`UseComboboxFilterOptions\` | \`{}\` | - |

### useFilteredItems

Returns the internally filtered items.
Treat the result as read-only: it is internal state and may be a shared frozen array.

### createItems

Creates a collection for the root's \`items\` prop. Values and labels are derived on first use.

Accepts either a flat item array or an array of groups. The \`getValue\` and \`getLabel\` accessors
receive items, not groups.

Items cannot have an \`items\` array property because they would be interpreted as groups.
Rename that field or cast the data when the runtime values are known not to contain arrays.

The data must not contain nullish entries: remove them before creating the collection, as for
the root's \`items\` prop.

**createItems Parameters:**

| Parameter | Type | Default | Description |
| :-------- | :--- | :------ | :---------- |
| data* | \`ComboboxItemsData<Item> & RejectGroupShapedItems<Item>\` | - | - |
| options* | \`CreateComboboxItemsOptions<Item, Value>\` | - | - |
`,`Root.Label.Value.Input.InputGroup.Trigger.List.Status.Portal.Backdrop.Positioner.Popup.Arrow.Icon.Group.GroupLabel.Item.ItemIndicator.Chips.Chip.ChipRemove.Row.Collection.Empty.Clear.Separator.useFilter.useFilteredItems.createItems`.split(`.`));function xn(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||Cn(`Demo`,!0),o||Cn(`CodeBlock`,!0),e(t,{children:[n(s,{preview:n(Je,{}),title:`BasicCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'

export function BasicComboboxDemo(): JSX.Element {
  const id = 'combobox-basic-fruit'
  return (
    <Combobox.Root items={fruits}>
      <div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        <label for={id}>Choose a fruit</label>
        <Combobox.InputGroup class="relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]">
          <Combobox.Input
            placeholder="e.g. Apple"
            id={id}
            class="h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
          />
          <div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400">
            <Combobox.Clear
              class="combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Clear selection"
            >
              <XIcon />
            </Combobox.Clear>
            <Combobox.Trigger
              class="flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Open popup"
            >
              <CaretDownIcon />
            </Combobox.Trigger>
          </div>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No fruits found.
              </div>
            </Combobox.Empty>
            <Combobox.List class="max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0">
              {(item: Fruit) => (
                <Combobox.Item
                  value={item}
                  class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                >
                  <Combobox.ItemIndicator class="col-start-1">
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                  <span class="col-start-2">{item.label}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

interface Fruit {
  label: string
  value: string
}

const fruits: Array<Fruit> = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Orange', value: 'orange' },
  { label: 'Pineapple', value: 'pineapple' },
  { label: 'Grape', value: 'grape' },
  { label: 'Mango', value: 'mango' },
  { label: 'Strawberry', value: 'strawberry' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Raspberry', value: 'raspberry' },
  { label: 'Blackberry', value: 'blackberry' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Peach', value: 'peach' },
  { label: 'Pear', value: 'pear' },
  { label: 'Plum', value: 'plum' },
  { label: 'Kiwi', value: 'kiwi' },
  { label: 'Watermelon', value: 'watermelon' },
  { label: 'Cantaloupe', value: 'cantaloupe' },
  { label: 'Honeydew', value: 'honeydew' },
  { label: 'Papaya', value: 'papaya' },
  { label: 'Guava', value: 'guava' },
  { label: 'Lychee', value: 'lychee' },
  { label: 'Pomegranate', value: 'pomegranate' },
  { label: 'Apricot', value: 'apricot' },
  { label: 'Grapefruit', value: 'grapefruit' },
  { label: 'Passionfruit', value: 'passionfruit' },
]`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'combobox-basic-fruit'</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">fruits</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Choose a fruit&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&#x26;>input]:pr-[calc(0.5rem+2rem)] [&#x26;:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Clear</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Clear selection"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Open popup"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No fruits found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> fruits</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Fruit</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'apple'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'banana'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'orange'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Pineapple'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'pineapple'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Grape'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'grape'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Mango'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'mango'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Strawberry'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'strawberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Blueberry'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'blueberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Raspberry'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'raspberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Blackberry'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'blackberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Cherry'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'cherry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Peach'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'peach'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Pear'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'pear'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Plum'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'plum'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Kiwi'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'kiwi'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Watermelon'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'watermelon'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Cantaloupe'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'cantaloupe'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Honeydew'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'honeydew'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Papaya'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'papaya'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Guava'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'guava'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Lychee'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'lychee'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Pomegranate'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'pomegranate'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Apricot'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'apricot'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Grapefruit'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'grapefruit'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { label: </span><span class="__shiki_141hbl">'Passionfruit'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'passionfruit'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,e(a.ul,{children:[`
`,e(a.li,{children:[n(a.strong,{children:`Button-triggered popups`}),`: Use a `,n(a.a,{href:`/components/select#filtering`,children:`filterable Select`}),` when you want a button to trigger the popup with an input inside the popup.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Avoid for simple search widgets`}),`: Combobox does not allow free-form text input. For search widgets, consider using `,n(a.a,{href:`/components/autocomplete`,children:`Autocomplete`}),` instead.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Form controls must have an accessible name`}),`: If `,n(a.code,{children:`<Combobox.Input>`}),` is the form control, label it with a native `,n(a.code,{children:`<label>`}),` or `,n(a.code,{children:`<Field.Label>`}),`, or provide an `,n(a.code,{children:`aria-label`}),` when no visible label is rendered. See the `,n(a.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,e(a.li,{children:[n(a.strong,{children:`Closing animations`}),`: The popup stays rendered until its closing animation finishes. See `,n(a.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.`]}),`
`]}),`
`,n(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,e(a.p,{children:[`Import the `,n(a.code,{children:`Combobox`}),` namespace and compose the parts:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Label</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chips</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chips</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Clear</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Icon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Status</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Collection</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Row</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Combobox } from '@subf/ui/combobox'

export default () => (
  <Combobox.Root>
    <Combobox.Label />
    <Combobox.InputGroup>
      <Combobox.Chips>
        <Combobox.Value />
        <Combobox.Chip>
          <Combobox.ChipRemove />
        </Combobox.Chip>
        <Combobox.Input />
      </Combobox.Chips>
      <Combobox.Clear />
      <Combobox.Trigger>
        <Combobox.Icon />
      </Combobox.Trigger>
    </Combobox.InputGroup>
    <Combobox.Portal>
      <Combobox.Backdrop />
      <Combobox.Positioner>
        <Combobox.Popup>
          <Combobox.Arrow />
          <Combobox.Status />
          <Combobox.Empty />
          <Combobox.List>
            <Combobox.Group>
              <Combobox.GroupLabel />
              <Combobox.Collection>{(item) => <Combobox.Item value={item} />}</Combobox.Collection>
            </Combobox.Group>
            <Combobox.Row>
              <Combobox.Item>
                <Combobox.ItemIndicator />
              </Combobox.Item>
            </Combobox.Row>
            <Combobox.Separator />
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  </Combobox.Root>
)`,title:`Anatomy`}),`
`,n(a.h2,{id:`item-values`,children:`Item values`}),`
`,e(a.p,{children:[`Each `,n(a.code,{children:`<Combobox.Item>`}),` takes a `,n(a.code,{children:`value`}),` prop identifying it. Pass the item being rendered:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Combobox.List>{(item) => <Combobox.Item value={item}>{item.label}</Combobox.Item>}</Combobox.List>`,title:`Using item objects as values`}),`
`,e(a.p,{children:[`That item is what `,n(a.code,{children:`value`}),`, `,n(a.code,{children:`defaultValue`}),`, and `,n(a.code,{children:`onValueChange`}),` receive. To store IDs instead, see `,n(a.a,{href:`#value-selection-with-ids`,children:`Value selection with IDs`}),`.`]}),`
`,n(a.h2,{id:`examples`,children:`Examples`}),`
`,n(a.h3,{id:`typed-wrapper-component`,children:`Typed wrapper component`}),`
`,n(a.p,{children:`The following example shows a typed wrapper around the Combobox component with correct type inference and type safety:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MyCombobox</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1k5ro0"> extends</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> false</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Item</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Value</span><span class="__shiki_1zt9fc">>(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Combobox</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Item</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import type { JSX } from 'solid-js'
import { Combobox } from '@subf/ui/combobox'

export function MyCombobox<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: Combobox.Root.Props<Value, Multiple, Item>,
): JSX.Element {
  return <Combobox.Root {...props}>{/* ... */}</Combobox.Root>
}`,title:`Specifying generic type parameters`}),`
`,e(a.p,{children:[`The third `,n(a.code,{children:`Item`}),` type parameter is what lets the wrapper accept a `,n(a.code,{children:`Combobox.createItems()`}),` collection, whose rendered item type differs from its selection value. Omit it and a collection infers `,n(a.code,{children:`Value`}),` as the source item type, surfacing an error on `,n(a.code,{children:`defaultValue`}),` rather than on `,n(a.code,{children:`items`}),`.`]}),`
`,n(a.h3,{id:`value-selection-with-i-ds`,children:`Value selection with IDs`}),`
`,e(a.p,{children:[`When your app stores IDs rather than item objects, use `,n(a.code,{children:`Combobox.createItems`}),` with `,n(a.code,{children:`getValue`}),` and `,n(a.code,{children:`getLabel`}),` to derive each item's selection value and display label.`]}),`
`,n(s,{preview:n(an,{}),title:`CreateItemsCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import { createUniqueId } from 'solid-js'

export function CreateItemsComboboxDemo(): JSX.Element {
  const id = createUniqueId()

  return (
    <Combobox.Root items={items} defaultValue="banana">
      <div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        <label for={id}>Choose a fruit</label>
        <Combobox.InputGroup class="relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]">
          <Combobox.Input
            placeholder="e.g. Apple"
            id={id}
            class="h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
          />
          <div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400">
            <Combobox.Clear
              class="combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Clear selection"
            >
              <XIcon />
            </Combobox.Clear>
            <Combobox.Trigger
              class="flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Open popup"
            >
              <CaretDownIcon />
            </Combobox.Trigger>
          </div>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No fruits found.
              </div>
            </Combobox.Empty>
            <Combobox.List class="max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0">
              {(item: Fruit) => (
                <Combobox.Item
                  value={item.id}
                  class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                >
                  <Combobox.ItemIndicator class="col-start-1">
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                  <span class="col-start-2">{item.name}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

interface Fruit {
  id: string
  name: string
}

const fruits: Array<Fruit> = [
  { id: 'apple', name: 'Apple' },
  { id: 'banana', name: 'Banana' },
  { id: 'orange', name: 'Orange' },
  { id: 'pineapple', name: 'Pineapple' },
  { id: 'grape', name: 'Grape' },
  { id: 'mango', name: 'Mango' },
  { id: 'strawberry', name: 'Strawberry' },
  { id: 'blueberry', name: 'Blueberry' },
  { id: 'raspberry', name: 'Raspberry' },
  { id: 'blackberry', name: 'Blackberry' },
  { id: 'cherry', name: 'Cherry' },
  { id: 'peach', name: 'Peach' },
  { id: 'pear', name: 'Pear' },
  { id: 'plum', name: 'Plum' },
  { id: 'kiwi', name: 'Kiwi' },
  { id: 'watermelon', name: 'Watermelon' },
]

const items = Combobox.createItems(fruits, {
  getValue: (fruit) => fruit.id,
  getLabel: (fruit) => fruit.name,
})`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CreateItemsComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"banana"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Choose a fruit&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&#x26;>input]:pr-[calc(0.5rem+2rem)] [&#x26;:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Apple"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Clear</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Clear selection"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Open popup"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No fruits found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> fruits</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Fruit</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'apple'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'banana'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'orange'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'pineapple'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Pineapple'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'grape'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Grape'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'mango'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Mango'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'strawberry'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Strawberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'blueberry'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Blueberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'raspberry'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Raspberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'blackberry'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Blackberry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'cherry'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Cherry'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'peach'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Peach'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'pear'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Pear'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'plum'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Plum'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'kiwi'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Kiwi'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'watermelon'</span><span class="__shiki_1zt9fc">, name: </span><span class="__shiki_141hbl">'Watermelon'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(fruits, {</span></span>
<span class="line"><span class="__shiki_27bdsv">  getValue</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">fruit</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> fruit.id,</span></span>
<span class="line"><span class="__shiki_27bdsv">  getLabel</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">fruit</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> fruit.name,</span></span>
<span class="line"><span class="__shiki_1zt9fc">})</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,e(a.p,{children:[`With static data, create the collection at module scope. The accessor parameters are inferred from `,n(a.code,{children:`users`}),`. Pass the derived ID to the `,n(a.code,{children:`value`}),` prop of `,n(a.code,{children:`<Combobox.Item>`}),`, not the item being rendered:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(users, {</span></span>
<span class="line"><span class="__shiki_27bdsv">  getValue</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.id,</span></span>
<span class="line"><span class="__shiki_27bdsv">  getLabel</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name,</span></span>
<span class="line"><span class="__shiki_1zt9fc">})</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">user.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const items = Combobox.createItems(users, {
  getValue: (user) => user.id,
  getLabel: (user) => user.name,
})

<Combobox.Root items={items}>
  <Combobox.List>
    {(user) => (
      <Combobox.Item value={user.id}>
        {user.name}
      </Combobox.Item>
    )}
  </Combobox.List>
</Combobox.Root>`,title:`Using item IDs as values`}),`
`,n(a.p,{children:`Selection props and events use the derived IDs, while list rendering continues to receive the original items. The derived label is also used for filtering and typeahead.`}),`
`,n(a.p,{children:`When the data is loaded or replaced at runtime, memoize the collection on it so that it is rebuilt only when the data changes:`}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">users</span><span class="__shiki_1zt9fc">(), {</span></span>
<span class="line"><span class="__shiki_27bdsv">    getValue</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.id,</span></span>
<span class="line"><span class="__shiki_27bdsv">    getLabel</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span></code></pre>`,lang:`tsx`,code:`const items = createMemo(() =>
  Combobox.createItems(users(), {
    getValue: (user) => user.id,
    getLabel: (user) => user.name,
  }),
)`,title:`Creating a collection from dynamic data`}),`
`,e(a.p,{children:[`As a rule of thumb, use primitive items for simple lists, object values when the selected record is useful application state, and `,n(a.code,{children:`createItems()`}),` when selection should use a stable primitive ID while rendering and filtering still use object records.`]}),`
`,e(a.p,{children:[`Stable IDs preserve item matching when an async data library replaces row objects during a refetch. With object values, use `,n(a.code,{children:`isItemEqualToValue`}),` to compare their IDs instead.`]}),`
`,e(a.p,{children:[`When results are filtered externally (for example, by a server-side search), `,n(a.code,{children:`items`}),` represents records known to the app, while `,n(a.code,{children:`filteredItems`}),` represents the current result window displayed in the popup. Pass source items rather than derived values to `,n(a.code,{children:`filteredItems`}),`, preserving the flat or grouped structure of `,n(a.code,{children:`items`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">knownUsers</span><span class="__shiki_1zt9fc">(), {</span></span>
<span class="line"><span class="__shiki_27bdsv">    getValue</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.id,</span></span>
<span class="line"><span class="__shiki_27bdsv">    getLabel</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">  items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">items</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">  filteredItems</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">searchResults</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">selectedUserId</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">  onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setSelectedUserId</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">/></span></span></code></pre>`,lang:`tsx`,code:`const items = createMemo(() =>
  Combobox.createItems(knownUsers(), {
    getValue: (user) => user.id,
    getLabel: (user) => user.name,
  }),
)

<Combobox.Root
  items={items()}
  filteredItems={searchResults()}
  value={selectedUserId()}
  onValueChange={setSelectedUserId}
/>`,title:`Displaying a window of async results`}),`
`,e(a.p,{children:[`Include the selected user's record in `,n(a.code,{children:`knownUsers`}),` so its label remains available when it is outside `,n(a.code,{children:`searchResults`}),`. Alternatively, provide `,n(a.code,{children:`itemToStringLabel`}),` when the label can be derived from the selected value alone.`]}),`
`,n(a.h3,{id:`multiple-select`,children:`Multiple select`}),`
`,e(a.p,{children:[`The combobox can allow multiple selections by adding the `,n(a.code,{children:`multiple`}),` prop to `,n(a.code,{children:`<Combobox.Root>`}),`.
Selection chips are rendered with `,n(a.code,{children:`<Combobox.Chip>`}),` inside the input that can be removed.`]}),`
`,n(s,{preview:n(it,{}),title:`MultipleCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import { For } from 'solid-js'

export function MultipleComboboxDemo(): JSX.Element {
  const id = 'combobox-multiple-langs'

  return (
    <Combobox.Root items={langs} multiple>
      <div class="max-w-md flex flex-col gap-1">
        <label
          class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"
          for={id}
        >
          Programming languages
        </label>
        <Combobox.InputGroup class="flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]">
          <Combobox.Value>
            {(value: Array<ProgrammingLanguage>) => (
              <Combobox.Chips
                class="flex w-full flex-wrap items-center gap-1"
                aria-label={value.length > 0 ? 'Selected languages' : undefined}
              >
                <For each={value}>
                  {(language) => (
                    <Combobox.Chip
                      class="group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"
                      aria-label={language.value}
                      aria-description="Press Backspace or Delete to remove"
                    >
                      {language.value}
                      <Combobox.ChipRemove
                        class="flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200"
                        aria-label={\`Remove \${language.value}\`}
                      >
                        <XIcon />
                      </Combobox.ChipRemove>
                    </Combobox.Chip>
                  )}
                </For>
                <Combobox.Input
                  id={id}
                  placeholder={value.length > 0 ? '' : 'e.g. TypeScript'}
                  aria-description={
                    value.length > 0
                      ? \`\${value.length} selected. From the start of the input, press Left Arrow to focus the selected items\`
                      : undefined
                  }
                  class="h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
                />
              </Combobox.Chips>
            )}
          </Combobox.Value>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-(--anchor-width) max-h-[min(var(--available-height),24.5rem)] max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No languages found.
              </div>
            </Combobox.Empty>
            <Combobox.List>
              {(language: ProgrammingLanguage) => (
                <Combobox.Item
                  class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[selected]:relative data-[selected]:z-0 data-[selected]:text-neutral-950 data-[selected]:before:content-[''] data-[selected]:before:absolute data-[selected]:before:inset-0 data-[selected]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-white [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-950 dark:data-[selected]:text-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:before:bg-white"
                  value={language}
                >
                  <Combobox.ItemIndicator class="col-start-1">
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                  <span class="col-start-2">{language.value}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

interface ProgrammingLanguage {
  id: string
  value: string
}

const langs: Array<ProgrammingLanguage> = [
  { id: 'js', value: 'JavaScript' },
  { id: 'ts', value: 'TypeScript' },
  { id: 'py', value: 'Python' },
  { id: 'java', value: 'Java' },
  { id: 'cpp', value: 'C++' },
  { id: 'cs', value: 'C#' },
  { id: 'php', value: 'PHP' },
  { id: 'ruby', value: 'Ruby' },
  { id: 'go', value: 'Go' },
  { id: 'rust', value: 'Rust' },
  { id: 'swift', value: 'Swift' },
]`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MultipleComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'combobox-multiple-langs'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">langs</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> multiple</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-w-md flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Programming languages</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ProgrammingLanguage</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chips</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full flex-wrap items-center gap-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'Selected languages'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">language</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chip</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">language.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Press Backspace or Delete to remove"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">language.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200"</span></span>
<span class="line"><span class="__shiki_29s5v0">                        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Remove \${</span><span class="__shiki_1zt9fc">language</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                  id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'e.g. TypeScript'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">                      ?</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_141hbl">} selected. From the start of the input, press Left Arrow to focus the selected items\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">                      :</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1lq1vq">                  }</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chips</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-h-[min(var(--available-height),24.5rem)] max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No languages found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">language</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ProgrammingLanguage</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[selected]:relative data-[selected]:z-0 data-[selected]:text-neutral-950 data-[selected]:before:content-[''] data-[selected]:before:absolute data-[selected]:before:inset-0 data-[selected]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-white [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-950 dark:data-[selected]:text-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">language</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">language.value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProgrammingLanguage</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> langs</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ProgrammingLanguage</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'js'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'JavaScript'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'ts'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'TypeScript'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'py'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Python'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'java'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Java'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'cpp'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'C++'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'cs'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'C#'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'php'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'PHP'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'ruby'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Ruby'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'go'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Go'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'rust'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Rust'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'swift'</span><span class="__shiki_1zt9fc">, value: </span><span class="__shiki_141hbl">'Swift'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,e(a.p,{children:[`In order for screen readers to announce how to reach and remove the chips, add `,n(a.code,{children:`aria-description`}),` to `,n(a.code,{children:`<Combobox.Chip>`}),` and `,n(a.code,{children:`<Combobox.Input>`}),`, alongside the `,n(a.code,{children:`aria-label`}),` on `,n(a.code,{children:`<Combobox.Chips>`}),` and `,n(a.code,{children:`<Combobox.ChipRemove>`}),`.
Base UI does not ship these strings. Translate them together with the rest of your interface.`]}),`
`,e(a.p,{children:[`Visible chips can be limited by slicing the selected values rendered in `,n(a.code,{children:`<Combobox.Value>`}),`:`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CHIP_LIMIT</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 3</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">selectedValue</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[]) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line" data-hl="" data-hl-position="start"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> visibleValue</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> selectedValue.</span><span class="__shiki_27bdsv">slice</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">CHIP_LIMIT</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line" data-hl="" data-hl-position="end"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> hiddenCount</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> selectedValue.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1zt9fc"> visibleValue.</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">visibleValue</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_29s5v0"> aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Press Backspace or Delete to remove"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Remove \${</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">hiddenCount </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`+\${</span><span class="__shiki_1zt9fc">hiddenCount</span><span class="__shiki_141hbl">} more\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">            selectedValue.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">              ?</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">selectedValue</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_141hbl">} selected. From the start of the input, press Left Arrow to focus the selected items\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">              :</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1lq1vq">          }</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const CHIP_LIMIT = 3

<Combobox.Value>
  {(selectedValue: string[]) => {
    const visibleValue = selectedValue.slice(0, CHIP_LIMIT)
    const hiddenCount = selectedValue.length - visibleValue.length
    return (
      <>
        <For each={visibleValue}>
          {(item) => (
            <Combobox.Chip aria-description="Press Backspace or Delete to remove">
              {item}
              <Combobox.ChipRemove aria-label={\`Remove \${item}\`} />
            </Combobox.Chip>
          )}
        </For>
        {hiddenCount > 0 && <span>{\`+\${hiddenCount} more\`}</span>}
        <Combobox.Input
          aria-description={
            selectedValue.length > 0
              ? \`\${selectedValue.length} selected. From the start of the input, press Left Arrow to focus the selected items\`
              : undefined
          }
        />
      </>
    )
  }}
</Combobox.Value>`,title:`Limiting visible chips`}),`
`,n(a.h4,{id:`keeping-the-filter-after-selection`,children:`Keeping the filter after selection`}),`
`,e(a.p,{children:[`In `,n(a.code,{children:`multiple`}),` mode, selecting an item clears the typed filter and closes the popup. To let users pick several results from one query, cancel the `,n(a.code,{children:`item-press`}),` close request in `,n(a.code,{children:`onOpenChange`}),`.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">  multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">  onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">open </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'item-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Combobox.Root
  multiple
  onOpenChange={(open, eventDetails) => {
    if (!open && eventDetails.reason === 'item-press') {
      eventDetails.cancel()
    }
  }}
>
  {/* ... */}
</Combobox.Root>`,title:`Keeping the filter after selection`}),`
`,n(a.p,{children:`The typed filter still resets once the popup closes.`}),`
`,n(a.h3,{id:`grouped`,children:`Grouped`}),`
`,e(a.p,{children:[`Organize related options with `,n(a.code,{children:`<Combobox.Group>`}),` and `,n(a.code,{children:`<Combobox.GroupLabel>`}),` to add section headings inside the popup.`]}),`
`,e(a.p,{children:[`Groups are represented by an array of objects with an `,n(a.code,{children:`items`}),` property, which itself is an array of individual items for each group. An extra property, such as `,n(a.code,{children:`value`}),`, can be provided for the heading text when rendering the group label.`]}),`
`,n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[]</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc">[] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    value: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">    items: [</span><span class="__shiki_141hbl">'Carrot'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Lettuce'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Spinach'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,code:`interface ProduceGroupItem {
  value: string
  items: string[]
}

const groups: ProduceGroupItem[] = [
  {
    value: 'Fruits',
    items: ['Apple', 'Banana', 'Orange'],
  },
  {
    value: 'Vegetables',
    items: ['Carrot', 'Lettuce', 'Spinach'],
  },
]`,title:`Example`}),`
`,n(s,{preview:n(ht,{}),title:`GroupedCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'

export function GroupedComboboxDemo(): JSX.Element {
  const id = 'combobox-grouped-produce'
  return (
    <Combobox.Root items={groupedProduce}>
      <div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        <label for={id}>Select produce</label>
        <Combobox.InputGroup class="relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]">
          <Combobox.Input
            placeholder="e.g. Mango"
            id={id}
            class="h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
          />
          <div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400">
            <Combobox.Clear
              class="combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Clear selection"
            >
              <XIcon />
            </Combobox.Clear>
            <Combobox.Trigger
              class="flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Open popup"
            >
              <CaretDownIcon />
            </Combobox.Trigger>
          </div>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No produce found.
              </div>
            </Combobox.Empty>
            <Combobox.List class="max-h-[min(22.5rem,var(--available-height))] overflow-auto overscroll-contain py-1 scroll-py-1 outline-0">
              {(group: ProduceGroup) => (
                <Combobox.Group items={group.items} class="block pb-2 last:pb-0">
                  <Combobox.GroupLabel class="py-2 pr-2 pl-8 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400">
                    {group.value}
                  </Combobox.GroupLabel>
                  <Combobox.Collection>
                    {(item: Produce) => (
                      <Combobox.Item
                        class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                        value={item}
                      >
                        <Combobox.ItemIndicator class="col-start-1 flex items-center justify-center">
                          <CheckIcon />
                        </Combobox.ItemIndicator>
                        <span class="col-start-2">{item.label}</span>
                      </Combobox.Item>
                    )}
                  </Combobox.Collection>
                </Combobox.Group>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

interface Produce {
  id: string
  label: string
  group: 'Fruits' | 'Vegetables'
}

interface ProduceGroup {
  value: string
  items: Array<Produce>
}

const produceData: Array<Produce> = [
  { id: 'fruit-apple', label: 'Apple', group: 'Fruits' },
  { id: 'fruit-banana', label: 'Banana', group: 'Fruits' },
  { id: 'fruit-mango', label: 'Mango', group: 'Fruits' },
  { id: 'fruit-kiwi', label: 'Kiwi', group: 'Fruits' },
  { id: 'fruit-grape', label: 'Grape', group: 'Fruits' },
  { id: 'fruit-orange', label: 'Orange', group: 'Fruits' },
  { id: 'fruit-strawberry', label: 'Strawberry', group: 'Fruits' },
  { id: 'fruit-watermelon', label: 'Watermelon', group: 'Fruits' },
  { id: 'veg-broccoli', label: 'Broccoli', group: 'Vegetables' },
  { id: 'veg-carrot', label: 'Carrot', group: 'Vegetables' },
  { id: 'veg-cauliflower', label: 'Cauliflower', group: 'Vegetables' },
  { id: 'veg-cucumber', label: 'Cucumber', group: 'Vegetables' },
  { id: 'veg-kale', label: 'Kale', group: 'Vegetables' },
  { id: 'veg-pepper', label: 'Bell pepper', group: 'Vegetables' },
  { id: 'veg-spinach', label: 'Spinach', group: 'Vegetables' },
  { id: 'veg-zucchini', label: 'Zucchini', group: 'Vegetables' },
]

function groupProduce(items: Array<Produce>): Array<ProduceGroup> {
  const groups: Record<string, Array<Produce>> = {}
  items.forEach((item) => {
    ;(groups[item.group] ??= []).push(item)
  })
  const order = ['Fruits', 'Vegetables']
  return order.map((value) => ({ value, items: groups[value] ?? [] }))
}

const groupedProduce: Array<ProduceGroup> = groupProduce(produceData)`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupedComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'combobox-grouped-produce'</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupedProduce</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Select produce&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&#x26;>input]:pr-[calc(0.5rem+2rem)] [&#x26;:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Mango"</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Clear</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Clear selection"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Open popup"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No produce found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-[min(22.5rem,var(--available-height))] overflow-auto overscroll-contain py-1 scroll-py-1 outline-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ProduceGroup</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Group</span><span class="__shiki_29s5v0"> items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group.items</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block pb-2 last:pb-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-2 pl-8 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">group.value</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Produce</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                        value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1 flex items-center justify-center"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Collection</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Produce</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  group</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> 'Fruits'</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_141hbl"> 'Vegetables'</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProduceGroup</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Produce</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> produceData</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Produce</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-apple'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Apple'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-banana'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Banana'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-mango'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Mango'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-kiwi'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Kiwi'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-grape'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Grape'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-orange'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Orange'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-strawberry'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Strawberry'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'fruit-watermelon'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Watermelon'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-broccoli'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Broccoli'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-carrot'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Carrot'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-cauliflower'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Cauliflower'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-cucumber'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Cucumber'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-kale'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Kale'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-pepper'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Bell pepper'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-spinach'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Spinach'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  { id: </span><span class="__shiki_141hbl">'veg-zucchini'</span><span class="__shiki_1zt9fc">, label: </span><span class="__shiki_141hbl">'Zucchini'</span><span class="__shiki_1zt9fc">, group: </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc"> },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> groupProduce</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Produce</span><span class="__shiki_1zt9fc">>)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ProduceGroup</span><span class="__shiki_1zt9fc">> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Produce</span><span class="__shiki_1zt9fc">>> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> {}</span></span>
<span class="line"><span class="__shiki_1zt9fc">  items.</span><span class="__shiki_27bdsv">forEach</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ;(groups[item.group] </span><span class="__shiki_1k5ro0">??=</span><span class="__shiki_1zt9fc"> []).</span><span class="__shiki_27bdsv">push</span><span class="__shiki_1zt9fc">(item)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> order</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Fruits'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Vegetables'</span><span class="__shiki_1zt9fc">]</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> order.</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({ value, items: groups[value] </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1zt9fc"> [] }))</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groupedProduce</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ProduceGroup</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> groupProduce</span><span class="__shiki_1zt9fc">(produceData)</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`async-search-single`,children:`Async search (single)`}),`
`,e(a.p,{children:[`Load items from a remote source by fetching on input changes. Keep the selected item in the `,n(a.code,{children:`items`}),` list so it remains available while new results stream in. This pattern avoids needing to load items upfront. Set `,n(a.code,{children:`filter={null}`}),` to disable client-side filtering and announce status updates through `,n(a.code,{children:`Combobox.Status`}),`.`]}),`
`,n(s,{preview:n(Mt,{}),title:`AsyncSingleCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import { Show, createMemo, createSignal } from 'solid-js'

export function AsyncSingleComboboxDemo(): JSX.Element {
  const id = 'combobox-async-single'

  const [searchResults, setSearchResults] = createSignal<Array<DirectoryUser>>([])
  const [selectedValue, setSelectedValue] = createSignal<DirectoryUser | null>(null)
  const [searchValue, setSearchValue] = createSignal('')
  const [error, setError] = createSignal<string | null>(null)
  const [isPending, setIsPending] = createSignal(false)

  const { contains } = Combobox.useFilter()

  let abortController: AbortController | null = null

  const trimmedSearchValue = () => searchValue().trim()

  const items = createMemo(() => {
    const selected = selectedValue()
    const results = searchResults()
    if (!selected || results.some((user) => user.id === selected.id)) {
      return results
    }
    return [...results, selected]
  })

  const statusContent = createMemo(() => {
    if (isPending()) {
      return (
        <>
          <span
            aria-hidden="true"
            class="inline-block size-3 animate-spin rounded-full border border-current border-r-transparent"
          />
          Searching…
        </>
      )
    }

    const err = error()
    if (err) {
      return err
    }

    const trimmed = trimmedSearchValue()
    if (trimmed === '') {
      return selectedValue() ? null : 'Start typing to search people…'
    }

    if (searchResults().length === 0) {
      return \`No matches for "\${trimmed}".\`
    }

    return null
  })

  const emptyMessage = createMemo(() => {
    if (trimmedSearchValue() === '' || isPending() || searchResults().length > 0 || error()) {
      return null
    }
    return 'Try a different search term.'
  })

  return (
    <Combobox.Root
      items={items()}
      itemToStringLabel={(user: DirectoryUser) => user.name}
      isItemEqualToValue={(item, value) => item.id === value.id}
      filter={null}
      onOpenChangeComplete={(open) => {
        const selected = selectedValue()
        if (!open && selected) {
          setSearchResults([selected])
        }
      }}
      onValueChange={(nextSelectedValue) => {
        setSelectedValue(nextSelectedValue ?? null)
        setSearchValue('')
        setError(null)
      }}
      onInputValueChange={(nextSearchValue, { reason }) => {
        setSearchValue(nextSearchValue)

        if (nextSearchValue === '') {
          abortController?.abort()
          setIsPending(false)
          setSearchResults([])
          setError(null)
          return
        }

        if (reason === 'item-press') {
          return
        }

        const controller = new AbortController()
        abortController?.abort()
        abortController = controller

        setIsPending(true)
        setError(null)

        void searchUsers(nextSearchValue, contains).then((result) => {
          if (controller.signal.aborted) {
            return
          }
          setSearchResults(result.users)
          setError(result.error)
          setIsPending(false)
        })
      }}
    >
      <div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        <label for={id}>Assign reviewer</label>
        <Combobox.InputGroup class="relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white md:w-80 [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]">
          <Combobox.Input
            id={id}
            placeholder="e.g. Michael"
            class="h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
          />
          <div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400">
            <Combobox.Clear
              class="combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Clear selection"
            >
              <XIcon />
            </Combobox.Clear>
            <Combobox.Trigger
              class="flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"
              aria-label="Open popup"
            >
              <CaretDownIcon />
            </Combobox.Trigger>
          </div>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup
            class="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"
            aria-busy={isPending() ? 'true' : undefined}
          >
            <div class="max-h-[min(var(--available-height),22.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1">
              <Combobox.Status>
                <Show when={statusContent()}>
                  {(status) => (
                    <div class="flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
                      {status()}
                    </div>
                  )}
                </Show>
              </Combobox.Status>
              <Combobox.Empty>
                <Show when={emptyMessage()}>
                  {(msg) => (
                    <div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                      {msg()}
                    </div>
                  )}
                </Show>
              </Combobox.Empty>
              <Combobox.List>
                {(user: DirectoryUser) => (
                  <Combobox.Item
                    value={user}
                    class="grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800"
                  >
                    <Combobox.ItemIndicator class="col-start-1 mt-1">
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                    <span class="col-start-2 flex flex-col gap-1">
                      <span class="text-sm leading-5 font-bold">{user.name}</span>
                      <span class="text-xs">{user.email}</span>
                      <span class="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span>@{user.username}</span>
                        <span>{user.title}</span>
                      </span>
                    </span>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </div>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

function CaretDownIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block" {...props}>
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

interface DirectoryUser {
  id: string
  name: string
  username: string
  email: string
  title: string
}

async function searchUsers(
  query: string,
  filter: (item: string, query: string) => boolean,
): Promise<{ users: Array<DirectoryUser>; error: string | null }> {
  await new Promise((resolve) => {
    setTimeout(resolve, Math.random() * 500 + 100)
  })

  if (Math.random() < 0.01 || query === 'will_error') {
    return {
      users: [],
      error: 'Failed to fetch people. Please try again.',
    }
  }

  const users = allUsers.filter((user) => {
    return (
      filter(user.name, query) ||
      filter(user.username, query) ||
      filter(user.email, query) ||
      filter(user.title, query)
    )
  })

  return {
    users,
    error: null,
  }
}

const allUsers: Array<DirectoryUser> = [
  {
    id: 'leslie-alexander',
    name: 'Leslie Alexander',
    username: 'leslie',
    email: 'leslie.alexander@example.com',
    title: 'Product Manager',
  },
  {
    id: 'kathryn-murphy',
    name: 'Kathryn Murphy',
    username: 'kathryn',
    email: 'kathryn.murphy@example.com',
    title: 'Marketing Lead',
  },
  {
    id: 'courtney-henry',
    name: 'Courtney Henry',
    username: 'courtney',
    email: 'courtney.henry@example.com',
    title: 'Design Systems',
  },
  {
    id: 'michael-foster',
    name: 'Michael Foster',
    username: 'michael',
    email: 'michael.foster@example.com',
    title: 'Engineering Manager',
  },
  {
    id: 'lindsay-walton',
    name: 'Lindsay Walton',
    username: 'lindsay',
    email: 'lindsay.walton@example.com',
    title: 'Product Designer',
  },
  {
    id: 'tom-cook',
    name: 'Tom Cook',
    username: 'tom',
    email: 'tom.cook@example.com',
    title: 'Frontend Engineer',
  },
  {
    id: 'whitney-francis',
    name: 'Whitney Francis',
    username: 'whitney',
    email: 'whitney.francis@example.com',
    title: 'Customer Success',
  },
  {
    id: 'jacob-jones',
    name: 'Jacob Jones',
    username: 'jacob',
    email: 'jacob.jones@example.com',
    title: 'Security Engineer',
  },
  {
    id: 'arlene-mccoy',
    name: 'Arlene McCoy',
    username: 'arlene',
    email: 'arlene.mccoy@example.com',
    title: 'Data Analyst',
  },
  {
    id: 'marvin-mckinney',
    name: 'Marvin McKinney',
    username: 'marvin',
    email: 'marvin.mckinney@example.com',
    title: 'QA Specialist',
  },
  {
    id: 'eleanor-pena',
    name: 'Eleanor Pena',
    username: 'eleanor',
    email: 'eleanor.pena@example.com',
    title: 'Operations',
  },
  {
    id: 'jerome-bell',
    name: 'Jerome Bell',
    username: 'jerome',
    email: 'jerome.bell@example.com',
    title: 'DevOps Engineer',
  },
]`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Show, createMemo, createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AsyncSingleComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'combobox-async-single'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">searchResults</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSearchResults</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selectedValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelectedValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">searchValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSearchValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">error</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setError</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">isPending</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setIsPending</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">contains</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> abortController</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> AbortController</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> trimmedSearchValue</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> searchValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> selected</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> selectedValue</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> results</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> searchResults</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">selected </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1zt9fc"> results.</span><span class="__shiki_27bdsv">some</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.id </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> selected.id)) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> results</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">results, selected]</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> statusContent</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">isPending</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block size-3 animate-spin rounded-full border border-current border-r-transparent"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Searching…</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> err</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> error</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (err) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> err</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> trimmed</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> trimmedSearchValue</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (trimmed </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_27bdsv"> selectedValue</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Start typing to search people…'</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">searchResults</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_141hbl"> \`No matches for "\${</span><span class="__shiki_1zt9fc">trimmed</span><span class="__shiki_141hbl">}".\`</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> emptyMessage</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">trimmedSearchValue</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_27bdsv"> isPending</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_27bdsv"> searchResults</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_27bdsv"> error</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_141hbl"> 'Try a different search term.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">items</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      itemToStringLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      isItemEqualToValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.id </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> value.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChangeComplete</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> selected</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> selectedValue</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">open </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> selected) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">([selected])</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextSelectedValue</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSelectedValue</span><span class="__shiki_1zt9fc">(nextSelectedValue </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSearchValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onInputValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextSearchValue</span><span class="__shiki_1zt9fc">, { </span><span class="__shiki_2c9pt5">reason</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSearchValue</span><span class="__shiki_1zt9fc">(nextSearchValue)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (nextSearchValue </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          abortController?.</span><span class="__shiki_27bdsv">abort</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_27bdsv">          setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">([])</span></span>
<span class="line"><span class="__shiki_27bdsv">          setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'item-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> controller</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> AbortController</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        abortController?.</span><span class="__shiki_27bdsv">abort</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        abortController </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> controller</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">        setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        void</span><span class="__shiki_27bdsv"> searchUsers</span><span class="__shiki_1zt9fc">(nextSearchValue, contains).</span><span class="__shiki_27bdsv">then</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">result</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (controller.signal.aborted) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">(result.users)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setError</span><span class="__shiki_1zt9fc">(result.error)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        })</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Assign reviewer&#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white md:w-80 [&#x26;>input]:pr-[calc(0.5rem+2rem)] [&#x26;:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">            id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Michael"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Clear</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Clear selection"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">              aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Open popup"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-busy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">isPending</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'true'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-[min(var(--available-height),22.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">statusContent</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">status</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_27bdsv">status</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">emptyMessage</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">msg</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_27bdsv">msg</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1 mt-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm leading-5 font-bold"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.email</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>@</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.username</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  email</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> searchUsers</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  query</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">  filter</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">query</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">users</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>; </span><span class="__shiki_2c9pt5">error</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(resolve, Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 500</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 100</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> 0.01</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1zt9fc"> query </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'will_error'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      users: [],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      error: </span><span class="__shiki_141hbl">'Failed to fetch people. Please try again.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> users</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> allUsers.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.name, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.username, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.email, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.title, query)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    users,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    error: </span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> allUsers</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'leslie-alexander'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Leslie Alexander'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'leslie'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'leslie.alexander@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Product Manager'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'kathryn-murphy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Kathryn Murphy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'kathryn'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'kathryn.murphy@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Marketing Lead'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'courtney-henry'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Courtney Henry'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'courtney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'courtney.henry@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Design Systems'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'michael-foster'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Michael Foster'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'michael'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'michael.foster@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Engineering Manager'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'lindsay-walton'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Lindsay Walton'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'lindsay'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'lindsay.walton@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Product Designer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'tom-cook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Tom Cook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'tom'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'tom.cook@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Frontend Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'whitney-francis'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Whitney Francis'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'whitney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'whitney.francis@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Customer Success'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'jacob-jones'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Jacob Jones'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'jacob'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'jacob.jones@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Security Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'arlene-mccoy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Arlene McCoy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'arlene'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'arlene.mccoy@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Data Analyst'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'marvin-mckinney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Marvin McKinney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'marvin'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'marvin.mckinney@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'QA Specialist'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'eleanor-pena'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Eleanor Pena'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'eleanor'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'eleanor.pena@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Operations'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'jerome-bell'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Jerome Bell'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'jerome'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'jerome.bell@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'DevOps Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`async-search-multiple`,children:`Async search (multiple)`}),`
`,n(a.p,{children:`Load items from a remote source by fetching on input changes while supporting multiple selections. Selected items remain available in the list while new matches stream in. This pattern avoids needing to load items upfront.`}),`
`,n(s,{preview:n(Kt,{}),title:`AsyncMultipleCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import { For, Show, createMemo, createSignal, createUniqueId } from 'solid-js'

export function AsyncMultipleComboboxDemo(): JSX.Element {
  const id = createUniqueId()

  const [searchResults, setSearchResults] = createSignal<Array<DirectoryUser>>([])
  const [selectedValues, setSelectedValues] = createSignal<Array<DirectoryUser>>([])
  const [searchValue, setSearchValue] = createSignal('')
  const [error, setError] = createSignal<string | null>(null)
  const [blockStartStatus, setBlockStartStatus] = createSignal(false)
  const [isPending, setIsPending] = createSignal(false)

  const { contains } = Combobox.useFilter()

  let abortController: AbortController | null = null
  let selectedValuesSnapshot: Array<DirectoryUser> = []

  const trimmedSearchValue = () => searchValue().trim()

  const items = createMemo(() => {
    const selected = selectedValues()
    const results = searchResults()
    if (selected.length === 0) {
      return results
    }

    const merged = [...results]

    selected.forEach((user) => {
      if (!results.some((result) => result.id === user.id)) {
        merged.push(user)
      }
    })

    return merged
  })

  const statusContent = createMemo(() => {
    if (isPending()) {
      return (
        <>
          <span
            aria-hidden="true"
            class="inline-block size-3 animate-spin rounded-full border border-current border-r-transparent"
          />
          Searching…
        </>
      )
    }

    const err = error()
    if (err) {
      return err
    }

    const trimmed = trimmedSearchValue()
    if (trimmed === '' && !blockStartStatus()) {
      return selectedValues().length > 0 ? null : 'Start typing to search people…'
    }

    if (searchResults().length === 0 && !blockStartStatus()) {
      return \`No matches for "\${trimmed}".\`
    }

    return null
  })

  const emptyMessage = createMemo(() => {
    if (trimmedSearchValue() === '' || isPending() || searchResults().length > 0 || error()) {
      return null
    }

    return 'Try a different search term.'
  })

  return (
    <Combobox.Root
      items={items()}
      itemToStringLabel={(user: DirectoryUser) => user.name}
      isItemEqualToValue={(item, value) => item.id === value.id}
      multiple
      filter={null}
      onOpenChangeComplete={(open) => {
        if (!open) {
          setSearchResults(selectedValuesSnapshot)
          setBlockStartStatus(false)
        }
      }}
      onValueChange={(nextSelectedValues) => {
        selectedValuesSnapshot = nextSelectedValues
        setSelectedValues(nextSelectedValues)
        setSearchValue('')
        setError(null)

        if (nextSelectedValues.length === 0) {
          setSearchResults([])
          setBlockStartStatus(false)
        } else {
          setBlockStartStatus(true)
        }
      }}
      onInputValueChange={(nextSearchValue, { reason }) => {
        setSearchValue(nextSearchValue)

        const controller = new AbortController()
        abortController?.abort()
        abortController = controller

        if (nextSearchValue === '') {
          setIsPending(false)
          setSearchResults(selectedValuesSnapshot)
          setError(null)
          setBlockStartStatus(false)
          return
        }

        if (reason === 'item-press') {
          return
        }

        setIsPending(true)
        setError(null)

        void searchUsers(nextSearchValue, contains).then((result) => {
          if (controller.signal.aborted) {
            return
          }

          setSearchResults(result.users)
          setError(result.error)
          setIsPending(false)
        })
      }}
    >
      <div class="max-w-md flex flex-col gap-1">
        <label
          class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"
          for={id}
        >
          Assign reviewers
        </label>
        <Combobox.InputGroup class="flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]">
          <Combobox.Value>
            {(value: Array<DirectoryUser>) => (
              <Combobox.Chips
                class="flex w-full flex-wrap items-center gap-1"
                aria-label={value.length > 0 ? 'Selected reviewers' : undefined}
              >
                <For each={value}>
                  {(user) => (
                    <Combobox.Chip
                      class="group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"
                      aria-label={user.name}
                      aria-description="Press Backspace or Delete to remove"
                    >
                      {user.name}
                      <Combobox.ChipRemove
                        class="flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200"
                        aria-label={\`Remove \${user.name}\`}
                      >
                        <XIcon />
                      </Combobox.ChipRemove>
                    </Combobox.Chip>
                  )}
                </For>
                <Combobox.Input
                  id={id}
                  placeholder={value.length > 0 ? '' : 'e.g. Michael'}
                  aria-description={
                    value.length > 0
                      ? \`\${value.length} selected. From the start of the input, press Left Arrow to focus the selected items\`
                      : undefined
                  }
                  class="h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"
                />
              </Combobox.Chips>
            )}
          </Combobox.Value>
        </Combobox.InputGroup>
      </div>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup
            class="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"
            aria-busy={isPending() ? 'true' : undefined}
          >
            <div class="max-h-[min(var(--available-height),24.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1">
              <Combobox.Status>
                <Show when={statusContent()}>
                  {(status) => (
                    <div class="flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
                      {status()}
                    </div>
                  )}
                </Show>
              </Combobox.Status>
              <Combobox.Empty>
                <Show when={emptyMessage()}>
                  {(msg) => (
                    <div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                      {msg()}
                    </div>
                  )}
                </Show>
              </Combobox.Empty>
              <Combobox.List>
                {(user: DirectoryUser) => (
                  <Combobox.Item
                    value={user}
                    class="grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800"
                  >
                    <Combobox.ItemIndicator class="col-start-1 mt-1">
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                    <span class="col-start-2 flex flex-col gap-1">
                      <span class="text-sm leading-5 font-bold">{user.name}</span>
                      <span class="text-xs">{user.email}</span>
                      <span class="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span>@{user.username}</span>
                        <span>{user.title}</span>
                      </span>
                    </span>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </div>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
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
}

function XIcon(props: JSX.SvgSVGAttributes<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-linecap="square"
      stroke-linejoin="round"
      class="block"
      {...props}
    >
      <path d="m4.5 4.5 7 7m-7 0 7-7" />
    </svg>
  )
}

interface DirectoryUser {
  id: string
  name: string
  username: string
  email: string
  title: string
}

async function searchUsers(
  query: string,
  filter: (item: string, query: string) => boolean,
): Promise<{ users: Array<DirectoryUser>; error: string | null }> {
  await new Promise((resolve) => {
    setTimeout(resolve, Math.random() * 500 + 100)
  })

  if (Math.random() < 0.01 || query === 'will_error') {
    return {
      users: [],
      error: 'Failed to fetch people. Please try again.',
    }
  }

  const users = allUsers.filter((user) => {
    return (
      filter(user.name, query) ||
      filter(user.username, query) ||
      filter(user.email, query) ||
      filter(user.title, query)
    )
  })

  return {
    users,
    error: null,
  }
}

const allUsers: Array<DirectoryUser> = [
  {
    id: 'leslie-alexander',
    name: 'Leslie Alexander',
    username: 'leslie',
    email: 'leslie.alexander@example.com',
    title: 'Product Manager',
  },
  {
    id: 'kathryn-murphy',
    name: 'Kathryn Murphy',
    username: 'kathryn',
    email: 'kathryn.murphy@example.com',
    title: 'Marketing Lead',
  },
  {
    id: 'courtney-henry',
    name: 'Courtney Henry',
    username: 'courtney',
    email: 'courtney.henry@example.com',
    title: 'Design Systems',
  },
  {
    id: 'michael-foster',
    name: 'Michael Foster',
    username: 'michael',
    email: 'michael.foster@example.com',
    title: 'Engineering Manager',
  },
  {
    id: 'lindsay-walton',
    name: 'Lindsay Walton',
    username: 'lindsay',
    email: 'lindsay.walton@example.com',
    title: 'Product Designer',
  },
  {
    id: 'tom-cook',
    name: 'Tom Cook',
    username: 'tom',
    email: 'tom.cook@example.com',
    title: 'Frontend Engineer',
  },
  {
    id: 'whitney-francis',
    name: 'Whitney Francis',
    username: 'whitney',
    email: 'whitney.francis@example.com',
    title: 'Customer Success',
  },
  {
    id: 'jacob-jones',
    name: 'Jacob Jones',
    username: 'jacob',
    email: 'jacob.jones@example.com',
    title: 'Security Engineer',
  },
  {
    id: 'arlene-mccoy',
    name: 'Arlene McCoy',
    username: 'arlene',
    email: 'arlene.mccoy@example.com',
    title: 'Data Analyst',
  },
  {
    id: 'marvin-mckinney',
    name: 'Marvin McKinney',
    username: 'marvin',
    email: 'marvin.mckinney@example.com',
    title: 'QA Specialist',
  },
  {
    id: 'eleanor-pena',
    name: 'Eleanor Pena',
    username: 'eleanor',
    email: 'eleanor.pena@example.com',
    title: 'Operations',
  },
  {
    id: 'jerome-bell',
    name: 'Jerome Bell',
    username: 'jerome',
    email: 'jerome.bell@example.com',
    title: 'DevOps Engineer',
  },
]`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show, createMemo, createSignal, createUniqueId } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> AsyncMultipleComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createUniqueId</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">searchResults</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSearchResults</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">selectedValues</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSelectedValues</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">searchValue</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setSearchValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">error</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setError</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">blockStartStatus</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setBlockStartStatus</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">isPending</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setIsPending</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">contains</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> abortController</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> AbortController</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> selectedValuesSnapshot</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> []</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> trimmedSearchValue</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> searchValue</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_27bdsv">trim</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> selected</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> selectedValues</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> results</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> searchResults</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (selected.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> results</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> merged</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">results]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">    selected.</span><span class="__shiki_27bdsv">forEach</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">results.</span><span class="__shiki_27bdsv">some</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">result</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> result.id </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> user.id)) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        merged.</span><span class="__shiki_27bdsv">push</span><span class="__shiki_1zt9fc">(user)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> merged</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> statusContent</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">isPending</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_2c0kud">span</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-hidden</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"true"</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"inline-block size-3 animate-spin rounded-full border border-current border-r-transparent"</span></span>
<span class="line"><span class="__shiki_1zt9fc">          /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Searching…</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">      )</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> err</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> error</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (err) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> err</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> trimmed</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> trimmedSearchValue</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (trimmed </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_27bdsv">blockStartStatus</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_27bdsv"> selectedValues</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'Start typing to search people…'</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">searchResults</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_27bdsv">blockStartStatus</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_141hbl"> \`No matches for "\${</span><span class="__shiki_1zt9fc">trimmed</span><span class="__shiki_141hbl">}".\`</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> emptyMessage</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_27bdsv">trimmedSearchValue</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_27bdsv"> isPending</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_27bdsv"> searchResults</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_27bdsv"> error</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_141hbl"> 'Try a different search term.'</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">items</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      itemToStringLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      isItemEqualToValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> item.id </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> value.id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">      filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChangeComplete</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">open) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">(selectedValuesSnapshot)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setBlockStartStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextSelectedValues</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        selectedValuesSnapshot </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> nextSelectedValues</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSelectedValues</span><span class="__shiki_1zt9fc">(nextSelectedValues)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSearchValue</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (nextSelectedValues.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">([])</span></span>
<span class="line"><span class="__shiki_27bdsv">          setBlockStartStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        } </span><span class="__shiki_1k5ro0">else</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setBlockStartStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onInputValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextSearchValue</span><span class="__shiki_1zt9fc">, { </span><span class="__shiki_2c9pt5">reason</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        setSearchValue</span><span class="__shiki_1zt9fc">(nextSearchValue)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> controller</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> AbortController</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        abortController?.</span><span class="__shiki_27bdsv">abort</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        abortController </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> controller</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (nextSearchValue </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">(selectedValuesSnapshot)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setBlockStartStatus</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'item-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">        setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">        setError</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        void</span><span class="__shiki_27bdsv"> searchUsers</span><span class="__shiki_1zt9fc">(nextSearchValue, contains).</span><span class="__shiki_27bdsv">then</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">result</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (controller.signal.aborted) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">            return</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">          setSearchResults</span><span class="__shiki_1zt9fc">(result.users)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setError</span><span class="__shiki_1zt9fc">(result.error)</span></span>
<span class="line"><span class="__shiki_27bdsv">          setIsPending</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        })</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-w-md flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">label</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">          for</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Assign reviewers</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chips</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex w-full flex-wrap items-center gap-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">                aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> 'Selected reviewers'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chip</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Press Backspace or Delete to remove"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">user.name</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200"</span></span>
<span class="line"><span class="__shiki_29s5v0">                        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Remove \${</span><span class="__shiki_1zt9fc">user</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">name</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">XIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                  id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">id</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_141hbl"> ''</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'e.g. Michael'</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    value.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">                      ?</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_141hbl">.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_141hbl">} selected. From the start of the input, press Left Arrow to focus the selected items\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">                      :</span><span class="__shiki_1xjoh3"> undefined</span></span>
<span class="line"><span class="__shiki_1lq1vq">                  }</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chips</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.InputGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span></span>
<span class="line"><span class="__shiki_29s5v0">            aria-busy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">isPending</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'true'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"max-h-[min(var(--available-height),24.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">statusContent</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">status</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_27bdsv">status</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Status</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">emptyMessage</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">msg</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_27bdsv">msg</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                    value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                    class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1 mt-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 flex flex-col gap-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-sm leading-5 font-bold"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"text-xs"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.email</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">>@</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.username</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">user.title</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> XIcon</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">SvgSVGAttributes</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">SVGSVGElement</span><span class="__shiki_1zt9fc">>) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linecap</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"square"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke-linejoin</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"round"</span></span>
<span class="line"><span class="__shiki_29s5v0">      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m4.5 4.5 7 7m-7 0 7-7"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> DirectoryUser</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  username</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  email</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  title</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">async</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> searchUsers</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  query</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">  filter</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">query</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Promise</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">users</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">>; </span><span class="__shiki_2c9pt5">error</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc"> }> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  await</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_1xjoh3"> Promise</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">resolve</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTimeout</span><span class="__shiki_1zt9fc">(resolve, Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">*</span><span class="__shiki_1xjoh3"> 500</span><span class="__shiki_1k5ro0"> +</span><span class="__shiki_1xjoh3"> 100</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  if</span><span class="__shiki_1zt9fc"> (Math.</span><span class="__shiki_27bdsv">random</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> 0.01</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1zt9fc"> query </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'will_error'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      users: [],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      error: </span><span class="__shiki_141hbl">'Failed to fetch people. Please try again.'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> users</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> allUsers.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.name, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.username, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.email, query) </span><span class="__shiki_1k5ro0">||</span></span>
<span class="line"><span class="__shiki_27bdsv">      filter</span><span class="__shiki_1zt9fc">(user.title, query)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    )</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    users,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    error: </span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> allUsers</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">DirectoryUser</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'leslie-alexander'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Leslie Alexander'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'leslie'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'leslie.alexander@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Product Manager'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'kathryn-murphy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Kathryn Murphy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'kathryn'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'kathryn.murphy@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Marketing Lead'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'courtney-henry'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Courtney Henry'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'courtney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'courtney.henry@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Design Systems'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'michael-foster'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Michael Foster'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'michael'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'michael.foster@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Engineering Manager'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'lindsay-walton'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Lindsay Walton'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'lindsay'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'lindsay.walton@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Product Designer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'tom-cook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Tom Cook'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'tom'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'tom.cook@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Frontend Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'whitney-francis'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Whitney Francis'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'whitney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'whitney.francis@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Customer Success'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'jacob-jones'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Jacob Jones'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'jacob'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'jacob.jones@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Security Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'arlene-mccoy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Arlene McCoy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'arlene'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'arlene.mccoy@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Data Analyst'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'marvin-mckinney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Marvin McKinney'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'marvin'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'marvin.mckinney@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'QA Specialist'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'eleanor-pena'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Eleanor Pena'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'eleanor'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'eleanor.pena@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'Operations'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    id: </span><span class="__shiki_141hbl">'jerome-bell'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    name: </span><span class="__shiki_141hbl">'Jerome Bell'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    username: </span><span class="__shiki_141hbl">'jerome'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    email: </span><span class="__shiki_141hbl">'jerome.bell@example.com'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    title: </span><span class="__shiki_141hbl">'DevOps Engineer'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h3,{id:`virtualized`,children:`Virtualized`}),`
`,e(a.p,{children:[`Efficiently handle large datasets using a virtualization library like `,n(a.code,{children:`@tanstack/virtual-core`}),`.`]}),`
`,n(s,{preview:n(hn,{}),title:`VirtualizedCombobox.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Combobox } from '@subf/ui/combobox'
import {
  Virtualizer,
  elementScroll,
  observeElementOffset,
  observeElementRect,
} from '@tanstack/virtual-core'
import type { VirtualItem } from '@tanstack/virtual-core'
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  createStore,
  flush,
  onSettled,
  reconcile,
} from 'solid-js'

type DemoVirtualizer = ReturnType<typeof createVirtualizer>

export function VirtualizedComboboxDemo(): JSX.Element {
  const [open, setOpen] = createSignal(false)
  let virtualizer: DemoVirtualizer | null = null

  return (
    <Combobox.Root
      virtualized
      items={virtualizedItems}
      open={open()}
      onOpenChange={setOpen}
      itemToStringLabel={getItemLabel}
      onItemHighlighted={(item, { reason, index }) => {
        if (!item || !virtualizer) {
          return
        }

        const isStart = index === 0
        const isEnd = index === virtualizer.count() - 1
        const shouldScroll = reason === 'none' || (reason === 'keyboard' && (isStart || isEnd))

        if (shouldScroll) {
          queueMicrotask(() => {
            virtualizer?.scrollToIndex(index, { align: isEnd ? 'start' : 'end' })
          })
        }
      }}
    >
      <label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white">
        Search 10,000 items
        <Combobox.Input class="h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white" />
      </label>

      <Combobox.Portal>
        <Combobox.Positioner class="z-50 outline-none" sideOffset={4}>
          <Combobox.Popup class="w-(--anchor-width) max-w-(--available-width) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Combobox.Empty>
              <div class="py-3 px-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">
                No items found.
              </div>
            </Combobox.Empty>
            <Combobox.List class="p-0">
              <VirtualizedList
                open={open()}
                onVirtualizer={(v) => {
                  virtualizer = v
                }}
              />
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}

function VirtualizedList(props: {
  open: boolean
  onVirtualizer: (virtualizer: DemoVirtualizer | null) => void
}) {
  const filteredItems = createMemo(() => Combobox.useFilteredItems<VirtualizedItem>())
  const [scrollElement, setScrollElement] = createSignal<HTMLDivElement | null>(null)

  const virtualizer = createVirtualizer({
    count: () => (props.open ? filteredItems().length : 0),
    getScrollElement: scrollElement,
    estimateSize: () => 32,
    overscan: 20,
    paddingStart: 4,
    paddingEnd: 4,
    scrollPaddingEnd: 4,
    scrollPaddingStart: 4,
  })

  createEffect(
    () => props.onVirtualizer,
    (onVirtualizer) => {
      onVirtualizer(virtualizer)
      return () => {
        onVirtualizer(null)
      }
    },
  )

  return (
    <Show when={filteredItems().length > 0}>
      <div
        role="presentation"
        ref={(el) => setScrollElement(el)}
        class="h-[min(22.5rem,var(--total-size))] max-h-(--available-height) overflow-auto overscroll-contain scroll-py-1"
        style={{ '--total-size': \`\${virtualizer.totalSize()}px\` }}
      >
        <div
          role="presentation"
          class="relative w-full"
          style={{ height: \`\${virtualizer.totalSize()}px\` }}
        >
          <For each={virtualizer.virtualItems}>
            {(virtualItem) => {
              const item = () => filteredItems()[virtualItem.index]
              return (
                <Show when={item()}>
                  {(resolvedItem) => (
                    <Combobox.Item
                      index={virtualItem.index}
                      data-index={virtualItem.index}
                      ref={virtualizer.measureElement}
                      value={resolvedItem()}
                      class="grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
                      aria-setsize={filteredItems().length}
                      aria-posinset={virtualItem.index + 1}
                      style={{
                        position: 'absolute',
                        top: '0px',
                        left: '0px',
                        width: '100%',
                        height: \`\${virtualItem.size}px\`,
                        transform: \`translateY(\${virtualItem.start}px)\`,
                      }}
                    >
                      <Combobox.ItemIndicator class="col-start-1">
                        <CheckIcon />
                      </Combobox.ItemIndicator>
                      <span class="col-start-2">{resolvedItem().name}</span>
                    </Combobox.Item>
                  )}
                </Show>
              )
            }}
          </For>
        </div>
      </div>
    </Show>
  )
}

function createVirtualizer(options: {
  count: () => number
  getScrollElement: () => HTMLDivElement | null
  estimateSize: () => number
  overscan?: number
  paddingStart?: number
  paddingEnd?: number
  scrollPaddingStart?: number
  scrollPaddingEnd?: number
}) {
  const [mounted, setMounted] = createSignal(false)
  const [virtualItems, setVirtualItems] = createStore<Array<VirtualItem>>([])
  const [totalSize, setTotalSize] = createSignal(0)
  let updating = false

  const sync = (v: Virtualizer<HTMLDivElement, HTMLElement>) => {
    setVirtualItems(reconcile(v.getVirtualItems(), 'index'))
    setTotalSize(v.getTotalSize())
  }

  const instance = new Virtualizer<HTMLDivElement, HTMLElement>({
    count: 0,
    getScrollElement: () => null,
    estimateSize: options.estimateSize,
    observeElementRect,
    observeElementOffset,
    scrollToFn: elementScroll,
  })

  createEffect(
    () => ({
      count: options.count(),
      scrollElement: mounted() ? options.getScrollElement() : null,
    }),
    ({ count, scrollElement }) => {
      updating = true
      instance.setOptions({
        ...options,
        count,
        getScrollElement: () => scrollElement,
        observeElementRect,
        observeElementOffset,
        scrollToFn: elementScroll,
        onChange: (v) => {
          if (!updating) {
            sync(v)
          }
        },
      })
      if (scrollElement) {
        instance._willUpdate()
      }
      updating = false
      sync(instance)
    },
  )

  onSettled(() => {
    const cleanup = instance._didMount()
    let active = true
    queueMicrotask(() => {
      if (active) {
        flush(() => setMounted(true))
      }
    })
    return () => {
      active = false
      cleanup()
    }
  })

  return {
    virtualItems,
    totalSize,
    count: options.count,
    measureElement: (el: HTMLElement) => instance.measureElement(el),
    scrollToIndex: instance.scrollToIndex.bind(instance),
  }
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
}

interface VirtualizedItem {
  id: string
  name: string
}

function getItemLabel(item: VirtualizedItem | null) {
  return item ? item.name : ''
}

const virtualizedItems: Array<VirtualizedItem> = Array.from({ length: 10_000 }, (_, index) => {
  const id = String(index + 1)
  const indexLabel = id.padStart(4, '0')
  return { id, name: \`Item \${indexLabel}\` }
})`,children:n(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Virtualizer,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  elementScroll,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  observeElementOffset,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  observeElementRect,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@tanstack/virtual-core'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { VirtualItem } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@tanstack/virtual-core'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  For,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  Show,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  createEffect,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  createMemo,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  createSignal,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  createStore,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  flush,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  onSettled,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  reconcile,</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> DemoVirtualizer</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> ReturnType</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1k5ro0">typeof</span><span class="__shiki_1zt9fc"> createVirtualizer></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> VirtualizedComboboxDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> virtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DemoVirtualizer</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      virtualized</span></span>
<span class="line"><span class="__shiki_29s5v0">      items</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualizedItems</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setOpen</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      itemToStringLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getItemLabel</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onItemHighlighted</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">, { </span><span class="__shiki_2c9pt5">reason</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">item </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1k5ro0"> !</span><span class="__shiki_1zt9fc">virtualizer) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> isStart</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> isEnd</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> index </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1zt9fc"> virtualizer.</span><span class="__shiki_27bdsv">count</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">-</span><span class="__shiki_1xjoh3"> 1</span></span>
<span class="line"><span class="__shiki_1k5ro0">        const</span><span class="__shiki_1xjoh3"> shouldScroll</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'none'</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1zt9fc"> (reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'keyboard'</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> (isStart </span><span class="__shiki_1k5ro0">||</span><span class="__shiki_1zt9fc"> isEnd))</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (shouldScroll) {</span></span>
<span class="line"><span class="__shiki_27bdsv">          queueMicrotask</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            virtualizer?.</span><span class="__shiki_27bdsv">scrollToIndex</span><span class="__shiki_1zt9fc">(index, { align: isEnd </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_141hbl"> 'start'</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_141hbl"> 'end'</span><span class="__shiki_1zt9fc"> })</span></span>
<span class="line"><span class="__shiki_1zt9fc">          })</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">label</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Search 10,000 items</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Input</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 focus:outline-2 focus:-outline-offset-1 focus:outline-neutral-950 dark:focus:outline-white dark:border-white dark:text-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">label</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"z-50 outline-none"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-(--anchor-width) max-w-(--available-width) border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-3 px-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                No items found.</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"p-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">VirtualizedList</span></span>
<span class="line"><span class="__shiki_29s5v0">                open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onVirtualizer</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">v</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  virtualizer </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> v</span></span>
<span class="line"><span class="__shiki_1zt9fc">                }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> VirtualizedList</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  open</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_27bdsv">  onVirtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">virtualizer</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> DemoVirtualizer</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span></span>
<span class="line"><span class="__shiki_1zt9fc">}) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> filteredItems</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">useFilteredItems</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualizedItem</span><span class="__shiki_1zt9fc">>())</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">scrollElement</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setScrollElement</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">HTMLDivElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> virtualizer</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createVirtualizer</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_27bdsv">    count</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (props.open </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_27bdsv"> filteredItems</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1zt9fc">),</span></span>
<span class="line"><span class="__shiki_1zt9fc">    getScrollElement: scrollElement,</span></span>
<span class="line"><span class="__shiki_27bdsv">    estimateSize</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> 32</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    overscan: </span><span class="__shiki_1xjoh3">20</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    paddingStart: </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    paddingEnd: </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    scrollPaddingEnd: </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    scrollPaddingStart: </span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  createEffect</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1zt9fc">    () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> props.onVirtualizer,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    (</span><span class="__shiki_2c9pt5">onVirtualizer</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">      onVirtualizer</span><span class="__shiki_1zt9fc">(virtualizer)</span></span>
<span class="line"><span class="__shiki_1k5ro0">      return</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">        onVirtualizer</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">filteredItems</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> ></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">        role</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"presentation"</span></span>
<span class="line"><span class="__shiki_29s5v0">        ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">el</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setScrollElement</span><span class="__shiki_1zt9fc">(el)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"h-[min(22.5rem,var(--total-size))] max-h-(--available-height) overflow-auto overscroll-contain scroll-py-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">        style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ </span><span class="__shiki_141hbl">'--total-size'</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">virtualizer</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">totalSize</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">}px\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">div</span></span>
<span class="line"><span class="__shiki_29s5v0">          role</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"presentation"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative w-full"</span></span>
<span class="line"><span class="__shiki_29s5v0">          style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ height: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">virtualizer</span><span class="__shiki_141hbl">.</span><span class="__shiki_27bdsv">totalSize</span><span class="__shiki_141hbl">()</span><span class="__shiki_141hbl">}px\`</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualizer.virtualItems</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">virtualItem</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">              const</span><span class="__shiki_27bdsv"> item</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> filteredItems</span><span class="__shiki_1zt9fc">()[virtualItem.index]</span></span>
<span class="line"><span class="__shiki_1k5ro0">              return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">item</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">resolvedItem</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span></span>
<span class="line"><span class="__shiki_29s5v0">                      index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualItem.index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      data-index</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualItem.index</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      ref</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualizer.measureElement</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">resolvedItem</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-setsize</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">filteredItems</span><span class="__shiki_1zt9fc">().</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      aria-posinset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">virtualItem.index </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        position: </span><span class="__shiki_141hbl">'absolute'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        top: </span><span class="__shiki_141hbl">'0px'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        left: </span><span class="__shiki_141hbl">'0px'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        width: </span><span class="__shiki_141hbl">'100%'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        height: </span><span class="__shiki_141hbl">\`\${</span><span class="__shiki_1zt9fc">virtualItem</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">size</span><span class="__shiki_141hbl">}px\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        transform: </span><span class="__shiki_141hbl">\`translateY(\${</span><span class="__shiki_1zt9fc">virtualItem</span><span class="__shiki_141hbl">.</span><span class="__shiki_1zt9fc">start</span><span class="__shiki_141hbl">}px)\`</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">resolvedItem</span><span class="__shiki_1zt9fc">().name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span></span>
<span class="line"><span class="__shiki_1zt9fc">            }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> createVirtualizer</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">options</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">  count</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_27bdsv">  getScrollElement</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_11u7pd"> HTMLDivElement</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span></span>
<span class="line"><span class="__shiki_27bdsv">  estimateSize</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_2c9pt5">  overscan</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_2c9pt5">  paddingStart</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_2c9pt5">  paddingEnd</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_2c9pt5">  scrollPaddingStart</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_2c9pt5">  scrollPaddingEnd</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1xjoh3"> number</span></span>
<span class="line"><span class="__shiki_1zt9fc">}) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">mounted</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setMounted</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">virtualItems</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setVirtualItems</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createStore</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualItem</span><span class="__shiki_1zt9fc">>>([])</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">totalSize</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setTotalSize</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  let</span><span class="__shiki_1zt9fc"> updating </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> false</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> sync</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">v</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Virtualizer</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">HTMLDivElement</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">HTMLElement</span><span class="__shiki_1zt9fc">>) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setVirtualItems</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">reconcile</span><span class="__shiki_1zt9fc">(v.</span><span class="__shiki_27bdsv">getVirtualItems</span><span class="__shiki_1zt9fc">(), </span><span class="__shiki_141hbl">'index'</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_27bdsv">    setTotalSize</span><span class="__shiki_1zt9fc">(v.</span><span class="__shiki_27bdsv">getTotalSize</span><span class="__shiki_1zt9fc">())</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> instance</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> new</span><span class="__shiki_27bdsv"> Virtualizer</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">HTMLDivElement</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">HTMLElement</span><span class="__shiki_1zt9fc">>({</span></span>
<span class="line"><span class="__shiki_1zt9fc">    count: </span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_27bdsv">    getScrollElement</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    estimateSize: options.estimateSize,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    observeElementRect,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    observeElementOffset,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    scrollToFn: elementScroll,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  createEffect</span><span class="__shiki_1zt9fc">(</span></span>
<span class="line"><span class="__shiki_1zt9fc">    () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> ({</span></span>
<span class="line"><span class="__shiki_1zt9fc">      count: options.</span><span class="__shiki_27bdsv">count</span><span class="__shiki_1zt9fc">(),</span></span>
<span class="line"><span class="__shiki_1zt9fc">      scrollElement: </span><span class="__shiki_27bdsv">mounted</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> options.</span><span class="__shiki_27bdsv">getScrollElement</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ({ </span><span class="__shiki_2c9pt5">count</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">scrollElement</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      updating </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> true</span></span>
<span class="line"><span class="__shiki_1zt9fc">      instance.</span><span class="__shiki_27bdsv">setOptions</span><span class="__shiki_1zt9fc">({</span></span>
<span class="line"><span class="__shiki_1k5ro0">        ...</span><span class="__shiki_1zt9fc">options,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        count,</span></span>
<span class="line"><span class="__shiki_27bdsv">        getScrollElement</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> scrollElement,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        observeElementRect,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        observeElementOffset,</span></span>
<span class="line"><span class="__shiki_1zt9fc">        scrollToFn: elementScroll,</span></span>
<span class="line"><span class="__shiki_27bdsv">        onChange</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">v</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">          if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">updating) {</span></span>
<span class="line"><span class="__shiki_27bdsv">            sync</span><span class="__shiki_1zt9fc">(v)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span></span>
<span class="line"><span class="__shiki_1zt9fc">        },</span></span>
<span class="line"><span class="__shiki_1zt9fc">      })</span></span>
<span class="line"><span class="__shiki_1k5ro0">      if</span><span class="__shiki_1zt9fc"> (scrollElement) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">        instance.</span><span class="__shiki_27bdsv">_willUpdate</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      updating </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> false</span></span>
<span class="line"><span class="__shiki_27bdsv">      sync</span><span class="__shiki_1zt9fc">(instance)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  onSettled</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> cleanup</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> instance.</span><span class="__shiki_27bdsv">_didMount</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">    let</span><span class="__shiki_1zt9fc"> active </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> true</span></span>
<span class="line"><span class="__shiki_27bdsv">    queueMicrotask</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">      if</span><span class="__shiki_1zt9fc"> (active) {</span></span>
<span class="line"><span class="__shiki_27bdsv">        flush</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setMounted</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">))</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span></span>
<span class="line"><span class="__shiki_1zt9fc">    })</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      active </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1xjoh3"> false</span></span>
<span class="line"><span class="__shiki_27bdsv">      cleanup</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    virtualItems,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    totalSize,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    count: options.count,</span></span>
<span class="line"><span class="__shiki_27bdsv">    measureElement</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">el</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> HTMLElement</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> instance.</span><span class="__shiki_27bdsv">measureElement</span><span class="__shiki_1zt9fc">(el),</span></span>
<span class="line"><span class="__shiki_1zt9fc">    scrollToIndex: instance.scrollToIndex.</span><span class="__shiki_27bdsv">bind</span><span class="__shiki_1zt9fc">(instance),</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> VirtualizedItem</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  name</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> getItemLabel</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> VirtualizedItem</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> item </span><span class="__shiki_1k5ro0">?</span><span class="__shiki_1zt9fc"> item.name </span><span class="__shiki_1k5ro0">:</span><span class="__shiki_141hbl"> ''</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> virtualizedItems</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">VirtualizedItem</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Array.</span><span class="__shiki_27bdsv">from</span><span class="__shiki_1zt9fc">({ length: </span><span class="__shiki_1xjoh3">10_000</span><span class="__shiki_1zt9fc"> }, (</span><span class="__shiki_2c9pt5">_</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">index</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> id</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> String</span><span class="__shiki_1zt9fc">(index </span><span class="__shiki_1k5ro0">+</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1xjoh3"> indexLabel</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> id.</span><span class="__shiki_27bdsv">padStart</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">4</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'0'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> { id, name: </span><span class="__shiki_141hbl">\`Item \${</span><span class="__shiki_1zt9fc">indexLabel</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1zt9fc"> }</span></span>
<span class="line"><span class="__shiki_1zt9fc">})</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,n(a.h4,{id:`when-to-virtualize`,children:`When to virtualize`}),`
`,e(a.p,{children:[`Because SolidJS uses fine-grained reactivity and `,n(a.code,{children:`<Combobox.List>`}),` keys rows by item reference, unchanged rows do not re-render as you type—you do not need `,n(a.code,{children:`React.memo`}),`-style item wrappers. For datasets up to roughly 1,000 items, keeping item object references stable (for example, with `,n(a.code,{children:`createMemo`}),` when deriving arrays or calling `,n(a.code,{children:`Combobox.createItems`}),`) is usually enough. Once initial mount cost becomes noticeable, enable `,n(a.code,{children:`virtualized`}),` so only visible rows are mounted.`]}),`
`,n(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,n(a.h3,{id:`root`,children:`Root`}),`
`,n($.Root,{}),`
`,n(a.h3,{id:`value`,children:`Value`}),`
`,n($.Value,{}),`
`,n(a.h3,{id:`icon`,children:`Icon`}),`
`,n($.Icon,{}),`
`,n(a.h3,{id:`input`,children:`Input`}),`
`,n($.Input,{}),`
`,n(a.h3,{id:`input-group`,children:`InputGroup`}),`
`,n($.InputGroup,{}),`
`,n(a.h3,{id:`clear`,children:`Clear`}),`
`,n($.Clear,{}),`
`,n(a.h3,{id:`trigger`,children:`Trigger`}),`
`,n($.Trigger,{}),`
`,n(a.h3,{id:`chips`,children:`Chips`}),`
`,n($.Chips,{}),`
`,n(a.h3,{id:`chip`,children:`Chip`}),`
`,n($.Chip,{}),`
`,n(a.h3,{id:`chip-remove`,children:`ChipRemove`}),`
`,n($.ChipRemove,{}),`
`,n(a.h3,{id:`list`,children:`List`}),`
`,n($.List,{}),`
`,n(a.h3,{id:`portal`,children:`Portal`}),`
`,n($.Portal,{}),`
`,n(a.h3,{id:`backdrop`,children:`Backdrop`}),`
`,n($.Backdrop,{}),`
`,n(a.h3,{id:`positioner`,children:`Positioner`}),`
`,n($.Positioner,{}),`
`,n(a.h3,{id:`popup`,children:`Popup`}),`
`,n($.Popup,{}),`
`,n(a.h3,{id:`arrow`,children:`Arrow`}),`
`,n($.Arrow,{}),`
`,n(a.h3,{id:`status`,children:`Status`}),`
`,n($.Status,{}),`
`,n(a.h3,{id:`empty`,children:`Empty`}),`
`,n($.Empty,{}),`
`,n(a.h3,{id:`collection`,children:`Collection`}),`
`,n($.Collection,{}),`
`,n(a.h3,{id:`row`,children:`Row`}),`
`,n($.Row,{}),`
`,n(a.h3,{id:`item`,children:`Item`}),`
`,n($.Item,{}),`
`,n(a.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,n($.ItemIndicator,{}),`
`,n(a.h3,{id:`group`,children:`Group`}),`
`,n($.Group,{}),`
`,n(a.h3,{id:`group-label`,children:`GroupLabel`}),`
`,n($.GroupLabel,{}),`
`,n(a.h3,{id:`separator`,children:`Separator`}),`
`,n($.Separator,{}),`
`,n(a.h3,{id:`label`,children:`Label`}),`
`,n($.Label,{}),`
`,n(a.h2,{id:`use-filter`,children:`useFilter`}),`
`,n($.useFilter,{}),`
`,n(a.h2,{id:`create-items`,children:`createItems`}),`
`,n($.createItems,{}),`
`,n(a.h2,{id:`use-filtered-items`,children:`useFilteredItems`}),`
`,n($.useFilteredItems,{})]})}function Sn(e={}){let{wrapper:t}=Object.assign({},r(),e.components);return t?n(t,Object.assign({},e,{children:n(xn,e)})):xn(e)}function Cn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var wn=e=>n(Sn,Object.assign({frontmatter:En,headings:Dn,routePath:`/components/combobox`,path:`components/combobox/index`},e)),Tn={info:{title:`Combobox`,description:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`,section:`Components`},metadata:{title:`Combobox — @subf/ui`,description:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`,meta:[{property:`og:title`,content:`Combobox — @subf/ui`},{property:`og:description`,content:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`},{property:`og:url`,content:`https://ui.subf.dev/components/combobox`},{name:`twitter:title`,content:`Combobox — @subf/ui`},{name:`twitter:description`,content:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/combobox`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/combobox`},{rel:`alternate`,href:`/preview/fix-foundations-and-concrete-defects/components/combobox.md`}]}},En={title:`Combobox`,description:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`,section:`Components`,package:`@subf/ui/combobox`,baseUi:`https://base-ui.com/react/components/combobox`},Dn=[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Item values`,slug:`item-values`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Typed wrapper component`,slug:`typed-wrapper-component`},{depth:3,text:`Value selection with IDs`,slug:`value-selection-with-i-ds`},{depth:3,text:`Multiple select`,slug:`multiple-select`},{depth:3,text:`Grouped`,slug:`grouped`},{depth:3,text:`Async search (single)`,slug:`async-search-single`},{depth:3,text:`Async search (multiple)`,slug:`async-search-multiple`},{depth:3,text:`Virtualized`,slug:`virtualized`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`InputGroup`,slug:`input-group`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Chips`,slug:`chips`},{depth:3,text:`Chip`,slug:`chip`},{depth:3,text:`ChipRemove`,slug:`chip-remove`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Status`,slug:`status`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`Collection`,slug:`collection`},{depth:3,text:`Row`,slug:`row`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`GroupLabel`,slug:`group-label`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Label`,slug:`label`},{depth:2,text:`useFilter`,slug:`use-filter`},{depth:2,text:`createItems`,slug:`create-items`},{depth:2,text:`useFilteredItems`,slug:`use-filtered-items`}];export{wn as default,En as frontmatter,Dn as headings,Tn as route};