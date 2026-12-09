import{a as e,o as t,s as n,t as r}from"./mdx-components-duuR6MlT.js";import{$ as i,D as a,M as o,Mt as s,Q as c,U as l,X as u,d,g as f,h as p,j as m,lt as h,q as g,rt as _,ut as v,w as y,z as b}from"./base-BMJkEQde.js";import{t as x}from"./createTypes-CjbxK549.js";import{n as S}from"./element-ref-BZVtGTLA.js";import{s as C,t as w}from"./render-D7THVPnd.js";import{_ as ee,b as te,d as T,f as E,g as ne,h as re,i as ie,m as ae,p as D,t as O,u as k,x as oe,y as A}from"./MenuRoot-Dj2OdeDm.js";import{t as se}from"./create-context-provider-BJhskM-r.js";import{t as ce}from"./button-behavior-DyeY-BSl.js";import{t as le}from"./controllable-value-ugNxFSk1.js";import{t as j}from"./event-details-bAch4_7V.js";import{t as M}from"./events-CiJ5DbGu.js";import{t as N}from"./reasons-9a1L_1WR.js";import{t as ue}from"./transition-status-CIjwDRJ7.js";import{t as de}from"./handle-CxiQzIgp.js";import{n as fe,t as pe}from"./MenuSubmenuTrigger-BoCZ7TG4.js";import{t as P}from"./MenuTrigger-C3suRAz1.js";import{t as F}from"./Separator-D3Esgz8R.js";function me(e){let t=A(),n=oe(),r=S(n.setArrowElement),i={get open(){return t.open()},get side(){return t.side()},get align(){return t.align()},get uncentered(){return n.arrowUncentered()}},a=v(e,`ref`);return u(w,h({defaultTag:`div`,state:i,"aria-hidden":`true`,get"data-open"(){return t.open()},get"data-closed"(){return!t.open()},get"data-side"(){return t.side()},get"data-align"(){return t.align()},get"data-uncentered"(){return n.arrowUncentered()}},a,{ref:[e.ref,r],get baseStyle(){return n.arrowStyles()}}))}var[he,ge]=se(`MenuCheckableItem`);function _e(e){let t=ge(!0);if(!t||t.kind!==e)throw Error(e===`checkbox`?`Base UI: MenuCheckboxItemContext is missing. <Menu.CheckboxItemIndicator> must be placed within <Menu.CheckboxItem>.`:`Base UI: MenuRadioItemContext is missing. <Menu.RadioItemIndicator> must be placed within <Menu.RadioItem>.`);return t}function I(e){let t=A(),n=i(()=>!!e.disabled||t.disabled()),r=i(()=>e.nativeButton??!1),{id:a,setEl:o,highlighted:c,isVisible:l,handlePointerMove:d,handlePointerLeave:f,handleFocus:p}=ae({menuContext:t,idPrefix:`menu-checkbox-item`,id:()=>e.id,label:()=>e.label,disabled:n}),[m,g]=le({value:()=>e.checked,defaultValue:()=>e.defaultChecked??!1,onChange(t,n){e.onCheckedChange?.(t,n)}}),_=ce({disabled:n,nativeButton:r});function y(r){if(s(n))return;let i=j(N.itemPress,r,void 0,{preventUnmountOnClose(){}});g(!s(m),i),!i.isCanceled&&e.closeOnClick&&t.closeTree(N.itemPress,r)}let b={get disabled(){return n()},get highlighted(){return c()},get checked(){return m()}},x=v(e,`nativeButton`,`checked`,`defaultChecked`,`onCheckedChange`,`disabled`,`label`,`id`,`closeOnClick`,`ref`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerMove`,`onPointerLeave`,`onFocus`);return u(he,{value:{kind:`checkbox`,checked:m,disabled:n,highlighted:c},get children(){return u(w,h({defaultTag:`div`,state:b,get id(){return a()},role:`menuitemcheckbox`,get tabindex(){return c()&&!t.virtualFocus()?0:-1},get hidden(){return!l()||void 0},get"aria-checked"(){return m()?`true`:`false`},get"aria-disabled"(){return n()?`true`:void 0},get"data-checked"(){return m()},get"data-unchecked"(){return!m()},get"data-highlighted"(){return c()},get"data-disabled"(){return n()}},x,{ref:[e.ref,e=>o(e)],onClick:t=>{s(n)?(t.preventDefault(),t.stopPropagation()):M(e.onClick,e=>{_.handleClick(e,y)})(t)},get onKeyDown(){return M(e.onKeyDown,_.handleKeyDown)},get onKeyUp(){return M(e.onKeyUp,_.handleKeyUp)},get onPointerMove(){return M(e.onPointerMove,d)},get onPointerLeave(){return M(e.onPointerLeave,f)},get onFocus(){return M(e.onFocus,p)}}))}})}function ve(e,t){let n=_e(e),r=ue({open:n.checked}),i=r.createElementRef(),o=()=>!!t.keepMounted||r.mounted(),s={get checked(){return n.checked()},get disabled(){return n.disabled()},get highlighted(){return n.highlighted()},get transitionStatus(){return r.transitionStatus()}},c=v(t,`keepMounted`,`ref`);return a(()=>a(()=>!!o())()?u(w,h({defaultTag:`span`,state:s,"aria-hidden":`true`,get"data-checked"(){return n.checked()},get"data-unchecked"(){return!n.checked()},get"data-highlighted"(){return n.highlighted()},get"data-disabled"(){return n.disabled()},get"data-starting-style"(){return r.transitionStatus()===`starting`},get"data-ending-style"(){return r.transitionStatus()===`ending`}},c,{ref:[t.ref,i]})):void 0)}function L(e){return ve(`checkbox`,e)}function R(e){let t=te()?.filterContext??null,n=C(()=>e.id,`menu-group`),[r,a]=_(void 0),o=i(()=>!t||t.isFilteringDisabled()?!0:t.hasVisibleItemsInGroup(n()));return u(re,{value:{groupId:n,labelId:r,setLabelId:a},get children(){return u(w,h({defaultTag:`div`,role:`group`,get"aria-labelledby"(){return e[`aria-labelledby`]??r()},get hidden(){return!o()||void 0}},e))}})}function z(e){let t=ne(),n=C(()=>e.id,`menu-group-label`);c(n,e=>(t.setLabelId(e),()=>{s(t.labelId)===e&&t.setLabelId(void 0)}));let r=v(e,`id`);return u(w,h({defaultTag:`div`,get id(){return n()},"aria-hidden":`true`},r))}var[ye,be]=se(`MenuRadioGroup`);function xe(e){let t=ee(),n=C(()=>e.id,`menu-radio-group`),[r,a]=_(void 0),o=i(()=>!!e.disabled),[s,c]=le({value:()=>e.value,defaultValue:()=>e.defaultValue,onChange(t,n){e.onValueChange?.(t,n)}}),l={get disabled(){return o()}},d=v(e,`value`,`defaultValue`,`onValueChange`,`disabled`);return u(re,{value:{groupId:()=>t?.groupId()??n(),labelId:r,setLabelId:a},get children(){return u(ye,{value:{value:s,setValue(e,t){c(e,t)},disabled:o},get children(){return u(w,h({defaultTag:`div`,state:l,role:`group`,get"aria-labelledby"(){return e[`aria-labelledby`]??r()??t?.labelId()},get"aria-disabled"(){return o()?`true`:void 0},get"data-disabled"(){return o()}},d))}})}})}function B(e){let t=A(),n=be(),r=i(()=>!!e.disabled||n.disabled()||t.disabled()),a=i(()=>e.nativeButton??!1),o=i(()=>Object.is(n.value(),e.value)),{id:c,setEl:l,highlighted:d,isVisible:f,handlePointerMove:p,handlePointerLeave:m,handleFocus:g}=ae({menuContext:t,idPrefix:`menu-radio-item`,id:()=>e.id,label:()=>e.label,disabled:r}),_=ce({disabled:r,nativeButton:a});function y(i){if(s(r))return;let a=j(N.itemPress,i,void 0,{preventUnmountOnClose(){}});n.setValue(e.value,a),!a.isCanceled&&e.closeOnClick&&t.closeTree(N.itemPress,i)}let b={get disabled(){return r()},get highlighted(){return d()},get checked(){return o()}},x=v(e,`value`,`nativeButton`,`disabled`,`label`,`id`,`closeOnClick`,`ref`,`onClick`,`onKeyDown`,`onKeyUp`,`onPointerMove`,`onPointerLeave`,`onFocus`);return u(he,{value:{kind:`radio`,checked:o,disabled:r,highlighted:d},get children(){return u(w,h({defaultTag:`div`,state:b,get id(){return c()},role:`menuitemradio`,get tabindex(){return d()&&!t.virtualFocus()?0:-1},get hidden(){return!f()||void 0},get"aria-checked"(){return o()?`true`:`false`},get"aria-disabled"(){return r()?`true`:void 0},get"data-checked"(){return o()},get"data-unchecked"(){return!o()},get"data-highlighted"(){return d()},get"data-disabled"(){return r()}},x,{ref:[e.ref,e=>l(e)],onClick:t=>{s(r)?(t.preventDefault(),t.stopPropagation()):M(e.onClick,e=>{_.handleClick(e,y)})(t)},get onKeyDown(){return M(e.onKeyDown,_.handleKeyDown)},get onKeyUp(){return M(e.onKeyUp,_.handleKeyUp)},get onPointerMove(){return M(e.onPointerMove,p)},get onPointerLeave(){return M(e.onPointerLeave,m)},get onFocus(){return M(e.onFocus,g)}}))}})}function V(e){return ve(`radio`,e)}var Se=b(`<div data-current>`);function Ce(e){let t=A();oe();let n={get activationDirection(){return t.activationDirection()},get transitioning(){return!1},get instant(){return t.instantType()}},r=v(e,`children`);return u(w,h({defaultTag:`div`,state:n,get"data-activation-direction"(){return t.activationDirection()},get"data-instant"(){return t.instantType()}},r,{get children(){var t=p(Se);return y(t,o(()=>e.children)),t}}))}var we=class extends de{};function Te(){return new we}function Ee(e){return u(ie,{value:{options:()=>({filter:e.filter,value:e.value,defaultValue:e.defaultValue,onValueChange:e.onValueChange,autoHighlight:e.autoHighlight,locale:e.locale})},get children(){return e.children}})}function De(e){let t=te()?.filterContext??null;if(!t)throw Error(`Base UI: <Menu.${e}> requires the menu to be wrapped in <Menu.FilterProvider>.`);return t}var Oe=`base-ui-filter-input-no-form`;function ke(e){let t=De(`Input`),n=A(),r=C(()=>e.id,`menu-input`),[a,o]=_(),[l,d]=_(null),f=!1;c(a,e=>(t.setFocusOwnerElement(e),e?(s(n.open)&&document.contains(e)&&e.focus({preventScroll:!0}),t.setInputFocusVisible(document.activeElement===e)):t.setInputFocusVisible(!1),()=>{s(t.focusOwnerElement)===e&&t.setFocusOwnerElement(void 0)}));let p=i(()=>n.disabled()||!!e.disabled),m=i(()=>t.inputFocusVisible()&&(!t.keyboardModality()||n.highlightedItemId()===void 0));function g(e,r){if(!s(n.open))return;let i=e===``?N.inputClear:N.inputChange;t.setQuery(e,j(i,r))}function y(e){f?d(e.currentTarget.value):g(e.currentTarget.value,e)}function b(e){f=!0,d(e.currentTarget.value)}function x(e){f&&(f=!1,d(null),g(e.currentTarget.value,e))}function S(e){if(t.setKeyboardModality(!0),e.key===`Enter`){let t=s(n.highlightedIndex);if(t!==null){let r=s(n.items)[t],i=r?s(r.element):void 0;r&&i&&!s(r.disabled)&&(e.preventDefault(),i.click())}}else if((e.key!==`Escape`||s(t.query)===``)&&(e.key===`ArrowDown`||e.key===`ArrowUp`||e.key===`Home`||e.key===`End`||e.key===`ArrowRight`||e.key===`ArrowLeft`)){if((e.key===`ArrowLeft`||e.key===`ArrowRight`)&&s(t.query)!==``){let e=s(n.highlightedIndex);if(!(e===null?void 0:s(n.items)[e])?.isSubmenuTrigger&&!s(n.nested))return}if((e.key===`Home`||e.key===`End`)&&s(t.query)!==``)return;n.handlePopupKeyDown(e)}}function ee(){t.setKeyboardModality(!1)}function te(){t.setInputFocusVisible(!0)}function T(){t.setInputFocusVisible(!1)}let E={get highlighted(){return m()}},ne=v(e,`id`,`disabled`,`ref`,`onInput`,`onCompositionStart`,`onCompositionEnd`,`onKeyDown`,`onPointerDown`,`onFocus`,`onBlur`);return u(w,h({defaultTag:`input`,state:E,get id(){return r()},type:`text`,role:`searchbox`,inputmode:`search`,autocomplete:`off`,spellcheck:!1,autocorrect:`off`,autocapitalize:`none`,get disabled(){return p()},get"aria-activedescendant"(){return n.highlightedItemId()},get"aria-controls"(){return n.listId()??n.popupId()},get"data-highlighted"(){return m()},get value(){return l()??t.query()}},ne,{name:`search`,form:Oe,ref:[e.ref,e=>o(e)],get onInput(){return M(e.onInput,y)},get onCompositionStart(){return M(e.onCompositionStart,b)},get onCompositionEnd(){return M(e.onCompositionEnd,x)},get onKeyDown(){return M(e.onKeyDown,S)},get onPointerDown(){return M(e.onPointerDown,ee)},get onFocus(){return M(e.onFocus,te)},get onBlur(){return M(e.onBlur,T)}}))}function Ae(e){let t=A(),n=C(()=>e.id,`menu-list`);c(n,e=>(t.setListId(e),()=>{s(t.listId)===e&&t.setListId(void 0)}));let r=S(t.setListElement,t.listElement),a=i(()=>{if(e[`aria-labelledby`]!==void 0)return e[`aria-labelledby`];if(e[`aria-label`]===void 0)return t.activeTriggerId()??t.triggerElement()?.id??void 0}),o=v(e,`id`,`ref`);return u(w,h({defaultTag:`div`,get id(){return n()},role:`menu`,tabindex:-1,get"aria-orientation"(){return t.orientation()===`horizontal`?`horizontal`:void 0},get"aria-labelledby"(){return a()}},o,{ref:[e.ref,r]}))}function je(e){e.preventDefault()}function Me(e){let t=De(`Clear`),n=A(),r=i(()=>n.disabled()||!!e.disabled),o=i(()=>e.nativeButton??!0),c=i(()=>t.query()!==``),l=ce({disabled:r,nativeButton:o});function d(e){s(r)||(t.setQuery(``,j(N.clearPress,e)),s(t.focusOwnerElement)?.focus({preventScroll:!0}))}let f={get disabled(){return r()}},p=v(e,`nativeButton`,`disabled`,`onClick`,`onKeyDown`,`onKeyUp`,`onMouseDown`);return a(()=>a(()=>!!c())()?u(w,h({defaultTag:`button`,state:f,get type(){return a(()=>!!o())()?e.type??`button`:void 0},get role(){return l.role()},tabindex:-1,"aria-hidden":`true`,get disabled(){return l.disabled()},get"aria-disabled"(){return l.ariaDisabled()},get"data-disabled"(){return r()}},p,{get onMouseDown(){return M(e.onMouseDown,je)},onClick:t=>{s(r)?(t.preventDefault(),t.stopPropagation()):M(e.onClick,e=>{l.handleClick(e,d)})(t)},get onKeyDown(){return M(e.onKeyDown,l.handleKeyDown)},get onKeyUp(){return M(e.onKeyUp,l.handleKeyUp)}})):void 0)}function Ne(e){let t=De(`Empty`),n=i(()=>!t.hasVisibleItems());return a(()=>a(()=>!!n())()?u(w,h({defaultTag:`div`,role:`status`,"aria-live":`polite`,"aria-atomic":`true`},e)):void 0)}var Pe=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor class=block><path d="M12 6H4l4 4.5z">`),Fe=[[`Add to Library`,`Add to Playlist`],[`Play Next`,`Play Last`],[`Favorite`,`Share`]];function Ie(){return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Song `,u(Re,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return u(l,{each:Fe,children:(e,t)=>[a(()=>a(()=>t()>0)()?u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}):void 0),u(l,{each:e,children:e=>u(D,{class:Le,children:e})})]})}})}})}})]}})}var Le=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function Re(){return p(Pe)}var ze=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M12 6H4l4 4.5z">`),Be=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M6 12V4l4.5 4z">`);function Ve(){return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Song `,u(Ge,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:He,get children(){return[u(D,{class:H,children:`Add to Library`}),u(fe,{get children(){return[u(pe,{class:Ue,get children(){return[`Add to Playlist `,u(Ke,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:We,alignOffset:We,get children(){return u(E,{class:He,get children(){return[u(D,{class:H,children:`Add to Library`}),u(D,{class:H,children:`Add to Playlist`}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:H,children:`Play Next`}),u(D,{class:H,children:`Play Last`}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:H,children:`Favorite`}),u(D,{class:H,children:`Share`})]}})}})}})]}}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:H,children:`Play Next`}),u(D,{class:H,children:`Play Last`}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:H,children:`Favorite`}),u(D,{class:H,children:`Share`})]}})}})}})]}})}var He=`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,H=`flex cursor-default py-2 pr-6 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`,Ue=`flex cursor-default items-center justify-between gap-4 py-2 pr-2 pl-4 text-sm leading-4 outline-hidden select-none data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 data-[disabled]:text-neutral-500 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[highlighted]:data-[popup-open]:before:bg-white dark:data-[disabled]:text-neutral-400`;function We({side:e}){return e===`top`||e===`bottom`?4:-4}function Ge(){return p(ze)}function Ke(){return p(Be)}var qe=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor class=block><path d="M12 6H4l4 4.5z">`),Je=[`Get Up!`,`Inside Out`,`Night Beats`];function Ye(){return u(O,{get children(){return[u(P,{openOnHover:!0,class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Add to playlist `,u(Ze,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(l,{each:Je,children:e=>u(D,{class:Xe,children:e})}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:Xe,children:`New playlist…`})]}})}})}})]}})}var Xe=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function Ze(){return p(qe)}var Qe=b(`<span class=col-start-2>Minimap`),$e=b(`<span class=col-start-2>Search`),et=b(`<span class=col-start-2>Sidebar`),tt=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M12 6H4l4 4.5z">`),nt=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor style=display:block><path d="m2.5 8.5 4 4 7-9">`);function rt(){let[e,t]=_(!0),[n,r]=_(!0),[i,a]=_(!1);return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Workspace `,u(at,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(I,{get checked(){return e()},onCheckedChange:t,class:it,get children(){return[u(L,{class:`col-start-1`,get children(){return u(ot,{})}}),p(Qe)]}}),u(I,{get checked(){return n()},onCheckedChange:r,class:it,get children(){return[u(L,{class:`col-start-1`,get children(){return u(ot,{})}}),p($e)]}}),u(I,{get checked(){return i()},onCheckedChange:a,class:it,get children(){return[u(L,{class:`col-start-1`,get children(){return u(ot,{})}}),p(et)]}})]}})}})}})]}})}var it=`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function at(){return p(tt)}function ot(){return p(nt)}var st=b(`<span class=col-start-2>Date`),ct=b(`<span class=col-start-2>Name`),lt=b(`<span class=col-start-2>Type`),ut=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M12 6H4l4 4.5z">`),dt=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor style=display:block><path d="m2.5 8.5 4 4 7-9">`);function ft(){let[e,t]=_(`date`);return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Sort `,u(mt,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return u(xe,{get value(){return e()},onValueChange:t,get children(){return[u(B,{value:`date`,class:pt,get children(){return[u(V,{class:`col-start-1`,get children(){return u(ht,{})}}),p(st)]}}),u(B,{value:`name`,class:pt,get children(){return[u(V,{class:`col-start-1`,get children(){return u(ht,{})}}),p(ct)]}}),u(B,{value:`type`,class:pt,get children(){return[u(V,{class:`col-start-1`,get children(){return u(ht,{})}}),p(lt)]}})]}})}})}})}})]}})}var pt=`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function mt(){return p(ut)}function ht(){return p(dt)}var gt=b(`<span class=col-start-2>Date`),_t=b(`<span class=col-start-2>Name`),vt=b(`<span class=col-start-2>Type`),yt=b(`<span class=col-start-2>Minimap`),bt=b(`<span class=col-start-2>Search`),xt=b(`<span class=col-start-2>Sidebar`),St=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M12 6H4l4 4.5z">`),Ct=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor style=display:block><path d="m2.5 8.5 4 4 7-9">`);function wt(){let[e,t]=_(`date`),[n,r]=_(!0),[i,a]=_(!0),[o,s]=_(!1);return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`View `,u(Tt,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(xe,{get value(){return e()},onValueChange:t,get children(){return[u(z,{class:`py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,children:`Sort`}),u(B,{value:`date`,class:U,get children(){return[u(V,{class:`col-start-1`,get children(){return u(W,{})}}),p(gt)]}}),u(B,{value:`name`,class:U,get children(){return[u(V,{class:`col-start-1`,get children(){return u(W,{})}}),p(_t)]}}),u(B,{value:`type`,class:U,get children(){return[u(V,{class:`col-start-1`,get children(){return u(W,{})}}),p(vt)]}})]}}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(R,{get children(){return[u(z,{class:`py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,children:`Workspace`}),u(I,{get checked(){return n()},onCheckedChange:r,class:U,get children(){return[u(L,{class:`col-start-1`,get children(){return u(W,{})}}),p(yt)]}}),u(I,{get checked(){return i()},onCheckedChange:a,class:U,get children(){return[u(L,{class:`col-start-1`,get children(){return u(W,{})}}),p(bt)]}}),u(I,{get checked(){return o()},onCheckedChange:s,class:U,get children(){return[u(L,{class:`col-start-1`,get children(){return u(W,{})}}),p(xt)]}})]}})]}})}})}})]}})}var U=`grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function Tt(){return p(St)}function W(){return p(Ct)}var Et=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor class=block><circle cx=3 cy=8 r=1></circle><circle cx=8 cy=8 r=1></circle><circle cx=13 cy=8 r=1>`),Dt=Te(),Ot=[`Rename`,`Duplicate`,`Move to folder`];function kt(){return[u(P,{handle:Dt,"aria-label":`Project actions`,class:`flex size-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return u(Mt,{})}}),u(O,{handle:Dt,get children(){return u(T,{get children(){return u(k,{sideOffset:8,align:`start`,class:`outline-hidden`,get children(){return u(E,{class:At,get children(){return[u(l,{each:Ot,children:e=>u(D,{class:jt,children:e})}),u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}),u(D,{class:jt,children:`Archive`}),u(D,{class:[jt,`text-red-600`],children:`Delete`})]}})}})}})}})]}var At=`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,jt=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`;function Mt(){return p(Et)}var Nt=b(`<div class="flex flex-wrap items-center gap-2"><!$><!/><!$><!/><!$><!/><button type=button class="flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800">Open playback (controlled)`),Pt={library:[{label:`Add to library`,onClick:()=>console.log(`Adding to library`)},{label:`Add to favorites`,onClick:()=>console.log(`Adding to favorites`)}],playback:[{label:`Play`,onClick:()=>console.log(`Playing`)},{label:`Add to queue`,onClick:()=>console.log(`Adding to queue`)}],share:[{label:`Share`,onClick:()=>console.log(`Sharing`)},{label:`Copy link`,onClick:()=>console.log(`Copying`)}]},G=Te();function Ft(){let[e,t]=_(!1),[n,r]=_(null);return[(()=>{var e=p(Nt),n=e.firstChild,[i,a]=f(n.nextSibling),o=i.nextSibling,[s,c]=f(o.nextSibling),l=s.nextSibling,[d,h]=f(l.nextSibling),g=d.nextSibling;return y(e,u(P,{handle:G,payload:`library`,id:`menu-trigger-1`,class:Lt,children:`Library`}),i,a),y(e,u(P,{handle:G,payload:`playback`,id:`menu-trigger-2`,class:Lt,children:`Playback`}),s,c),y(e,u(P,{handle:G,payload:`share`,id:`menu-trigger-3`,class:Lt,children:`Share`}),d,h),g._$$click=()=>{r(`menu-trigger-2`),t(!0)},m(),e})(),u(O,{handle:G,get open(){return e()},get triggerId(){return n()},onOpenChange:(e,n)=>{t(e),e&&r(n.trigger?.id??null)},children:({payload:e})=>u(T,{get children(){return u(k,{sideOffset:8,align:`start`,class:`outline-hidden`,get children(){return u(E,{class:Rt,get children(){return e?u(l,{get each(){return Pt[e]},children:e=>u(D,{class:It,get onClick(){return e.onClick},get children(){return e.label}})}):void 0}})}})}})})]}var It=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400`,Lt=`flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800`,Rt=`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`;d([`click`]);var zt=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor class=block><path d="M12 6H4l4 4.5z">`),Bt=[[`Add to Library`,`Add to Playlist`],[`Play Next`,`Play Last`],[`Favorite`,`Share`]];function Vt(){return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,get children(){return[`Song `,u(Ut,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:({side:e})=>e===`top`?12:8,get children(){return u(E,{class:`relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return[u(me,{class:`relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:[transform:translate(-50%,50%)_rotate(45deg)] before:border before:border-neutral-950 before:bg-white before:content-[''] dark:before:border-white dark:before:bg-neutral-950`}),u(l,{each:Bt,children:(e,t)=>[a(()=>a(()=>t()>0)()?u(F,{class:`m-1 h-px bg-neutral-950 dark:bg-white`}):void 0),u(l,{each:e,children:e=>u(D,{class:Ht,children:e})})]})]}})}})}})]}})}var Ht=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`;function Ut(){return p(zt)}var Wt=b(`<div class="flex flex-wrap items-center gap-2"><!$><!/><!$><!/><!$><!/><!$><!/>`),Gt={library:{heading:`Library`,groups:[[`Add to library`,`Add to favorites`],[`Create playlist`,`Create station`]]},playback:{heading:`Playback`,groups:[[`Play now`,`Add to queue`],[`Play next`,`Play last`,`Sleep timer`]]},share:{heading:`Share`,groups:[[`Copy link`,`Copy embed code`],[`Share to contacts`,`Share to social`]]}},K=Te();function Kt(){var e=p(Wt),t=e.firstChild,[n,r]=f(t.nextSibling),i=n.nextSibling,[o,s]=f(i.nextSibling),c=o.nextSibling,[d,m]=f(c.nextSibling),h=d.nextSibling,[_,v]=f(h.nextSibling);return y(e,u(P,{handle:K,payload:`library`,class:qt,children:`Library`}),n,r),y(e,u(P,{handle:K,payload:`playback`,class:qt,children:`Playback`}),o,s),y(e,u(P,{handle:K,payload:`share`,class:qt,children:`Share`}),d,m),y(e,u(O,{handle:K,modal:!1,children:({payload:e})=>u(T,{get children(){return u(k,{sideOffset:8,align:`start`,class:`outline-none h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none`,get children(){return u(E,{class:`relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] py-1 origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[width,height,opacity,scale] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[instant]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,get children(){return u(Ce,{class:`relative h-full w-full overflow-clip p-0 [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-1/2 data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-1/2 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-1/2 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-1/2 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0`,get children(){return e?u(l,{get each(){return Gt[e].groups},children:(t,n)=>[u(R,{get children(){return[u(g,{get when(){return n()===0},get children(){return u(z,{class:`px-4 py-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400`,get children(){return Gt[e].heading}})}}),u(l,{each:t,children:e=>u(D,{class:Jt,children:e})})]}}),a(()=>a(()=>n()<Gt[e].groups.length-1)()?u(F,{class:`mx-1 my-1 h-px bg-neutral-950 dark:bg-white`}):void 0)]}):void 0}})}})}})}})}),_,v),e}var qt=`flex h-8 items-center justify-center rounded-none border border-neutral-950 bg-white px-3 text-sm font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,Jt=`flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,Yt=b(`<div class="flex items-center border-b border-neutral-300 has-[[data-highlighted]]:border-neutral-950 has-[[data-highlighted]]:ring-1 has-[[data-highlighted]]:ring-neutral-950 has-[[data-highlighted]]:ring-inset dark:border-neutral-700 dark:has-[[data-highlighted]]:border-white dark:has-[[data-highlighted]]:ring-white"><!$><!/><!$><!/>`),Xt=b(`<span class="col-start-2 min-w-0">Show details`),Zt=b(`<span class="col-start-2 min-w-0">Show sidebar`),Qt=b(`<span class="col-start-2 min-w-0">Keep available offline`),$t=b(`<span class="col-start-2 min-w-0">`),en=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M12 6H4l4 4.5z">`),tn=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor style=display:block><path d="m3.5 3.5 9 9m0-9-9 9">`),nn=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=currentColor style=display:block><path d="M6 12V4l4.5 4z">`),rn=b(`<svg width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor style=display:block><path d="m2.5 8.5 4 4 7-9">`);function an(){return u(Ee,{get children(){return u(O,{get children(){return[u(P,{class:`flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pr-2 pl-3 text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 focus-visible:-outline-offset-1 focus-visible:outline-2 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:focus-visible:outline-white`,get children(){return[`Actions `,u(gn,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:8,align:`start`,get children(){return u(E,{class:q,get children(){return[(()=>{var e=p(Yt),t=e.firstChild,[n,r]=f(t.nextSibling),i=n.nextSibling,[a,o]=f(i.nextSibling);return y(e,u(ke,{class:sn,"aria-label":`Filter actions`,placeholder:`e.g. Save`}),n,r),y(e,u(Me,{class:cn,get children(){return u(_n,{})}}),a,o),e})(),u(Ne,{class:ln,children:`No actions found.`}),u(Ae,{class:dn,get children(){return[u(R,{"data-filter-section":``,get children(){return[u(z,{class:X,children:`File`}),u(D,{class:J,children:`New file`}),u(D,{class:J,children:`Open file`}),u(D,{class:J,children:`Save`}),u(D,{class:J,children:`Save as`}),u(D,{class:J,children:`Duplicate`}),u(D,{class:J,children:`Rename`})]}}),u(R,{"data-filter-section":``,get children(){return[u(z,{class:X,children:`Organize`}),u(on,{label:`Move to folder`,inputLabel:`Filter folders`,placeholder:`e.g. Projects`,emptyText:`No folders found.`,options:bn}),u(fe,{get children(){return[u(pe,{class:mn,get children(){return[`Share`,u(vn,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:Z,alignOffset:Z,get children(){return u(E,{class:q,get children(){return u(Ae,{class:fn,get children(){return u(l,{each:yn,children:e=>u(D,{class:J,children:e})})}})}})}})}})]}}),u(on,{label:`Export`,inputLabel:`Filter export formats`,placeholder:`e.g. PDF`,emptyText:`No export formats found.`,options:xn}),u(D,{class:J,children:`Download a copy`}),u(D,{class:J,children:`Delete`})]}}),u(xe,{"data-filter-section":``,defaultValue:`date`,get children(){return[u(F,{"data-filter-separator":``,class:hn}),u(z,{class:X,children:`Sort by`}),u(l,{each:[[`date`,`Date modified`],[`name`,`Name`],[`size`,`Size`]],children:([e,t])=>u(B,{class:Y,value:e,get children(){return[u(V,{class:`col-start-1`,get children(){return u(Q,{})}}),(()=>{var e=p($t);return y(e,t),e})()]}})})]}}),u(R,{"data-filter-section":``,get children(){return[u(F,{"data-filter-separator":``,class:hn}),u(z,{class:X,children:`View`}),u(I,{class:Y,defaultChecked:!0,get children(){return[u(L,{class:`col-start-1`,get children(){return u(Q,{})}}),p(Xt)]}}),u(I,{class:Y,get children(){return[u(L,{class:`col-start-1`,get children(){return u(Q,{})}}),p(Zt)]}}),u(I,{class:Y,get children(){return[u(L,{class:`col-start-1`,get children(){return u(Q,{})}}),p(Qt)]}})]}})]}})]}})}})}})]}})}})}function on(e){return u(Ee,{get children(){return u(fe,{get children(){return[u(pe,{class:mn,get children(){return[a(()=>e.label),u(vn,{})]}}),u(T,{get children(){return u(k,{class:`outline-hidden`,sideOffset:Z,alignOffset:Z,get children(){return u(E,{class:q,get children(){return[(()=>{var t=p(Yt),n=t.firstChild,[r,i]=f(n.nextSibling),a=r.nextSibling,[o,s]=f(a.nextSibling);return y(t,u(ke,{class:sn,get"aria-label"(){return e.inputLabel},get placeholder(){return e.placeholder}}),r,i),y(t,u(Me,{class:cn,get children(){return u(_n,{})}}),o,s),t})(),u(Ne,{class:ln,get children(){return e.emptyText}}),u(Ae,{class:fn,get children(){return u(l,{get each(){return e.options},children:e=>u(D,{class:J,children:e})})}})]}})}})}})]}})}})}var q=`min-w-[max(14rem,var(--anchor-width))] origin-[var(--transform-origin)] overflow-hidden border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out outline-hidden data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none`,sn=`min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm any-pointer-coarse:text-base leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400`,cn=`flex size-8 items-center justify-center bg-transparent outline-hidden focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white`,ln=`p-3 text-sm text-neutral-500 dark:text-neutral-400`,un=`overflow-y-auto py-1 outline-hidden scroll-py-1 not-has-[>:not([hidden])]:py-0`,dn=`${un} max-h-[min(22rem,var(--available-height))] [&>[data-filter-section]:not([hidden])~[data-filter-section]:not([hidden])>[data-filter-separator]]:block`,fn=`${un} max-h-[min(28rem,var(--available-height))]`,pn=`cursor-default py-2 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white`,J=`${pn} flex pr-8`,Y=`${pn} grid grid-cols-[1rem_1fr] items-center gap-2 pr-8 pl-2.5`,mn=`${pn} flex items-center justify-between gap-4 pr-2 data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:data-[popup-open]:before:bg-white`,X=`pt-1.5 pr-8 pb-1 pl-4 text-xs leading-4 font-medium text-neutral-500 select-none dark:text-neutral-400`,hn=`mx-1 my-1 hidden h-px bg-neutral-300 dark:bg-neutral-700`;function Z({side:e}){return e===`top`||e===`bottom`?4:-4}function gn(){return p(en)}function _n(){return p(tn)}function vn(){return p(nn)}function Q(){return p(rn)}var yn=[`Email`,`Messages`,`AirDrop`,`Copy link`,`Invite collaborators`,`Publish to web`,`Send a copy`],bn=[`Desktop`,`Documents`,`Downloads`,`Projects`,`Archive`,`Shared`,`Trash`],xn=[`PDF document`,`Word document`,`Plain text`,`Rich text`,`Markdown`,`HTML page`,`Image`],$=x("# Menu\n\n[//]: types.ts '<-- Autogenerated By (do not edit the following markdown directly), run: pnpm run docs:generate'\n\n## API Reference\n\n### Arrow\n\nDisplays an element positioned against the menu anchor.\nRenders a `<div>` element.\n\n**Arrow Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuArrowState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuArrowState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuArrowState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Arrow Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the menu popup is open. |\n| data-closed | - | Present when the menu popup is closed. |\n| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the anchor. |\n| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |\n| data-uncentered | - | Present when the menu arrow is uncentered. |\n\n### Backdrop\n\nAn overlay displayed beneath the menu popup.\nRenders a `<div>` element.\n\n**Backdrop Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuBackdropState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuBackdropState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuBackdropState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Backdrop Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the menu is open. |\n| data-closed | - | Present when the menu is closed. |\n| data-starting-style | - | Present when the menu begins animating in. |\n| data-ending-style | - | Present when the menu is animating out. |\n\n### CheckboxItem\n\nA menu item that toggles a setting on or off.\nRenders a `<div>` element.\n\n**CheckboxItem Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. |\n| checked | `boolean` | - | Whether the checkbox item is currently ticked. To render an uncontrolled checkbox item, use the `defaultChecked` prop instead. |\n| defaultChecked | `boolean` | `false` | Whether the checkbox item is initially ticked. To render a controlled checkbox item, use the `checked` prop instead. |\n| onCheckedChange | `((checked: boolean, eventDetails: MenuCheckboxItemChangeEventDetails) => void)` | - | Event handler called when the checkbox item is ticked or unticked. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| label | `string` | - | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |\n| closeOnClick | `boolean` | `false` | Whether to close the menu when the item is clicked. |\n| class | `ClassValue \\| ((state: MenuCheckboxItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuCheckboxItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuCheckboxItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CheckboxItem Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the menu checkbox item is checked. |\n| data-unchecked | - | Present when the menu checkbox item is not checked. |\n| data-disabled | - | Present when the menu checkbox item is disabled. |\n| data-highlighted | - | Present when the menu checkbox item is highlighted. |\n\n### CheckboxItemIndicator\n\nIndicates whether the checkbox item is ticked.\nRenders a `<span>` element.\n\n**CheckboxItemIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| keepMounted | `boolean` | `false` | Whether to keep the HTML element in the DOM when the checkbox item is not checked. |\n| class | `ClassValue \\| ((state: MenuCheckboxItemIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuCheckboxItemIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuCheckboxItemIndicatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**CheckboxItemIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the menu checkbox item is checked. |\n| data-unchecked | - | Present when the menu checkbox item is not checked. |\n| data-highlighted | - | Present when the menu checkbox item is highlighted. |\n| data-disabled | - | Present when the menu checkbox item is disabled. |\n| data-starting-style | - | Present when the indicator begins animating in. |\n| data-ending-style | - | Present when the indicator is animating out. |\n\n### Group\n\nGroups related menu items with the corresponding label.\nRenders a `<div>` element.\n\n**Group Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children | `JSX.Element` | - | The content of the component. |\n| class | `ClassValue \\| ((state: MenuGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuGroupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Group Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the menu radio group is disabled. |\n\n### GroupLabel\n\nAn accessible label that is automatically associated with its parent group.\nRenders a `<div>` element.\n\n**GroupLabel Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuGroupLabelState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuGroupLabelState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuGroupLabelState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Item\n\nAn individual interactive item in the menu.\nRenders a `<div>` element.\n\n**Item Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| label | `string` | - | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |\n| closeOnClick | `boolean` | `true` | Whether to close the menu when the item is clicked. |\n| class | `ClassValue \\| ((state: MenuItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Item Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-highlighted | - | Present when the menu item is highlighted. |\n| data-disabled | - | Present when the menu item is disabled. |\n\n### LinkItem\n\nA link in the menu that can be used to navigate to a different page or section.\nRenders an `<a>` element.\n\n**LinkItem Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| label | `string` | - | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |\n| closeOnClick | `boolean` | `false` | Whether to close the menu when the item is clicked. |\n| class | `ClassValue \\| ((state: MenuLinkItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuLinkItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuLinkItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**LinkItem Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-highlighted | - | Present when the link is highlighted. |\n\n### Popup\n\nA container for the menu items.\nRenders a `<div>` element.\n\n**Popup Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| finalFocus | `boolean \\| HTMLElement \\| (() => HTMLElement \\| null) \\| ((closeType: MenuFinalFocusInteractionType) => boolean \\| HTMLElement \\| null \\| void)` | - | Determines the element to focus when the menu is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `HTMLElement` or `() => HTMLElement \\| null \\| undefined`: Move focus to the specified element. - `function`: Called with the interaction type; return an element to focus, `true` for default, or `false`/`undefined` for none. |\n| class | `ClassValue \\| ((state: MenuPopupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuPopupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuPopupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Popup Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the menu is open. |\n| data-closed | - | Present when the menu is closed. |\n| data-nested | - | Present when the menu is a submenu. |\n| data-starting-style | - | Present when the menu begins animating in. |\n| data-ending-style | - | Present when the menu is animating out. |\n| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the anchor. |\n| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to specified side. |\n| data-instant | 'click' \\| 'dismiss' \\| 'group' \\| 'trigger-change' | Present if animations should be instant. |\n\n### Portal\n\nA portal element that moves the popup to a different part of the DOM.\nBy default, the portal element is appended to `<body>`.\nRenders a `<div>` element.\n\n**Portal Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| container | `Element \\| ShadowRoot \\| null` | - | A parent element to render the portal element into. |\n| keepMounted | `boolean` | `false` | Whether to keep the portal mounted in the DOM while the popup is hidden. |\n| class | `ClassValue \\| ((state: MenuPortalState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuPortalState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuPortalState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Positioner\n\nPositions the menu popup against the trigger.\nRenders a `<div>` element.\n\n**Positioner Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| anchor | `ReferenceElement \\| (() => ReferenceElement) \\| null` | - | An element to position the popup against. By default, the popup will be positioned against the trigger. |\n| positionMethod | `'absolute' \\| 'fixed'` | `'absolute'` | Determines which CSS `position` property to use. |\n| side | `Side` | `'bottom'` | Which side of the anchor element to align the popup against. May automatically change to avoid collisions. |\n| sideOffset | `MenuPositionerOffset` | `0` | Distance between the anchor and the popup in pixels. |\n| align | `Align` | `'center'` | How to align the popup relative to the specified side. |\n| alignOffset | `MenuPositionerOffset` | `0` | Additional offset along the alignment axis in pixels. |\n| collisionBoundary | `MenuCollisionBoundary` | `'clipping-ancestors'` | An element or a rectangle that delimits the area that the popup is confined to. |\n| collisionPadding | `number \\| { top?: number; right?: number; bottom?: number; left?: number }` | `5` | Additional space to maintain from the edge of the collision boundary. |\n| arrowPadding | `number` | `5` | Minimum distance to maintain between the arrow and the edges of the popup. |\n| sticky | `boolean` | `false` | Whether to maintain the popup in the viewport after the anchor element was scrolled out of view. |\n| disableAnchorTracking | `boolean` | `false` | Whether to disable the popup tracking any layout shift of its positioning anchor. |\n| collisionAvoidance | `CollisionAvoidance` | - | Determines how to handle collisions when positioning the popup. |\n| class | `ClassValue \\| ((state: MenuPositionerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuPositionerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuPositionerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Positioner Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-open | - | Present when the menu popup is open. |\n| data-closed | - | Present when the menu popup is closed. |\n| data-nested | - | Present when the menu is a submenu. |\n| data-anchor-hidden | - | Present when the anchor is hidden. |\n| data-side | 'top' \\| 'bottom' \\| 'left' \\| 'right' \\| 'inline-end' \\| 'inline-start' | Indicates which side the popup is positioned relative to the anchor. |\n| data-align | 'start' \\| 'center' \\| 'end' | Indicates how the popup is aligned relative to the specified side. |\n\n**Positioner CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --available-width | number | The available width between the anchor and the edge of the viewport. |\n| --available-height | number | The available height between the anchor and the edge of the viewport. |\n| --anchor-width | number | The anchor's width. |\n| --anchor-height | number | The anchor's height. |\n| --transform-origin | string | The coordinates that this element is anchored to. Used for animations and transitions. |\n| --positioner-width | number | The width of the menu's positioner. It is important to set `width` to this value when using CSS to animate size changes. |\n| --positioner-height | number | The height of the menu's positioner. It is important to set `height` to this value when using CSS to animate size changes. |\n\n### RadioGroup\n\nGroups related radio items.\nRenders a `<div>` element.\n\n**RadioGroup Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children | `JSX.Element` | - | The content of the component. |\n| value | `Value` | - | The controlled value of the radio item that should be currently selected. To render an uncontrolled radio group, use the `defaultValue` prop instead. |\n| defaultValue | `Value` | - | The uncontrolled value of the radio item that should be initially selected. To render a controlled radio group, use the `value` prop instead. |\n| onValueChange | `((value: Value, eventDetails: MenuRadioGroupChangeEventDetails) => void)` | - | Function called when the selected value changes. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| class | `ClassValue \\| ((state: MenuRadioGroupState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuRadioGroupState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuRadioGroupState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**RadioGroup Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the menu radio group is disabled. |\n\n### RadioItem\n\nA menu item that works like a radio button in a given group.\nRenders a `<div>` element.\n\n**RadioItem Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| value* | `unknown` | - | Value of the radio item. This is the value that will be set in the MenuRadioGroup when the item is selected. |\n| nativeButton | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| label | `string` | - | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |\n| closeOnClick | `boolean` | `false` | Whether to close the menu when the item is clicked. |\n| class | `ClassValue \\| ((state: MenuRadioItemState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuRadioItemState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuRadioItemState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**RadioItem Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the menu radio item is selected. |\n| data-unchecked | - | Present when the menu radio item is not selected. |\n| data-disabled | - | Present when the menu radio item is disabled. |\n| data-highlighted | - | Present when the menu radio item is highlighted. |\n\n### RadioItemIndicator\n\nIndicates whether the radio item is selected.\nRenders a `<span>` element.\n\n**RadioItemIndicator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| keepMounted | `boolean` | `false` | Whether to keep the HTML element in the DOM when the radio item is inactive. |\n| class | `ClassValue \\| ((state: MenuRadioItemIndicatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuRadioItemIndicatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuRadioItemIndicatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**RadioItemIndicator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-checked | - | Present when the menu radio item is selected. |\n| data-unchecked | - | Present when the menu radio item is not selected. |\n| data-highlighted | - | Present when the menu radio item is highlighted. |\n| data-disabled | - | Present when the menu radio item is disabled. |\n| data-starting-style | - | Present when the radio indicator begins animating in. |\n| data-ending-style | - | Present when the radio indicator is animating out. |\n\n### Root\n\nGroups all parts of the menu.\nDoesn't render its own HTML element.\n\n**Root Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| defaultOpen | `boolean` | `false` | Whether the menu is initially open. To render a controlled menu, use the `open` prop instead. |\n| loopFocus | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |\n| highlightItemOnHover | `boolean` | `true` | Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state. |\n| modal | `boolean` | `true` | Determines if the menu enters a modal state when open. - `true`: user interaction is limited to the menu: document page scroll is locked and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. Nested menus ignore this prop, and menus opened by hover are never modal. |\n| onOpenChange | `((open: boolean, eventDetails: MenuRootChangeEventDetails) => void)` | - | Event handler called when the menu is opened or closed. |\n| onOpenChangeComplete | `((open: boolean) => void)` | - | Event handler called after any animations complete when the menu is opened or closed. |\n| onItemHighlighted | `(( highlightedItem: HTMLElement, eventDetails: MenuRootHighlightEventDetails, ) => void)` | - | Callback fired when an item is highlighted or unhighlighted. |\n| open | `boolean` | - | Whether the menu is currently open. |\n| orientation | `MenuRootOrientation` | `'vertical'` | The visual orientation of the menu. Controls whether roving focus uses up/down or left/right arrow keys. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| closeParentOnEsc | `boolean` | `false` | When in a submenu, determines whether pressing the Escape key closes the entire menu, or only the current child menu. |\n| actionsRef | `((actions: MenuRootActions) => void)` | - | A callback ref to imperative actions. - `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes. - `close`: Closes the menu imperatively when called. |\n| triggerId | `string \\| null` | - | ID of the trigger that the menu is associated with. This is useful in conjunction with the `open` prop to create a controlled menu. |\n| defaultTriggerId | `string \\| null` | - | ID of the trigger that the menu is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open menu. |\n| handle | `MenuHandle<Payload>` | - | A handle to associate the menu with a trigger. If specified, allows external triggers to control the menu's open state. |\n| children | `JSX.Element \\| ((props: { payload: Payload }) => JSX.Element)` | - | The content of the menu. This can be a regular JSX node or a render function that receives `{ payload }` of the active trigger. |\n\n### SubmenuRoot\n\nGroups all parts of a submenu.\nDoesn't render its own HTML element.\n\n**SubmenuRoot Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| defaultOpen | `boolean` | `false` | Whether the menu is initially open. To render a controlled menu, use the `open` prop instead. |\n| loopFocus | `boolean` | `true` | Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys. |\n| highlightItemOnHover | `boolean` | `true` | Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state. |\n| onOpenChangeComplete | `((open: boolean) => void)` | - | Event handler called after any animations complete when the menu is opened or closed. |\n| onItemHighlighted | `(( highlightedItem: HTMLElement, eventDetails: MenuRootHighlightEventDetails, ) => void)` | - | Callback fired when an item is highlighted or unhighlighted. |\n| open | `boolean` | - | Whether the menu is currently open. |\n| orientation | `MenuRootOrientation` | `'vertical'` | The visual orientation of the menu. Controls whether roving focus uses up/down or left/right arrow keys. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| closeParentOnEsc | `boolean` | `false` | When in a submenu, determines whether pressing the Escape key closes the entire menu, or only the current child menu. |\n| actionsRef | `((actions: MenuRootActions) => void)` | - | A callback ref to imperative actions. - `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes. - `close`: Closes the menu imperatively when called. |\n| onOpenChange | `((open: boolean, eventDetails: MenuSubmenuRootChangeEventDetails) => void)` | - | Event handler called when the menu is opened or closed. |\n| children | `JSX.Element` | - | The content of the submenu. |\n\n### Trigger\n\nA button that opens the menu.\nRenders a `<button>` element.\n\n**Trigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (e.g. `<div>`). |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| openOnHover | `boolean` | `false` | Whether the menu should also open when the trigger is hovered. |\n| delay | `number` | `100` | How long to wait before the menu may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |\n| closeDelay | `number` | `0` | How long to wait before closing the menu that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |\n| handle | `MenuHandle<Payload>` | - | A handle to associate the trigger with a menu. |\n| payload | `Payload` | - | A payload to pass to the menu when it is opened. |\n| class | `ClassValue \\| ((state: MenuTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Trigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-popup-open | - | Present when the corresponding menu is open. |\n| data-pressed | - | Present when the trigger is pressed. |\n| data-disabled | - | Present when the trigger is disabled. |\n\n### Viewport\n\nA viewport for displaying content transitions.\nThis component is only required if one popup can be opened by multiple triggers, its content\nchanges based on the trigger, and switching between them is animated.\nRenders a `<div>` element.\n\n**Viewport Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| children | `JSX.Element` | - | The content to render inside the transition container. |\n| class | `ClassValue \\| ((state: MenuViewportState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuViewportState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuViewportState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Viewport Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-current | - | Applied to the direct child of the viewport when no transitions are present or the new content when it's entering. |\n| data-previous | - | Applied to the direct child of the viewport that contains the exiting content when transitions are present. |\n| data-activation-direction | `${'left' \\| 'right' \\| '' | Indicates the direction from which the popup was activated. This can be used to create directional animations based on how the popup was triggered. Contains space-separated values for both horizontal and vertical axes. |\n| data-transitioning | - | Indicates that the viewport is currently transitioning between old and new content. |\n| data-instant | 'click' \\| 'dismiss' \\| 'group' \\| 'trigger-change' | Present if animations should be instant. |\n\n**Viewport CSS Variables:**\n\n| Variable | Type | Description |\n| :------- | :--- | :---------- |\n| --popup-width | - | The width of the parent popup. This variable is placed on the 'previous' container and stores the width of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |\n| --popup-height | - | The height of the parent popup. This variable is placed on the 'previous' container and stores the height of the popup when the previous content was rendered. It can be used to freeze the dimensions of the popup when animating between different content. |\n\n### Separator\n\nA separator element accessible to screen readers.\nRenders a `<div>` element.\n\n**Separator Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| orientation | `Orientation` | `'horizontal'` | The orientation of the separator. |\n| class | `ClassValue \\| ((state: SeparatorState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: SeparatorState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, SeparatorState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Separator Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-orientation | 'horizontal' \\| 'vertical' | Indicates the orientation of the separator. |\n\n### SubmenuTrigger\n\nA menu item that opens a submenu.\nRenders a `<div>` element.\n\n**SubmenuTrigger Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `false` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. |\n| label | `string` | - | Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| delay | `number` | `100` | How long to wait before the menu may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |\n| closeDelay | `number` | `0` | How long to wait before closing the menu that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop. |\n| openOnHover | `boolean` | `true` | Whether the menu should also open when the trigger is hovered. |\n| class | `ClassValue \\| ((state: MenuSubmenuTriggerState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuSubmenuTriggerState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuSubmenuTriggerState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**SubmenuTrigger Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-popup-open | - | Present when the corresponding submenu is open. |\n| data-highlighted | - | Present when the submenu trigger is highlighted. |\n| data-disabled | - | Present when the submenu trigger is disabled. |\n\n### Handle\n\nA handle to control a menu imperatively and to associate detached triggers with it.\nCreate one with `Menu.createHandle()` and pass it to the `handle` prop of `<Menu.Root>`\nand any `<Menu.Trigger>` rendered outside of it.\n\n### createHandle\n\nCreates a new handle to connect a `Menu.Root` with detached `Menu.Trigger` components.\n\n### FilterProvider\n\nEnables filtering for the menu or submenu it wraps. Add `Menu.Input` to the popup and place\nits items in `Menu.List`.\nWrap each searchable submenu in its own provider.\nDoesn't render its own HTML element.\n\n**FilterProvider Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| filter | `((text: string, query: string) => boolean) \\| null` | - | Function used to match items against the query. Receives each item's `label` (or its rendered text) and the trimmed query, and keeps the item when it returns `true`. By default, items match when they contain the query, ignoring case, accents, and punctuation. Pass `null` when rendering filtered items yourself. |\n| autoHighlight | `boolean \\| 'always'` | `false` | Whether filtering highlights the first matching item automatically. - `true`: highlight it while the query is not empty. - `'always'`: highlight it even when the query is empty. Opening the menu from the keyboard highlights the first item either way, and the arrow keys can move the highlight to another item. With either value, the arrow keys wrap within the list rather than returning to the input, and with `'always'` a pointer highlight stays when the pointer leaves. |\n| locale | `Intl.LocalesArgument` | - | The locale the default `filter` uses for string comparison. Defaults to the user's runtime locale. |\n| defaultValue | `string` | - | The uncontrolled filter query when the menu is initially rendered. To render a controlled query, use the `value` prop instead. |\n| value | `string` | - | The filter query. Use when controlled. Once the popup finishes closing, `onValueChange` is called with an empty query. The controlled value changes only when the consumer updates this prop. |\n| onValueChange | `((value: string, eventDetails: MenuFilterProviderChangeEventDetails) => void)` | - | Event handler called when the filter query changes. |\n| children | `JSX.Element` | - | The `<Menu.Root>` or `<Menu.SubmenuRoot>` to make filterable. |\n\n### Input\n\nA search field that filters the menu items.\nRequires the menu to be wrapped in `Menu.FilterProvider`.\nRenders an `<input>` element.\n\n**Input Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuInputState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuInputState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuInputState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Input Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-highlighted | - | Present while the input shows its focus ring. Cleared when keyboard navigation highlights an item. |\n\n### List\n\nGroups menu items so other content, such as a filter input, can share the popup.\nRenders a `<div>` element.\n\n**List Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuListState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuListState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuListState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### Clear\n\nA button that clears the input text.\nRequires the menu to be wrapped in `Menu.FilterProvider`.\nRenders a `<button>` element when the input has text.\n\n**Clear Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| nativeButton | `boolean` | `true` | Whether the component renders a native `<button>` element when replacing it via the `render` prop. |\n| disabled | `boolean` | `false` | Whether the component should ignore user interaction. |\n| class | `ClassValue \\| ((state: MenuClearState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuClearState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuClearState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n**Clear Data Attributes:**\n\n| Attribute | Type | Description |\n| :-------- | :--- | :---------- |\n| data-disabled | - | Present when the button is disabled. |\n\n### Empty\n\nA message shown when the menu has no matching items.\nRequires the menu to be wrapped in `Menu.FilterProvider`.\nRenders a `<div>` element.\n\n**Empty Props:**\n\n| Prop | Type | Default | Description |\n| :--- | :--- | :------ | :---------- |\n| class | `ClassValue \\| ((state: MenuEmptyState) => ClassValue)` | - | CSS class value applied to the element, or a function that returns a class based on the component's state. |\n| style | `JSX.CSSProperties \\| string \\| ((state: MenuEmptyState) => JSX.CSSProperties \\| string \\| undefined)` | - | Inline style applied to the element, or a function that returns styles based on the component's state. |\n| render | `ComponentRenderProp<HTMLProps, MenuEmptyState>` | - | Allows you to replace the component's HTML element or compose it with another component via a render function `(props, state) => JSX.Element`. |\n\n### useFilter\n\nCreates or returns a cached locale-aware string filter powered by `Intl.Collator`.\n\n**useFilter Parameters:**\n\n| Parameter | Type | Default | Description |\n| :-------- | :--- | :------ | :---------- |\n| options | `GetFilterParameters` | `{}` | - |\n",`Arrow.Backdrop.CheckboxItem.CheckboxItemIndicator.Group.GroupLabel.Item.LinkItem.Popup.Portal.Positioner.RadioGroup.RadioItem.RadioItemIndicator.Root.SubmenuRoot.Trigger.Viewport.Separator.SubmenuTrigger.Handle.createHandle.FilterProvider.Input.List.Clear.Empty.useFilter`.split(`.`));function Sn(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,kbd:`kbd`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:o,Demo:s}=a;return s||wn(`Demo`,!0),o||wn(`CodeBlock`,!0),n(e,{children:[t(s,{preview:t(Ie,{}),title:`BasicMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For, Show } from 'solid-js'

