import{$ as e,D as t,I as n,M as r,Ot as i,U as a,X as o,Y as s,at as c,g as l,h as u,j as d,ot as f,p,q as m,w as h,z as g}from"./base-CtiRzem-.js";import{i as _,n as v,r as y,t as b}from"./mdx-cVbaT4iO.js";import{t as x}from"./createTypes-BAt7aK4R.js";import{t as S}from"./button-behavior-B7VzTS-w.js";import{t as C}from"./event-details-bAch4_7V.js";import{t as w}from"./events-BWBjnaDp.js";import{o as T,s as ee}from"./form-reset-PDBNSGVf.js";import{C as E,S as D,_ as O,a as k,c as A,d as j,f as M,g as te,h as ne,i as re,l as ie,m as ae,n as N,o as P,p as oe,r as se,s as F,t as I,u as L,v as R,w as z,x as ce,y as le}from"./ComboboxEmpty-BNKQsRYA.js";import{t as B}from"./transition-status-DPZFcWue.js";import{t as V}from"./utils-DVz5acw5.js";import{t as ue}from"./create-context-provider-BfYNfVM-.js";import{n as H}from"./direction-context-F__om4HR.js";import{i as U}from"./filter-DpI0QPNY.js";var de=g(`<button>`);function W(r){let a=z(),l=T(),[h,g]=e(),[_,v]=e(!1),y=o(()=>a.disabled()||!!r.disabled),b=o(()=>R(a)),x=o(()=>O()),E=o(()=>!a.hasSelectedValue()),D=ee(y,h);s(h,e=>(a.setTriggerElement(e),()=>{i(a.triggerElement)===e&&a.setTriggerElement(void 0)}));let k=S({nativeButton:()=>r.nativeButton??(r.render===void 0||r.render===`button`),disabled:()=>y(),focusableWhenDisabled:()=>!1,tabIndex:()=>(typeof r.tabindex==`boolean`?void 0:r.tabindex)??(a.inputElement()&&!a.inputInsidePopup()?-1:0),type:()=>r.type===`submit`||r.type===`reset`||r.type===`button`?r.type:void 0}),A=()=>({...l.state(),open:a.open(),disabled:y(),popupSide:b(),listEmpty:x(),readOnly:a.readOnly(),placeholder:E()}),j=f(r,`render`,`nativeButton`,`disabled`,`class`,`style`,`ref`,`onClick`,`onMouseDown`,`onMouseUp`,`onKeyDown`,`onKeyUp`,`onFocus`,`onBlur`);return m(e=>{if(typeof r.render==`function`)return i(()=>r.render(e,A()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(de);return n(t,e,!1),d(),t},c({get type(){return k.type()},get disabled(){return k.disabled()},get"aria-disabled"(){return k.ariaDisabled()},get role(){return k.role()},get tabindex(){return k.tabIndex()},get"aria-haspopup"(){return t(()=>!!a.inputInsidePopup())()?`dialog`:a.grid()?`grid`:`listbox`},get"aria-expanded"(){return a.open()?`true`:`false`},get"aria-controls"(){return t(()=>!!a.open())()?t(()=>!!a.inputInsidePopup())()?a.popupId():a.listId():void 0},get"aria-labelledby"(){return a.labelId()},get"aria-readonly"(){return a.readOnly()?`true`:void 0},get"data-popup-open"(){return a.open()?``:void 0},get"data-pressed"(){return _()?``:void 0},get"data-disabled"(){return y()?``:void 0},get"data-readonly"(){return a.readOnly()?``:void 0},get"data-popup-side"(){return b()??void 0},get"data-required"(){return a.required()?``:void 0},get"data-valid"(){return l.valid()===!0?``:void 0},get"data-invalid"(){return l.valid()===!1?``:void 0},get"data-touched"(){return l.touched()?``:void 0},get"data-dirty"(){return l.dirty()?``:void 0},get"data-filled"(){return l.filled()?``:void 0},get"data-focused"(){return l.focused()?``:void 0},get"data-list-empty"(){return x()?``:void 0},get"data-placeholder"(){return a.selectionMode()!==`none`&&E()?``:void 0}},j,{ref:[r.ref,e=>g(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(A()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(A()):r.style},get onMouseDown(){return w(r.onMouseDown,e=>{v(!0),i(a.inputInsidePopup)||e.preventDefault()})},get onMouseUp(){return w(r.onMouseUp,()=>{v(!1)})},get onClick(){return w(r.onClick,e=>{k.handleClick(e,e=>{if(i(y)||i(a.readOnly))return;let t=!i(a.open);a.setOpen(t,C(`trigger-press`,e,e.currentTarget)),t&&!i(a.inputInsidePopup)&&i(a.inputElement)?.focus()})})},get onKeyDown(){return w(r.onKeyDown,e=>{k.handleKeyDown(e),i(y)||i(a.readOnly)||(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),a.setOpen(!0,C(`list-navigation`,e,e.currentTarget)))})},get onKeyUp(){return w(r.onKeyUp,e=>{k.handleKeyUp(e)})},get onFocus(){return w(r.onFocus,()=>{D(!0)})},get onBlur(){return w(r.onBlur,()=>{v(!1),D(!1)})}}))}function fe(e){return e?!!e.closest(`button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])`):!1}function G(e,t,n,r){if(e.baseUIHandlerPrevented)return;let a=e.currentTarget,o=e.target instanceof Element?e.target:null;o&&a&&!a.contains(o)||(o===a||!r?.(o)&&!fe(o))&&(e.preventDefault(),n||(i(t.inputElement)?.focus(),i(t.openOnInputClick)&&t.setOpen(!0,C(`input-press`,e))))}var pe=g(`<div>`);function K(r){let a=z(),l=T(),[h,g]=e(),[_,v]=e(!1),y=o(()=>R(a)),b=o(()=>O()),x=o(()=>!a.hasSelectedValue());s(h,e=>(a.setInputGroupElement(e),()=>{i(a.inputGroupElement)===e&&a.setInputGroupElement(void 0)}));let S=()=>({...l.state(),open:a.open(),disabled:a.disabled(),readOnly:a.readOnly(),popupSide:y(),listEmpty:b(),placeholder:x()}),C=f(r,`render`,`class`,`style`,`ref`,`onMouseDown`,`onMouseUp`);return m(e=>{if(typeof r.render==`function`)return i(()=>r.render(e,S()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(pe);return n(t,e,!1),d(),t},c({get"data-popup-open"(){return a.open()?``:void 0},get"data-pressed"(){return _()?``:void 0},get"data-disabled"(){return a.disabled()?``:void 0},get"data-readonly"(){return a.readOnly()?``:void 0},get"data-popup-side"(){return y()??void 0},get"data-valid"(){return l.valid()===!0?``:void 0},get"data-invalid"(){return l.valid()===!1?``:void 0},get"data-touched"(){return l.touched()?``:void 0},get"data-dirty"(){return l.dirty()?``:void 0},get"data-filled"(){return l.filled()?``:void 0},get"data-focused"(){return a.inputFocused()||l.focused()?``:void 0},get"data-list-empty"(){return b()?``:void 0},get"data-placeholder"(){return a.selectionMode()!==`none`&&x()?``:void 0}},C,{ref:[r.ref,e=>g(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(S()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(S()):r.style},get onMouseDown(){return w(r.onMouseDown,e=>{v(!0),G(e,a,i(a.disabled))})},get onMouseUp(){return w(r.onMouseUp,()=>{v(!1)})}}))}var me=g(`<button>`);function q(r){let a=z(),[l,h]=e(),g=o(()=>a.disabled()||!!r.disabled),_=o(()=>a.selectionMode()===`none`?a.inputValue()!==``:a.hasSelectedValue()||a.inputValue()!==``),v=B({open:_});s(l,e=>{if(a.setClearElement(e),!e)return;let t=v.registerElement(e);return()=>{t(),i(a.clearElement)===e&&a.setClearElement(void 0)}});let y=S({nativeButton:()=>r.nativeButton??(r.render===void 0||r.render===`button`),disabled:()=>g()||a.readOnly(),focusableWhenDisabled:()=>!1,tabIndex:()=>typeof r.tabindex==`boolean`?-1:r.tabindex??-1,type:()=>r.type===`submit`||r.type===`reset`||r.type===`button`?r.type:void 0}),b=()=>({open:a.open(),disabled:g(),visible:_(),transitionStatus:v.transitionStatus()}),x=f(r,`render`,`nativeButton`,`disabled`,`keepMounted`,`class`,`style`,`ref`,`onClick`,`onMouseDown`,`onKeyDown`,`onKeyUp`),C=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,b()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(me);return n(t,e,!1),d(),t};return t(()=>t(()=>!!(r.keepMounted||v.mounted()))()?m(C,c({get type(){return y.type()},get disabled(){return y.disabled()},get"aria-disabled"(){return y.ariaDisabled()},get role(){return y.role()},get tabindex(){return y.tabIndex()},get"aria-hidden"(){return _()?void 0:`true`},get"data-popup-open"(){return a.open()?``:void 0},get"data-disabled"(){return g()?``:void 0},get"data-visible"(){return _()?``:void 0},get"data-starting-style"(){return v.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return v.transitionStatus()===`ending`?``:void 0}},x,{ref:[r.ref,e=>h(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(b()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(b()):r.style},get onMouseDown(){return w(r.onMouseDown,e=>{e.preventDefault()})},get onClick(){return w(r.onClick,e=>{y.handleClick(e,e=>{a.handleClear(e)})})},get onKeyDown(){return w(r.onKeyDown,e=>{y.handleKeyDown(e)})},get onKeyUp(){return w(r.onKeyUp,e=>{y.handleKeyUp(e)})}})):void 0)}function J(e){let t=f(e,`multiple`,`defaultValue`,`value`,`onValueChange`,`autoComplete`);return m(ce,c(t,{get selectionMode(){return e.multiple?`multiple`:`single`},get selectedValue(){return e.value},get defaultSelectedValue(){return e.defaultValue},get onSelectedValueChange(){return e.onValueChange},get formAutoComplete(){return e.autoComplete}}))}function he(e){let n=z();return t(()=>{let t=e.children,r=n.selectedValue();return typeof t==`function`?t(r):t??(!n.hasSelectedValue()&&e.placeholder!==void 0&&e.placeholder!==null&&!n.hasNullItemLabel()?e.placeholder:n.multiple()&&Array.isArray(r)?D(r,n.storeItems(),n.itemToStringLabel(),n.isItemEqualToValue()):E(r,n.storeItems(),n.itemToStringLabel(),n.isItemEqualToValue()))})}var ge=g(`<span>`);function Y(r){let a=se(),[o,l]=e(),h=B({open:a.selected});s(o,e=>{if(e)return h.registerElement(e)});let g=()=>({selected:a.selected(),transitionStatus:h.transitionStatus()}),_=f(r,`render`,`keepMounted`,`class`,`style`,`ref`),v=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,g()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(ge);return n(t,e,!1),d(),t};return t(()=>t(()=>!!(r.keepMounted||h.mounted()))()?m(v,c({"aria-hidden":`true`,get"data-selected"(){return a.selected()?``:void 0},get"data-starting-style"(){return h.transitionStatus()===`starting`?``:void 0},get"data-ending-style"(){return h.transitionStatus()===`ending`?``:void 0}},_,{ref:[r.ref,e=>l(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(g()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(g()):r.style}})):void 0)}var _e=g(`<div>`);function ve(r){let a=z(),[o,l]=e(),h={current:[]},g=()=>{h.current.sort((e,t)=>{if(!e||!t||e===t)return 0;let n=e.compareDocumentPosition(t);return n&Node.DOCUMENT_POSITION_FOLLOWING?-1:n&Node.DOCUMENT_POSITION_PRECEDING?1:0})},_=e=>(h.current.includes(e)||(h.current.push(e),g()),()=>{h.current=h.current.filter(t=>t!==e)}),v=e=>h.current.indexOf(e);s(o,e=>(a.setChipsElement(e),()=>{i(a.chipsElement)===e&&a.setChipsElement(void 0)}));let y=f(r,`render`,`class`,`style`,`ref`,`onMouseDown`),b=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,V));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(_e);return n(t,e,!1),d(),t};return m(oe,{value:{chipsRef:h,registerChip:_,getChipIndex:v},get children(){return m(b,c({get role(){return a.hasSelectionChips()?`toolbar`:void 0}},y,{ref:[r.ref,e=>l(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(V):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(V):r.style},get onMouseDown(){return w(r.onMouseDown,e=>{G(e,a,i(a.disabled))})}}))}})}var[ye,be,xe]=ue(`ComboboxChip`),Se=g(`<div>`);function Ce(r){let a=z(),o=ae(),l=H(),[h,g]=e();s(h,e=>{if(e&&o)return o.registerChip(e)});let _=()=>{let e=h();return e&&o?o.getChipIndex(e):-1};function v(e){let t=_(),n=t,[r,s]=ne(l()),c=o?.chipsRef.current??[];if(e.key===r)e.preventDefault(),n=t>0?t-1:void 0;else if(e.key===s)e.preventDefault(),n=t<c.length-1?t+1:void 0;else if(e.key===`Backspace`||e.key===`Delete`){let r=Array.isArray(i(a.selectedValue))?i(a.selectedValue):[];n=te(t,r.length),e.preventDefault(),e.stopPropagation(),a.setActiveIndex(null,`keyboard`,e),a.setSelectedValue(r.filter((e,n)=>n!==t),C(`none`,e))}else e.key===`Enter`||e.key===` `?(e.preventDefault(),e.stopPropagation(),n=void 0):e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),e.stopPropagation(),a.setOpen(!0,C(`list-navigation`,e)),n=void 0):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||(n=void 0);return n}let y=()=>({disabled:a.disabled()}),b=f(r,`render`,`class`,`style`,`ref`,`onKeyDown`,`onMouseDown`),x=e=>{if(typeof r.render==`function`)return i(()=>r.render(e,y()));if(typeof r.render==`string`){let t=p(()=>r.render);return m(t,e)}var t=u(Se);return n(t,e,!1),d(),t};return m(ye,{value:{index:_},get children(){return m(x,c({get tabindex(){return r.tabindex??-1},get"aria-disabled"(){return a.disabled()?`true`:void 0},get"aria-readonly"(){return a.readOnly()?`true`:void 0}},b,{ref:[r.ref,e=>g(e)],get class(){return t(()=>typeof r.class==`function`)()?r.class(y()):r.class},get style(){return t(()=>typeof r.style==`function`)()?r.style(y()):r.style},get onMouseDown(){return w(r.onMouseDown,()=>{})},get onKeyDown(){return w(r.onKeyDown,e=>{if(e.target!==e.currentTarget||i(a.disabled)||i(a.readOnly))return;let t=v(e);t===void 0?i(a.inputElement)?.focus():queueMicrotask(()=>{let e=o?.chipsRef.current[t];e?e.focus():i(a.inputElement)?.focus()})})}}))}})}var we=g(`<button>`);function Te(e){let r=z(),a=be(),s=o(()=>r.disabled()||!!e.disabled),l=S({nativeButton:()=>e.nativeButton??(e.render===void 0||e.render===`button`),disabled:()=>s()||r.readOnly(),focusableWhenDisabled:()=>!0,tabIndex:()=>typeof e.tabindex==`boolean`?-1:e.tabindex??-1,type:()=>e.type===`submit`||e.type===`reset`||e.type===`button`?e.type:void 0});function h(e){let t=C(`chip-remove-press`,e),n=a.index(),o=Array.isArray(i(r.selectedValue))?i(r.selectedValue):[],s=o[n],c=i(r.activeIndex);if(c!=null){let t=i(r.items).map(e=>e.value),n=U(t,s,i(r.isItemEqualToValue));n!==-1&&c===n&&r.setActiveIndex(null,e instanceof KeyboardEvent?`keyboard`:`pointer`,e)}return r.setSelectedValue(o.filter((e,t)=>t!==n),t),i(r.inputElement)?.focus(),t}let g=()=>({disabled:s()}),_=f(e,`render`,`nativeButton`,`disabled`,`tabindex`,`class`,`style`,`onMouseDown`,`onClick`,`onKeyDown`,`onKeyUp`);return m(t=>{if(typeof e.render==`function`)return i(()=>e.render(t,g()));if(typeof e.render==`string`){let n=p(()=>e.render);return m(n,t)}var r=u(we);return n(r,t,!1),d(),r},c({get type(){return l.type()},get disabled(){return l.disabled()},get"aria-disabled"(){return l.ariaDisabled()},get role(){return l.role()},get tabindex(){return l.tabIndex()}},_,{get class(){return t(()=>typeof e.class==`function`)()?e.class(g()):e.class},get style(){return t(()=>typeof e.style==`function`)()?e.style(g()):e.style},get onMouseDown(){return w(e.onMouseDown,e=>{e.preventDefault()})},get onClick(){return w(e.onClick,e=>{l.handleClick(e,e=>{h(e).isPropagationAllowed||e.stopPropagation()})})},get onKeyDown(){return w(e.onKeyDown,e=>{l.handleKeyDown(e),i(s)||i(r.readOnly)||e.key!==`Enter`&&e.key!==` `||h(e).isPropagationAllowed||(e.preventDefault(),e.stopPropagation())})},get onKeyUp(){return w(e.onKeyUp,e=>{l.handleKeyUp(e)})}}))}var Ee=g(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),De=g(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-basic-fruit>Choose a fruit</label><!$><!/>`),Oe=g(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No fruits found.`),ke=g(`<span class=col-start-2>`),Ae=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),je=g(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),Me=g(`<svg><path d="M12 6H4l4 4.5z">`);function Ne(){return m(J,{items:Le,get children(){return[(()=>{var e=u(De),t=e.firstChild.nextSibling,[n,r]=l(t.nextSibling);return h(e,m(K,{class:`relative h-8 w-56 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[m(M,{placeholder:`e.g. Apple`,id:`combobox-basic-fruit`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=u(Ee),t=e.firstChild,[n,r]=l(t.nextSibling),i=n.nextSibling,[a,o]=l(i.nextSibling);return h(e,m(q,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return m(Fe,{})}}),n,r),h(e,m(W,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return m(Ie,{})}}),a,o),e})()]}}),n,r),e})(),m(A,{get children(){return m(F,{class:`z-50 outline-none`,sideOffset:4,get children(){return m(P,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(I,{get children(){return u(Oe)}}),m(L,{class:`max-h-[min(22.5rem,var(--available-height))] overflow-y-auto overscroll-contain py-1 scroll-py-1 outline-0 data-[empty]:p-0`,children:e=>m(N,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,get children(){return[m(Y,{class:`col-start-1`,get children(){return m(Pe,{})}}),(()=>{var t=u(ke);return h(t,r(()=>e.label)),t})()]}})})]}})}})}})]}})}function Pe(e){var t=u(Ae);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function Fe(e){var t=u(je);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}function Ie(e){var t=u(Me);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}var Le=[{label:`Apple`,value:`apple`},{label:`Banana`,value:`banana`},{label:`Orange`,value:`orange`},{label:`Pineapple`,value:`pineapple`},{label:`Grape`,value:`grape`},{label:`Mango`,value:`mango`},{label:`Strawberry`,value:`strawberry`},{label:`Blueberry`,value:`blueberry`},{label:`Raspberry`,value:`raspberry`},{label:`Blackberry`,value:`blackberry`},{label:`Cherry`,value:`cherry`},{label:`Peach`,value:`peach`},{label:`Pear`,value:`pear`},{label:`Plum`,value:`plum`},{label:`Kiwi`,value:`kiwi`},{label:`Watermelon`,value:`watermelon`},{label:`Cantaloupe`,value:`cantaloupe`},{label:`Honeydew`,value:`honeydew`},{label:`Papaya`,value:`papaya`},{label:`Guava`,value:`guava`},{label:`Lychee`,value:`lychee`},{label:`Pomegranate`,value:`pomegranate`},{label:`Apricot`,value:`apricot`},{label:`Grapefruit`,value:`grapefruit`},{label:`Passionfruit`,value:`passionfruit`}],Re=g(`<div class="max-w-md flex flex-col gap-1"><label class="flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"for=combobox-multiple-langs>Programming languages</label><!$><!/>`),ze=g(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No languages found.`),Be=g(`<span class=col-start-2>`),Ve=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),He=g(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`);function Ue(){return m(J,{items:Ke,multiple:!0,get children(){return[(()=>{var e=u(Re),n=e.firstChild.nextSibling,[r,i]=l(n.nextSibling);return h(e,m(K,{class:`flex min-h-8 w-64 cursor-text flex-wrap items-center gap-0.5 border border-neutral-950 bg-white dark:bg-neutral-950 px-2 py-1 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white has-[button]:px-1 dark:border-white min-[32rem]:w-[22rem]`,get children(){return m(he,{children:e=>m(ve,{class:`flex w-full flex-wrap items-center gap-1`,get"aria-label"(){return e.length>0?`Selected languages`:void 0},get children(){return[m(a,{each:e,children:e=>m(Ce,{class:`group flex min-h-[calc(1.5rem-2px)] cursor-default items-center gap-1 overflow-hidden bg-neutral-100 py-0 pr-[0.2rem] pl-[0.4rem] text-sm leading-none text-neutral-950 outline-none focus-within:bg-neutral-950 focus-within:text-white [@media(hover:hover)]:data-[highlighted]:bg-neutral-950 [@media(hover:hover)]:data-[highlighted]:text-white dark:bg-neutral-800 dark:text-white dark:focus-within:bg-white dark:focus-within:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:bg-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950`,get"aria-label"(){return e.value},"aria-description":`Press Backspace or Delete to remove`,get children(){return[t(()=>e.value),m(Te,{class:`flex size-4 items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-neutral-200 group-focus-within:hover:bg-neutral-700 dark:hover:bg-neutral-700 dark:group-focus-within:hover:bg-neutral-200`,get"aria-label"(){return`Remove ${e.value}`},get children(){return m(Ge,{})}})]}})}),m(M,{id:`combobox-multiple-langs`,get placeholder(){return e.length>0?``:`e.g. TypeScript`},get"aria-description"(){return t(()=>e.length>0)()?`${e.length} selected. From the start of the input, press Left Arrow to focus the selected items`:void 0},class:`h-[calc(1.5rem-2px)] min-w-12 flex-1 border-0 bg-white p-0 text-sm any-pointer-coarse:text-base dark:bg-neutral-950 font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`})]}})})}}),r,i),e})(),m(A,{get children(){return m(F,{class:`z-50 outline-none`,sideOffset:4,get children(){return m(P,{class:`w-[var(--anchor-width)] max-h-[min(var(--available-height),24.5rem)] max-w-[var(--available-width)] origin-[var(--transform-origin)] overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(I,{get children(){return u(ze)}}),m(L,{children:e=>m(N,{class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[selected]:relative data-[selected]:z-0 data-[selected]:text-neutral-950 data-[selected]:before:content-[''] data-[selected]:before:absolute data-[selected]:before:inset-0 data-[selected]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-white [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-950 dark:data-[selected]:text-white dark:[@media(hover:hover)]:data-[highlighted]:text-neutral-950 dark:[@media(hover:hover)]:data-[highlighted]:before:bg-white`,value:e,get children(){return[m(Y,{class:`col-start-1`,get children(){return m(We,{})}}),(()=>{var t=u(Be);return h(t,r(()=>e.value)),t})()]}})})]}})}})}})]}})}function We(e){var t=u(Ve);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function Ge(e){var t=u(He);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}var Ke=[{id:`js`,value:`JavaScript`},{id:`ts`,value:`TypeScript`},{id:`py`,value:`Python`},{id:`java`,value:`Java`},{id:`cpp`,value:`C++`},{id:`cs`,value:`C#`},{id:`php`,value:`PHP`},{id:`ruby`,value:`Ruby`},{id:`go`,value:`Go`},{id:`rust`,value:`Rust`},{id:`swift`,value:`Swift`}],qe=g(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),Je=g(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-grouped-produce>Select produce</label><!$><!/>`),Ye=g(`<div class="py-4 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">No produce found.`),Xe=g(`<span class=col-start-2>`),Ze=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),Qe=g(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),$e=g(`<svg><path d="M12 6H4l4 4.5z">`);function et(){return m(J,{items:ot,get children(){return[(()=>{var e=u(Je),t=e.firstChild.nextSibling,[n,r]=l(t.nextSibling);return h(e,m(K,{class:`relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[m(M,{placeholder:`e.g. Mango`,id:`combobox-grouped-produce`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=u(qe),t=e.firstChild,[n,r]=l(t.nextSibling),i=n.nextSibling,[a,o]=l(i.nextSibling);return h(e,m(q,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return m(nt,{})}}),n,r),h(e,m(W,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return m(rt,{})}}),a,o),e})()]}}),n,r),e})(),m(A,{get children(){return m(F,{class:`z-50 outline-none`,sideOffset:4,get children(){return m(P,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[m(I,{get children(){return u(Ye)}}),m(L,{class:`max-h-[min(22.5rem,var(--available-height))] overflow-auto overscroll-contain py-1 scroll-py-1 outline-0`,children:e=>m(k,{get items(){return e.items},class:`block pb-2 last:pb-0`,get children(){return[m(re,{class:`py-2 pr-2 pl-8 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,get children(){return e.value}}),m(j,{children:e=>m(N,{class:`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 p-2 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:content-[''] data-[highlighted]:before:absolute data-[highlighted]:before:inset-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,value:e,get children(){return[m(Y,{class:`col-start-1 flex items-center justify-center`,get children(){return m(tt,{})}}),(()=>{var t=u(Xe);return h(t,r(()=>e.label)),t})()]}})})]}})})]}})}})}})]}})}function tt(e){var t=u(Ze);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function nt(e){var t=u(Qe);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}function rt(e){var t=u($e);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}var it=[{id:`fruit-apple`,label:`Apple`,group:`Fruits`},{id:`fruit-banana`,label:`Banana`,group:`Fruits`},{id:`fruit-mango`,label:`Mango`,group:`Fruits`},{id:`fruit-kiwi`,label:`Kiwi`,group:`Fruits`},{id:`fruit-grape`,label:`Grape`,group:`Fruits`},{id:`fruit-orange`,label:`Orange`,group:`Fruits`},{id:`fruit-strawberry`,label:`Strawberry`,group:`Fruits`},{id:`fruit-watermelon`,label:`Watermelon`,group:`Fruits`},{id:`veg-broccoli`,label:`Broccoli`,group:`Vegetables`},{id:`veg-carrot`,label:`Carrot`,group:`Vegetables`},{id:`veg-cauliflower`,label:`Cauliflower`,group:`Vegetables`},{id:`veg-cucumber`,label:`Cucumber`,group:`Vegetables`},{id:`veg-kale`,label:`Kale`,group:`Vegetables`},{id:`veg-pepper`,label:`Bell pepper`,group:`Vegetables`},{id:`veg-spinach`,label:`Spinach`,group:`Vegetables`},{id:`veg-zucchini`,label:`Zucchini`,group:`Vegetables`}];function at(e){let t={};return e.forEach(e=>{(t[e.group]??=[]).push(e)}),[`Fruits`,`Vegetables`].map(e=>({value:e,items:t[e]??[]}))}var ot=at(it),st=g(`<span aria-hidden=true class="inline-block size-3 animate-spin rounded-full border border-current border-r-transparent">`),ct=g(`<div class="absolute right-0 bottom-0 flex h-full items-center justify-center text-neutral-500 dark:text-neutral-400"><!$><!/><!$><!/>`),lt=g(`<div class="relative flex flex-col gap-1 text-sm leading-5 font-bold text-neutral-950 dark:text-white"><label for=combobox-async-single>Assign reviewer</label><!$><!/>`),ut=g(`<div class="max-h-[min(var(--available-height),22.5rem)] overflow-y-auto overscroll-contain py-1 scroll-pt-1 scroll-pb-1"><!$><!/><!$><!/><!$><!/>`),dt=g(`<div class="flex items-center gap-2 py-1 pr-5 pl-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">`),ft=g(`<div class="py-2 pr-4 pl-2 text-sm leading-4 text-neutral-500 dark:text-neutral-400">`),pt=g(`<span class="col-start-2 flex flex-col gap-1"><span class="text-sm leading-5 font-bold"></span><span class=text-xs></span><span class="flex flex-wrap gap-2 text-xs text-neutral-500 dark:text-neutral-400"><span>@<!$><!/></span><span>`),mt=g(`<svg><path d="m2.5 8.5 4 4 7-9">`),ht=g(`<svg><path d="m4.5 4.5 7 7m-7 0 7-7">`),X=g(`<svg><path d="M12 6H4l4 4.5z">`);function gt(){let[n,i]=e([]),[a,s]=e(null),[c,d]=e(``),[f,p]=e(null),[g,_]=e(!1),{contains:v}=le(),y=null,b=()=>c().trim(),x=o(()=>{let e=a(),t=n();return!e||t.some(t=>t.id===e.id)?t:[...t,e]}),S=o(()=>{if(g())return[u(st),`Searching…`];let e=f();if(e)return e;let t=b();return t===``?a()?null:`Start typing to search people…`:n().length===0?`No matches for "${t}".`:null}),C=o(()=>b()===``||g()||n().length>0||f()?null:`Try a different search term.`);return m(J,{get items(){return x()},itemToStringLabel:e=>e.name,isItemEqualToValue:(e,t)=>e.id===t.id,filter:null,onOpenChangeComplete:e=>{let t=a();!e&&t&&i([t])},onValueChange:e=>{s(e??null),d(``),p(null)},onInputValueChange:(e,{reason:t})=>{if(d(e),e===``){y?.abort(),_(!1),i([]),p(null);return}if(t===`item-press`)return;let n=new AbortController;y?.abort(),y=n,_(!0),p(null),bt(e,v).then(e=>{n.signal.aborted||(i(e.users),p(e.error),_(!1))})},get children(){return[(()=>{var e=u(lt),t=e.firstChild.nextSibling,[n,r]=l(t.nextSibling);return h(e,m(K,{class:`relative h-8 w-64 border border-neutral-950 bg-white dark:bg-neutral-950 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-neutral-950 dark:focus-within:outline-white dark:border-white md:w-80 [&>input]:pr-[calc(0.5rem+2rem)] [&:has(.combobox-clear)>input]:pr-[calc(0.5rem+2rem*2)]`,get children(){return[m(M,{id:`combobox-async-single`,placeholder:`e.g. Michael`,class:`h-full w-full border-0 bg-white pl-2 dark:bg-neutral-950 text-sm any-pointer-coarse:text-base font-normal text-neutral-950 outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400 dark:text-white`}),(()=>{var e=u(ct),t=e.firstChild,[n,r]=l(t.nextSibling),i=n.nextSibling,[a,o]=l(i.nextSibling);return h(e,m(q,{class:`combobox-clear flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Clear selection`,get children(){return m(vt,{})}}),n,r),h(e,m(W,{class:`flex h-full w-6 items-center justify-center border-0 bg-transparent p-0 text-neutral-950 dark:text-white`,"aria-label":`Open popup`,get children(){return m(yt,{})}}),a,o),e})()]}}),n,r),e})(),m(A,{get children(){return m(F,{class:`z-50 outline-none`,sideOffset:4,get children(){return m(P,{class:`w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get"aria-busy"(){return g()?`true`:void 0},get children(){var e=u(ut),n=e.firstChild,[i,a]=l(n.nextSibling),o=i.nextSibling,[s,c]=l(o.nextSibling),d=s.nextSibling,[f,p]=l(d.nextSibling);return h(e,m(ie,{get children(){return t(()=>t(()=>!!S())()?(()=>{var e=u(dt);return h(e,r(()=>S())),e})():void 0)}}),i,a),h(e,m(I,{get children(){return t(()=>t(()=>!!C())()?(()=>{var e=u(ft);return h(e,r(()=>C())),e})():void 0)}}),s,c),h(e,m(L,{children:e=>m(N,{value:e,class:`grid cursor-default grid-cols-[1rem_1fr] items-start gap-2 px-2 py-2 text-sm leading-[1.2rem] outline-none select-none [@media(hover:hover)]:data-[highlighted]:relative [@media(hover:hover)]:data-[highlighted]:z-0 [@media(hover:hover)]:data-[highlighted]:text-neutral-950 [@media(hover:hover)]:data-[highlighted]:before:content-[''] [@media(hover:hover)]:data-[highlighted]:before:absolute [@media(hover:hover)]:data-[highlighted]:before:inset-0 [@media(hover:hover)]:data-[highlighted]:before:z-[-1] [@media(hover:hover)]:data-[highlighted]:before:bg-neutral-100 dark:[@media(hover:hover)]:data-[highlighted]:text-white dark:[@media(hover:hover)]:data-[highlighted]:before:bg-neutral-800`,get children(){return[m(Y,{class:`col-start-1 mt-1`,get children(){return m(_t,{})}}),(()=>{var t=u(pt),n=t.firstChild,i=n.nextSibling,a=i.nextSibling.firstChild,o=a.firstChild.nextSibling,[s,c]=l(o.nextSibling),d=a.nextSibling;return h(n,r(()=>e.name)),h(i,r(()=>e.email)),h(a,r(()=>e.username),s,c),h(d,r(()=>e.title)),t})()]}})}),f,p),e}})}})}})]}})}function _t(e){var t=u(mt);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,class:`block`},e],!0),d(),t}function vt(e){var t=u(ht);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`square`,"stroke-linejoin":`round`,class:`block`},e],!0),d(),t}function yt(e){var t=u(X);return n(t,[{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,class:`block`},e],!0),d(),t}async function bt(e,t){return await new Promise(e=>{setTimeout(e,Math.random()*500+100)}),Math.random()<.01||e===`will_error`?{users:[],error:`Failed to fetch people. Please try again.`}:{users:xt.filter(n=>t(n.name,e)||t(n.username,e)||t(n.email,e)||t(n.title,e)),error:null}}var xt=[{id:`leslie-alexander`,name:`Leslie Alexander`,username:`leslie`,email:`leslie.alexander@example.com`,title:`Product Manager`},{id:`kathryn-murphy`,name:`Kathryn Murphy`,username:`kathryn`,email:`kathryn.murphy@example.com`,title:`Marketing Lead`},{id:`courtney-henry`,name:`Courtney Henry`,username:`courtney`,email:`courtney.henry@example.com`,title:`Design Systems`},{id:`michael-foster`,name:`Michael Foster`,username:`michael`,email:`michael.foster@example.com`,title:`Engineering Manager`},{id:`lindsay-walton`,name:`Lindsay Walton`,username:`lindsay`,email:`lindsay.walton@example.com`,title:`Product Designer`},{id:`tom-cook`,name:`Tom Cook`,username:`tom`,email:`tom.cook@example.com`,title:`Frontend Engineer`},{id:`whitney-francis`,name:`Whitney Francis`,username:`whitney`,email:`whitney.francis@example.com`,title:`Customer Success`},{id:`jacob-jones`,name:`Jacob Jones`,username:`jacob`,email:`jacob.jones@example.com`,title:`Security Engineer`},{id:`arlene-mccoy`,name:`Arlene McCoy`,username:`arlene`,email:`arlene.mccoy@example.com`,title:`Data Analyst`},{id:`marvin-mckinney`,name:`Marvin McKinney`,username:`marvin`,email:`marvin.mckinney@example.com`,title:`QA Specialist`},{id:`eleanor-pena`,name:`Eleanor Pena`,username:`eleanor`,email:`eleanor.pena@example.com`,title:`Operations`},{id:`jerome-bell`,name:`Jerome Bell`,username:`jerome`,email:`jerome.bell@example.com`,title:`DevOps Engineer`}],Z=x(`# Combobox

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
| actionsRef | \`{ current: ComboboxRoot.Actions \\| null } \\| ((actions: ComboboxRoot.Actions) => void)\` | - | A ref to imperative actions (\`unmount\`, \`close\`). |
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
| render | \`ComponentRenderProp<HTMLProps, ComboboxLabelState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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

A wrapper for the input and its associated controls.
Renders a \`<div>\` element.

**InputGroup Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxInputGroupState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxInputGroupState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxInputGroupState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxTriggerState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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

### Icon

An icon that indicates that the trigger button opens a popup.
Renders a \`<span>\` element.

**Icon Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxIconState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxIconState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxIconState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| data-placeholder | - | Present when the combobox doesn't have a value. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxItemState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxItemIndicatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipsState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

### Chip

An individual chip that represents a value in a multiselectable input.
Renders a \`<div>\` element.

**Chip Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| class | \`ClassValue \\| ((state: ComboboxChipState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxChipState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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
| render | \`ComponentRenderProp<HTMLProps, ComboboxChipRemoveState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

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

### Separator

A visual separator between items or groups.
Renders a \`<div>\` element.

**Separator Props:**

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| orientation | \`Orientation\` | \`'horizontal'\` | The orientation of the separator. |
| class | \`ClassValue \\| ((state: ComboboxSeparatorState) => ClassValue)\` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |
| style | \`JSX.CSSProperties \\| string \\| ((state: ComboboxSeparatorState) => JSX.CSSProperties \\| string \\| undefined)\` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |
| render | \`ComponentRenderProp<HTMLProps, ComboboxSeparatorState>\` | - | Allows you to replace the component's HTML element with a different tag or compose it with another component via a render function \`(props, state) => JSX.Element\`. |

**Separator Data Attributes:**

| Attribute | Type | Description |
| :-------- | :--- | :---------- |
| data-orientation | 'horizontal' | 'vertical' | Indicates the orientation of the separator. |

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
`,`Root.Label.Value.Input.InputGroup.Trigger.List.Status.Portal.Backdrop.Positioner.Popup.Arrow.Icon.Group.GroupLabel.Item.ItemIndicator.Chips.Chip.ChipRemove.Row.Collection.Empty.Clear.Separator.useFilter.useFilteredItems.createItems`.split(`.`));function Q(e){let t=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},_(),e.components),{CodeBlock:n,Demo:r}=t;return r||$(`Demo`,!0),n||$(`CodeBlock`,!0),y(b,{children:[v(r,{preview:v(Ne,{}),title:`BasicCombobox.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
          <Combobox.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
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
]`,lang:`tsx`,title:`BasicCombobox.tsx`})}),`
`,v(t.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,y(t.ul,{children:[`
`,y(t.li,{children:[v(t.strong,{children:`Button-triggered popups`}),`: Use a `,v(t.a,{href:`/components/select#filtering`,children:`filterable Select`}),` when you want a button to trigger the popup with an input inside the popup.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Avoid for simple search widgets`}),`: Combobox does not allow free-form text input. For search widgets, consider using `,v(t.a,{href:`/components/autocomplete`,children:`Autocomplete`}),` instead.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Form controls must have an accessible name`}),`: If `,v(t.code,{children:`<Combobox.Input>`}),` is the form control, label it with a native `,v(t.code,{children:`<label>`}),` or `,v(t.code,{children:`<Field.Label>`}),`, or provide an `,v(t.code,{children:`aria-label`}),` when no visible label is rendered. See the `,v(t.a,{href:`/handbook/forms`,children:`forms guide`}),`.`]}),`
`,y(t.li,{children:[v(t.strong,{children:`Closing animations`}),`: The popup stays rendered until its closing animation finishes. See `,v(t.a,{href:`/handbook/animation#javascript-animations`,children:`JavaScript animations`}),` for animating it with Motion and for manual control.`]}),`
`]}),`
`,v(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,y(t.p,{children:[`Import the `,v(t.code,{children:`Combobox`}),` namespace and compose the parts:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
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
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,code:`import { Combobox } from '@subf/ui/combobox'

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
)`,lang:`tsx`,title:`Anatomy`}),`
`,v(t.h2,{id:`item-values`,children:`Item values`}),`
`,y(t.p,{children:[`Each `,v(t.code,{children:`<Combobox.Item>`}),` takes a `,v(t.code,{children:`value`}),` prop identifying it. Pass the item being rendered:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_29s5v0"> key</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.id</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">      {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.List</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Combobox.List>
  {(item) => (
    <Combobox.Item key={item.id} value={item}>
      {item.label}
    </Combobox.Item>
  )}
</Combobox.List>`,lang:`tsx`,title:`Using item objects as values`}),`
`,y(t.p,{children:[`That item is what `,v(t.code,{children:`value`}),`, `,v(t.code,{children:`defaultValue`}),`, and `,v(t.code,{children:`onValueChange`}),` receive. To store IDs instead, see `,v(t.a,{href:`#value-selection-with-ids`,children:`Value selection with IDs`}),`.`]}),`
`,v(t.h2,{id:`examples`,children:`Examples`}),`
`,v(t.h3,{id:`typed-wrapper-component`,children:`Typed wrapper component`}),`
`,v(t.p,{children:`The following example shows a typed wrapper around the Combobox component with correct type inference and type safety:`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Combobox } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/combobox'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> MyCombobox</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1k5ro0"> extends</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> undefined</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> false</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Item</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_11u7pd"> Value</span><span class="__shiki_1zt9fc">>(</span></span>
<span class="line"><span class="__shiki_2c9pt5">  props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Combobox</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">Value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Multiple</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">Item</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1lq1vq"> {</span><span class="__shiki_1k5ro0">...</span><span class="__shiki_1zt9fc">props</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import type { JSX } from 'solid-js'
import { Combobox } from '@subf/ui/combobox'

export function MyCombobox<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: Combobox.Root.Props<Value, Multiple, Item>,
): JSX.Element {
  return <Combobox.Root {...props}>{/* ... */}</Combobox.Root>
}`,lang:`tsx`,title:`Specifying generic type parameters`}),`
`,y(t.p,{children:[`The third `,v(t.code,{children:`Item`}),` type parameter is what lets the wrapper accept a `,v(t.code,{children:`Combobox.createItems()`}),` collection, whose rendered item type differs from its selection value. Omit it and a collection infers `,v(t.code,{children:`Value`}),` as the source item type, surfacing an error on `,v(t.code,{children:`defaultValue`}),` rather than on `,v(t.code,{children:`items`}),`.`]}),`
`,v(t.h3,{id:`value-selection-with-i-ds`,children:`Value selection with IDs`}),`
`,y(t.p,{children:[`When your app stores IDs rather than item objects, use `,v(t.code,{children:`Combobox.createItems`}),` with `,v(t.code,{children:`getValue`}),` and `,v(t.code,{children:`getLabel`}),` to derive each item's selection value and display label.`]}),`
`,y(t.p,{children:[`With static data, create the collection at module scope. The accessor parameters are inferred from `,v(t.code,{children:`users`}),`. Pass the derived ID to the `,v(t.code,{children:`value`}),` prop of `,v(t.code,{children:`<Combobox.Item>`}),`, not the item being rendered:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(users, {</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const items = Combobox.createItems(users, {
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
</Combobox.Root>`,lang:`tsx`,title:`Using item IDs as values`}),`
`,v(t.p,{children:`Selection props and events use the derived IDs, while list rendering continues to receive the original items. The derived label is also used for filtering and typeahead.`}),`
`,v(t.p,{children:`When the data is loaded or replaced at runtime, memoize the collection on it so that it is rebuilt only when the data changes:`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Combobox.</span><span class="__shiki_27bdsv">createItems</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_27bdsv">users</span><span class="__shiki_1zt9fc">(), {</span></span>
<span class="line"><span class="__shiki_27bdsv">    getValue</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.id,</span></span>
<span class="line"><span class="__shiki_27bdsv">    getLabel</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">user</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> user.name,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }),</span></span>
<span class="line"><span class="__shiki_1zt9fc">)</span></span></code></pre>`,code:`const items = createMemo(() =>
  Combobox.createItems(users(), {
    getValue: (user) => user.id,
    getLabel: (user) => user.name,
  }),
)`,lang:`tsx`,title:`Creating a collection from dynamic data`}),`
`,y(t.p,{children:[`As a rule of thumb, use primitive items for simple lists, object values when the selected record is useful application state, and `,v(t.code,{children:`createItems()`}),` when selection should use a stable primitive ID while rendering and filtering still use object records.`]}),`
`,y(t.p,{children:[`Stable IDs preserve item matching when an async data library replaces row objects during a refetch. With object values, use `,v(t.code,{children:`isItemEqualToValue`}),` to compare their IDs instead.`]}),`
`,y(t.p,{children:[`When results are filtered externally (for example, by a server-side search), `,v(t.code,{children:`items`}),` represents records known to the app, while `,v(t.code,{children:`filteredItems`}),` represents the current result window displayed in the popup. Pass source items rather than derived values to `,v(t.code,{children:`filteredItems`}),`, preserving the flat or grouped structure of `,v(t.code,{children:`items`}),`:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> items</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_27bdsv"> createMemo</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">/></span></span></code></pre>`,code:`const items = createMemo(() =>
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
/>`,lang:`tsx`,title:`Displaying a window of async results`}),`
`,y(t.p,{children:[`Include the selected user's record in `,v(t.code,{children:`knownUsers`}),` so its label remains available when it is outside `,v(t.code,{children:`searchResults`}),`. Alternatively, provide `,v(t.code,{children:`itemToStringLabel`}),` when the label can be derived from the selected value alone.`]}),`
`,v(t.h3,{id:`multiple-select`,children:`Multiple select`}),`
`,y(t.p,{children:[`The combobox can allow multiple selections by adding the `,v(t.code,{children:`multiple`}),` prop to `,v(t.code,{children:`<Combobox.Root>`}),`.
Selection chips are rendered with `,v(t.code,{children:`<Combobox.Chip>`}),` inside the input that can be removed.`]}),`
`,v(r,{preview:v(Ue,{}),title:`MultipleCombobox.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-h-[min(var(--available-height),24.5rem)] max-w-[var(--available-width)] origin-[var(--transform-origin)] overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
          <Combobox.Popup class="w-[var(--anchor-width)] max-h-[min(var(--available-height),24.5rem)] max-w-[var(--available-width)] origin-[var(--transform-origin)] overflow-y-auto overscroll-contain border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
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
]`,lang:`tsx`,title:`MultipleCombobox.tsx`})}),`
`,y(t.p,{children:[`In order for screen readers to announce how to reach and remove the chips, add `,v(t.code,{children:`aria-description`}),` to `,v(t.code,{children:`<Combobox.Chip>`}),` and `,v(t.code,{children:`<Combobox.Input>`}),`, alongside the `,v(t.code,{children:`aria-label`}),` on `,v(t.code,{children:`<Combobox.Chips>`}),` and `,v(t.code,{children:`<Combobox.ChipRemove>`}),`.
Base UI does not ship these strings. Translate them together with the rest of your interface.`]}),`
`,y(t.p,{children:[`Visible chips can be limited by slicing the selected values rendered in `,v(t.code,{children:`<Combobox.Value>`}),`:`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> CHIP_LIMIT</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1xjoh3"> 3</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">selectedValue</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[]) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1cd83c">    // @highlight-start</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> visibleValue</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> selectedValue.</span><span class="__shiki_27bdsv">slice</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">0</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">CHIP_LIMIT</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> hiddenCount</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> selectedValue.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1zt9fc"> visibleValue.</span><span class="__shiki_1xjoh3">length</span></span>
<span class="line"><span class="__shiki_1cd83c">    // @highlight-end</span></span>
<span class="line"><span class="__shiki_1k5ro0">    return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">visibleValue.</span><span class="__shiki_27bdsv">map</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_29s5v0"> aria-description</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Press Backspace or Delete to remove"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">            {</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Combobox.ChipRemove</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`Remove \${</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_141hbl">}\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Chip</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        ))</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1cd83c">/* @highlight-start */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">hiddenCount </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1k5ro0"> &#x26;&#x26;</span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">\`+\${</span><span class="__shiki_1zt9fc">hiddenCount</span><span class="__shiki_141hbl">} more\`</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1cd83c">/* @highlight-end */</span><span class="__shiki_1lq1vq">}</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Value</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`const CHIP_LIMIT = 3

<Combobox.Value>
  {(selectedValue: string[]) => {
    // @highlight-start
    const visibleValue = selectedValue.slice(0, CHIP_LIMIT)
    const hiddenCount = selectedValue.length - visibleValue.length
    // @highlight-end
    return (
      <>
        {visibleValue.map((item) => (
          <Combobox.Chip aria-description="Press Backspace or Delete to remove">
            {item}
            <Combobox.ChipRemove aria-label={\`Remove \${item}\`} />
          </Combobox.Chip>
        ))}
        {/* @highlight-start */}
        {hiddenCount > 0 && <span>{\`+\${hiddenCount} more\`}</span>}
        {/* @highlight-end */}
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
</Combobox.Value>`,lang:`tsx`,title:`Limiting visible chips`}),`
`,v(t.h4,{id:`keeping-the-filter-after-selection`,children:`Keeping the filter after selection`}),`
`,y(t.p,{children:[`In `,v(t.code,{children:`multiple`}),` mode, selecting an item clears the typed filter and closes the popup. To let users pick several results from one query, cancel the `,v(t.code,{children:`item-press`}),` close request in `,v(t.code,{children:`onOpenChange`}),`.`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Combobox.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">  multiple</span></span>
<span class="line"><span class="__shiki_29s5v0">  onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">open </span><span class="__shiki_1k5ro0">&#x26;&#x26;</span><span class="__shiki_1zt9fc"> eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'item-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">      eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* ... */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Combobox.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,code:`<Combobox.Root
  multiple
  onOpenChange={(open, eventDetails) => {
    if (!open && eventDetails.reason === 'item-press') {
      eventDetails.cancel()
    }
  }}
>
  {/* ... */}
</Combobox.Root>`,lang:`tsx`,title:`Keeping the filter after selection`}),`
`,v(t.p,{children:`The typed filter still resets once the popup closes.`}),`
`,v(t.h3,{id:`grouped`,children:`Grouped`}),`
`,y(t.p,{children:[`Organize related options with `,v(t.code,{children:`<Combobox.Group>`}),` and `,v(t.code,{children:`<Combobox.GroupLabel>`}),` to add section headings inside the popup.`]}),`
`,y(t.p,{children:[`Groups are represented by an array of objects with an `,v(t.code,{children:`items`}),` property, which itself is an array of individual items for each group. An extra property, such as `,v(t.code,{children:`value`}),`, can be provided for the heading text when rendering the group label.`]}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> ProduceGroupItem</span><span class="__shiki_1zt9fc"> {</span></span>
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
`,v(r,{preview:v(et,{}),title:`GroupedCombobox.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Combobox.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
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
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groupedProduce</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ProduceGroup</span><span class="__shiki_1zt9fc">> </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> groupProduce</span><span class="__shiki_1zt9fc">(produceData)</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
          <Combobox.Popup class="w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] duration-100 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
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

const groupedProduce: Array<ProduceGroup> = groupProduce(produceData)`,lang:`tsx`,title:`GroupedCombobox.tsx`})}),`
`,v(t.h3,{id:`async-search-single`,children:`Async search (single)`}),`
`,y(t.p,{children:[`Load items from a remote source by fetching on input changes. Keep the selected item in the `,v(t.code,{children:`items`}),` list so it remains available while new results stream in. This pattern avoids needing to load items upfront. Set `,v(t.code,{children:`filter={null}`}),` to disable client-side filtering and announce status updates through `,v(t.code,{children:`Combobox.Status`}),`.`]}),`
`,v(r,{preview:v(gt,{}),title:`AsyncSingleCombobox.tsx`,children:v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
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
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span></span>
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
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,code:`import type { JSX } from '@solidjs/web'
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
            class="w-[var(--anchor-width)] max-w-[var(--available-width)] origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0_rgb(0_0_0_/_12%)] transition-[scale,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"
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
]`,lang:`tsx`,title:`AsyncSingleCombobox.tsx`})}),`
`,v(t.h3,{id:`async-search-multiple`,children:`Async search (multiple)`}),`
`,v(t.p,{children:`Load items from a remote source by fetching on input changes while supporting multiple selections. Selected items remain available in the list while new matches stream in. This pattern avoids needing to load items upfront.`}),`
`,v(t.h3,{id:`virtualized`,children:`Virtualized`}),`
`,y(t.p,{children:[`Efficiently handle large datasets using a virtualization library like `,v(t.code,{children:`@tanstack/solid-virtual`}),`.`]}),`
`,v(t.h4,{id:`memoizing-items`,children:`Memoizing items`}),`
`,v(t.p,{children:`In SolidJS, fine-grained reactivity ensures unchanged item components skip re-rendering as you type, making a dedicated item component a simpler alternative to virtualization for datasets up to roughly 1,000 items. However, with a large enough number of items, the mount cost dominates, and virtualization becomes necessary to keep the open interaction fast on low-end devices.`}),`
`,v(n,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  id</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FruitItem</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Fruit</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Combobox.ItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.item.label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Combobox.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">;</span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1zt9fc">Combobox.List</span><span class="__shiki_1k5ro0">></span><span class="__shiki_1zt9fc">{(item: Fruit) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">FruitItem</span><span class="__shiki_29s5v0"> item</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> />}</span><span class="__shiki_1k5ro0">&#x3C;/</span><span class="__shiki_1zt9fc">Combobox.List</span><span class="__shiki_1k5ro0">></span></span></code></pre>`,code:`interface Fruit {
  id: string
  label: string
}

function FruitItem(props: { item: Fruit }) {
  return (
    <Combobox.Item value={props.item}>
      <Combobox.ItemIndicator />
      <span>{props.item.label}</span>
    </Combobox.Item>
  )
}

;<Combobox.List>{(item: Fruit) => <FruitItem item={item} />}</Combobox.List>`,lang:`tsx`,title:`Memoizing list items`}),`
`,v(t.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,v(t.h3,{id:`root`,children:`Root`}),`
`,v(Z.Root,{}),`
`,v(t.h3,{id:`value`,children:`Value`}),`
`,v(Z.Value,{}),`
`,v(t.h3,{id:`icon`,children:`Icon`}),`
`,v(Z.Icon,{}),`
`,v(t.h3,{id:`input`,children:`Input`}),`
`,v(Z.Input,{}),`
`,v(t.h3,{id:`input-group`,children:`InputGroup`}),`
`,v(Z.InputGroup,{}),`
`,v(t.h3,{id:`clear`,children:`Clear`}),`
`,v(Z.Clear,{}),`
`,v(t.h3,{id:`trigger`,children:`Trigger`}),`
`,v(Z.Trigger,{}),`
`,v(t.h3,{id:`chips`,children:`Chips`}),`
`,v(Z.Chips,{}),`
`,v(t.h3,{id:`chip`,children:`Chip`}),`
`,v(Z.Chip,{}),`
`,v(t.h3,{id:`chip-remove`,children:`ChipRemove`}),`
`,v(Z.ChipRemove,{}),`
`,v(t.h3,{id:`list`,children:`List`}),`
`,v(Z.List,{}),`
`,v(t.h3,{id:`portal`,children:`Portal`}),`
`,v(Z.Portal,{}),`
`,v(t.h3,{id:`backdrop`,children:`Backdrop`}),`
`,v(Z.Backdrop,{}),`
`,v(t.h3,{id:`positioner`,children:`Positioner`}),`
`,v(Z.Positioner,{}),`
`,v(t.h3,{id:`popup`,children:`Popup`}),`
`,v(Z.Popup,{}),`
`,v(t.h3,{id:`arrow`,children:`Arrow`}),`
`,v(Z.Arrow,{}),`
`,v(t.h3,{id:`status`,children:`Status`}),`
`,v(Z.Status,{}),`
`,v(t.h3,{id:`empty`,children:`Empty`}),`
`,v(Z.Empty,{}),`
`,v(t.h3,{id:`collection`,children:`Collection`}),`
`,v(Z.Collection,{}),`
`,v(t.h3,{id:`row`,children:`Row`}),`
`,v(Z.Row,{}),`
`,v(t.h3,{id:`item`,children:`Item`}),`
`,v(Z.Item,{}),`
`,v(t.h3,{id:`item-indicator`,children:`ItemIndicator`}),`
`,v(Z.ItemIndicator,{}),`
`,v(t.h3,{id:`group`,children:`Group`}),`
`,v(Z.Group,{}),`
`,v(t.h3,{id:`group-label`,children:`GroupLabel`}),`
`,v(Z.GroupLabel,{}),`
`,v(t.h3,{id:`separator`,children:`Separator`}),`
`,v(Z.Separator,{}),`
`,v(t.h3,{id:`label`,children:`Label`}),`
`,v(Z.Label,{}),`
`,v(t.h2,{id:`use-filter`,children:`useFilter`}),`
`,v(Z.useFilter,{}),`
`,v(t.h2,{id:`create-items`,children:`createItems`}),`
`,v(Z.createItems,{}),`
`,v(t.h2,{id:`use-filtered-items`,children:`useFilteredItems`}),`
`,v(Z.useFilteredItems,{})]})}function St(e={}){let{wrapper:t}=Object.assign({},_(),e.components);return t?v(t,Object.assign({},e,{children:v(Q,e)})):Q(e)}function $(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Ct=e=>{let t=_();return m(t.DocPage,{routePath:`/components/combobox`,title:`Combobox`,description:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`,section:`Components`,packagePath:`@subf/ui/combobox`,baseUiHref:`https://base-ui.com/react/components/combobox`,headings:[{depth:2,text:`Usage guidelines`,slug:`usage-guidelines`},{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Item values`,slug:`item-values`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Typed wrapper component`,slug:`typed-wrapper-component`},{depth:3,text:`Value selection with IDs`,slug:`value-selection-with-i-ds`},{depth:3,text:`Multiple select`,slug:`multiple-select`},{depth:3,text:`Grouped`,slug:`grouped`},{depth:3,text:`Async search (single)`,slug:`async-search-single`},{depth:3,text:`Async search (multiple)`,slug:`async-search-multiple`},{depth:3,text:`Virtualized`,slug:`virtualized`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Value`,slug:`value`},{depth:3,text:`Icon`,slug:`icon`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`InputGroup`,slug:`input-group`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Chips`,slug:`chips`},{depth:3,text:`Chip`,slug:`chip`},{depth:3,text:`ChipRemove`,slug:`chip-remove`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Status`,slug:`status`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`Collection`,slug:`collection`},{depth:3,text:`Row`,slug:`row`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`ItemIndicator`,slug:`item-indicator`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`GroupLabel`,slug:`group-label`},{depth:3,text:`Separator`,slug:`separator`},{depth:3,text:`Label`,slug:`label`},{depth:2,text:`useFilter`,slug:`use-filter`},{depth:2,text:`createItems`,slug:`create-items`},{depth:2,text:`useFilteredItems`,slug:`use-filtered-items`}],get children(){return m(St,e)}})},wt={},Tt={title:`Combobox`,description:`An input combined with a filterable list of predefined items supporting single and multiple selection, chips, groups, and keyboard navigation.`,section:`Components`,package:`@subf/ui/combobox`,baseUi:`https://base-ui.com/react/components/combobox`};export{Ct as default,Tt as frontmatter,wt as route};