const MENU_GROUPS = [
  ['Add to Library', 'Add to Playlist'],
  ['Play Next', 'Play Last'],
  ['Favorite', 'Share'],
] as const

export function BasicMenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Song <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <For each={MENU_GROUPS}>
              {(group, groupIndex) => (
                <>
                  <Show when={groupIndex() > 0}>
                    <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
                  </Show>
                  <For each={group}>
                    {(label) => <Menu.Item class={itemClass}>{label}</Menu.Item>}
                  </For>
                </>
              )}
            </For>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MENU_GROUPS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Add to Library'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Add to Playlist'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Play Next'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Play Last'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Favorite'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Share'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> BasicMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Song &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MENU_GROUPS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">groupIndex</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">groupIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h2,{id:`anatomy`,children:`Anatomy`}),`
`,t(a.p,{children:`Import the component namespace and assemble the parts you need:`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1mh1ba"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1mh1ba"> (</span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Arrow</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.LinkItem</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1mh1ba">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1mh1ba">></span></span>
<span class="line"><span class="__shiki_1mh1ba">)</span></span></code></pre>`,lang:`tsx`,code:`import { Menu } from '@subf/ui/menu'

export default () => (
  <Menu.Root>
    <Menu.Trigger />
    <Menu.Portal>
      <Menu.Backdrop />
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Arrow />
          <Menu.Item />
          <Menu.LinkItem />
          <Menu.Separator />
          <Menu.Group>
            <Menu.GroupLabel />
          </Menu.Group>
          <Menu.RadioGroup>
            <Menu.RadioItem>
              <Menu.RadioItemIndicator />
            </Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.CheckboxItem>
            <Menu.CheckboxItemIndicator />
          </Menu.CheckboxItem>
          <Menu.SubmenuRoot>
            <Menu.SubmenuTrigger />
          </Menu.SubmenuRoot>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
)`,title:`Anatomy`}),`
`,t(a.h2,{id:`examples`,children:`Examples`}),`
`,t(a.h3,{id:`open-on-hover`,children:`Open on hover`}),`
`,n(a.p,{children:[`To create a menu that opens on hover, add the `,t(a.code,{children:`openOnHover`}),` prop to `,t(a.code,{children:`<Menu.Trigger>`}),`. You can additionally configure how quickly the menu opens on hover using the `,t(a.code,{children:`delay`}),` prop.`]}),`
`,t(s,{preview:t(Ye,{}),title:`OpenOnHoverMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For } from 'solid-js'

const PLAYLISTS = ['Get Up!', 'Inside Out', 'Night Beats'] as const

export function OpenOnHoverMenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger
        openOnHover
        class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
      >
        Add to playlist <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <For each={PLAYLISTS}>{(name) => <Menu.Item class={itemClass}>{name}</Menu.Item>}</For>
            <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
            <Menu.Item class={itemClass}>New playlist…</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PLAYLISTS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Get Up!'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Inside Out'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Night Beats'</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> OpenOnHoverMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">        openOnHover</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Add to playlist &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PLAYLISTS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">name</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">name</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>New playlist…&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`checkbox-items`,children:`Checkbox items`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`<Menu.CheckboxItem>`}),` part to create a menu item that can toggle a setting on or off.`]}),`
`,t(s,{preview:t(rt,{}),title:`CheckboxItemsMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function CheckboxItemsMenuDemo(): JSX.Element {
  const [showMinimap, setShowMinimap] = createSignal(true)
  const [showSearch, setShowSearch] = createSignal(true)
  const [showSidebar, setShowSidebar] = createSignal(false)

  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Workspace <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Menu.CheckboxItem
              checked={showMinimap()}
              onCheckedChange={setShowMinimap}
              class={checkboxItemClass}
            >
              <Menu.CheckboxItemIndicator class="col-start-1">
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <span class="col-start-2">Minimap</span>
            </Menu.CheckboxItem>
            <Menu.CheckboxItem
              checked={showSearch()}
              onCheckedChange={setShowSearch}
              class={checkboxItemClass}
            >
              <Menu.CheckboxItemIndicator class="col-start-1">
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <span class="col-start-2">Search</span>
            </Menu.CheckboxItem>
            <Menu.CheckboxItem
              checked={showSidebar()}
              onCheckedChange={setShowSidebar}
              class={checkboxItemClass}
            >
              <Menu.CheckboxItemIndicator class="col-start-1">
                <CheckIcon />
              </Menu.CheckboxItemIndicator>
              <span class="col-start-2">Sidebar</span>
            </Menu.CheckboxItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const checkboxItemClass =
  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function CheckIcon(): JSX.Element {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style="display: block"
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CheckboxItemsMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showMinimap</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowMinimap</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showSearch</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowSearch</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showSidebar</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowSidebar</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Workspace &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">              checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showMinimap</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowMinimap</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxItemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Minimap&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">              checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showSearch</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowSearch</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxItemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Search&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">              checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showSidebar</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowSidebar</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">checkboxItemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Sidebar&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> checkboxItemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`radio-items`,children:`Radio items`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`<Menu.RadioGroup>`}),` and `,t(a.code,{children:`<Menu.RadioItem>`}),` parts to create menu items that work like radio buttons.`]}),`
`,t(s,{preview:t(ft,{}),title:`RadioItemsMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function RadioItemsMenuDemo(): JSX.Element {
  const [value, setValue] = createSignal('date')

  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Sort <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Menu.RadioGroup value={value()} onValueChange={setValue}>
              <Menu.RadioItem value="date" class={radioItemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Date</span>
              </Menu.RadioItem>
              <Menu.RadioItem value="name" class={radioItemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Name</span>
              </Menu.RadioItem>
              <Menu.RadioItem value="type" class={radioItemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Type</span>
              </Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const radioItemClass =
  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function CheckIcon(): JSX.Element {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style="display: block"
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> RadioItemsMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'date'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Sort &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"date"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">radioItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Date&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"name"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">radioItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Name&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"type"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">radioItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Type&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> radioItemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`close-on-click`,children:`Close on click`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`closeOnClick`}),` prop to change whether the menu closes when an item is clicked.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1cd83c">// Close the menu when a checkbox item is clicked</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_29s5v0"> closeOnClick</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1cd83c">// Keep the menu open when an item is clicked</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> closeOnClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span></code></pre>`,lang:`tsx`,code:`// Close the menu when a checkbox item is clicked
<Menu.CheckboxItem closeOnClick />

// Keep the menu open when an item is clicked
<Menu.Item closeOnClick={false} />`,title:`Control whether the menu closes on click`}),`
`,t(a.h3,{id:`group-labels`,children:`Group labels`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`<Menu.GroupLabel>`}),` part to add a label to a `,t(a.code,{children:`<Menu.Group>`}),` or `,t(a.code,{children:`<Menu.RadioGroup>`}),`.`]}),`
`,t(s,{preview:t(wt,{}),title:`GroupLabelsMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function GroupLabelsMenuDemo(): JSX.Element {
  const [value, setValue] = createSignal('date')
  const [showMinimap, setShowMinimap] = createSignal(true)
  const [showSearch, setShowSearch] = createSignal(true)
  const [showSidebar, setShowSidebar] = createSignal(false)

  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        View <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Menu.RadioGroup value={value()} onValueChange={setValue}>
              <Menu.GroupLabel class="py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400">
                Sort
              </Menu.GroupLabel>
              <Menu.RadioItem value="date" class={itemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Date</span>
              </Menu.RadioItem>
              <Menu.RadioItem value="name" class={itemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Name</span>
              </Menu.RadioItem>
              <Menu.RadioItem value="type" class={itemClass}>
                <Menu.RadioItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.RadioItemIndicator>
                <span class="col-start-2">Type</span>
              </Menu.RadioItem>
            </Menu.RadioGroup>

            <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />

            <Menu.Group>
              <Menu.GroupLabel class="py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400">
                Workspace
              </Menu.GroupLabel>
              <Menu.CheckboxItem
                checked={showMinimap()}
                onCheckedChange={setShowMinimap}
                class={itemClass}
              >
                <Menu.CheckboxItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.CheckboxItemIndicator>
                <span class="col-start-2">Minimap</span>
              </Menu.CheckboxItem>
              <Menu.CheckboxItem
                checked={showSearch()}
                onCheckedChange={setShowSearch}
                class={itemClass}
              >
                <Menu.CheckboxItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.CheckboxItemIndicator>
                <span class="col-start-2">Search</span>
              </Menu.CheckboxItem>
              <Menu.CheckboxItem
                checked={showSidebar()}
                onCheckedChange={setShowSidebar}
                class={itemClass}
              >
                <Menu.CheckboxItemIndicator class="col-start-1">
                  <CheckIcon />
                </Menu.CheckboxItemIndicator>
                <span class="col-start-2">Sidebar</span>
              </Menu.CheckboxItem>
            </Menu.Group>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const itemClass =
  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function CheckIcon(): JSX.Element {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style="display: block"
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GroupLabelsMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setValue</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'date'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showMinimap</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowMinimap</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showSearch</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowSearch</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">showSidebar</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setShowSidebar</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        View &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">value</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setValue</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Sort</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"date"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Date&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"name"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Name&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"type"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Type&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"py-2 pr-8 pl-[2.125rem] text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Workspace</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">                checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showMinimap</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowMinimap</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Minimap&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">                checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showSearch</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowSearch</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Search&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span></span>
<span class="line"><span class="__shiki_29s5v0">                checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">showSidebar</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setShowSidebar</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2"</span><span class="__shiki_1zt9fc">>Sidebar&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "grid cursor-default grid-cols-[1rem_1fr] items-center gap-2 py-2 pr-8 pl-2.5 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`nested-menu`,children:`Nested menu`}),`
`,n(a.p,{children:[`To create a submenu, nest another menu inside the parent menu with `,t(a.code,{children:`<Menu.SubmenuRoot>`}),`. Use the `,t(a.code,{children:`<Menu.SubmenuTrigger>`}),` part for the menu item that opens the nested menu.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="start"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1cd83c">/* Submenu */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="strong" data-hl-position="single"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* Submenu items */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl=""><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line" data-hl="" data-hl-position="end"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Menu.Root>
  <Menu.Trigger />
  <Menu.Portal>
    <Menu.Positioner>
      <Menu.Popup>
        <Menu.Item />

        {/* Submenu */}
        <Menu.SubmenuRoot>
          <Menu.SubmenuTrigger />
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>{/* Submenu items */}</Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.SubmenuRoot>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu.Root>`,title:`Adding a submenu`}),`
`,t(s,{preview:t(Ve,{}),title:`Submenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'

export function SubmenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Song <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
          <Menu.Popup class={popupClass}>
            <Menu.Item class={itemClass}>Add to Library</Menu.Item>

            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger class={submenuTriggerClass}>
                Add to Playlist <CaretRightIcon />
              </Menu.SubmenuTrigger>
              <Menu.Portal>
                <Menu.Positioner
                  class="outline-hidden"
                  sideOffset={getOffset}
                  alignOffset={getOffset}
                >
                  <Menu.Popup class={popupClass}>
                    <Menu.Item class={itemClass}>Add to Library</Menu.Item>
                    <Menu.Item class={itemClass}>Add to Playlist</Menu.Item>
                    <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
                    <Menu.Item class={itemClass}>Play Next</Menu.Item>
                    <Menu.Item class={itemClass}>Play Last</Menu.Item>
                    <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
                    <Menu.Item class={itemClass}>Favorite</Menu.Item>
                    <Menu.Item class={itemClass}>Share</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.SubmenuRoot>

            <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />

            <Menu.Item class={itemClass}>Play Next</Menu.Item>
            <Menu.Item class={itemClass}>Play Last</Menu.Item>
            <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
            <Menu.Item class={itemClass}>Favorite</Menu.Item>
            <Menu.Item class={itemClass}>Share</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const popupClass =
  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const itemClass =
  "flex cursor-default py-2 pr-6 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"
const submenuTriggerClass =
  "flex cursor-default items-center justify-between gap-4 py-2 pr-2 pl-4 text-sm leading-4 outline-hidden select-none data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 data-[disabled]:text-neutral-500 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[highlighted]:data-[popup-open]:before:bg-white dark:data-[disabled]:text-neutral-400"

function getOffset({ side }: { side: Menu.Positioner.Props['side'] }) {
  return side === 'top' || side === 'bottom' ? 4 : -4
}

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function CaretRightIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M6 12V4l4.5 4z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> SubmenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Song &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Add to Library&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuTriggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                Add to Playlist &#x3C;</span><span class="__shiki_xbrvme">CaretRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  alignOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Add to Library&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Add to Playlist&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Play Next&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Play Last&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Favorite&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Share&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Play Next&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Play Last&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Favorite&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Share&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-6 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> submenuTriggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default items-center justify-between gap-4 py-2 pr-2 pl-4 text-sm leading-4 outline-hidden select-none data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 data-[disabled]:text-neutral-500 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[highlighted]:data-[popup-open]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> getOffset</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">side</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">side</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Menu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Positioner</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'side'</span><span class="__shiki_1zt9fc">] }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> side </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'top'</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1zt9fc"> side </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'bottom'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> 4</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3">4</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretRightIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 12V4l4.5 4z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`navigate-to-another-page`,children:`Navigate to another page`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`<Menu.LinkItem>`}),` part to create a link.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.LinkItem</span><span class="__shiki_29s5v0"> href</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"/projects"</span><span class="__shiki_1zt9fc">>Go to Projects&#x3C;/</span><span class="__shiki_xbrvme">Menu.LinkItem</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Menu.LinkItem href="/projects">Go to Projects</Menu.LinkItem>`,title:`A menu item that opens a link`}),`
`,t(a.h3,{id:`detached-triggers`,children:`Detached triggers`}),`
`,n(a.p,{children:[`A menu can be opened by a trigger that lives either inside or outside the `,t(a.code,{children:`<Menu.Root>`}),`.
Keep the trigger inside `,t(a.code,{children:`<Menu.Root>`}),` for simple, tightly coupled layouts like the hero demo at the top of this page.
When the trigger and menu content need to live in different parts of the tree (for example, in a card list that controls a menu rendered near the document root), create a `,t(a.code,{children:`handle`}),` with `,t(a.code,{children:`Menu.createHandle()`}),` and pass it to both the trigger and the root.`]}),`
`,n(a.p,{children:[`Note that only top-level menus can have detached triggers.
Submenus must have their triggers defined within the `,t(a.code,{children:`SubmenuRoot`}),` part.`]}),`
`,n(a.p,{children:[`The imperative methods on the handle, such as `,t(a.code,{children:`open()`}),` and `,t(a.code,{children:`close()`}),`, require a `,t(a.code,{children:`<Menu.Root>`}),` using the same handle to be mounted.
Calls made while no root is attached to the handle — before one mounts, or after it unmounts — are ignored. Each time a root mounts, it starts from fresh state: a call made while no root was attached is not replayed, and no open state carries over from a previous mount.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> <mark data-hl-part="start" data-hl="">handle</mark></span><mark data-hl-part="end" data-hl=""><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></mark><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Actions</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> <mark data-hl-part="start" data-hl="">handle</mark></span><mark data-hl-part="end" data-hl=""><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></mark><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">>Edit&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">>Share&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const demoMenu = Menu.createHandle()

<Menu.Trigger handle={demoMenu}>
  Actions
</Menu.Trigger>

<Menu.Root handle={demoMenu}>
  <Menu.Portal>
    <Menu.Positioner>
      <Menu.Popup>
        <Menu.Item>Edit</Menu.Item>
        <Menu.Item>Share</Menu.Item>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu.Root>`,title:`Detached triggers`}),`
`,t(s,{preview:t(kt,{}),title:`DetachedTriggersSimpleMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For } from 'solid-js'

const demoMenu = Menu.createHandle()

const PRIMARY_ACTIONS = ['Rename', 'Duplicate', 'Move to folder'] as const

export function DetachedTriggersSimpleMenuDemo(): JSX.Element {
  return (
    <>
      <Menu.Trigger
        handle={demoMenu}
        aria-label="Project actions"
        class="flex size-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
      >
        <EllipsisHorizontalIcon />
      </Menu.Trigger>

      <Menu.Root handle={demoMenu}>
        <Menu.Portal>
          <Menu.Positioner sideOffset={8} align="start" class="outline-hidden">
            <Menu.Popup class={popupClass}>
              <For each={PRIMARY_ACTIONS}>
                {(action) => <Menu.Item class={itemClass}>{action}</Menu.Item>}
              </For>
              <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
              <Menu.Item class={itemClass}>Archive</Menu.Item>
              <Menu.Item class={[itemClass, 'text-red-600']}>Delete</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </>
  )
}

const popupClass =
  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"

function EllipsisHorizontalIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block">
      <circle cx="3" cy="8" r="1" />
      <circle cx="8" cy="8" r="1" />
      <circle cx="13" cy="8" r="1" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> PRIMARY_ACTIONS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_141hbl">'Rename'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Duplicate'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Move to folder'</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DetachedTriggersSimpleMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Project actions"</span></span>
<span class="line"><span class="__shiki_29s5v0">        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex size-8 items-center justify-center rounded-none border border-neutral-950 bg-white text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">EllipsisHorizontalIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">PRIMARY_ACTIONS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">action</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">action</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Archive&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">[itemClass, </span><span class="__shiki_141hbl">'text-red-600'</span><span class="__shiki_1zt9fc">]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Delete&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> EllipsisHorizontalIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"3"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">circle</span><span class="__shiki_29s5v0"> cx</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"13"</span><span class="__shiki_29s5v0"> cy</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"8"</span><span class="__shiki_29s5v0"> r</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"1"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`multiple-triggers`,children:`Multiple triggers`}),`
`,n(a.p,{children:[`One menu can be opened by several triggers.
You can either render multiple `,t(a.code,{children:`<Menu.Trigger>`}),` components inside the same `,t(a.code,{children:`<Menu.Root>`}),`, or attach several detached triggers to the same `,t(a.code,{children:`handle`}),`.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">>Row actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">>Quick actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* Rest of the menu */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Menu.Root>
  <Menu.Trigger>Row actions</Menu.Trigger>
  <Menu.Trigger>Quick actions</Menu.Trigger>
  {/* Rest of the menu */}
</Menu.Root>`,title:`Multiple triggers within the Root part`}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> projectMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">projectMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Row actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">projectMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Quick actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">projectMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1cd83c">/* Rest of the menu */</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const projectMenu = Menu.createHandle()

<Menu.Trigger handle={projectMenu}>Row actions</Menu.Trigger>
<Menu.Trigger handle={projectMenu}>Quick actions</Menu.Trigger>

<Menu.Root handle={projectMenu}>
  {/* Rest of the menu */}
</Menu.Root>`,title:`Multiple detached triggers`}),`
`,n(a.p,{children:[`Menus can render different content depending on which trigger opened them.
Pass a `,t(a.code,{children:`payload`}),` prop to each `,t(a.code,{children:`<Menu.Trigger>`}),` and read it via a function child on `,t(a.code,{children:`<Menu.Root>`}),`.
Provide a type argument to `,t(a.code,{children:`createHandle()`}),` to strongly type the payload.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> menus</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  file: [</span><span class="__shiki_141hbl">'New'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Open'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Save'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  edit: [</span><span class="__shiki_141hbl">'Undo'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Redo'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Cut'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Copy'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Paste'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;{ </span><span class="__shiki_2c9pt5">items</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span><span class="__shiki_1zt9fc">[] }>()</span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> <mark data-hl="">payload</mark></span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ items: menus.file }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  File</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line" data-hl="" data-hl-position="single"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> <mark data-hl="">payload</mark></span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">{ items: menus.edit }</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  Edit</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">  {</span><span class="__shiki_1zt9fc">({ </span><mark class="__shiki_2c9pt5">payload</mark><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc"><mark>payload</mark>?.items </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1zt9fc"> []</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const menus = {
  file: ['New', 'Open', 'Save'],
  edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'],
}

const demoMenu = Menu.createHandle<{ items: string[] }>()

<Menu.Trigger handle={demoMenu} payload={{ items: menus.file }}>
  File
</Menu.Trigger>

<Menu.Trigger handle={demoMenu} payload={{ items: menus.edit }}>
  Edit
</Menu.Trigger>

<Menu.Root handle={demoMenu}>
  {({ payload }) => (
    <Menu.Portal>
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Viewport>
            <For each={payload?.items ?? []}>
              {(item) => <Menu.Item>{item}</Menu.Item>}
            </For>
          </Menu.Viewport>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )}
</Menu.Root>`,title:`Detached triggers with payload`}),`
`,t(a.h3,{id:`controlled-mode-with-multiple-triggers`,children:`Controlled mode with multiple triggers`}),`
`,n(a.p,{children:[`Control a menu's open state externally with the `,t(a.code,{children:`open`}),` and `,t(a.code,{children:`onOpenChange`}),` props on `,t(a.code,{children:`<Menu.Root>`}),`.
When more than one trigger can open the menu, track the active trigger with the `,t(a.code,{children:`triggerId`}),` prop on `,t(a.code,{children:`<Menu.Root>`}),` and matching `,t(a.code,{children:`id`}),` props on each `,t(a.code,{children:`<Menu.Trigger>`}),`.
The `,t(a.code,{children:`onOpenChange`}),` callback receives `,t(a.code,{children:`eventDetails`}),`, which includes the DOM element that initiated the change, so you can update your `,t(a.code,{children:`triggerId`}),` state when the user activates a different trigger.`]}),`
`,t(s,{preview:t(Ft,{}),title:`DetachedTriggersControlledMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { createSignal, For, Show } from 'solid-js'

interface MenuItemDefinition {
  label: string
  onClick?: () => void
}

/* oxlint-disable no-console */
const MENUS = {
  library: [
    { label: 'Add to library', onClick: () => console.log('Adding to library') },
    { label: 'Add to favorites', onClick: () => console.log('Adding to favorites') },
  ] as Array<MenuItemDefinition>,
  playback: [
    { label: 'Play', onClick: () => console.log('Playing') },
    { label: 'Add to queue', onClick: () => console.log('Adding to queue') },
  ] as Array<MenuItemDefinition>,
  share: [
    { label: 'Share', onClick: () => console.log('Sharing') },
    { label: 'Copy link', onClick: () => console.log('Copying') },
  ] as Array<MenuItemDefinition>,
}
/* oxlint-enable no-console */

type MenuKey = keyof typeof MENUS

const demoMenu = Menu.createHandle<MenuKey>()

export function DetachedTriggersControlledMenuDemo(): JSX.Element {
  const [open, setOpen] = createSignal(false)
  const [activeTrigger, setActiveTrigger] = createSignal<string | null>(null)

  const handleOpenChange = (isOpen: boolean, eventDetails: Menu.Root.ChangeEventDetails) => {
    setOpen(isOpen)
    if (isOpen) {
      setActiveTrigger(eventDetails.trigger?.id ?? null)
    }
  }

  return (
    <>
      <div class="flex flex-wrap items-center gap-2">
        <Menu.Trigger
          handle={demoMenu}
          payload={'library' as const}
          id="menu-trigger-1"
          class={triggerClass}
        >
          Library
        </Menu.Trigger>
        <Menu.Trigger
          handle={demoMenu}
          payload={'playback' as const}
          id="menu-trigger-2"
          class={triggerClass}
        >
          Playback
        </Menu.Trigger>
        <Menu.Trigger
          handle={demoMenu}
          payload={'share' as const}
          id="menu-trigger-3"
          class={triggerClass}
        >
          Share
        </Menu.Trigger>

        <button
          type="button"
          class={triggerClass}
          onClick={() => {
            setActiveTrigger('menu-trigger-2')
            setOpen(true)
          }}
        >
          Open playback (controlled)
        </button>
      </div>

      <Menu.Root
        handle={demoMenu}
        open={open()}
        triggerId={activeTrigger()}
        onOpenChange={handleOpenChange}
      >
        {({ payload }) => (
          <Menu.Portal>
            <Menu.Positioner sideOffset={8} align="start" class="outline-hidden">
              <Menu.Popup class={popupClass}>
                <Show when={payload}>
                  {(key) => (
                    <For each={MENUS[key()]}>
                      {(item) => (
                        <Menu.Item class={itemClass} onClick={item.onClick}>
                          {item.label}
                        </Menu.Item>
                      )}
                    </For>
                  )}
                </Show>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        )}
      </Menu.Root>
    </>
  )
}

const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"
const triggerClass =
  'flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800'
const popupClass =
  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> MenuItemDefinition</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_27bdsv">  onClick</span><span class="__shiki_1k5ro0">?:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1cd83c">/* oxlint-disable no-console */</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MENUS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  library: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Add to library'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Adding to library'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Add to favorites'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Adding to favorites'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">MenuItemDefinition</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  playback: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Play'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Playing'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Add to queue'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Adding to queue'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">MenuItemDefinition</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">  share: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Share'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Sharing'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">    { label: </span><span class="__shiki_141hbl">'Copy link'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_27bdsv">onClick</span><span class="__shiki_1zt9fc">: () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> console.</span><span class="__shiki_27bdsv">log</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'Copying'</span><span class="__shiki_1zt9fc">) },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  ] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> Array</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">MenuItemDefinition</span><span class="__shiki_1zt9fc">>,</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"><span class="__shiki_1cd83c">/* oxlint-enable no-console */</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MenuKey</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> keyof</span><span class="__shiki_1k5ro0"> typeof</span><span class="__shiki_1xjoh3"> MENUS</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">MenuKey</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DetachedTriggersControlledMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">activeTrigger</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setActiveTrigger</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1k5ro0"> |</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">>(</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_27bdsv"> handleOpenChange</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_2c9pt5">isOpen</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Menu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Root</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">ChangeEventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">    setOpen</span><span class="__shiki_1zt9fc">(isOpen)</span></span>
<span class="line"><span class="__shiki_1k5ro0">    if</span><span class="__shiki_1zt9fc"> (isOpen) {</span></span>
<span class="line"><span class="__shiki_27bdsv">      setActiveTrigger</span><span class="__shiki_1zt9fc">(eventDetails.trigger?.id </span><span class="__shiki_1k5ro0">??</span><span class="__shiki_1xjoh3"> null</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">  }</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'library'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"menu-trigger-1"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Library</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'playback'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"menu-trigger-2"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Playback</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">          handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'share'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          id</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"menu-trigger-3"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Share</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_2c0kud">button</span></span>
<span class="line"><span class="__shiki_29s5v0">          type</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"button"</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">          onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_27bdsv">            setActiveTrigger</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">'menu-trigger-2'</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">            setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Open playback (controlled)</span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_2c0kud">button</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">        handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        triggerId</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">activeTrigger</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">        onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handleOpenChange</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      ></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">key</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MENUS</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_27bdsv">key</span><span class="__shiki_1zt9fc">()]</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                      {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item.onClick</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                          {</span><span class="__shiki_1zt9fc">item.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] data-[disabled]:text-neutral-500 dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white dark:data-[disabled]:text-neutral-400"</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center gap-2 rounded-none border border-neutral-950 bg-white px-3 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`arrow`,children:`Arrow`}),`
`,n(a.p,{children:[`Use the `,t(a.code,{children:`<Menu.Arrow>`}),` part inside the popup to visually connect the menu to its trigger.`]}),`
`,t(s,{preview:t(Vt,{}),title:`ArrowMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For, Show } from 'solid-js'

const MENU_GROUPS = [
  ['Add to Library', 'Add to Playlist'],
  ['Play Next', 'Play Last'],
  ['Favorite', 'Share'],
] as const

export function ArrowMenuDemo(): JSX.Element {
  return (
    <Menu.Root>
      <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white">
        Song <CaretDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          class="outline-hidden"
          sideOffset={({ side }) => (side === 'top' ? 12 : 8)}
        >
          <Menu.Popup class="relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
            <Menu.Arrow class="relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:[transform:translate(-50%,50%)_rotate(45deg)] before:border before:border-neutral-950 before:bg-white before:content-[''] dark:before:border-white dark:before:bg-neutral-950" />
            <For each={MENU_GROUPS}>
              {(group, groupIndex) => (
                <>
                  <Show when={groupIndex() > 0}>
                    <Menu.Separator class="m-1 h-px bg-neutral-950 dark:bg-white" />
                  </Show>
                  <For each={group}>
                    {(label) => <Menu.Item class={itemClass}>{label}</Menu.Item>}
                  </For>
                </>
              )}
            </For>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" class="block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MENU_GROUPS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Add to Library'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Add to Playlist'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Play Next'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Play Last'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  [</span><span class="__shiki_141hbl">'Favorite'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Share'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ArrowMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pl-3 pr-2 text-sm leading-none whitespace-nowrap font-normal text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 disabled:border-neutral-500 disabled:text-neutral-500 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:data-[pressed]:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Song &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">          class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">          sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">side</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (side </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'top'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> 12</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1xjoh3"> 8</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        ></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative origin-[var(--transform-origin)] border border-neutral-950 bg-white py-1 text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-hidden transition-[scale,opacity] duration-100 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Arrow</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative block h-1.5 w-3 overflow-clip data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180 before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:[transform:translate(-50%,50%)_rotate(45deg)] before:border before:border-neutral-950 before:bg-white before:content-[''] dark:before:border-white dark:before:bg-neutral-950"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MENU_GROUPS</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">groupIndex</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">groupIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">></span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">              )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`animating-the-menu`,children:`Animating the Menu`}),`
`,t(a.p,{children:`When one menu is opened by multiple detached triggers, you can animate the menu as it moves between triggers.
This includes animating position, size, and content.`}),`
`,t(a.h4,{id:`position-and-size`,children:`Position and Size`}),`
`,n(a.p,{children:[`To animate the menu's position, apply CSS transitions to the `,t(a.code,{children:`left`}),`, `,t(a.code,{children:`right`}),`, `,t(a.code,{children:`top`}),`, and `,t(a.code,{children:`bottom`}),` properties of the `,t(a.strong,{children:`Positioner`}),` part.
To animate its size, transition the `,t(a.code,{children:`width`}),` and `,t(a.code,{children:`height`}),` of the `,t(a.strong,{children:`Popup`}),` part.`]}),`
`,t(a.h4,{id:`content`,children:`Content`}),`
`,t(a.p,{children:`The menu also supports content transitions.
This is useful when different triggers display different content within the same menu.`}),`
`,n(a.p,{children:[`To enable content animations, wrap the menu content in the `,t(a.code,{children:`<Menu.Viewport>`}),` part.
This part renders a `,t(a.code,{children:`div`}),` with `,t(a.code,{children:`data-activation-direction`}),`, containing up to two space-separated tokens — a horizontal (`,t(a.code,{children:`left`}),` or `,t(a.code,{children:`right`}),`) and a vertical (`,t(a.code,{children:`up`}),` or `,t(a.code,{children:`down`}),`) value — so you can make direction-aware animations.`]}),`
`,n(a.p,{children:[`Inside `,t(a.code,{children:`<Menu.Viewport>`}),`, content is wrapped in `,t(a.code,{children:`div`}),`s with transition data attributes:`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`data-current`}),`: The currently visible content when no transitions are present or the incoming content.`]}),`
`,n(a.li,{children:[t(a.code,{children:`data-previous`}),`: The outgoing content during a transition.`]}),`
`]}),`
`,t(s,{preview:t(Kt,{}),title:`DetachedTriggersFullMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For, Show } from 'solid-js'

type MenuContent = {
  heading: string
  groups: ReadonlyArray<ReadonlyArray<string>>
}

const MENUS = {
  library: {
    heading: 'Library',
    groups: [
      ['Add to library', 'Add to favorites'],
      ['Create playlist', 'Create station'],
    ],
  },
  playback: {
    heading: 'Playback',
    groups: [
      ['Play now', 'Add to queue'],
      ['Play next', 'Play last', 'Sleep timer'],
    ],
  },
  share: {
    heading: 'Share',
    groups: [
      ['Copy link', 'Copy embed code'],
      ['Share to contacts', 'Share to social'],
    ],
  },
} as const satisfies Record<string, MenuContent>

type MenuKey = keyof typeof MENUS

const demoMenu = Menu.createHandle<MenuKey>()

export function DetachedTriggersFullMenuDemo(): JSX.Element {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Menu.Trigger handle={demoMenu} payload={'library' as const} class={triggerClass}>
        Library
      </Menu.Trigger>
      <Menu.Trigger handle={demoMenu} payload={'playback' as const} class={triggerClass}>
        Playback
      </Menu.Trigger>
      <Menu.Trigger handle={demoMenu} payload={'share' as const} class={triggerClass}>
        Share
      </Menu.Trigger>

      <Menu.Root handle={demoMenu} modal={false}>
        {({ payload }) => (
          <Menu.Portal>
            <Menu.Positioner
              sideOffset={8}
              align="start"
              class="outline-none h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none"
            >
              <Menu.Popup class="relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] py-1 origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[width,height,opacity,scale] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[instant]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none">
                <Menu.Viewport class="relative h-full w-full overflow-clip p-0 [&_[data-current]]:w-[var(--popup-width)] [&_[data-current]]:translate-x-0 [&_[data-current]]:opacity-100 [&_[data-current]]:transition-[translate,opacity] [&_[data-current]]:duration-[350ms,175ms] [&_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:-translate-x-1/2 data-[activation-direction~='left']:[&_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:translate-x-1/2 data-[activation-direction~='right']:[&_[data-current][data-starting-style]]:opacity-0 [&_[data-previous]]:w-[var(--popup-width)] [&_[data-previous]]:translate-x-0 [&_[data-previous]]:opacity-100 [&_[data-previous]]:transition-[translate,opacity] [&_[data-previous]]:duration-[350ms,175ms] [&_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:translate-x-1/2 data-[activation-direction~='left']:[&_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:-translate-x-1/2 data-[activation-direction~='right']:[&_[data-previous][data-ending-style]]:opacity-0">
                  <Show when={payload}>
                    {(key) => (
                      <For each={MENUS[key()].groups}>
                        {(group, groupIndex) => (
                          <>
                            <Menu.Group>
                              <Show when={groupIndex() === 0}>
                                <Menu.GroupLabel class="px-4 py-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400">
                                  {MENUS[key()].heading}
                                </Menu.GroupLabel>
                              </Show>
                              <For each={group}>
                                {(item) => <Menu.Item class={itemClass}>{item}</Menu.Item>}
                              </For>
                            </Menu.Group>
                            <Show when={groupIndex() < MENUS[key()].groups.length - 1}>
                              <Menu.Separator class="mx-1 my-1 h-px bg-neutral-950 dark:bg-white" />
                            </Show>
                          </>
                        )}
                      </For>
                    )}
                  </Show>
                </Menu.Viewport>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        )}
      </Menu.Root>
    </div>
  )
}

const triggerClass =
  'flex h-8 items-center justify-center rounded-none border border-neutral-950 bg-white px-3 text-sm font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'
const itemClass =
  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For, Show } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MenuContent</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  heading</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  groups</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ReadonlyArray</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">ReadonlyArray</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">>></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> MENUS</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">  library: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    heading: </span><span class="__shiki_141hbl">'Library'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    groups: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Add to library'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Add to favorites'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Create playlist'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Create station'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  playback: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    heading: </span><span class="__shiki_141hbl">'Playback'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    groups: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Play now'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Add to queue'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Play next'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Play last'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Sleep timer'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">  share: {</span></span>
<span class="line"><span class="__shiki_1zt9fc">    heading: </span><span class="__shiki_141hbl">'Share'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">    groups: [</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Copy link'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Copy embed code'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">      [</span><span class="__shiki_141hbl">'Share to contacts'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Share to social'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ],</span></span>
<span class="line"><span class="__shiki_1zt9fc">  },</span></span>
<span class="line"><span class="__shiki_1zt9fc">} </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_11u7pd"> const</span><span class="__shiki_1k5ro0"> satisfies</span><span class="__shiki_11u7pd"> Record</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_11u7pd">MenuContent</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">type</span><span class="__shiki_11u7pd"> MenuKey</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1k5ro0"> keyof</span><span class="__shiki_1k5ro0"> typeof</span><span class="__shiki_1xjoh3"> MENUS</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> demoMenu</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_11u7pd">MenuKey</span><span class="__shiki_1zt9fc">>()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DetachedTriggersFullMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex flex-wrap items-center gap-2"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'library'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Library</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'playback'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Playback</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> payload</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_141hbl">'share'</span><span class="__shiki_1k5ro0"> as</span><span class="__shiki_1k5ro0"> const</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">triggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        Share</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">demoMenu</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> modal</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">        {</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">payload</span><span class="__shiki_1zt9fc"> }) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">              sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">              align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span></span>
<span class="line"><span class="__shiki_29s5v0">              class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-none h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom,transform] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none"</span></span>
<span class="line"><span class="__shiki_1zt9fc">            ></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] py-1 origin-[var(--transform-origin)] border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 outline-none transition-[width,height,opacity,scale] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[instant]:transition-none dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Viewport</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"relative h-full w-full overflow-clip p-0 [&#x26;_[data-current]]:w-[var(--popup-width)] [&#x26;_[data-current]]:translate-x-0 [&#x26;_[data-current]]:opacity-100 [&#x26;_[data-current]]:transition-[translate,opacity] [&#x26;_[data-current]]:duration-[350ms,175ms] [&#x26;_[data-current]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:-translate-x-1/2 data-[activation-direction~='left']:[&#x26;_[data-current][data-starting-style]]:opacity-0 data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:translate-x-1/2 data-[activation-direction~='right']:[&#x26;_[data-current][data-starting-style]]:opacity-0 [&#x26;_[data-previous]]:w-[var(--popup-width)] [&#x26;_[data-previous]]:translate-x-0 [&#x26;_[data-previous]]:opacity-100 [&#x26;_[data-previous]]:transition-[translate,opacity] [&#x26;_[data-previous]]:duration-[350ms,175ms] [&#x26;_[data-previous]]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:translate-x-1/2 data-[activation-direction~='left']:[&#x26;_[data-previous][data-ending-style]]:opacity-0 data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:-translate-x-1/2 data-[activation-direction~='right']:[&#x26;_[data-previous][data-ending-style]]:opacity-0"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">payload</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">key</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">MENUS</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_27bdsv">key</span><span class="__shiki_1zt9fc">()].groups</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                        {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">group</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">groupIndex</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">groupIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_1xjoh3"> 0</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"px-4 py-2 text-sm leading-4 text-neutral-500 select-none dark:text-neutral-400"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                                  {</span><span class="__shiki_1xjoh3">MENUS</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_27bdsv">key</span><span class="__shiki_1zt9fc">()].heading</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                                &#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">group</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                                {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">item</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">item</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_29s5v0"> when</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">groupIndex</span><span class="__shiki_1zt9fc">() </span><span class="__shiki_1k5ro0">&#x3C;</span><span class="__shiki_1xjoh3"> MENUS</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_27bdsv">key</span><span class="__shiki_1zt9fc">()].groups.</span><span class="__shiki_1xjoh3">length</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3"> 1</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                              &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"mx-1 my-1 h-px bg-neutral-950 dark:bg-white"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Show</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Viewport</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> triggerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex h-8 items-center justify-center rounded-none border border-neutral-950 bg-white px-3 text-sm font-normal text-neutral-950 select-none hover:bg-neutral-100 active:bg-neutral-200 data-[pressed]:bg-neutral-100 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800 dark:active:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "flex cursor-default py-2 pr-8 pl-4 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(a.h3,{id:`filtering`,children:`Filtering`}),`
`,n(a.p,{children:[`Wrap `,t(a.code,{children:`<Menu.Root>`}),` in `,t(a.code,{children:`<Menu.FilterProvider>`}),`, add `,t(a.code,{children:`<Menu.Input>`}),` to the popup, and put the items inside `,t(a.code,{children:`<Menu.List>`}),`.`]}),`
`,t(s,{preview:t(an,{}),title:`FilterMenu.tsx`,code:`import type { JSX } from '@solidjs/web'
import { Menu } from '@subf/ui/menu'
import { For } from 'solid-js'

export function FilterMenuDemo(): JSX.Element {
  return (
    <Menu.FilterProvider>
      <Menu.Root>
        <Menu.Trigger class="flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pr-2 pl-3 text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 focus-visible:-outline-offset-1 focus-visible:outline-2 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:focus-visible:outline-white">
          Actions <CaretDownIcon />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner class="outline-hidden" sideOffset={8} align="start">
            <Menu.Popup class={popupClass}>
              <div class={inputContainerClass}>
                <Menu.Input
                  class={inputClass}
                  aria-label="Filter actions"
                  placeholder="e.g. Save"
                />
                <Menu.Clear class={clearClass}>
                  <ClearIcon />
                </Menu.Clear>
              </div>
              <Menu.Empty class={emptyClass}>No actions found.</Menu.Empty>
              <Menu.List class={listClass}>
                <Menu.Group data-filter-section="">
                  <Menu.GroupLabel class={groupLabelClass}>File</Menu.GroupLabel>
                  <Menu.Item class={itemClass}>New file</Menu.Item>
                  <Menu.Item class={itemClass}>Open file</Menu.Item>
                  <Menu.Item class={itemClass}>Save</Menu.Item>
                  <Menu.Item class={itemClass}>Save as</Menu.Item>
                  <Menu.Item class={itemClass}>Duplicate</Menu.Item>
                  <Menu.Item class={itemClass}>Rename</Menu.Item>
                </Menu.Group>
                <Menu.Group data-filter-section="">
                  <Menu.GroupLabel class={groupLabelClass}>Organize</Menu.GroupLabel>
                  <FilterableSubmenu
                    label="Move to folder"
                    inputLabel="Filter folders"
                    placeholder="e.g. Projects"
                    emptyText="No folders found."
                    options={folderOptions}
                  />
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger class={submenuTriggerClass}>
                      Share
                      <CaretRightIcon />
                    </Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner
                        class="outline-hidden"
                        sideOffset={getSubmenuOffset}
                        alignOffset={getSubmenuOffset}
                      >
                        <Menu.Popup class={popupClass}>
                          <Menu.List class={submenuListClass}>
                            <For each={sharingOptions}>
                              {(option) => <Menu.Item class={itemClass}>{option}</Menu.Item>}
                            </For>
                          </Menu.List>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                  <FilterableSubmenu
                    label="Export"
                    inputLabel="Filter export formats"
                    placeholder="e.g. PDF"
                    emptyText="No export formats found."
                    options={exportOptions}
                  />
                  <Menu.Item class={itemClass}>Download a copy</Menu.Item>
                  <Menu.Item class={itemClass}>Delete</Menu.Item>
                </Menu.Group>

                <Menu.RadioGroup data-filter-section="" defaultValue="date">
                  <Menu.Separator data-filter-separator="" class={separatorClass} />
                  <Menu.GroupLabel class={groupLabelClass}>Sort by</Menu.GroupLabel>
                  <For
                    each={
                      [
                        ['date', 'Date modified'],
                        ['name', 'Name'],
                        ['size', 'Size'],
                      ] as const
                    }
                  >
                    {([value, label]) => (
                      <Menu.RadioItem class={choiceItemClass} value={value}>
                        <Menu.RadioItemIndicator class="col-start-1">
                          <CheckIcon />
                        </Menu.RadioItemIndicator>
                        <span class="col-start-2 min-w-0">{label}</span>
                      </Menu.RadioItem>
                    )}
                  </For>
                </Menu.RadioGroup>

                <Menu.Group data-filter-section="">
                  <Menu.Separator data-filter-separator="" class={separatorClass} />
                  <Menu.GroupLabel class={groupLabelClass}>View</Menu.GroupLabel>
                  <Menu.CheckboxItem class={choiceItemClass} defaultChecked>
                    <Menu.CheckboxItemIndicator class="col-start-1">
                      <CheckIcon />
                    </Menu.CheckboxItemIndicator>
                    <span class="col-start-2 min-w-0">Show details</span>
                  </Menu.CheckboxItem>
                  <Menu.CheckboxItem class={choiceItemClass}>
                    <Menu.CheckboxItemIndicator class="col-start-1">
                      <CheckIcon />
                    </Menu.CheckboxItemIndicator>
                    <span class="col-start-2 min-w-0">Show sidebar</span>
                  </Menu.CheckboxItem>
                  <Menu.CheckboxItem class={choiceItemClass}>
                    <Menu.CheckboxItemIndicator class="col-start-1">
                      <CheckIcon />
                    </Menu.CheckboxItemIndicator>
                    <span class="col-start-2 min-w-0">Keep available offline</span>
                  </Menu.CheckboxItem>
                </Menu.Group>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menu.FilterProvider>
  )
}

interface FilterableSubmenuProps {
  label: string
  inputLabel: string
  placeholder: string
  emptyText: string
  options: ReadonlyArray<string>
}

function FilterableSubmenu(props: FilterableSubmenuProps): JSX.Element {
  return (
    <Menu.FilterProvider>
      <Menu.SubmenuRoot>
        <Menu.SubmenuTrigger class={submenuTriggerClass}>
          {props.label}
          <CaretRightIcon />
        </Menu.SubmenuTrigger>
        <Menu.Portal>
          <Menu.Positioner
            class="outline-hidden"
            sideOffset={getSubmenuOffset}
            alignOffset={getSubmenuOffset}
          >
            <Menu.Popup class={popupClass}>
              <div class={inputContainerClass}>
                <Menu.Input
                  class={inputClass}
                  aria-label={props.inputLabel}
                  placeholder={props.placeholder}
                />
                <Menu.Clear class={clearClass}>
                  <ClearIcon />
                </Menu.Clear>
              </div>
              <Menu.Empty class={emptyClass}>{props.emptyText}</Menu.Empty>
              <Menu.List class={submenuListClass}>
                <For each={props.options}>
                  {(option) => <Menu.Item class={itemClass}>{option}</Menu.Item>}
                </For>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.SubmenuRoot>
    </Menu.FilterProvider>
  )
}

const popupClass =
  'min-w-[max(14rem,var(--anchor-width))] origin-[var(--transform-origin)] overflow-hidden border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out outline-hidden data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'
const inputContainerClass =
  'flex items-center border-b border-neutral-300 has-[[data-highlighted]]:border-neutral-950 has-[[data-highlighted]]:ring-1 has-[[data-highlighted]]:ring-neutral-950 has-[[data-highlighted]]:ring-inset dark:border-neutral-700 dark:has-[[data-highlighted]]:border-white dark:has-[[data-highlighted]]:ring-white'
const inputClass =
  'min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm any-pointer-coarse:text-base leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400'
const clearClass =
  'flex size-8 items-center justify-center bg-transparent outline-hidden focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'
const emptyClass = 'p-3 text-sm text-neutral-500 dark:text-neutral-400'
// Filtered groups stay mounted with \`hidden\`.
const listBaseClass =
  'overflow-y-auto py-1 outline-hidden scroll-py-1 not-has-[>:not([hidden])]:py-0'
const listClass = \`\${listBaseClass} max-h-[min(22rem,var(--available-height))] [&>[data-filter-section]:not([hidden])~[data-filter-section]:not([hidden])>[data-filter-separator]]:block\`
const submenuListClass = \`\${listBaseClass} max-h-[min(28rem,var(--available-height))]\`
const itemBaseClass =
  "cursor-default py-2 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"
const itemClass = \`\${itemBaseClass} flex pr-8\`
const choiceItemClass = \`\${itemBaseClass} grid grid-cols-[1rem_1fr] items-center gap-2 pr-8 pl-2.5\`
const submenuTriggerClass = \`\${itemBaseClass} flex items-center justify-between gap-4 pr-2 data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:data-[popup-open]:before:bg-white\`
const groupLabelClass =
  'pt-1.5 pr-8 pb-1 pl-4 text-xs leading-4 font-medium text-neutral-500 select-none dark:text-neutral-400'
const separatorClass = 'mx-1 my-1 hidden h-px bg-neutral-300 dark:bg-neutral-700'

function getSubmenuOffset({ side }: { side: Menu.Positioner.Props['side'] }) {
  return side === 'top' || side === 'bottom' ? 4 : -4
}

function CaretDownIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M12 6H4l4 4.5z" />
    </svg>
  )
}

function ClearIcon(): JSX.Element {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style="display: block"
    >
      <path d="m3.5 3.5 9 9m0-9-9 9" />
    </svg>
  )
}

function CaretRightIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="display: block">
      <path d="M6 12V4l4.5 4z" />
    </svg>
  )
}

function CheckIcon(): JSX.Element {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      style="display: block"
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  )
}

const sharingOptions = [
  'Email',
  'Messages',
  'AirDrop',
  'Copy link',
  'Invite collaborators',
  'Publish to web',
  'Send a copy',
]

const folderOptions = [
  'Desktop',
  'Documents',
  'Downloads',
  'Projects',
  'Archive',
  'Shared',
  'Trash',
]

const exportOptions = [
  'PDF document',
  'Word document',
  'Plain text',
  'Rich text',
  'Markdown',
  'HTML page',
  'Image',
]`,children:t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1k5ro0"> type</span><span class="__shiki_1zt9fc"> { JSX } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@solidjs/web'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Menu } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/menu'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { For } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> FilterMenuDemo</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"flex h-8 items-center justify-center gap-1.5 rounded-none border border-neutral-950 bg-white pr-2 pl-3 text-sm leading-none font-normal whitespace-nowrap text-neutral-950 select-none hover:not-data-[disabled]:bg-neutral-100 active:not-data-[disabled]:bg-neutral-200 data-[pressed]:bg-neutral-100 data-[disabled]:border-neutral-500 data-[disabled]:text-neutral-500 focus-visible:-outline-offset-1 focus-visible:outline-2 focus-visible:outline-neutral-950 disabled:border-neutral-500 disabled:text-neutral-500 dark:border-white dark:bg-neutral-950 dark:text-white dark:hover:not-data-[disabled]:bg-neutral-800 dark:active:not-data-[disabled]:bg-neutral-700 dark:data-[pressed]:bg-neutral-800 dark:data-[disabled]:border-neutral-400 dark:data-[disabled]:text-neutral-400 dark:focus-visible:outline-white"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          Actions &#x3C;</span><span class="__shiki_xbrvme">CaretDownIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> align</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"start"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputContainerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter actions"</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Save"</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">clearClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">ClearIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">emptyClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>No actions found.&#x3C;/</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">listClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_29s5v0"> data-filter-section</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupLabelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>File&#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>New file&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Open file&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Save&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Save as&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Duplicate&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Rename&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_29s5v0"> data-filter-section</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupLabelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Organize&#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">FilterableSubmenu</span></span>
<span class="line"><span class="__shiki_29s5v0">                    label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Move to folder"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    inputLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter folders"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. Projects"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    emptyText</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"No folders found."</span></span>
<span class="line"><span class="__shiki_29s5v0">                    options</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">folderOptions</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuTriggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      Share</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CaretRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">                        class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">                        sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getSubmenuOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                        alignOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getSubmenuOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuListClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">sharingOptions</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                              {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">option</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">option</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                            &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;/</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">FilterableSubmenu</span></span>
<span class="line"><span class="__shiki_29s5v0">                    label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Export"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    inputLabel</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter export formats"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"e.g. PDF"</span></span>
<span class="line"><span class="__shiki_29s5v0">                    emptyText</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"No export formats found."</span></span>
<span class="line"><span class="__shiki_29s5v0">                    options</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">exportOptions</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Download a copy&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Delete&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_29s5v0"> data-filter-section</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_29s5v0"> defaultValue</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"date"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> data-filter-separator</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">separatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupLabelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Sort by&#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">For</span></span>
<span class="line"><span class="__shiki_29s5v0">                    each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      [</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        [</span><span class="__shiki_141hbl">'date'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Date modified'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        [</span><span class="__shiki_141hbl">'name'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Name'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">                        [</span><span class="__shiki_141hbl">'size'</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_141hbl">'Size'</span><span class="__shiki_1zt9fc">],</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      ] </span><span class="__shiki_1k5ro0">as</span><span class="__shiki_1k5ro0"> const</span></span>
<span class="line"><span class="__shiki_1lq1vq">                    }</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  ></span></span>
<span class="line"><span class="__shiki_1lq1vq">                    {</span><span class="__shiki_1zt9fc">([</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">label</span><span class="__shiki_1zt9fc">]) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">choiceItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">value</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                          &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                        &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 min-w-0"</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">label</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    )</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.RadioGroup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_29s5v0"> data-filter-section</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.Separator</span><span class="__shiki_29s5v0"> data-filter-separator</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">""</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">separatorClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">groupLabelClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>View&#x3C;/</span><span class="__shiki_xbrvme">Menu.GroupLabel</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">choiceItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> defaultChecked</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 min-w-0"</span><span class="__shiki_1zt9fc">>Show details&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">choiceItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 min-w-0"</span><span class="__shiki_1zt9fc">>Show sidebar&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">choiceItemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-1"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                      &#x3C;</span><span class="__shiki_xbrvme">CheckIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItemIndicator</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                    &#x3C;</span><span class="__shiki_2c0kud">span</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"col-start-2 min-w-0"</span><span class="__shiki_1zt9fc">>Keep available offline&#x3C;/</span><span class="__shiki_2c0kud">span</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;/</span><span class="__shiki_xbrvme">Menu.CheckboxItem</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> FilterableSubmenuProps</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  label</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  inputLabel</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  placeholder</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  emptyText</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  options</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> ReadonlyArray</span><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_1xjoh3">string</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> FilterableSubmenu</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> FilterableSubmenuProps</span><span class="__shiki_1zt9fc">)</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuTriggerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">          {</span><span class="__shiki_1zt9fc">props.label</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">CaretRightIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuTrigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span></span>
<span class="line"><span class="__shiki_29s5v0">            class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"outline-hidden"</span></span>
<span class="line"><span class="__shiki_29s5v0">            sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getSubmenuOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">            alignOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">getSubmenuOffset</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">          ></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">popupClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_2c0kud">div</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputContainerClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">                  class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">inputClass</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.inputLabel</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">                  placeholder</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.placeholder</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">clearClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                  &#x3C;</span><span class="__shiki_xbrvme">ClearIcon</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_2c0kud">div</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">emptyClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.emptyText</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">submenuListClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;</span><span class="__shiki_xbrvme">For</span><span class="__shiki_29s5v0"> each</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">props.options</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1lq1vq">                  {</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">option</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> class</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">itemClass</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">option</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">                &#x3C;/</span><span class="__shiki_xbrvme">For</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">              &#x3C;/</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.SubmenuRoot</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> popupClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-w-[max(14rem,var(--anchor-width))] origin-[var(--transform-origin)] overflow-hidden border border-neutral-950 bg-white text-neutral-950 shadow-[0.25rem_0.25rem_0] shadow-black/12 transition-[scale,opacity] duration-100 ease-out outline-hidden data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 dark:border-white dark:bg-neutral-950 dark:text-white dark:shadow-none'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> inputContainerClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex items-center border-b border-neutral-300 has-[[data-highlighted]]:border-neutral-950 has-[[data-highlighted]]:ring-1 has-[[data-highlighted]]:ring-neutral-950 has-[[data-highlighted]]:ring-inset dark:border-neutral-700 dark:has-[[data-highlighted]]:border-white dark:has-[[data-highlighted]]:ring-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> inputClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'min-h-8 w-0 flex-1 bg-transparent px-2.5 text-sm any-pointer-coarse:text-base leading-none outline-hidden placeholder:text-neutral-500 dark:placeholder:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> clearClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'flex size-8 items-center justify-center bg-transparent outline-hidden focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> emptyClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'p-3 text-sm text-neutral-500 dark:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1cd83c">// Filtered groups stay mounted with \`hidden\`.</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> listBaseClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'overflow-y-auto py-1 outline-hidden scroll-py-1 not-has-[>:not([hidden])]:py-0'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> listClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">listBaseClass</span><span class="__shiki_141hbl">} max-h-[min(22rem,var(--available-height))] [&#x26;>[data-filter-section]:not([hidden])~[data-filter-section]:not([hidden])>[data-filter-separator]]:block\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> submenuListClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">listBaseClass</span><span class="__shiki_141hbl">} max-h-[min(28rem,var(--available-height))]\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemBaseClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  "cursor-default py-2 pl-4 text-sm leading-4 outline-hidden select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-white data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:bg-neutral-950 data-[highlighted]:before:content-[''] dark:data-[highlighted]:text-neutral-950 dark:data-[highlighted]:before:bg-white"</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> itemClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">itemBaseClass</span><span class="__shiki_141hbl">} flex pr-8\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> choiceItemClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">itemBaseClass</span><span class="__shiki_141hbl">} grid grid-cols-[1rem_1fr] items-center gap-2 pr-8 pl-2.5\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> submenuTriggerClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> \`\${</span><span class="__shiki_1zt9fc">itemBaseClass</span><span class="__shiki_141hbl">} flex items-center justify-between gap-4 pr-2 data-[popup-open]:relative data-[popup-open]:z-0 data-[popup-open]:before:absolute data-[popup-open]:before:inset-x-1 data-[popup-open]:before:inset-y-0 data-[popup-open]:before:z-[-1] data-[popup-open]:before:bg-neutral-100 data-[popup-open]:before:content-[''] data-[highlighted]:data-[popup-open]:before:bg-neutral-950 dark:data-[popup-open]:before:bg-neutral-800 dark:data-[highlighted]:data-[popup-open]:before:bg-white\`</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> groupLabelClass</span><span class="__shiki_1k5ro0"> =</span></span>
<span class="line"><span class="__shiki_141hbl">  'pt-1.5 pr-8 pb-1 pl-4 text-xs leading-4 font-medium text-neutral-500 select-none dark:text-neutral-400'</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> separatorClass</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_141hbl"> 'mx-1 my-1 hidden h-px bg-neutral-300 dark:bg-neutral-700'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> getSubmenuOffset</span><span class="__shiki_1zt9fc">({ </span><span class="__shiki_2c9pt5">side</span><span class="__shiki_1zt9fc"> }</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_2c9pt5">side</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Menu</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Positioner</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Props</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_141hbl">'side'</span><span class="__shiki_1zt9fc">] }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> side </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'top'</span><span class="__shiki_1k5ro0"> ||</span><span class="__shiki_1zt9fc"> side </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'bottom'</span><span class="__shiki_1k5ro0"> ?</span><span class="__shiki_1xjoh3"> 4</span><span class="__shiki_1k5ro0"> :</span><span class="__shiki_1k5ro0"> -</span><span class="__shiki_1xjoh3">4</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretDownIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M12 6H4l4 4.5z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> ClearIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m3.5 3.5 9 9m0-9-9 9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CaretRightIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_29s5v0"> width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span><span class="__shiki_29s5v0"> viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span><span class="__shiki_29s5v0"> fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span><span class="__shiki_29s5v0"> style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"M6 12V4l4.5 4z"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">function</span><span class="__shiki_27bdsv"> CheckIcon</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> JSX</span><span class="__shiki_1zt9fc">.</span><span class="__shiki_11u7pd">Element</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_2c0kud">svg</span></span>
<span class="line"><span class="__shiki_29s5v0">      width</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      height</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      viewBox</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"0 0 16 16"</span></span>
<span class="line"><span class="__shiki_29s5v0">      fill</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"none"</span></span>
<span class="line"><span class="__shiki_29s5v0">      stroke</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"currentColor"</span></span>
<span class="line"><span class="__shiki_29s5v0">      style</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"display: block"</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_2c0kud">path</span><span class="__shiki_29s5v0"> d</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"m2.5 8.5 4 4 7-9"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_2c0kud">svg</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> sharingOptions</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'Email'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Messages'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'AirDrop'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Copy link'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Invite collaborators'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Publish to web'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Send a copy'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> folderOptions</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'Desktop'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Documents'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Downloads'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Projects'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Archive'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Shared'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Trash'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> exportOptions</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> [</span></span>
<span class="line"><span class="__shiki_141hbl">  'PDF document'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Word document'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Plain text'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Rich text'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Markdown'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'HTML page'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_141hbl">  'Image'</span><span class="__shiki_1zt9fc">,</span></span>
<span class="line"><span class="__shiki_1zt9fc">]</span></span></code></pre>`,lang:`tsx`,embedded:!0})}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">>Actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Input</span><span class="__shiki_29s5v0"> aria-label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Filter actions"</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_1zt9fc">>Clear&#x3C;/</span><span class="__shiki_xbrvme">Menu.Clear</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_1zt9fc">>No results.&#x3C;/</span><span class="__shiki_xbrvme">Menu.Empty</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">>Rename&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">            &#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">>Delete&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;/</span><span class="__shiki_xbrvme">Menu.List</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Menu.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Menu.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Menu.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Menu.FilterProvider>
  <Menu.Root>
    <Menu.Trigger>Actions</Menu.Trigger>
    <Menu.Portal>
      <Menu.Positioner>
        <Menu.Popup>
          <Menu.Input aria-label="Filter actions" />
          <Menu.Clear>Clear</Menu.Clear>
          <Menu.Empty>No results.</Menu.Empty>
          <Menu.List>
            <Menu.Item>Rename</Menu.Item>
            <Menu.Item>Delete</Menu.Item>
          </Menu.List>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
</Menu.FilterProvider>`,title:`Filterable menu`}),`
`,n(a.p,{children:[`Label the input with `,t(a.code,{children:`aria-label`}),`, `,t(a.code,{children:`aria-labelledby`}),`, or a visible `,t(a.code,{children:`<label>`}),`.
Type to narrow the actions, then use the arrow keys to move through matching items.`]}),`
`,t(a.h4,{id:`matching-items`,children:`Matching items`}),`
`,n(a.p,{children:[`Items match their text by default. Use `,t(a.code,{children:`label`}),` to override it.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_29s5v0"> label</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_141hbl">"Move to folder"</span><span class="__shiki_1zt9fc">>Move&#x3C;/</span><span class="__shiki_xbrvme">Menu.Item</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`<Menu.Item label="Move to folder">Move</Menu.Item>`,title:`Labels`}),`
`,n(a.p,{children:[`Groups with no matching items get the `,t(a.code,{children:`hidden`}),` attribute and stay mounted. If your styles set `,t(a.code,{children:`display`}),` on a group, add a `,t(a.code,{children:`[hidden]`}),` rule so it still hides.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_29s5v0">.Group</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  display</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">flex</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_29s5v0">.Group</span><span class="__shiki_1zt9fc">[</span><span class="__shiki_29s5v0">hidden</span><span class="__shiki_1zt9fc">] {</span></span>
<span class="line"><span class="__shiki_1xjoh3">  display</span><span class="__shiki_1zt9fc">: </span><span class="__shiki_1xjoh3">none</span><span class="__shiki_1zt9fc">;</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`css`,code:`.Group {
  display: flex;
}

.Group[hidden] {
  display: none;
}`,title:`Hiding styled groups`}),`
`,n(a.p,{children:[t(a.code,{children:`<Menu.Empty>`}),` appears when no items match.`]}),`
`,n(a.p,{children:[`By default, an item matches when its text contains the query, ignoring case, accents, and punctuation.
Use `,t(a.code,{children:`filter`}),` to replace the matching. It receives each item's text and the trimmed query, and keeps the item when it returns `,t(a.code,{children:`true`}),`.
`,t(a.code,{children:`Menu.useFilter`}),` provides the same locale-aware comparisons.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">startsWith</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_29s5v0"> filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">startsWith</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* menu parts */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const { startsWith } = Menu.useFilter()

<Menu.FilterProvider filter={startsWith}>
  <Menu.Root>{/* menu parts */}</Menu.Root>
</Menu.FilterProvider>`,title:`Custom matching`}),`
`,n(a.p,{children:[`For external filtering, pass `,t(a.code,{children:`filter={null}`}),` and render the results yourself, omitting empty groups.`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_1xjoh3">contains</span><span class="__shiki_1zt9fc"> } </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">useFilter</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">query</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setQuery</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_141hbl">''</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_27bdsv"> results</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> actions.</span><span class="__shiki_27bdsv">filter</span><span class="__shiki_1zt9fc">((</span><span class="__shiki_2c9pt5">action</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> contains</span><span class="__shiki_1zt9fc">(action.label, </span><span class="__shiki_27bdsv">query</span><span class="__shiki_1zt9fc">()))</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_29s5v0"> filter</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">null</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> value</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">query</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onValueChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setQuery</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* render \`results()\` */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const { contains } = Menu.useFilter()
const [query, setQuery] = createSignal('')
const results = () => actions.filter((action) => contains(action.label, query()))

<Menu.FilterProvider filter={null} value={query()} onValueChange={setQuery}>
  <Menu.Root>{/* render \`results()\` */}</Menu.Root>
</Menu.FilterProvider>`,title:`External filtering`}),`
`,t(a.h4,{id:`controlling-the-query`,children:`Controlling the query`}),`
`,n(a.p,{children:[t(a.code,{children:`value`}),` and `,t(a.code,{children:`onValueChange`}),` on `,t(a.code,{children:`<Menu.FilterProvider>`}),` control the query.
It resets to an empty string once the menu finishes closing, reported with the `,t(a.code,{children:`'popup-close'`}),` reason. Cancel that change to keep the query.`]}),`
`,t(a.h4,{id:`highlighting`,children:`Highlighting`}),`
`,n(a.p,{children:[`Use `,t(a.code,{children:`autoHighlight`}),` to highlight the first match while filtering, or `,t(a.code,{children:`autoHighlight="always"`}),` to highlight it even when the query is empty.
The highlighted item has the `,t(a.code,{children:`data-highlighted`}),` attribute, and `,t(a.code,{children:`onItemHighlighted`}),` on `,t(a.code,{children:`<Menu.Root>`}),` reports each change.`]}),`
`,t(a.h4,{id:`focus-and-keyboard`,children:`Focus and keyboard`}),`
`,n(a.p,{children:[`Opening the menu with a click or the keyboard focuses the input. Opening it on hover, touch, or with a pen does not, so the on-screen keyboard stays hidden.
The arrow keys move the highlight while the input keeps focus. `,t(a.kbd,{children:`Tab`}),` closes the menu, and `,t(a.kbd,{children:`Shift`}),`+`,t(a.kbd,{children:`Tab`}),` returns focus to the trigger.
The popup is a `,t(a.code,{children:`dialog`}),` that holds the `,t(a.code,{children:`searchbox`}),` input and the `,t(a.code,{children:`menu`}),` list.`]}),`
`,t(a.h4,{id:`submenus`,children:`Submenus`}),`
`,n(a.p,{children:[`Wrap each searchable `,t(a.code,{children:`<Menu.SubmenuRoot>`}),` in its own `,t(a.code,{children:`<Menu.FilterProvider>`}),`.
Submenus without a provider remain unfiltered.`]}),`
`,t(a.h4,{id:`filtering-with-detached-triggers`,children:`Filtering with detached triggers`}),`
`,n(a.p,{children:[`Use the same `,t(a.code,{children:`Menu.createHandle()`}),` handle for the root and its detached trigger:`]}),`
`,t(o,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">const</span><span class="__shiki_1xjoh3"> handle</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> Menu.</span><span class="__shiki_27bdsv">createHandle</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">>Actions&#x3C;/</span><span class="__shiki_xbrvme">Menu.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  &#x3C;</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_29s5v0"> handle</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">handle</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1cd83c">/* menu parts */</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">&#x3C;/</span><span class="__shiki_xbrvme">Menu.FilterProvider</span><span class="__shiki_1zt9fc">></span></span></code></pre>`,lang:`tsx`,code:`const handle = Menu.createHandle()

<Menu.Trigger handle={handle}>Actions</Menu.Trigger>
<Menu.FilterProvider>
  <Menu.Root handle={handle}>{/* menu parts */}</Menu.Root>
</Menu.FilterProvider>`,title:`Detached trigger`}),`
`,t(a.h2,{id:`api-reference`,children:`API reference`}),`
`,`
`,t(a.h3,{id:`filter-provider`,children:`FilterProvider`}),`
`,t($.FilterProvider,{}),`
`,t(a.h3,{id:`root`,children:`Root`}),`
`,t($.Root,{}),`
`,t(a.h3,{id:`trigger`,children:`Trigger`}),`
`,t($.Trigger,{}),`
`,t(a.h3,{id:`portal`,children:`Portal`}),`
`,t($.Portal,{}),`
`,t(a.h3,{id:`backdrop`,children:`Backdrop`}),`
`,t($.Backdrop,{}),`
`,t(a.h3,{id:`positioner`,children:`Positioner`}),`
`,t($.Positioner,{}),`
`,t(a.h3,{id:`popup`,children:`Popup`}),`
`,t($.Popup,{}),`
`,t(a.h3,{id:`viewport`,children:`Viewport`}),`
`,t($.Viewport,{}),`
`,t(a.h3,{id:`arrow-2`,children:`Arrow`}),`
`,t($.Arrow,{}),`
`,t(a.h3,{id:`input`,children:`Input`}),`
`,t($.Input,{}),`
`,t(a.h3,{id:`clear`,children:`Clear`}),`
`,t($.Clear,{}),`
`,t(a.h3,{id:`empty`,children:`Empty`}),`
`,t($.Empty,{}),`
`,t(a.h3,{id:`list`,children:`List`}),`
`,t($.List,{}),`
`,t(a.h3,{id:`item`,children:`Item`}),`
`,t($.Item,{}),`
`,t(a.h3,{id:`link-item`,children:`LinkItem`}),`
`,t($.LinkItem,{}),`
`,t(a.h3,{id:`submenu-root`,children:`SubmenuRoot`}),`
`,t($.SubmenuRoot,{}),`
`,t(a.h3,{id:`submenu-trigger`,children:`SubmenuTrigger`}),`
`,t($.SubmenuTrigger,{}),`
`,t(a.h3,{id:`group`,children:`Group`}),`
`,t($.Group,{}),`
`,t(a.h3,{id:`group-label`,children:`GroupLabel`}),`
`,t($.GroupLabel,{}),`
`,t(a.h3,{id:`radio-group`,children:`RadioGroup`}),`
`,t($.RadioGroup,{}),`
`,t(a.h3,{id:`radio-item`,children:`RadioItem`}),`
`,t($.RadioItem,{}),`
`,t(a.h3,{id:`radio-item-indicator`,children:`RadioItemIndicator`}),`
`,t($.RadioItemIndicator,{}),`
`,t(a.h3,{id:`checkbox-item`,children:`CheckboxItem`}),`
`,t($.CheckboxItem,{}),`
`,t(a.h3,{id:`checkbox-item-indicator`,children:`CheckboxItemIndicator`}),`
`,t($.CheckboxItemIndicator,{}),`
`,t(a.h3,{id:`separator`,children:`Separator`}),`
`,t($.Separator,{}),`
`,t(a.h2,{id:`use-filter`,children:`useFilter`}),`
`,t($.useFilter,{}),`
`,t(a.h2,{id:`create-handle`,children:`createHandle`}),`
`,t($.createHandle,{}),`
`,t(a.h3,{id:`handle`,children:`Handle`}),`
`,t($.Handle,{})]})}function Cn(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(Sn,e)})):Sn(e)}function wn(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var Tn=e=>t(Cn,Object.assign({frontmatter:Dn,headings:On,routePath:`/components/menu`,path:`components/menu/index`},e)),En={info:{title:`Menu`,description:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`,section:`Components`},metadata:{title:`Menu — @subf/ui`,description:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`,meta:[{property:`og:title`,content:`Menu — @subf/ui`},{property:`og:description`,content:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`},{property:`og:url`,content:`https://ui.subf.dev/components/menu`},{name:`twitter:title`,content:`Menu — @subf/ui`},{name:`twitter:description`,content:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`},{name:`twitter:url`,content:`https://ui.subf.dev/components/menu`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/components/menu`},{rel:`alternate`,href:`/preview/docs-polish-header-vars-og/components/menu.md`}]}},Dn={title:`Menu`,description:`A list of actions in a dropdown, enhanced with keyboard navigation, submenus, checkbox and radio items, detached triggers, and optional filtering.`,section:`Components`,package:`@subf/ui/menu`,baseUi:`https://base-ui.com/react/components/menu`},On=[{depth:2,text:`Anatomy`,slug:`anatomy`},{depth:2,text:`Examples`,slug:`examples`},{depth:3,text:`Open on hover`,slug:`open-on-hover`},{depth:3,text:`Checkbox items`,slug:`checkbox-items`},{depth:3,text:`Radio items`,slug:`radio-items`},{depth:3,text:`Close on click`,slug:`close-on-click`},{depth:3,text:`Group labels`,slug:`group-labels`},{depth:3,text:`Nested menu`,slug:`nested-menu`},{depth:3,text:`Navigate to another page`,slug:`navigate-to-another-page`},{depth:3,text:`Detached triggers`,slug:`detached-triggers`},{depth:3,text:`Multiple triggers`,slug:`multiple-triggers`},{depth:3,text:`Controlled mode with multiple triggers`,slug:`controlled-mode-with-multiple-triggers`},{depth:3,text:`Arrow`,slug:`arrow`},{depth:3,text:`Animating the Menu`,slug:`animating-the-menu`},{depth:3,text:`Filtering`,slug:`filtering`},{depth:2,text:`API reference`,slug:`api-reference`},{depth:3,text:`FilterProvider`,slug:`filter-provider`},{depth:3,text:`Root`,slug:`root`},{depth:3,text:`Trigger`,slug:`trigger`},{depth:3,text:`Portal`,slug:`portal`},{depth:3,text:`Backdrop`,slug:`backdrop`},{depth:3,text:`Positioner`,slug:`positioner`},{depth:3,text:`Popup`,slug:`popup`},{depth:3,text:`Viewport`,slug:`viewport`},{depth:3,text:`Arrow`,slug:`arrow-2`},{depth:3,text:`Input`,slug:`input`},{depth:3,text:`Clear`,slug:`clear`},{depth:3,text:`Empty`,slug:`empty`},{depth:3,text:`List`,slug:`list`},{depth:3,text:`Item`,slug:`item`},{depth:3,text:`LinkItem`,slug:`link-item`},{depth:3,text:`SubmenuRoot`,slug:`submenu-root`},{depth:3,text:`SubmenuTrigger`,slug:`submenu-trigger`},{depth:3,text:`Group`,slug:`group`},{depth:3,text:`GroupLabel`,slug:`group-label`},{depth:3,text:`RadioGroup`,slug:`radio-group`},{depth:3,text:`RadioItem`,slug:`radio-item`},{depth:3,text:`RadioItemIndicator`,slug:`radio-item-indicator`},{depth:3,text:`CheckboxItem`,slug:`checkbox-item`},{depth:3,text:`CheckboxItemIndicator`,slug:`checkbox-item-indicator`},{depth:3,text:`Separator`,slug:`separator`},{depth:2,text:`useFilter`,slug:`use-filter`},{depth:2,text:`createHandle`,slug:`create-handle`},{depth:3,text:`Handle`,slug:`handle`}];export{Tn as default,Dn as frontmatter,On as headings,En as route};